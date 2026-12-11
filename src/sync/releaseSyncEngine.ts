import type { Product } from '../types/hub';
import { isAllowedReleaseHostUrl, isValidGitHubRepoSlug, isValidSha256Hex } from '../utils/catalog';
import {
  applyReleaseHistoryToProduct,
  applyReleaseSnapshotToProduct,
  type GitHubReleasePayload,
  type ParsedReleaseSnapshot,
  parseReleaseListPayloads,
  validateAndParseGitHubRelease,
} from '../utils/githubReleases';
import { fetchRawRepoText, fetchWithTimeoutAndRetry, type GitHubFetchOptions } from './githubClient';

export interface LatestJsonFeed {
  appId?: string;
  versionName?: string;
  versionCode?: number;
  tag?: string;
  apkUrl?: string;
  sha256?: string;
  signingCertSha256?: string;
  minSdk?: number;
  publishedAt?: string;
  releaseUrl?: string;
  releaseNotes?: string[];
}

export function compareSemverStrings(a: string | null | undefined, b: string | null | undefined): number {
  const cleanA = (a ?? '').replace(/^v/i, '').split(/[-+]/)[0];
  const cleanB = (b ?? '').replace(/^v/i, '').split(/[-+]/)[0];
  const partsA = cleanA.split('.').map((n) => Number.parseInt(n, 10) || 0);
  const partsB = cleanB.split('.').map((n) => Number.parseInt(n, 10) || 0);
  const len = Math.max(partsA.length, partsB.length, 3);
  for (let i = 0; i < len; i += 1) {
    const va = partsA[i] ?? 0;
    const vb = partsB[i] ?? 0;
    if (va > vb) return 1;
    if (va < vb) return -1;
  }
  return 0;
}

export function isNewerOrEqualRelease(
  candidate: { version: string; versionCode: number | null; releaseDate?: string | null },
  current: { version: string | null; versionCode: number | null; releaseDate?: string | null }
): boolean {
  if (!current.version) return true;
  if (candidate.versionCode && current.versionCode) {
    if (candidate.versionCode < current.versionCode) return false;
    if (candidate.versionCode > current.versionCode) return true;
  }
  const semverCmp = compareSemverStrings(candidate.version, current.version);
  if (semverCmp < 0) return false;
  if (semverCmp > 0) return true;
  if (candidate.releaseDate && current.releaseDate && candidate.releaseDate < current.releaseDate) {
    return false;
  }
  return true;
}

export function parseAggregateSha256Sums(
  rawText: string,
  targetFilename: string
): string | null {
  const lowerTarget = targetFilename.trim().toLowerCase();
  for (const line of rawText.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const match = trimmed.match(/^([a-fA-F0-9]{64})\s+\*?(.+)$/);
    if (!match) continue;
    const hash = match[1].toLowerCase();
    const filename = match[2].trim().toLowerCase();
    if (filename === lowerTarget || filename.endsWith(`/${lowerTarget}`)) {
      return hash;
    }
  }
  const single = rawText.trim().match(/^([a-fA-F0-9]{64})(?:\s|$)/);
  return single ? single[1].toLowerCase() : null;
}

export async function syncProductReleaseFromGitHubServer(params: {
  product: Product;
  repo: string;
  ref: string;
  expectedSigningCertSha256?: string | null;
  fetchOptions?: GitHubFetchOptions;
}): Promise<{
  product: Product;
  latestSnapshot: ParsedReleaseSnapshot | null;
  historySnapshots: ParsedReleaseSnapshot[];
  latestFeed: LatestJsonFeed | null;
  warnings: string[];
  error: string | null;
}> {
  const { product, repo, ref, expectedSigningCertSha256, fetchOptions } = params;
  const warnings: string[] = [];

  if (product.status !== 'released' || !isValidGitHubRepoSlug(repo)) {
    return {
      product,
      latestSnapshot: null,
      historySnapshots: [],
      latestFeed: null,
      warnings,
      error: null,
    };
  }

  const [releasesRes, latestJsonRes] = await Promise.all([
    fetchWithTimeoutAndRetry(
      `https://api.github.com/repos/${repo}/releases?per_page=15`,
      {
        ...fetchOptions,
        headers: { Accept: 'application/vnd.github+json' },
      }
    ),
    fetchRawRepoText(repo, ref, 'latest.json', fetchOptions),
  ]);

  let latestFeed: LatestJsonFeed | null = null;
  if (latestJsonRes.ok && latestJsonRes.text) {
    try {
      latestFeed = JSON.parse(latestJsonRes.text) as LatestJsonFeed;
    } catch {
      warnings.push(`${repo}/latest.json is not valid JSON.`);
    }
  }

  if (!releasesRes.ok) {
    return {
      product,
      latestSnapshot: null,
      historySnapshots: [],
      latestFeed,
      warnings,
      error: `GitHub Releases API returned HTTP ${releasesRes.status} for ${repo}.`,
    };
  }

  const payloads = (await releasesRes.json()) as GitHubReleasePayload[];
  const parsedList = parseReleaseListPayloads(repo, Array.isArray(payloads) ? payloads : []);

  if (parsedList.stable.length === 0) {
    const latestRes = await fetchWithTimeoutAndRetry(
      `https://api.github.com/repos/${repo}/releases/latest`,
      { ...fetchOptions, headers: { Accept: 'application/vnd.github+json' } }
    );
    if (!latestRes.ok) {
      return {
        product,
        latestSnapshot: null,
        historySnapshots: [],
        latestFeed,
        warnings,
        error: `No stable GitHub release found for ${repo}.`,
      };
    }
    const latestPayload = (await latestRes.json()) as GitHubReleasePayload;
    const validated = validateAndParseGitHubRelease(repo, latestPayload);
    if (!validated.valid) {
      return {
        product,
        latestSnapshot: null,
        historySnapshots: [],
        latestFeed,
        warnings,
        error: validated.reason,
      };
    }
    parsedList.stable.push(validated.snapshot);
  }

  const sortedStable = [...parsedList.stable].sort((a, b) => {
    if (a.versionCode && b.versionCode && a.versionCode !== b.versionCode) {
      return b.versionCode - a.versionCode;
    }
    const sem = compareSemverStrings(b.version, a.version);
    if (sem !== 0) return sem;
    return (b.publishedAt ?? b.publishedDate ?? '').localeCompare(
      a.publishedAt ?? a.publishedDate ?? ''
    );
  });

  const latest = { ...sortedStable[0] };

  if (!latest.sha256Checksum && latest.checksumUrl && isAllowedReleaseHostUrl(latest.checksumUrl)) {
    try {
      const sumRes = await fetchWithTimeoutAndRetry(latest.checksumUrl, fetchOptions);
      if (sumRes.ok) {
        const sumText = await sumRes.text();
        const extractedHash = parseAggregateSha256Sums(sumText, latest.apkName);
        if (extractedHash && isValidSha256Hex(extractedHash)) {
          latest.sha256Checksum = extractedHash;
        }
      }
    } catch {
      warnings.push(`Could not fetch checksum file ${latest.checksumUrl}.`);
    }
  }

  if (latestFeed && latestFeed.tag === latest.tagName) {
    if (
      typeof latestFeed.versionCode === 'number' &&
      Number.isSafeInteger(latestFeed.versionCode) &&
      latestFeed.versionCode > 0 &&
      latest.versionCode === null
    ) {
      latest.versionCode = latestFeed.versionCode;
    }
    if (!latest.sha256Checksum && isValidSha256Hex(latestFeed.sha256)) {
      latest.sha256Checksum = latestFeed.sha256!.toLowerCase();
    }
    if (!latest.publishedAt && latestFeed.publishedAt && /^\d{4}-\d{2}-\d{2}T/.test(latestFeed.publishedAt)) {
      latest.publishedAt = latestFeed.publishedAt;
    }
  }

  if (
    !isNewerOrEqualRelease(
      {
        version: latest.version,
        versionCode: latest.versionCode,
        releaseDate: latest.publishedDate,
      },
      {
        version: product.version,
        versionCode: product.versionCode,
        releaseDate: product.releaseDate,
      }
    )
  ) {
    warnings.push(
      `Skipped stale release ${latest.tagName} (versionCode=${latest.versionCode ?? 'n/a'}) because current catalog already has v${product.version} (versionCode=${product.versionCode ?? 'n/a'}).`
    );
    return {
      product,
      latestSnapshot: null,
      historySnapshots: sortedStable,
      latestFeed,
      warnings,
      error: null,
    };
  }

  let updatedProduct = applyReleaseSnapshotToProduct(product, latest, 'github-live');
  updatedProduct = applyReleaseHistoryToProduct(updatedProduct, sortedStable);

  const declaredCert =
    latestFeed?.signingCertSha256?.trim().toUpperCase() ||
    expectedSigningCertSha256?.trim().toUpperCase() ||
    product.signingCertificateFingerprint ||
    null;

  if (
    expectedSigningCertSha256 &&
    latestFeed?.signingCertSha256 &&
    latestFeed.signingCertSha256.trim().toUpperCase() !== expectedSigningCertSha256.trim().toUpperCase()
  ) {
    warnings.push(
      `Signing certificate mismatch in latest.json (${latestFeed.signingCertSha256}) vs expected (${expectedSigningCertSha256}).`
    );
  }

  if (declaredCert && isValidSha256Hex(declaredCert)) {
    updatedProduct.signingCertificateFingerprint = declaredCert;
  }

  if (latestFeed?.minSdk && !updatedProduct.minAndroidVersion) {
    updatedProduct.minAndroidVersion = `Android API ${latestFeed.minSdk}+`;
  }

  return {
    product: updatedProduct,
    latestSnapshot: latest,
    historySnapshots: sortedStable,
    latestFeed,
    warnings,
    error: null,
  };
}
