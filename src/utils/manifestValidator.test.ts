import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type { ProductRegistryConfig } from '../types/manifest';
import { canDownloadProduct } from './catalog';
import {
  isAllowedPublicHttpsUrl,
  isSafeRelativeRepoPath,
  isValidAssetReference,
  validateAndNormalizeManifest,
  validateManifestCollection,
  validateRegisteredRepository,
} from './manifestValidator';

const TEST_REGISTRY: ProductRegistryConfig = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'registry/products.json'), 'utf8')
);

function makeValidManifest(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    schemaVersion: '1.0.0',
    productId: 'sample-app',
    name: 'Sample App',
    slug: 'sample-app',
    tagline: 'Clean sample Android utility synchronized from upstream manifest.',
    description:
      'Sample App is a fully validated local-first Android utility used to test manifest normalization and schema boundaries.',
    repository: 'itsmecuya/Sample-App',
    category: 'Android Utility',
    platform: 'Android',
    lifecycleStage: 'stable',
    status: 'released',
    featured: false,
    sortOrder: 50,
    logo: {
      path: 'developer-hub/logo.png',
      monogram: 'SA',
      variant: 'square',
    },
    screenshots: [
      {
        id: 'home',
        path: 'developer-hub/screenshots/home.png',
        alt: 'Sample App home screen',
        aspectRatio: '9:16',
      },
    ],
    features: ['Fast local queue', 'Verified checksums'],
    version: '1.2.0',
    versionCode: 12,
    downloadUrl: 'https://github.com/itsmecuya/Sample-App/releases/download/v1.2.0/sample.apk',
    latestReleaseUrl: 'https://github.com/itsmecuya/Sample-App/releases/tag/v1.2.0',
    sha256: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    ...overrides,
  };
}

test('validateAndNormalizeManifest accepts valid canonical v1 manifest', () => {
  const res = validateAndNormalizeManifest(makeValidManifest(), {
    expectedRepo: 'itsmecuya/Sample-App',
  });
  assert.equal(res.valid, true);
  assert.equal(res.errors.length, 0);
  assert.ok(res.normalized);
  assert.equal(res.normalized.productId, 'sample-app');
  assert.equal(res.normalized.status, 'released');
  assert.equal(res.normalized.version, '1.2.0');
  assert.equal(res.normalized.versionCode, 12);
  assert.equal(res.normalized.logo.monogram, 'SA');
});

test('validateAndNormalizeManifest accepts legacy CUYAX manifest format and normalizes fields', () => {
  const legacyCuyax = {
    id: 'cuyax',
    name: 'CUYAX — Android Multi-Platform Media Downloader',
    shortName: 'CUYAX',
    slug: 'cuyax',
    tagline: 'Local-first Android media downloader across 18 platforms.',
    description:
      'CUYAX (com.cuyax.app) is a GPL-3.0-or-later Android media downloader developed by Surya Alfarizky.',
    category: 'Media Utility',
    platform: 'Android',
    lifecycleStage: 'stable',
    status: 'released',
    featured: true,
    brand: {
      logo: 'assets/logo/cuyax-logo.svg',
      palette: ['#0B0B10', '#13141C', '#FF4FA3'],
    },
    gallery: [
      {
        id: 'home',
        path: 'docs/screenshots/home.png',
        alt: 'Home screenshot',
      },
    ],
    platforms: ['TikTok', 'Instagram'],
    releaseCandidate: {
      githubRepo: 'itsmecuya/CUYAX',
    },
  };

  const res = validateAndNormalizeManifest(legacyCuyax, {
    expectedRepo: 'itsmecuya/CUYAX',
  });
  assert.equal(res.valid, true);
  assert.ok(res.normalized);
  assert.equal(res.normalized.name, 'CUYAX');
  assert.equal(res.normalized.accentColor, '#FF4FA3');
  assert.deepEqual(res.normalized.supportedPlatforms, ['TikTok', 'Instagram']);
  assert.equal(res.normalized.screenshots.length, 1);
});

test('validateAndNormalizeManifest rejects missing required fields, bad versions, and mismatched repo', () => {
  const missingRes = validateAndNormalizeManifest({});
  assert.equal(missingRes.valid, false);
  assert.ok(missingRes.errors.some((e) => e.includes('schemaVersion')));
  assert.ok(missingRes.errors.some((e) => e.includes('productId')));

  const badVerRes = validateAndNormalizeManifest(
    makeValidManifest({ schemaVersion: '2.0.0', accentColor: 'purple' }),
    { expectedRepo: 'itsmecuya/Other-Repo' }
  );
  assert.equal(badVerRes.valid, false);
  assert.ok(badVerRes.errors.some((e) => e.includes('Unsupported schemaVersion')));
  assert.ok(badVerRes.errors.some((e) => e.includes('accentColor')));
  assert.ok(badVerRes.errors.some((e) => e.includes('does not match registered repository')));
});

test('validateAndNormalizeManifest strictly blocks downloadUrl and releaseUrl on in_development products', () => {
  const blockedRes = validateAndNormalizeManifest(
    makeValidManifest({
      status: 'in_development',
      lifecycleStage: 'development',
    })
  );
  assert.equal(blockedRes.valid, false);
  assert.ok(blockedRes.errors.some((e) => e.includes('In-development product cannot publish downloadUrl')));
  assert.ok(blockedRes.errors.some((e) => e.includes('latestReleaseUrl')));

  const validInDev = validateAndNormalizeManifest(
    makeValidManifest({
      status: 'in_development',
      lifecycleStage: 'development',
      downloadUrl: undefined,
      latestReleaseUrl: undefined,
      sha256: undefined,
    })
  );
  assert.equal(validInDev.valid, true);
  assert.equal(validInDev.normalized?.downloadUrl, null);
  assert.equal(
    canDownloadProduct({
      id: 'sample-app',
      name: 'Sample App',
      slug: 'sample-app',
      tagline: 'test',
      description: 'test',
      status: 'in_development',
      platform: 'Android',
      category: 'Utility',
      featured: false,
      recentlyUpdated: false,
      logo: { assetUrl: null, monogram: 'SA', recommendedPath: '' },
      features: [],
      screenshots: [],
      version: null,
      versionCode: null,
      apkSize: null,
      architecture: null,
      minAndroidVersion: null,
      packageName: null,
      sha256Checksum: null,
      updatedAt: null,
      releaseDate: null,
      releaseNotes: null,
      repositoryUrl: null,
      downloadUrl: 'https://github.com/itsmecuya/Sample-App/releases/download/v1.0.0/evil.apk',
      githubReleaseUrl: null,
      documentationSlug: 'sample-app',
      supportStatus: 'internal-only',
      versionHistory: [],
    }),
    false
  );
});

test('security validators block path traversal, javascript:, http:, private IPs, and invalid hashes', () => {
  assert.equal(isSafeRelativeRepoPath('../secrets.txt'), false);
  assert.equal(isSafeRelativeRepoPath('docs/%2e%2e/secret.md'), false);
  assert.equal(isSafeRelativeRepoPath('/etc/passwd'), false);
  assert.equal(isSafeRelativeRepoPath('docs\\evil.md'), false);
  assert.equal(isSafeRelativeRepoPath('docs/USER_GUIDE.md'), true);

  assert.equal(isAllowedPublicHttpsUrl('http://github.com/itsmecuya/CUYAX'), false);
  assert.equal(isAllowedPublicHttpsUrl('javascript:alert(1)'), false);
  assert.equal(isAllowedPublicHttpsUrl('https://127.0.0.1/payload.png'), false);
  assert.equal(isAllowedPublicHttpsUrl('https://192.168.1.10/payload.png'), false);
  assert.equal(isAllowedPublicHttpsUrl('https://github.com/itsmecuya/CUYAX'), true);

  assert.equal(isValidAssetReference('https://evil.example.com/logo.png').valid, false);
  assert.equal(isValidAssetReference('docs/readme.exe').valid, false);
  assert.equal(isValidAssetReference('assets/logo.svg').valid, true);

  const invalidSecurityManifest = validateAndNormalizeManifest(
    makeValidManifest({
      website: 'http://insecure.example.com',
      downloadUrl: 'https://evil-mirror.example.com/app.apk',
      sha256: 'not-a-sha256',
      signingCertSha256: '1234',
      documentation: {
        faq: '../../etc/passwd',
      },
    })
  );
  assert.equal(invalidSecurityManifest.valid, false);
  assert.ok(invalidSecurityManifest.errors.some((e) => e.includes('Invalid website URL')));
  assert.ok(invalidSecurityManifest.errors.some((e) => e.includes('Invalid download URL')));
  assert.ok(invalidSecurityManifest.errors.some((e) => e.includes('Invalid sha256')));
  assert.ok(invalidSecurityManifest.errors.some((e) => e.includes('signingCertificateFingerprint')));
  assert.ok(invalidSecurityManifest.errors.some((e) => e.includes('Unsafe documentation path')));
});

test('validateRegisteredRepository rejects unauthorized owners like itsmeecuya or itsme-cuya', () => {
  assert.equal(validateRegisteredRepository('itsmecuya/CUYAX', TEST_REGISTRY).allowed, true);
  assert.equal(validateRegisteredRepository('itsmeecuya/CUYAX', TEST_REGISTRY).allowed, false);
  assert.equal(validateRegisteredRepository('itsme-cuya/CUYAX', TEST_REGISTRY).allowed, false);
  assert.equal(validateRegisteredRepository('itsmecuya/Unregistered-Repo', TEST_REGISTRY).allowed, false);
});

test('validateManifestCollection detects duplicate productId, slug, and repository', () => {
  const m1 = validateAndNormalizeManifest(makeValidManifest())!.normalized!;
  const m2 = validateAndNormalizeManifest(makeValidManifest())!.normalized!;
  const issues = validateManifestCollection([m1, m2]);
  assert.equal(issues.length, 3);
  assert.ok(issues.some((i) => i.includes('Duplicate productId')));
  assert.ok(issues.some((i) => i.includes('Duplicate slug')));
  assert.ok(issues.some((i) => i.includes('Duplicate repository')));
});
