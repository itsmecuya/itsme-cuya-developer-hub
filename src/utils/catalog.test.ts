import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../data/products';
import { documentationByProduct } from '../data/documentation';
import { updatePosts } from '../data/updates';
import {
  canDownloadProduct,
  filterChangelogEntries,
  filterProducts,
  filterUpdates,
  getInDevelopmentProducts,
  getReleasedProducts,
  isValidHttpsUrl,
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

  assert.deepEqual(released, ['CUYARA Core', 'CUYARA Lite']);
  assert.deepEqual(inDev, [
    'CUYAX',
    'CUYARA Pro',
    'Dompet Detective',
    'OURSPACE',
    'Other Android Projects',
  ]);
});

test('canDownloadProduct strictly blocks in_development products even if a URL is set', () => {
  const unsafeInDev: Product = {
    ...products[2],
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
    downloadUrl: 'https://github.com/itsme-cuya/cuyara-core/releases/download/v1.0.0/cuyara-core.apk',
  };
  assert.equal(canDownloadProduct(releasedHttpsUrl), true);
  assert.equal(isValidHttpsUrl('https://github.com'), true);
  assert.equal(isValidHttpsUrl('http://github.com'), false);
});

test('resolveDownloadRequest blocks in_development projects regardless of slug/query casing', () => {
  const cuyaxAttempt = resolveDownloadRequest(products, 'cuyax');
  assert.equal(cuyaxAttempt.status, 'blocked_in_development');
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
      ...products[2],
      status: 'in_development',
      downloadUrl: 'https://example.com/leak.apk',
    },
  ];
  const issues = validateProductCatalog(broken);
  assert.equal(issues.length, 1);
  assert.match(issues[0], /in_development/);
});

test('filterProducts filters by status and search query', () => {
  assert.equal(filterProducts(products, { status: 'released' }).length, 2);
  assert.equal(filterProducts(products, { status: 'in_development' }).length, 5);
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
