import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../data/products';
import { documentationByProduct } from '../data/documentation';
import { updatePosts } from '../data/updates';
import {
  canDownloadProduct,
  createProductRegistration,
  detectMetadataReleaseConflicts,
  filterChangelogEntries,
  filterProducts,
  filterUpdates,
  formatSupportStatusText,
  getInDevelopmentProducts,
  getProductCategories,
  getProductLifecycleCounts,
  getReleasedProducts,
  isAllowedReleaseHostUrl,
  isValidGitHubRepoSlug,
  isValidHttpsUrl,
  isValidSha256Hex,
  resolveDownloadRequest,
  searchDocumentation,
  validateProductCatalog,
} from './catalog';
import type { ChangelogEntry, Product } from '../types/hub';

test('central catalog passes all integrity & status validation invariants', () => {
  const issues = validateProductCatalog(products);
  assert.deepEqual(issues, []);
});

test('catalog separates exact released and in-development product sets', () => {
  const released = getReleasedProducts(products).map((p) => p.name);
  const inDev = getInDevelopmentProducts(products).map((p) => p.name);

  assert.deepEqual(released, ['CUYARA Core', 'CUYARA Lite', 'CUYAX']);
  assert.deepEqual(inDev, [
    'CUYARA Pro',
    'Dompet Detective',
    'OURSPACE',
    'Other Android Projects',
  ]);
});

test('CUYAX catalog entry is a released Android product with the verified v1.0.0 baseline', () => {
  const cuyax = products.find((product) => product.id === 'cuyax');
  assert.ok(cuyax);
  assert.equal(cuyax.status, 'released');
  assert.equal(cuyax.githubRepo, 'itsmecuya/CUYAX');
  assert.equal(cuyax.packageName, 'com.cuyax.app');
  assert.equal(cuyax.version, '1.0.0');
  assert.equal(cuyax.versionCode, 35);
  assert.equal(cuyax.downloadUrl, 'https://github.com/itsmecuya/CUYAX/releases/download/v1.0.0/CUYAX-v1.0.0.apk');
  assert.equal(cuyax.sha256Checksum, '853e6b702e72557e73872f29c332bbef14c467cf7f6d8caf46771902b440c087');
  assert.equal(canDownloadProduct(cuyax), true);
});

test('canDownloadProduct strictly blocks in_development products even if a URL is set', () => {
  const unsafeInDev: Product = {
    ...products.find((product) => product.id === 'cuyara-pro')!,
    status: 'in_development',
    downloadUrl: 'https://example.com/fake.apk',
  };
  assert.equal(canDownloadProduct(unsafeInDev), false);
});

test('canDownloadProduct rejects released products without a valid HTTPS URL and allows valid HTTPS releases', () => {
  const releasedNoUrl: Product = {
    ...products[0],
    status: 'released',
    downloadUrl: null,
  };
  assert.equal(canDownloadProduct(releasedNoUrl), false);

  const releasedHttpUrl: Product = {
    ...products[0],
    status: 'released',
    downloadUrl: 'http://example.com/app.apk',
  };
  assert.equal(canDownloadProduct(releasedHttpUrl), false);

  const releasedJavascriptUrl: Product = {
    ...products[0],
    status: 'released',
    downloadUrl: 'javascript:alert(1)',
  };
  assert.equal(canDownloadProduct(releasedJavascriptUrl), false);

  const releasedHttpsUrl: Product = {
    ...products[0],
    status: 'released',
    downloadUrl: 'https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/CUYARA.Core.v1.0.0.1.apk',
  };
  assert.equal(canDownloadProduct(releasedHttpsUrl), true);
  assert.equal(isValidHttpsUrl('https://github.com'), true);
  assert.equal(isValidHttpsUrl('http://github.com'), false);
});

test('resolveDownloadRequest allows released CUYAX and blocks remaining in_development projects', () => {
  const cuyaxAttempt = resolveDownloadRequest(products, 'cuyax');
  assert.equal(cuyaxAttempt.status, 'allowed');
  assert.equal(cuyaxAttempt.product?.name, 'CUYAX');

  const proAttempt = resolveDownloadRequest(products, 'CUYARA-PRO');
  assert.equal(proAttempt.status, 'blocked_in_development');

  const coreAllowedAttempt = resolveDownloadRequest(products, 'cuyara-core');
  assert.equal(coreAllowedAttempt.status, 'allowed');
  assert.equal(coreAllowedAttempt.product?.name, 'CUYARA Core');

  const coreMissingCatalog: Product[] = [{ ...products[0], downloadUrl: null }];
  const corePendingAttempt = resolveDownloadRequest(coreMissingCatalog, 'cuyara-core');
  assert.equal(corePendingAttempt.status, 'missing_release_url');

  const unknownAttempt = resolveDownloadRequest(products, 'nonexistent-app');
  assert.equal(unknownAttempt.status, 'not_found');
  assert.equal(unknownAttempt.product, null);
});

test('validateProductCatalog catches invalid in_development downloadUrl', () => {
  const broken: Product[] = [
    {
      ...products.find((product) => product.id === 'cuyara-pro')!,
      status: 'in_development',
      downloadUrl: 'https://example.com/leak.apk',
    },
  ];
  const issues = validateProductCatalog(broken);
  assert.equal(issues.length, 1);
  assert.match(issues[0], /in_development/);
});

test('validateProductCatalog rejects duplicate ids, duplicate repos, invalid githubRepo slugs, empty metadata, and bad checksums', () => {
  assert.equal(isValidGitHubRepoSlug('itsmecuya/CUYARA-Core'), true);
  assert.equal(isValidGitHubRepoSlug('https://github.com/itsmecuya/CUYARA-Core'), false);
  assert.equal(isValidSha256Hex('a'.repeat(64)), true);
  assert.equal(isValidSha256Hex('xyz'), false);

  const duplicateAndInvalid: Product[] = [
    products[0],
    {
      ...products[1],
      id: products[0].id,
      githubRepo: 'https://github.com/bad-format',
      tagline: '   ',
      sha256Checksum: 'not-sha256',
      checksumUrl: 'http://insecure.example/file.sha256',
    },
    {
      ...products[1],
      id: 'duplicate-repo-app',
      slug: 'duplicate-repo-app',
      githubRepo: products[0].githubRepo,
    },
  ];

  const issues = validateProductCatalog(duplicateAndInvalid);
  assert.ok(issues.some((i) => i.includes('Duplicate product id')));
  assert.ok(issues.some((i) => i.includes('Invalid githubRepo')));
  assert.ok(issues.some((i) => i.includes('missing non-empty tagline')));
  assert.ok(issues.some((i) => i.includes('Invalid sha256Checksum')));
  assert.ok(issues.some((i) => i.includes('Invalid checksumUrl protocol')));
  assert.ok(issues.some((i) => i.includes('Duplicate githubRepo')));
});

test('createProductRegistration enforces safe registration invariants for new apps', () => {
  const newDevApp = createProductRegistration({
    id: 'test-in-dev-app',
    name: 'Test In-Dev App',
    tagline: 'Focused local utility in active development.',
    description: 'Detailed description for the upcoming ITSME CUYA Android application.',
    status: 'in_development',
    category: 'Utility',
    monogram: 'TD',
    downloadUrl: 'https://should-be-stripped.example/app.apk',
    githubRepo: 'itsmecuya/Test-Dev-App',
  });

  assert.equal(newDevApp.downloadUrl, null);
  assert.equal(newDevApp.githubRepo, null);
  assert.deepEqual(validateProductCatalog([newDevApp]), []);

  const newReleasedApp = createProductRegistration({
    id: 'test-released-app',
    name: 'Test Released App',
    tagline: 'Stable Android tool synced via GitHub Releases.',
    description: 'Official Android utility built with the reusable Developer Hub template.',
    status: 'released',
    category: 'Tools',
    monogram: 'TR',
    githubRepo: 'itsmecuya/Test-Released-App',
    downloadUrl: 'https://github.com/itsmecuya/Test-Released-App/releases/download/v1.0.0/app.apk',
    githubReleaseUrl: 'https://github.com/itsmecuya/Test-Released-App/releases/tag/v1.0.0',
  });

  assert.equal(newReleasedApp.repositoryUrl, 'https://github.com/itsmecuya/Test-Released-App');
  assert.deepEqual(validateProductCatalog([...products, newReleasedApp]), []);
});

test('filterProducts filters by status and search query', () => {
  assert.equal(filterProducts(products, { status: 'released' }).length, 3);
  assert.equal(filterProducts(products, { status: 'in_development' }).length, 4);
  const dompet = filterProducts(products, { query: 'dompet' });
  assert.equal(dompet.length, 1);
  assert.equal(dompet[0].id, 'dompet-detective');
});

test('filterChangelogEntries filters by productId and change category', () => {
  const sample: ChangelogEntry[] = [
    {
      id: '1',
      productId: 'cuyara-core',
      version: '1.0.0',
      date: '2026-01-01',
      changes: { Added: ['Initial module'], Security: ['Signed build'] },
    },
    {
      id: '2',
      productId: 'cuyara-lite',
      version: '1.0.0',
      date: '2026-01-02',
      changes: { Fixed: ['Startup alignment'] },
    },
  ];

  assert.equal(filterChangelogEntries(sample, { productId: 'cuyara-core' }).length, 1);
  assert.equal(filterChangelogEntries(sample, { category: 'Security' }).length, 1);
  assert.equal(filterChangelogEntries(sample, { category: 'Removed' }).length, 0);
});

test('searchDocumentation matches across sections and scopes by productId', () => {
  const installHits = searchDocumentation(documentationByProduct, 'Installation', 'cuyara-core');
  assert.ok(installHits.length >= 1);
  assert.ok(installHits.every((hit) => hit.productId === 'cuyara-core'));

  const missingHits = searchDocumentation(documentationByProduct, 'xyznonexistentterm999');
  assert.equal(missingHits.length, 0);
});

test('filterUpdates filters posts by UpdateCategory', () => {
  const all = filterUpdates(updatePosts, 'all');
  assert.equal(all.length, updatePosts.length);

  const infoOnly = filterUpdates(updatePosts, 'Important Information');
  assert.equal(infoOnly.length, 1);

  const maintenanceOnly = filterUpdates(updatePosts, 'Maintenance Notices');
  assert.equal(maintenanceOnly.length, 0);
});

test('isAllowedReleaseHostUrl enforces HTTPS and official GitHub hosts only', () => {
  assert.equal(
    isAllowedReleaseHostUrl('https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/app.apk'),
    true
  );
  assert.equal(
    isAllowedReleaseHostUrl('https://release-assets.githubusercontent.com/github-production-release-asset/123'),
    true
  );
  assert.equal(isAllowedReleaseHostUrl('https://evil.example.com/app.apk'), false);
  assert.equal(isAllowedReleaseHostUrl('http://github.com/itsmecuya/CUYARA-Core/app.apk'), false);
});

test('getProductLifecycleCounts, getProductCategories, and category filter behave accurately', () => {
  const counts = getProductLifecycleCounts(products);
  assert.equal(counts.total, 7);
  assert.equal(counts.stable, 3);
  assert.equal(counts.development, 4);
  assert.equal(counts.planning, 0);
  assert.equal(counts.testing, 0);
  assert.equal(counts.beta, 0);
  assert.equal(counts.deprecated, 0);
  assert.equal(counts.archived, 0);

  const categories = getProductCategories(products);
  assert.ok(categories.length >= 2);

  const firstCategory = categories[0];
  const scoped = filterProducts(products, { category: firstCategory });
  assert.ok(scoped.length >= 1);
  assert.ok(scoped.every((p) => p.category === firstCategory));
});

test('formatSupportStatusText, relatedProductIds integrity, and detectMetadataReleaseConflicts work cleanly', () => {
  assert.equal(formatSupportStatusText(products[0]), 'Active Support');
  assert.equal(formatSupportStatusText(products.find((product) => product.id === 'cuyara-pro')!), 'Internal Only (Pre-Release)');
  assert.deepEqual(detectMetadataReleaseConflicts(products[0]), []);

  const brokenRelation: Product[] = [
    ...products,
    {
      ...products.find((product) => product.id === 'cuyara-pro')!,
      id: 'bad-rel-test',
      slug: 'bad-rel-test',
      relatedProductIds: ['bad-rel-test', 'does-not-exist'],
    },
  ];
  const issues = validateProductCatalog(brokenRelation);
  assert.ok(issues.some((m) => m.includes('cannot reference itself')));
  assert.ok(issues.some((m) => m.includes('unknown relatedProductId')));
});
