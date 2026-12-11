import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { products } from '../data/products';
import { changelogEntries } from '../data/changelog';
import {
  applyReleaseSnapshotToProduct,
  buildChangelogFromReleases,
  buildDispatchPayloadFromRelease,
  extractVersionCodeFromApkName,
  formatByteSize,
  formatIsoDateOnly,
  GITHUB_RELEASE_CACHE_TTL_MS,
  HUB_DISPATCH_EVENT_TYPE,
  HUB_DISPATCH_TARGET_REPO,
  normalizeSha256Digest,
  normalizeVersionTag,
  parseReleaseNotesBody,
  resetInFlightSyncForTests,
  selectApkAsset,
  selectChecksumAsset,
  syncProductReleases,
  validateAndParseGitHubRelease,
  validateDispatchPayload,
  type GitHubReleaseAsset,
  type GitHubReleasePayload,
} from './githubReleases';
import { createProductRegistration, isValidHttpsUrl } from './catalog';

function installMemoryStorage(): void {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    get length() {
      return store.size;
    },
  };

  Object.defineProperty(globalThis, 'window', {
    value: { localStorage: mockStorage },
    configurable: true,
    writable: true,
  });
}

function makeCoreReleasePayload(overrides?: Partial<GitHubReleasePayload>): GitHubReleasePayload {
  return {
    tag_name: 'v1.0.0',
    name: 'v1.0.0',
    published_at: '2026-12-10T19:14:13Z',
    html_url: 'https://github.com/itsmecuya/CUYARA-Core/releases/tag/v1.0.0',
    prerelease: false,
    draft: false,
    body: `# CUYARA Core v1.0.0\n\nFirst public release of CUYARA Core.\n\n## Highlights\n- Real-time Dashboard & runtime health monitor\n- WhatsApp Multi-Device QR & Pairing Code automation\n\n## Bug Fixes\n- Hardened pairing timeout recovery\n`,
    assets: [
      {
        name: 'CUYARA.Core.v1.0.0.1.apk.sha256',
        size: 92,
        content_type: 'application/octet-stream',
        browser_download_url:
          'https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/CUYARA.Core.v1.0.0.1.apk.sha256',
      },
      {
        name: 'CUYARA.Core.v1.0.0.1.apk',
        size: 166748827,
        digest: 'sha256:1ff0ab35c0bab62f3dee8804571e98d551ddbad6804bb6184f3f7c2baa002104',
        content_type: 'application/vnd.android.package-archive',
        browser_download_url:
          'https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/CUYARA.Core.v1.0.0.1.apk',
      },
    ],
    ...overrides,
  };
}

function makeLiteHtmlReleasePayload(overrides?: Partial<GitHubReleasePayload>): GitHubReleasePayload {
  return {
    tag_name: 'v1.1.0',
    name: 'CUYARA Lite v1.1.0',
    published_at: '2026-12-09T16:14:46Z',
    html_url: 'https://github.com/itsmecuya/CUYARA-Lite/releases/tag/v1.1.0',
    prerelease: false,
    draft: false,
    body: `<html><body><h3>Features</h3><ul><li>QR Pairing &amp; Pairing Code support</li><li>Multi-Bot isolation</li></ul><h3>Fixes</h3><ul><li>Resolved QR reconnect loop</li></ul><script>alert("xss")</script></body></html>`,
    assets: [
      {
        name: 'CUYARA.Lite.v1.1.0.7.apk',
        size: 166919341,
        digest: 'sha256:d269f8380201a6e6e4583741744e700676f8e37cd346fb1d102e000b5a2f36fa',
        content_type: 'application/vnd.android.package-archive',
        browser_download_url:
          'https://github.com/itsmecuya/CUYARA-Lite/releases/download/v1.1.0/CUYARA.Lite.v1.1.0.7.apk',
      },
      {
        name: 'CUYARA.Lite.v1.1.0.7.apk.sha256',
        size: 92,
        content_type: 'application/octet-stream',
        browser_download_url:
          'https://github.com/itsmecuya/CUYARA-Lite/releases/download/v1.1.0/CUYARA.Lite.v1.1.0.7.apk.sha256',
      },
    ],
    ...overrides,
  };
}

function makeCuyaxReleasePayload(overrides?: Partial<GitHubReleasePayload>): GitHubReleasePayload {
  return {
    tag_name: 'v1.0.0',
    name: 'CUYAX v1.0.0 (Build 35)',
    published_at: '2026-12-11T09:18:23Z',
    html_url: 'https://github.com/itsmecuya/CUYAX/releases/tag/v1.0.0',
    prerelease: false,
    draft: false,
    body: '<h3>Core Features</h3><ul><li>18 Supported Platforms</li><li>Persistent Download Queue</li><li>Privacy Lock</li></ul><p>Version Code: 35</p>',
    assets: [
      {
        name: 'CUYAX-v1.0.0.apk',
        size: 3595337,
        digest: 'sha256:853e6b702e72557e73872f29c332bbef14c467cf7f6d8caf46771902b440c087',
        content_type: 'application/vnd.android.package-archive',
        browser_download_url: 'https://github.com/itsmecuya/CUYAX/releases/download/v1.0.0/CUYAX-v1.0.0.apk',
      },
      {
        name: 'SHA256SUMS.txt',
        size: 600,
        content_type: 'text/plain',
        browser_download_url: 'https://github.com/itsmecuya/CUYAX/releases/download/v1.0.0/SHA256SUMS.txt',
      },
    ],
    ...overrides,
  };
}

test('format helpers normalize versions, byte sizes, dates, digests, and versionCode', () => {
  assert.equal(normalizeVersionTag('v1.0.0'), '1.0.0');
  assert.equal(normalizeVersionTag('V2.3.4'), '2.3.4');
  assert.equal(formatByteSize(166748827), '159.0 MB');
  assert.equal(formatByteSize(166919341), '159.2 MB');
  assert.equal(formatIsoDateOnly('2026-12-10T19:14:13Z'), '2026-12-10');
  assert.equal(
    normalizeSha256Digest('sha256:1FF0AB35C0BAB62F3DEE8804571E98D551DDBAD6804BB6184F3F7C2BAA002104'),
    '1ff0ab35c0bab62f3dee8804571e98d551ddbad6804bb6184f3f7c2baa002104'
  );
  assert.equal(normalizeSha256Digest('sha256:invalid'), null);
  assert.equal(extractVersionCodeFromApkName('CUYARA.Core.v1.0.0.1.apk', '1.0.0'), 1);
  assert.equal(extractVersionCodeFromApkName('CUYARA.Lite.v1.1.0.7.apk', '1.1.0'), 7);
});

test('selectApkAsset selects .apk regardless of array index and rejects unsafe URLs or non-APK types', () => {
  const assets: GitHubReleaseAsset[] = [
    {
      name: 'release-notes.txt',
      size: 1200,
      content_type: 'text/plain',
      browser_download_url: 'https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/release-notes.txt',
    },
    {
      name: 'CUYARA.Core.v1.0.0.1.apk.sha256',
      size: 92,
      content_type: 'application/octet-stream',
      browser_download_url: 'https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/CUYARA.Core.v1.0.0.1.apk.sha256',
    },
    {
      name: 'insecure.apk',
      size: 500000,
      content_type: 'application/vnd.android.package-archive',
      browser_download_url: 'http://github.com/insecure.apk',
    },
    {
      name: 'CUYARA.Core.v1.0.0.1.apk',
      size: 166748827,
      content_type: 'application/vnd.android.package-archive',
      browser_download_url: 'https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/CUYARA.Core.v1.0.0.1.apk',
    },
  ];

  const selected = selectApkAsset(assets);
  assert.equal(selected?.name, 'CUYARA.Core.v1.0.0.1.apk');
  assert.equal(isValidHttpsUrl(selected?.browser_download_url), true);

  const checksum = selectChecksumAsset(assets, selected!.name);
  assert.equal(checksum?.name, 'CUYARA.Core.v1.0.0.1.apk.sha256');
});

test('validateAndParseGitHubRelease parses CUYARA Core and CUYARA Lite releases accurately', () => {
  const coreParsed = validateAndParseGitHubRelease('itsmecuya/CUYARA-Core', makeCoreReleasePayload());
  assert.equal(coreParsed.valid, true);
  if (coreParsed.valid) {
    assert.equal(coreParsed.snapshot.version, '1.0.0');
    assert.equal(coreParsed.snapshot.versionCode, 1);
    assert.equal(coreParsed.snapshot.apkSizeFormatted, '159.0 MB');
    assert.equal(coreParsed.snapshot.publishedDate, '2026-12-10');
    assert.ok(coreParsed.snapshot.changelogChanges.Added?.length);
    assert.ok(coreParsed.snapshot.changelogChanges.Fixed?.length);
  }

  const liteParsed = validateAndParseGitHubRelease('itsmecuya/CUYARA-Lite', makeLiteHtmlReleasePayload());
  assert.equal(liteParsed.valid, true);
  if (liteParsed.valid) {
    assert.equal(liteParsed.snapshot.version, '1.1.0');
    assert.equal(liteParsed.snapshot.versionCode, 7);
    assert.equal(liteParsed.snapshot.apkSizeFormatted, '159.2 MB');
    assert.ok(!liteParsed.snapshot.summary.includes('<script>'));
    assert.ok(!liteParsed.snapshot.summary.includes('<html>'));
    assert.ok(liteParsed.snapshot.changelogChanges.Added?.includes('QR Pairing & Pairing Code support'));
    assert.ok(liteParsed.snapshot.changelogChanges.Fixed?.includes('Resolved QR reconnect loop'));
  }
});

test('validateAndParseGitHubRelease parses CUYAX Build 35 from release metadata when APK filename omits versionCode', () => {
  const parsed = validateAndParseGitHubRelease('itsmecuya/CUYAX', makeCuyaxReleasePayload());
  assert.equal(parsed.valid, true);
  if (!parsed.valid) return;
  assert.equal(parsed.snapshot.version, '1.0.0');
  assert.equal(parsed.snapshot.versionCode, 35);
  assert.equal(parsed.snapshot.apkName, 'CUYAX-v1.0.0.apk');
  assert.equal(parsed.snapshot.apkSizeBytes, 3595337);
  assert.equal(
    parsed.snapshot.checksumUrl,
    'https://github.com/itsmecuya/CUYAX/releases/download/v1.0.0/SHA256SUMS.txt'
  );
  assert.equal(
    parsed.snapshot.sha256Checksum,
    '853e6b702e72557e73872f29c332bbef14c467cf7f6d8caf46771902b440c087'
  );
});

test('validateAndParseGitHubRelease rejects draft, prerelease, missing APK, and non-HTTPS payloads', () => {
  assert.equal(
    validateAndParseGitHubRelease('itsmecuya/CUYARA-Core', makeCoreReleasePayload({ draft: true })).valid,
    false
  );
  assert.equal(
    validateAndParseGitHubRelease('itsmecuya/CUYARA-Core', makeCoreReleasePayload({ prerelease: true })).valid,
    false
  );
  assert.equal(
    validateAndParseGitHubRelease(
      'itsmecuya/CUYARA-Core',
      makeCoreReleasePayload({ html_url: 'http://github.com/unsafe' })
    ).valid,
    false
  );
  assert.equal(
    validateAndParseGitHubRelease('itsmecuya/CUYARA-Core', makeCoreReleasePayload({ assets: [] })).valid,
    false
  );
});

test('parseReleaseNotesBody strips unsafe tags, emojis, and update-guide sections while preserving clean changelog sections', () => {
  const { summary, changes } = parseReleaseNotesBody(
    `<html><body><p>🚀 Stable Android update delivering local runtime isolation.</p><h3>🛡️ Security</h3><ul><li>🔐 Signed APK verification</li></ul><h3>🔄 10 — UPDATE GUIDE</h3><ol><li>Do not uninstall</li></ol><script>evil()</script></body></html>`
  );
  assert.equal(summary.includes('Stable Android update delivering local runtime isolation.'), true);
  assert.equal(summary.includes('🚀'), false);
  assert.equal(summary.includes('evil()'), false);
  assert.deepEqual(changes.Security, ['Signed APK verification']);
  assert.equal(changes.Changed, undefined);

  const mdOnlyBullets = parseReleaseNotesBody(
    `# 🚀 CUYARA Core v1.0.0\n\n💎 **Control. Connect. Automate.**\n\n### ✨ Main Features\n- 📱 Real-time Dashboard\n- 🤖 WhatsApp QR & Pairing Code\n`
  );
  assert.equal(mdOnlyBullets.summary.includes('💎'), false);
  assert.equal(mdOnlyBullets.summary.includes('Real-time Dashboard'), true);
  assert.deepEqual(mdOnlyBullets.changes.Added, ['Real-time Dashboard', 'WhatsApp QR & Pairing Code']);
});

test('applyReleaseSnapshotToProduct updates released apps and NEVER unlocks in_development projects', () => {
  const parsed = validateAndParseGitHubRelease(
    'itsmecuya/CUYARA-Core',
    makeCoreReleasePayload({
      tag_name: 'v1.2.0',
      published_at: '2027-01-15T10:00:00Z',
      assets: [
        {
          name: 'CUYARA.Core.v1.2.0.5.apk',
          size: 170000000,
          digest: 'sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
          content_type: 'application/vnd.android.package-archive',
          browser_download_url:
            'https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.2.0/CUYARA.Core.v1.2.0.5.apk',
        },
      ],
    })
  );
  assert.equal(parsed.valid, true);
  if (!parsed.valid) return;

  const core = products.find((p) => p.id === 'cuyara-core')!;
  const updatedCore = applyReleaseSnapshotToProduct(core, parsed.snapshot, 'github-live');
  assert.equal(updatedCore.version, '1.2.0');
  assert.equal(updatedCore.versionCode, 5);
  assert.equal(updatedCore.releaseSync?.source, 'github-live');
  assert.equal(updatedCore.versionHistory[0].version, '1.2.0');

  const cuyaraPro = products.find((p) => p.id === 'cuyara-pro')!;
  const untouchedPro = applyReleaseSnapshotToProduct(cuyaraPro, parsed.snapshot, 'github-live');
  assert.equal(untouchedPro.status, 'in_development');
  assert.equal(untouchedPro.downloadUrl, null);
  assert.equal(untouchedPro.version, null);
});

test('buildChangelogFromReleases merges live release notes cleanly without duplicate entries', () => {
  const coreParsed = validateAndParseGitHubRelease(
    'itsmecuya/CUYARA-Core',
    makeCoreReleasePayload({ tag_name: 'v1.0.0' })
  );
  assert.equal(coreParsed.valid, true);
  if (!coreParsed.valid) return;

  const cuyaxParsed = validateAndParseGitHubRelease('itsmecuya/CUYAX', makeCuyaxReleasePayload());
  assert.equal(cuyaxParsed.valid, true);
  if (!cuyaxParsed.valid) return;

  const merged = buildChangelogFromReleases(
    products,
    {
      'itsmecuya/CUYARA-Core': coreParsed.snapshot,
      'itsmecuya/CUYAX': cuyaxParsed.snapshot,
    },
    changelogEntries
  );

  const matchingCuyax100 = merged.filter((entry) => entry.productId === 'cuyax' && entry.version === '1.0.0');
  assert.equal(matchingCuyax100.length, 1);
  const matchingCore100 = merged.filter((e) => e.productId === 'cuyara-core' && e.version === '1.0.0');
  assert.equal(matchingCore100.length, 1);
  assert.ok(merged.some((e) => e.productId === 'cuyara-lite' && e.version === '1.1.0'));
});

test('syncProductReleases respects cache TTL, refreshes when expired, and falls back gracefully on rate limit', async () => {
  installMemoryStorage();
  resetInFlightSyncForTests();

  let fetchCalls = 0;
  const mockFetch: typeof fetch = async (input) => {
    fetchCalls += 1;
    const url = String(input);
    if (url.includes('CUYARA-Core')) {
      return new Response(JSON.stringify(makeCoreReleasePayload()), { status: 200 });
    }
    if (url.includes('CUYARA-Lite')) {
      return new Response(JSON.stringify(makeLiteHtmlReleasePayload()), { status: 200 });
    }
    return new Response(JSON.stringify(makeCuyaxReleasePayload()), { status: 200 });
  };

  const t0 = 1_700_000_000_000;
  const firstSync = await syncProductReleases(products, { nowMs: t0, fetchFn: mockFetch });
  assert.equal(fetchCalls, 3);
  assert.equal(firstSync.errorCount, 0);
  assert.equal(firstSync.usedCache, false);
  const syncedCuyax = firstSync.products.find((product) => product.id === 'cuyax')!;
  assert.equal(syncedCuyax.version, '1.0.0');
  assert.equal(syncedCuyax.versionCode, 35);
  assert.equal(syncedCuyax.releaseSync?.source, 'github-live');

  // Within 15-minute TTL -> 0 additional fetches
  const cachedSync = await syncProductReleases(products, {
    nowMs: t0 + 60_000,
    fetchFn: mockFetch,
  });
  assert.equal(fetchCalls, 3);
  assert.equal(cachedSync.usedCache, true);

  // Past TTL + API returns 403 rate limit -> falls back transparently to cached snapshot
  const rateLimitedFetch: typeof fetch = async () =>
    new Response(JSON.stringify({ message: 'API rate limit exceeded' }), { status: 403 });

  const fallbackSync = await syncProductReleases(products, {
    nowMs: t0 + GITHUB_RELEASE_CACHE_TTL_MS + 1000,
    fetchFn: rateLimitedFetch,
  });
  assert.equal(fallbackSync.rateLimited, true);
  assert.equal(fallbackSync.errorCount, 3);
  assert.equal(fallbackSync.usedCache, true);
  const coreAfterFallback = fallbackSync.products.find((p) => p.id === 'cuyara-core')!;
  assert.equal(coreAfterFallback.version, '1.0.0');
  assert.equal(coreAfterFallback.releaseSync?.stale, true);
  assert.equal(coreAfterFallback.releaseSync?.rateLimited, true);
});

test('buildDispatchPayloadFromRelease and validateDispatchPayload validate complete and incomplete payloads', () => {
  const validBuilt = buildDispatchPayloadFromRelease({
    product: 'CUYAX',
    repository: 'itsmecuya/CUYAX',
    tag: 'v1.0.0',
    releaseUrl: 'https://github.com/itsmecuya/CUYAX/releases/tag/v1.0.0',
  });
  assert.equal(validBuilt.ok, true);
  if (validBuilt.ok) {
    assert.equal(validBuilt.payload.event_type, HUB_DISPATCH_EVENT_TYPE);
    assert.equal(validBuilt.payload.client_payload.product, 'CUYAX');
    assert.equal(validBuilt.payload.client_payload.repository, 'itsmecuya/CUYAX');
    assert.equal(validBuilt.payload.client_payload.tag, 'v1.0.0');
  }

  const placeholderRejected = validateDispatchPayload({
    event_type: HUB_DISPATCH_EVENT_TYPE,
    client_payload: {
      product: 'REPLACE_WITH_PRODUCT_NAME',
      repository: 'itsmecuya/CUYAX',
      tag: 'v1.0.0',
      release_url: 'https://github.com/itsmecuya/CUYAX/releases/tag/v1.0.0',
    },
  });
  assert.equal(placeholderRejected.valid, false);
  assert.ok(placeholderRejected.issues.some((i) => i.includes('client_payload.product')));

  const incompleteRejected = validateDispatchPayload({
    event_type: HUB_DISPATCH_EVENT_TYPE,
    client_payload: {
      product: 'CUYAX',
      repository: 'not-a-valid-repo-slug',
      tag: '',
      release_url: 'http://github.com/insecure',
    },
  });
  assert.equal(incompleteRejected.valid, false);
  assert.equal(incompleteRejected.issues.length, 3);
});

test('syncProductReleases isolates failures in one product without breaking CUYARA Core or Lite', async () => {
  installMemoryStorage();
  resetInFlightSyncForTests();

  const thirdApp = createProductRegistration({
    id: 'cuyax-preview-sim',
    name: 'CUYAX Sim',
    tagline: 'Simulated third released app with failing release API.',
    description: 'Regression fixture verifying one broken repo does not corrupt Core or Lite.',
    status: 'released',
    category: 'Utility',
    monogram: 'CS',
    githubRepo: 'itsmecuya/CUYAX-Broken',
    downloadUrl: 'https://github.com/itsmecuya/CUYAX-Broken/releases/download/v0.1.0/cuyax.apk',
    githubReleaseUrl: 'https://github.com/itsmecuya/CUYAX-Broken/releases/tag/v0.1.0',
    version: '0.1.0',
    releaseDate: '2026-12-01',
  });

  const faultIsolationFetch: typeof fetch = async (input) => {
    const url = String(input);
    if (url.includes('CUYARA-Core')) {
      return new Response(JSON.stringify(makeCoreReleasePayload()), { status: 200 });
    }
    if (url.includes('CUYARA-Lite')) {
      // Missing .sha256 checksum asset and no digest should still parse cleanly without crashing
      return new Response(
        JSON.stringify(
          makeLiteHtmlReleasePayload({
            assets: [
              {
                name: 'CUYARA.Lite.v1.1.0.7.apk',
                size: 166919341,
                content_type: 'application/vnd.android.package-archive',
                browser_download_url:
                  'https://github.com/itsmecuya/CUYARA-Lite/releases/download/v1.1.0/CUYARA.Lite.v1.1.0.7.apk',
              },
            ],
          })
        ),
        { status: 200 }
      );
    }
    return new Response(JSON.stringify({ message: 'Not Found' }), { status: 404 });
  };

  const result = await syncProductReleases([...products.filter((product) => product.githubRepo !== 'itsmecuya/CUYAX'), thirdApp], {
    nowMs: 1_700_500_000_000,
    fetchFn: faultIsolationFetch,
  });

  assert.equal(result.errorCount, 1);
  const core = result.products.find((p) => p.id === 'cuyara-core')!;
  const lite = result.products.find((p) => p.id === 'cuyara-lite')!;
  const sim = result.products.find((p) => p.id === 'cuyax-preview-sim')!;

  assert.equal(core.version, '1.0.0');
  assert.equal(core.releaseSync?.source, 'github-live');
  assert.equal(lite.version, '1.1.0');
  assert.equal(lite.checksumUrl, products[1].checksumUrl);
  assert.equal(sim.version, '0.1.0');
  assert.equal(sim.releaseSync?.source, 'baseline');
  assert.equal(sim.releaseSync?.stale, true);
});

test('universal workflow template matches Developer Hub receiver workflow and safe YAML invariants', () => {
  const rootDir = process.cwd();
  const templatePath = path.join(rootDir, 'templates/github-workflows/notify-developer-hub.yml');
  const receiverPath = path.join(rootDir, '.github/workflows/release-sync-deploy.yml');

  const templateYaml = fs.readFileSync(templatePath, 'utf8');
  const receiverYaml = fs.readFileSync(receiverPath, 'utf8');

  // Ensure zero tab characters in YAML
  assert.equal(templateYaml.includes('\t'), false);
  assert.equal(receiverYaml.includes('\t'), false);

  // Ensure dual triggers (release published + push to main content paths) and draft/prerelease exclusion
  assert.match(templateYaml, /release:\s*\n\s*types:\s*\[published\]/);
  assert.match(templateYaml, /push:\s*\n\s*branches:\s*\[main\]/);
  assert.match(
    templateYaml,
    /github\.event\.release\.draft\s*==\s*false\s*&&\s*github\.event\.release\.prerelease\s*==\s*false/
  );

  // Ensure token secret is referenced safely and never printed
  assert.match(templateYaml, /\$\{\{\s*secrets\.DEVELOPER_HUB_DISPATCH_TOKEN\s*\}\}/);
  assert.equal(/(?:echo|printf)[^\n]*\$\{?DISPATCH_TOKEN\}?/.test(templateYaml), false);

  // Ensure target repo, event types, and client_payload keys align with Developer Hub receiver
  assert.ok(templateYaml.includes(HUB_DISPATCH_TARGET_REPO));
  assert.ok(templateYaml.includes(HUB_DISPATCH_EVENT_TYPE));
  assert.ok(templateYaml.includes('product-content-updated'));
  assert.ok(receiverYaml.includes(HUB_DISPATCH_EVENT_TYPE));
  assert.ok(receiverYaml.includes('product-content-updated'));
  assert.ok(templateYaml.includes('REPLACE_WITH_PRODUCT_NAME'));
  assert.ok(templateYaml.includes('client_payload:'));
  assert.ok(templateYaml.includes('release_url:'));
});

