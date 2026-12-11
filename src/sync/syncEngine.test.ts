import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { ChangelogEntry, Product, ProductDocumentation } from '../types/hub';
import type { ProductRegistryConfig } from '../types/manifest';
import { parseChangelogMarkdown, mergeAndDedupeChangelogEntries } from './changelogImporter';
import { sanitizeAndParseMarkdown } from './markdownSanitizer';
import { sanitizeSvgContent, verifyImageMagicBytes } from './assetImporter';
import { isNewerOrEqualRelease } from './releaseSyncEngine';
import { runCatalogSync, sortCatalogProducts } from './catalogGenerator';

const VALID_PNG_BYTES = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
]);

function makeBaseProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 'test-app',
    name: 'Test App',
    slug: 'test-app',
    tagline: 'Baseline tagline for Test App synchronization checks.',
    description:
      'Baseline description for Test App used to verify upstream manifest, asset, doc, and release updates.',
    status: 'released',
    lifecycleStage: 'stable',
    visibility: 'public',
    sortOrder: 10,
    platform: 'Android',
    category: 'Utility',
    featured: true,
    recentlyUpdated: true,
    githubRepo: 'itsmecuya/Test-App',
    logo: {
      assetUrl: null,
      monogram: 'TA',
      recommendedPath: 'public/assets/logos/test-app.png',
      variant: 'square',
    },
    features: ['Baseline feature'],
    screenshots: [],
    version: '1.0.0',
    versionCode: 10,
    apkSize: '4.0 MB',
    architecture: 'arm64-v8a',
    minAndroidVersion: 'Android 8.0+',
    packageName: 'com.cuyatest.app',
    sha256Checksum: '1111111111111111111111111111111111111111111111111111111111111111',
    checksumUrl: 'https://github.com/itsmecuya/Test-App/releases/download/v1.0.0/SHA256SUMS.txt',
    updatedAt: '2026-12-01',
    releaseDate: '2026-12-01',
    releaseNotes: 'Initial release',
    repositoryUrl: 'https://github.com/itsmecuya/Test-App',
    downloadUrl: 'https://github.com/itsmecuya/Test-App/releases/download/v1.0.0/test-app.apk',
    githubReleaseUrl: 'https://github.com/itsmecuya/Test-App/releases/tag/v1.0.0',
    documentationSlug: 'test-app',
    supportStatus: 'active',
    versionHistory: [],
    ...overrides,
  };
}

function makeRegistry(entries: ProductRegistryConfig['products']): ProductRegistryConfig {
  return {
    schemaVersion: '1.0.0',
    hubRepository: 'itsmecuya/itsme-cuya-developer-hub',
    allowedOwners: ['itsmecuya'],
    products: entries,
  };
}

test('markdownSanitizer strips XSS scripts, iframes, and javascript: links while preserving clean blocks and tables', () => {
  const dirtyMd = `# User Guide

Safe intro paragraph with [Official Link](https://github.com/itsmecuya/CUYAX) and [Evil Link](javascript:alert(1)).

<script>alert("xss")</script>
<iframe src="https://evil.example.com"></iframe>
<sub>RELEASE · BASELINE</sub>

- Supports 18 platforms
- <img src=x onerror=alert(1)>Safe caption

| Platform | Status |
| --- | --- |
| TikTok | Active |
| YouTube | Maintenance |
`;
  const parsed = sanitizeAndParseMarkdown(dirtyMd);
  const joined = parsed.paragraphs.join(' ') + ' ' + parsed.bullets.join(' ');
  assert.equal(joined.includes('<script>'), false);
  assert.equal(joined.includes('iframe'), false);
  assert.equal(joined.includes('javascript:'), false);
  assert.equal(joined.includes('onerror='), false);
  assert.equal(joined.includes('<sub>'), false);
  assert.ok(parsed.paragraphs.some((p) => p.includes('Official Link')));
  assert.equal(parsed.tables.length, 1);
  assert.deepEqual(parsed.tables[0].headers, ['Platform', 'Status']);
  assert.deepEqual(parsed.tables[0].rows[0], ['TikTok', 'Active']);
});

test('assetImporter sanitizes dangerous SVG tags and validates PNG/JPG magic bytes', () => {
  const dirtySvg =
    '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"><script>steal()</script><foreignObject>bad</foreignObject><circle r="10"/></svg>';
  const cleanSvg = sanitizeSvgContent(dirtySvg);
  assert.equal(cleanSvg.includes('<script'), false);
  assert.equal(cleanSvg.includes('<foreignObject'), false);
  assert.equal(cleanSvg.includes('onload='), false);
  assert.ok(cleanSvg.includes('<circle r="10"/>'));

  assert.equal(verifyImageMagicBytes(VALID_PNG_BYTES, '.png'), true);
  assert.equal(verifyImageMagicBytes(Buffer.from('<html>not a png</html>'), '.png'), false);
});

test('changelogImporter parses Keep-a-Changelog Markdown and deduplicates cleanly', () => {
  const md = `# Changelog

## [1.2.0] - 2026-12-12
### Added
- Added batch priority queue
### Fixed
- Fixed redirect timeout

## [1.1.0] - 2026-12-05
- Maintenance stability patch
`;
  const parsed = parseChangelogMarkdown('cuyax', md);
  assert.equal(parsed.length, 2);
  assert.equal(parsed[0].version, '1.2.0');
  assert.deepEqual(parsed[0].changes.Added, ['Added batch priority queue']);

  const merged = mergeAndDedupeChangelogEntries([
    parsed,
    [
      {
        id: 'cuyax-1.2.0',
        productId: 'cuyax',
        version: '1.2.0',
        date: '2026-12-12',
        summary: 'Duplicate v1.2.0 entry with richer breakdown',
        changes: {
          Added: ['Added batch priority queue'],
          Fixed: ['Fixed redirect timeout'],
          Security: ['Added SHA-256 verification'],
        },
      },
    ],
  ]);
  assert.equal(merged.length, 2);
  const v120 = merged.find((e) => e.version === '1.2.0')!;
  assert.ok(v120.changes.Added?.includes('Added batch priority queue'));
  assert.ok(v120.changes.Security?.includes('Added SHA-256 verification'));
});

test('isNewerOrEqualRelease prevents stale version or versionCode downgrades', () => {
  assert.equal(
    isNewerOrEqualRelease(
      { version: '1.0.0', versionCode: 2 },
      { version: '1.0.0', versionCode: 35 }
    ),
    false
  );
  assert.equal(
    isNewerOrEqualRelease(
      { version: '0.9.9', versionCode: null },
      { version: '1.0.0', versionCode: null }
    ),
    false
  );
  assert.equal(
    isNewerOrEqualRelease(
      { version: '1.1.0', versionCode: 36 },
      { version: '1.0.0', versionCode: 35 }
    ),
    true
  );
});

test('runCatalogSync imports manifest, sanitized assets, docs, changelog, release bump, and stays idempotent', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'hub-sync-test-'));
  try {
    const commitSha = 'abcdef1234567890abcdef1234567890abcdef12';
    const manifestPayload = {
      schemaVersion: '1.0.0',
      productId: 'test-app',
      name: 'Test App Pro Sync',
      slug: 'test-app',
      tagline: 'Synchronized Android utility tagline updated from upstream manifest.',
      description:
        'Updated description pushed from upstream repo manifest with synchronized docs, local PNG/SVG assets, and release v1.1.0.',
      repository: 'itsmecuya/Test-App',
      category: 'Android Utility',
      platform: 'Android',
      lifecycleStage: 'stable',
      status: 'released',
      featured: true,
      sortOrder: 10,
      logo: { path: 'assets/logo.svg', variant: 'square', monogram: 'TA' },
      screenshots: [{ id: 'home', path: 'assets/home.png', alt: 'Home view', aspectRatio: '9:16' }],
      documentation: { faq: 'docs/FAQ.md' },
      features: ['Sync Engine Tested'],
    };

    const mockFetch: typeof fetch = async (input) => {
      const url = String(input);
      if (url.includes('/commits/main')) {
        return new Response(JSON.stringify({ sha: commitSha }), { status: 200 });
      }
      if (url.includes('/git/trees/')) {
        return new Response(
          JSON.stringify({
            tree: [
              { path: 'developer-hub/product.json', type: 'blob', sha: '1' },
              { path: 'docs/FAQ.md', type: 'blob', sha: '2' },
              { path: 'CHANGELOG.md', type: 'blob', sha: '3' },
            ],
          }),
          { status: 200 }
        );
      }
      if (url.includes('developer-hub/product.json')) {
        return new Response(JSON.stringify(manifestPayload), { status: 200 });
      }
      if (url.includes('assets/logo.svg')) {
        return new Response(
          '<svg xmlns="http://www.w3.org/2000/svg" onload="evil()"><script>bad()</script><rect width="10" height="10"/></svg>',
          { status: 200 }
        );
      }
      if (url.includes('assets/home.png')) {
        return new Response(VALID_PNG_BYTES, { status: 200 });
      }
      if (url.includes('docs/FAQ.md')) {
        return new Response('# FAQ\n\nSafe FAQ paragraph.\n\n- Works offline\n', { status: 200 });
      }
      if (url.includes('CHANGELOG.md')) {
        return new Response('## [1.1.0] - 2026-12-12\n### Added\n- Repo changelog item\n', {
          status: 200,
        });
      }
      if (url.includes('/releases?per_page=15')) {
        return new Response(
          JSON.stringify([
            {
              tag_name: 'v1.1.0',
              name: 'Test App v1.1.0 (Build 11)',
              published_at: '2026-12-12T08:00:00Z',
              html_url: 'https://github.com/itsmecuya/Test-App/releases/tag/v1.1.0',
              prerelease: false,
              draft: false,
              body: '<h3>Added</h3><ul><li>Synced release asset</li></ul>',
              assets: [
                {
                  name: 'TestApp-v1.1.0.apk',
                  size: 4500000,
                  digest: 'sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
                  content_type: 'application/vnd.android.package-archive',
                  browser_download_url:
                    'https://github.com/itsmecuya/Test-App/releases/download/v1.1.0/TestApp-v1.1.0.apk',
                },
              ],
            },
          ]),
          { status: 200 }
        );
      }
      return new Response('Not found', { status: 404 });
    };

    const baseline = makeBaseProduct();
    const registry = makeRegistry([
      {
        productId: 'test-app',
        name: 'Test App',
        slug: 'test-app',
        visibility: 'public',
        repository: 'itsmecuya/Test-App',
        manifestPath: 'developer-hub/product.json',
        defaultBranch: 'main',
        syncEnabled: true,
        sortOrder: 10,
      },
    ]);

    const firstRun = await runCatalogSync({
      rootDir: tmpDir,
      registry,
      baselineProducts: [baseline],
      baselineDocs: [],
      baselineChangelog: [],
      baselineUpdates: [],
      fetchFn: mockFetch,
      now: new Date('2026-12-12T09:00:00Z'),
    });

    assert.equal(firstRun.catalogErrors.length, 0);
    assert.ok(firstRun.changedFiles.includes('src/generated/productCatalog.ts'));
    assert.ok(firstRun.changedFiles.includes('public/sitemap.xml'));
    const syncedProduct = firstRun.products[0];
    assert.equal(syncedProduct.name, 'Test App Pro Sync');
    assert.equal(syncedProduct.version, '1.1.0');
    assert.equal(syncedProduct.versionCode, 11);
    assert.equal(syncedProduct.releasePublishedAt, '2026-12-12T08:00:00Z');
    assert.equal(syncedProduct.releaseDate, '2026-12-12');
    assert.equal(firstRun.updatePosts[0]?.relatedProductId, 'test-app');
    assert.equal(syncedProduct.logo.assetUrl, '/assets/products/test-app/logo.svg');
    assert.equal(syncedProduct.screenshots[0].src, '/assets/products/test-app/screenshot-1-home.png');

    // Verify downloaded local SVG was sanitized
    const savedSvg = await fs.readFile(
      path.join(tmpDir, 'public/assets/products/test-app/logo.svg'),
      'utf8'
    );
    assert.equal(savedSvg.includes('<script'), false);
    assert.equal(savedSvg.includes('onload='), false);

    // Verify FAQ doc imported cleanly
    const faqSection = firstRun.documentationByProduct[0].sections.find((s) => s.key === 'faq');
    assert.ok(faqSection?.content.some((p) => p.includes('Safe FAQ paragraph')));
    assert.ok(firstRun.sitemapXml.includes('/products/test-app'));

    // Second run with identical upstream state -> idempotent (0 file rewrites)
    const secondRun = await runCatalogSync({
      rootDir: tmpDir,
      registry,
      baselineProducts: [baseline],
      baselineDocs: [],
      baselineChangelog: [],
      baselineUpdates: [],
      previousProducts: firstRun.products,
      previousDocs: firstRun.documentationByProduct,
      previousChangelog: firstRun.changelogEntries,
      fetchFn: mockFetch,
      now: new Date('2026-12-12T09:05:00Z'),
    });
    assert.equal(secondRun.changedFiles.length, 0);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('runCatalogSync isolates failing/rate-limited repos and preserves healthy products + deterministic sort', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'hub-sync-fault-'));
  try {
    const healthyBase = makeBaseProduct({
      id: 'healthy-app',
      name: 'Healthy App',
      slug: 'healthy-app',
      githubRepo: 'itsmecuya/Healthy-App',
      sortOrder: 20,
    });
    const brokenBase = makeBaseProduct({
      id: 'broken-app',
      name: 'Broken App',
      slug: 'broken-app',
      githubRepo: 'itsmecuya/Broken-App',
      sortOrder: 10,
      version: '1.0.0',
    });

    const registry = makeRegistry([
      {
        productId: 'broken-app',
        name: 'Broken App',
        slug: 'broken-app',
        visibility: 'public',
        repository: 'itsmecuya/Broken-App',
        manifestPath: 'developer-hub/product.json',
        defaultBranch: 'main',
        syncEnabled: true,
        sortOrder: 10,
      },
      {
        productId: 'healthy-app',
        name: 'Healthy App',
        slug: 'healthy-app',
        visibility: 'public',
        repository: 'itsmecuya/Healthy-App',
        manifestPath: 'developer-hub/product.json',
        defaultBranch: 'main',
        syncEnabled: true,
        sortOrder: 20,
      },
    ]);

    const faultFetch: typeof fetch = async (input) => {
      const url = String(input);
      if (url.includes('Broken-App')) {
        return new Response(JSON.stringify({ message: 'API rate limit exceeded' }), { status: 403 });
      }
      if (url.includes('/commits/main')) {
        return new Response(
          JSON.stringify({ sha: '1111111111111111111111111111111111111111' }),
          { status: 200 }
        );
      }
      if (url.includes('/git/trees/')) {
        return new Response(JSON.stringify({ tree: [] }), { status: 200 });
      }
      if (url.includes('/releases?per_page=15')) {
        return new Response(
          JSON.stringify([
            {
              tag_name: 'v1.0.0',
              name: 'v1.0.0',
              published_at: '2026-12-10T00:00:00Z',
              html_url: 'https://github.com/itsmecuya/Healthy-App/releases/tag/v1.0.0',
              prerelease: false,
              draft: false,
              body: 'Healthy release',
              assets: [
                {
                  name: 'Healthy-v1.0.0.1.apk',
                  size: 1200000,
                  digest: 'sha256:cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc',
                  content_type: 'application/vnd.android.package-archive',
                  browser_download_url:
                    'https://github.com/itsmecuya/Healthy-App/releases/download/v1.0.0/Healthy-v1.0.0.1.apk',
                },
              ],
            },
          ]),
          { status: 200 }
        );
      }
      return new Response('Not Found', { status: 404 });
    };

    const prevDocs: ProductDocumentation[] = [];
    const prevChangelog: ChangelogEntry[] = [];

    const result = await runCatalogSync({
      rootDir: tmpDir,
      registry,
      baselineProducts: [brokenBase, healthyBase],
      baselineDocs: prevDocs,
      baselineChangelog: prevChangelog,
      baselineUpdates: [],
      fetchFn: faultFetch,
      now: new Date('2026-12-12T10:00:00Z'),
    });

    assert.equal(result.syncStatus.overallStatus, 'partial');
    assert.equal(result.syncStatus.totals.failedProducts, 1);
    const brokenRecord = result.syncStatus.products.find((p) => p.productId === 'broken-app')!;
    assert.equal(brokenRecord.syncOutcome, 'failed-preserved-baseline');

    const sorted = sortCatalogProducts(result.products);
    assert.equal(sorted[0].id, 'broken-app');
    assert.equal(sorted[0].version, '1.0.0');
    assert.equal(sorted[1].id, 'healthy-app');
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});
