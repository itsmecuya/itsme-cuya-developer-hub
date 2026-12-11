import type {
  ChangelogChanges,
  ChangelogEntry,
  ExcludedReleaseTagInfo,
  IncompleteReleaseNotice,
  Product,
  ProductVersionHistoryItem,
  ReleaseChangeEvent,
  ReleaseComparison,
  WorkflowRunSummary,
} from '../types/hub';
import {
  isAllowedReleaseHostUrl,
  isValidGitHubRepoSlug,
  isValidHttpsUrl,
  isValidSha256Hex,
} from './catalog';
import { logHubEvent } from './logger';

export const GITHUB_RELEASE_CACHE_KEY = 'itsme-cuya-github-releases-v3';
export const GITHUB_INTELLIGENCE_CACHE_KEY = 'itsme-cuya-github-intelligence-v2';
export const GITHUB_RELEASE_CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
export const GITHUB_API_TIMEOUT_MS = 6000;
export const GITHUB_MAX_TRANSIENT_RETRIES = 2;
export const HUB_DISPATCH_TARGET_REPO = 'itsmecuya/itsme-cuya-developer-hub';
export const HUB_DISPATCH_EVENT_TYPE = 'product-release-published';

export interface ReleaseDispatchClientPayload {
  product: string;
  repository: string;
  tag: string;
  release_url: string;
}

export interface ReleaseDispatchPayload {
  event_type: typeof HUB_DISPATCH_EVENT_TYPE;
  client_payload: ReleaseDispatchClientPayload;
}

export interface GitHubReleaseAsset {
  name: string;
  size: number;
  download_count?: number;
  digest?: string | null;
  browser_download_url: string;
  content_type?: string | null;
}

export interface GitHubReleasePayload {
  tag_name: string;
  name?: string | null;
  published_at?: string | null;
  html_url: string;
  body?: string | null;
  prerelease: boolean;
  draft: boolean;
  assets?: GitHubReleaseAsset[];
}

export interface ParsedReleaseSnapshot {
  repo: string;
  tagName: string;
  version: string;
  versionCode: number | null;
  releaseTitle: string;
  publishedAt: string | null;
  publishedDate: string | null;
  htmlUrl: string;
  apkName: string;
  apkDownloadUrl: string;
  apkSizeBytes: number;
  apkSizeFormatted: string;
  apkDownloadCount: number | null;
  sha256Checksum: string | null;
  checksumUrl: string | null;
  summary: string;
  changelogChanges: ChangelogChanges;
  fetchedAt: string;
}

export type ReleaseValidationResult =
  | { valid: true; snapshot: ParsedReleaseSnapshot }
  | { valid: false; reason: string };

interface CachedRepoRecord {
  snapshot: ParsedReleaseSnapshot;
  cachedAtMs: number;
  catalogGeneratedAt?: string;
}

type ReleaseCacheStore = Record<string, CachedRepoRecord>;

export interface ReleaseIntelligenceSnapshot {
  historyByRepo: Record<string, ParsedReleaseSnapshot[]>;
  excludedTagsByRepo: Record<string, ExcludedReleaseTagInfo[]>;
  workflowRuns: WorkflowRunSummary[];
  workflowStatusError: string | null;
  fetchedAt: string;
}

interface CachedIntelligenceRecord {
  data: ReleaseIntelligenceSnapshot;
  cachedAtMs: number;
  catalogGeneratedAt?: string;
}

const ALLOWED_APK_CONTENT_TYPES = new Set([
  'application/vnd.android.package-archive',
  'application/octet-stream',
]);

/**
 * Formats byte count into readable binary MiB/KiB string (e.g. 166748827 -> "159.0 MB").
 */
export function formatByteSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return 'Unknown';
  const mib = bytes / (1024 * 1024);
  if (mib >= 1) {
    return `${mib.toFixed(1)} MB`;
  }
  const kib = bytes / 1024;
  return `${Math.max(1, Math.round(kib))} KB`;
}

export function formatSignedByteDelta(deltaBytes: number): string {
  if (!Number.isFinite(deltaBytes) || deltaBytes === 0) return '0 B (no change)';
  const sign = deltaBytes > 0 ? '+' : '-';
  const abs = Math.abs(deltaBytes);
  if (abs >= 1024 * 1024) {
    return `${sign}${(abs / (1024 * 1024)).toFixed(2)} MB`;
  }
  if (abs >= 1024) {
    return `${sign}${Math.round(abs / 1024)} KB`;
  }
  return `${sign}${abs} B`;
}

/**
 * Strips leading `v` / `V` from tag names (e.g. "v1.0.0" -> "1.0.0").
 */
export function normalizeVersionTag(tagName: string): string {
  return tagName.trim().replace(/^v/i, '');
}

/**
 * Extracts ISO calendar date (`YYYY-MM-DD`) from an ISO timestamp.
 */
export function formatIsoDateOnly(isoTimestamp: string | null | undefined): string | null {
  if (!isoTimestamp) return null;
  const trimmed = isoTimestamp.trim();
  const match = trimmed.match(/^(\d{4}-\d{2}-\d{2})/);
  if (match) return match[1];
  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString().slice(0, 10);
}

/**
 * Normalizes a GitHub asset digest (`"sha256:<64 hex>"`) into lowercase 64-char hex.
 */
export function normalizeSha256Digest(digest: string | null | undefined): string | null {
  if (!digest) return null;
  const cleaned = digest.trim().replace(/^sha256:/i, '').toLowerCase();
  return /^[a-f0-9]{64}$/.test(cleaned) ? cleaned : null;
}

/**
 * Parses numeric Android versionCode from standard release APK filenames such as
 * `CUYARA.Core.v1.0.0.1.apk` (-> 1) or `CUYARA.Lite.v1.1.0.7.apk` (-> 7).
 */
export function extractVersionCodeFromApkName(
  apkName: string,
  version: string
): number | null {
  const escapedVersion = version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const exactRegex = new RegExp(`v?${escapedVersion}\\.(\\d+)\\.apk$`, 'i');
  const exactMatch = apkName.match(exactRegex);
  if (exactMatch) {
    const code = Number.parseInt(exactMatch[1], 10);
    return Number.isSafeInteger(code) && code > 0 ? code : null;
  }

  const genericMatch = apkName.match(/\.v?\d+\.\d+\.\d+\.(\d+)\.apk$/i);
  if (genericMatch) {
    const code = Number.parseInt(genericMatch[1], 10);
    return Number.isSafeInteger(code) && code > 0 ? code : null;
  }

  return null;
}

/**
 * Selects the valid APK release asset strictly by filename extension and content type,
 * never by array position.
 */
export function selectApkAsset(assets: GitHubReleaseAsset[] | undefined): GitHubReleaseAsset | null {
  if (!Array.isArray(assets) || assets.length === 0) return null;

  const candidates = assets.filter((asset) => {
    if (!asset || typeof asset.name !== 'string') return false;
    const lowerName = asset.name.trim().toLowerCase();
    if (!lowerName.endsWith('.apk')) return false;
    if (!isValidHttpsUrl(asset.browser_download_url)) return false;
    if (typeof asset.size !== 'number' || asset.size <= 0) return false;

    const ct = (asset.content_type ?? '').trim().toLowerCase();
    if (ct && !ALLOWED_APK_CONTENT_TYPES.has(ct)) return false;
    return true;
  });

  if (candidates.length === 0) return null;

  const explicitPackageArchive = candidates.find(
    (a) => (a.content_type ?? '').toLowerCase() === 'application/vnd.android.package-archive'
  );
  return explicitPackageArchive ?? candidates[0];
}

/**
 * Selects the checksum asset matching the chosen APK filename (e.g. `<apkName>.sha256`).
 * Rejects mismatched checksum files or invalid URLs.
 */
export function selectChecksumAsset(
  assets: GitHubReleaseAsset[] | undefined,
  apkAssetName: string
): GitHubReleaseAsset | null {
  if (!Array.isArray(assets) || !apkAssetName) return null;

  const targetLower = `${apkAssetName.trim().toLowerCase()}.sha256`;
  const exact = assets.find(
    (a) =>
      a &&
      typeof a.name === 'string' &&
      a.name.trim().toLowerCase() === targetLower &&
      isValidHttpsUrl(a.browser_download_url)
  );
  if (exact) return exact;

  const apkBase = apkAssetName.trim().toLowerCase().replace(/\.apk$/i, '');
  const baseMatch = assets.find((a) => {
    if (!a || typeof a.name !== 'string') return false;
    const n = a.name.trim().toLowerCase();
    return (
      n.startsWith(apkBase) &&
      (n.endsWith('.sha256') || n.endsWith('.sha256sum')) &&
      isValidHttpsUrl(a.browser_download_url)
    );
  });
  if (baseMatch) return baseMatch;

  // Some release pipelines publish one aggregate checksum manifest instead of `<apk>.sha256`.
  const aggregateManifest = assets.find((a) => {
    if (!a || typeof a.name !== 'string') return false;
    return (
      /^(?:sha256sums|checksums)(?:\.txt|\.sha256|\.sha256sum)$/i.test(a.name.trim()) &&
      isValidHttpsUrl(a.browser_download_url)
    );
  });
  return aggregateManifest ?? null;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function stripEmojis(input: string): string {
  return input
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0E}\u{FE0F}\u{200D}]/gu, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Safely converts Markdown or HTML GitHub release body into clean plain-text summary
 * and structured ChangelogChanges without using raw HTML injection or decorative emojis.
 */
export function parseReleaseNotesBody(rawBody: string | null | undefined): {
  summary: string;
  changes: ChangelogChanges;
} {
  if (!rawBody || !rawBody.trim()) {
    return {
      summary: 'Published official release build.',
      changes: {},
    };
  }

  let normalized = rawBody
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '');

  // Normalize HTML structural tags to readable Markdown-like lines
  const looksLikeHtml = /<(html|body|h[1-6]|p|li|tr|div|br)\b/i.test(normalized);
  if (looksLikeHtml) {
    normalized = normalized
      .replace(/<h[1-4][^>]*>/gi, '\n### ')
      .replace(/<\/h[1-4]>/gi, '\n')
      .replace(/<li[^>]*>/gi, '\n- ')
      .replace(/<\/li>/gi, '\n')
      .replace(/<tr[^>]*>/gi, '\n- ')
      .replace(/<\/td>\s*<td[^>]*>/gi, ': ')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|tr)>/gi, '\n')
      .replace(/<[^>]+>/g, '');
  } else {
    // Strip inline Markdown link wrappers [label](url) -> label and inline HTML formatting tags like <sub>
    normalized = normalized
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1')
      .replace(/<\/?(?:sub|sup|b|i|em|strong|code|small|span|a)\b[^>]*>/gi, '');
  }

  normalized = decodeHtmlEntities(normalized)
    .replace(/<\/?(?:sub|sup|b|i|em|strong|small|span)\b[^>]*>/gi, '')
    .replace(/\r\n/g, '\n');

  const lines = normalized
    .split('\n')
    .map((line) => stripEmojis(line.replace(/[*_`~]/g, '').replace(/^>\s*/, '')))
    .filter(Boolean);

  const changes: ChangelogChanges = {};
  const summaryLines: string[] = [];
  let activeCategory: keyof ChangelogChanges | null = null;
  let ignoreSection = false;

  for (const line of lines) {
    // Skip markdown table separators like "-- | --"
    if (/^[-\s|:]+$/.test(line)) continue;

    if (line.startsWith('#')) {
      const heading = stripEmojis(line.replace(/^#+\s*/, ''));
      const lowerHeading = heading.toLowerCase();

      if (/developer|dukungan|release information|final note|update guide/i.test(lowerHeading)) {
        ignoreSection = true;
        activeCategory = null;
        continue;
      }
      ignoreSection = false;

      if (/security|keamanan/i.test(lowerHeading)) {
        activeCategory = 'Security';
      } else if (/removed|dihapus/i.test(lowerHeading)) {
        activeCategory = 'Removed';
      } else if (/fix|perbaikan|bug/i.test(lowerHeading)) {
        activeCategory = 'Fixed';
      } else if (/change|improvement|peningkatan/i.test(lowerHeading)) {
        activeCategory = 'Changed';
      } else if (/feature|highlight|apa yang baru|added|fitur/i.test(lowerHeading)) {
        activeCategory = 'Added';
      } else {
        activeCategory = null;
      }
      continue;
    }

    if (ignoreSection) continue;

    // Bullet item (`- item`, `* item`, or numbered `1. item`)
    const bulletMatch = line.match(/^(?:[-*•]|\d+\.)\s+(.+)$/);
    if (bulletMatch) {
      const cleanItem = stripEmojis(bulletMatch[1].replace(/\s*\|\s*/g, ': '));
      if (!cleanItem || /^(version|version code|package|platform)\s*:/i.test(cleanItem)) {
        continue;
      }
      const bucket: keyof ChangelogChanges =
        activeCategory ??
        (/fix|fixed|perbaik/i.test(cleanItem) ? 'Fixed' : 'Added');
      const existing = changes[bucket] ?? [];
      if (existing.length < 12) {
        changes[bucket] = [...existing, cleanItem];
      }
      continue;
    }

    // Markdown table row (`Area | Enhancement`) inside a section
    if (line.includes('|') && activeCategory) {
      const parts = line
        .split('|')
        .map((p) => stripEmojis(p))
        .filter(Boolean);
      if (parts.length >= 2 && !/^area$/i.test(parts[0])) {
        const entry = `${parts[0]}: ${parts.slice(1).join(' — ')}`;
        const existing = changes[activeCategory] ?? [];
        if (existing.length < 12) {
          changes[activeCategory] = [...existing, entry];
        }
        continue;
      }
    }

    if (
      summaryLines.length < 2 &&
      !line.startsWith('http') &&
      !/^(Area\s*\|)/i.test(line) &&
      !/^Trakteer|^Saweria|^Thank you/i.test(line) &&
      line.length > 42
    ) {
      summaryLines.push(line);
    }
  }

  let summary = summaryLines.join(' ').slice(0, 320).trim();
  if (!summary) {
    const highlightBullets = [
      ...(changes.Added ?? []).slice(0, 2),
      ...(changes.Fixed ?? []).slice(0, 1),
    ]
      .map((item) => item.replace(/\.$/, ''))
      .filter(Boolean);

    summary =
      highlightBullets.length > 0
        ? `${highlightBullets.join('; ')}.`.slice(0, 320)
        : 'Published official Android release via GitHub Releases.';
  }

  return { summary, changes };
}

/**
 * Strictly validates a GitHub Release payload against distribution safety requirements.
 */
export function validateAndParseGitHubRelease(
  repo: string,
  payload: GitHubReleasePayload | null | undefined
): ReleaseValidationResult {
  if (!payload || typeof payload !== 'object') {
    return { valid: false, reason: 'Empty GitHub Release payload.' };
  }

  if (payload.draft === true) {
    return { valid: false, reason: 'Draft releases are strictly excluded.' };
  }

  if (payload.prerelease === true) {
    return { valid: false, reason: 'Prerelease builds are strictly excluded.' };
  }

  if (!payload.tag_name || !payload.tag_name.trim()) {
    return { valid: false, reason: 'Release is missing tag_name.' };
  }

  if (!isValidHttpsUrl(payload.html_url)) {
    return { valid: false, reason: 'Release html_url must be a valid HTTPS URL.' };
  }

  const apkAsset = selectApkAsset(payload.assets);
  if (!apkAsset) {
    return { valid: false, reason: 'No valid official .apk asset found in release.' };
  }

  const checksumAsset = selectChecksumAsset(payload.assets, apkAsset.name);
  const version = normalizeVersionTag(payload.tag_name);
  const versionCodeFromName = extractVersionCodeFromApkName(apkAsset.name, version);
  // Some repositories publish APK names without a versionCode suffix (e.g. CUYAX-v1.0.0.apk).
  // In that case, use an explicit Build N / Version Code N marker from the release title/body.
  const releaseMetadata = `${payload.name ?? ''}\n${payload.body ?? ''}`;
  const versionCodeFromRelease = releaseMetadata.match(
    /\b(?:build|version[\s_-]*code)\s*[:#-]?\s*(\d+)\b/i
  );
  const parsedReleaseVersionCode = versionCodeFromRelease
    ? Number.parseInt(versionCodeFromRelease[1], 10)
    : null;
  const versionCode =
    versionCodeFromName ??
    (parsedReleaseVersionCode && Number.isSafeInteger(parsedReleaseVersionCode) && parsedReleaseVersionCode > 0
      ? parsedReleaseVersionCode
      : null);
  const sha256Checksum = normalizeSha256Digest(apkAsset.digest);
  const publishedDate = formatIsoDateOnly(payload.published_at);
  const { summary, changes } = parseReleaseNotesBody(payload.body);

  const apkDownloadCount =
    typeof apkAsset.download_count === 'number' &&
    Number.isFinite(apkAsset.download_count) &&
    apkAsset.download_count >= 0
      ? Math.round(apkAsset.download_count)
      : null;

  return {
    valid: true,
    snapshot: {
      repo,
      tagName: payload.tag_name.trim(),
      version,
      versionCode,
      releaseTitle: (payload.name || payload.tag_name).trim(),
      publishedAt: payload.published_at ?? null,
      publishedDate,
      htmlUrl: payload.html_url.trim(),
      apkName: apkAsset.name.trim(),
      apkDownloadUrl: apkAsset.browser_download_url.trim(),
      apkSizeBytes: apkAsset.size,
      apkSizeFormatted: formatByteSize(apkAsset.size),
      apkDownloadCount,
      sha256Checksum,
      checksumUrl: checksumAsset ? checksumAsset.browser_download_url.trim() : null,
      summary,
      changelogChanges: changes,
      fetchedAt: new Date().toISOString(),
    },
  };
}

/**
 * Merges a verified GitHub Release snapshot into a Released Product object.
 * NEVER modifies In-Development products or elevates status.
 */
export function applyReleaseSnapshotToProduct(
  product: Product,
  snapshot: ParsedReleaseSnapshot,
  syncSource: 'github-live' | 'github-cache',
  options?: {
    stale?: boolean;
    rateLimited?: boolean;
    errorMessage?: string | null;
    attempts?: number;
    lastHttpStatus?: number | null;
  }
): Product {
  if (product.status !== 'released') {
    return product;
  }

  const nextVersionCode =
    snapshot.versionCode !== null
      ? snapshot.versionCode
      : product.version === snapshot.version
        ? product.versionCode
        : null;

  const historyItem: ProductVersionHistoryItem = {
    version: snapshot.version,
    tagName: snapshot.tagName,
    versionCode: nextVersionCode ?? undefined,
    releaseDate: snapshot.publishedDate ?? product.releaseDate ?? 'Published',
    publishedAt: snapshot.publishedAt ?? product.releasePublishedAt ?? null,
    summary: snapshot.summary,
    architecture: product.architecture ?? undefined,
    apkSize: snapshot.apkSizeFormatted,
    apkSizeBytes: snapshot.apkSizeBytes,
    sha256Checksum: snapshot.sha256Checksum ?? product.sha256Checksum,
    checksumUrl: snapshot.checksumUrl ?? product.checksumUrl ?? null,
    downloadCount: snapshot.apkDownloadCount,
    downloadUrl: snapshot.apkDownloadUrl,
    githubReleaseUrl: snapshot.htmlUrl,
    releaseChannel: 'stable',
  };

  const mergedHistory = [
    historyItem,
    ...product.versionHistory.filter((item) => item.version !== snapshot.version),
  ];

  // Prefer categorized Added features from release notes if this is a newer version than baseline
  const releaseAddedFeatures = snapshot.changelogChanges.Added;
  const nextFeatures =
    product.version !== snapshot.version && releaseAddedFeatures && releaseAddedFeatures.length > 0
      ? releaseAddedFeatures
      : product.features;

  return {
    ...product,
    version: snapshot.version,
    versionCode: nextVersionCode,
    apkSize: snapshot.apkSizeFormatted,
    sha256Checksum: snapshot.sha256Checksum ?? product.sha256Checksum,
    checksumUrl: snapshot.checksumUrl ?? product.checksumUrl ?? null,
    updatedAt: snapshot.publishedDate ?? product.updatedAt,
    releaseDate: snapshot.publishedDate ?? product.releaseDate,
    releasePublishedAt: snapshot.publishedAt ?? product.releasePublishedAt ?? null,
    releaseNotes: snapshot.summary,
    downloadUrl: snapshot.apkDownloadUrl,
    githubReleaseUrl: snapshot.htmlUrl,
    features: nextFeatures,
    versionHistory: mergedHistory,
    releaseSync: {
      source: syncSource,
      syncedAt: snapshot.fetchedAt,
      stale: Boolean(options?.stale),
      rateLimited: Boolean(options?.rateLimited),
      errorMessage: options?.errorMessage ?? null,
      attempts: options?.attempts,
      lastHttpStatus: options?.lastHttpStatus ?? null,
    },
  };
}

/**
 * Merges multi-release history snapshots into a Released Product without duplicating versions
 * or ever elevating an In-Development product.
 */
export function applyReleaseHistoryToProduct(
  product: Product,
  historySnapshots: ParsedReleaseSnapshot[]
): Product {
  if (product.status !== 'released' || historySnapshots.length === 0) {
    return product;
  }

  const mapped: ProductVersionHistoryItem[] = historySnapshots.map((snap) => ({
    version: snap.version,
    tagName: snap.tagName,
    versionCode: snap.versionCode ?? undefined,
    releaseDate: snap.publishedDate ?? 'Published',
    publishedAt: snap.publishedAt ?? null,
    summary: snap.summary,
    architecture: product.architecture ?? undefined,
    apkSize: snap.apkSizeFormatted,
    apkSizeBytes: snap.apkSizeBytes,
    sha256Checksum: snap.sha256Checksum,
    checksumUrl: snap.checksumUrl,
    downloadCount: snap.apkDownloadCount,
    downloadUrl: snap.apkDownloadUrl,
    githubReleaseUrl: snap.htmlUrl,
    releaseChannel: 'stable',
  }));

  const seenVersions = new Set(mapped.map((item) => item.version));
  const mergedHistory = [
    ...mapped,
    ...product.versionHistory.filter((item) => !seenVersions.has(item.version)),
  ].sort((a, b) =>
    (b.publishedAt || b.releaseDate || '').localeCompare(a.publishedAt || a.releaseDate || '')
  );

  const matchingLatestHistory = mergedHistory.find(
    (item) => item.version === product.version && Boolean(item.publishedAt)
  );

  return {
    ...product,
    releasePublishedAt:
      product.releasePublishedAt ?? matchingLatestHistory?.publishedAt ?? null,
    versionHistory: mergedHistory,
  };
}

export function compareVersionHistoryItems(
  history: ProductVersionHistoryItem[]
): ReleaseComparison | null {
  if (history.length < 2) return null;
  const latest = history[0];
  const previous = history[1];

  const latestBytes = typeof latest.apkSizeBytes === 'number' ? latest.apkSizeBytes : null;
  const prevBytes = typeof previous.apkSizeBytes === 'number' ? previous.apkSizeBytes : null;
  const sizeDeltaBytes =
    latestBytes !== null && prevBytes !== null ? latestBytes - prevBytes : null;

  const latestCode = typeof latest.versionCode === 'number' ? latest.versionCode : null;
  const prevCode = typeof previous.versionCode === 'number' ? previous.versionCode : null;
  const versionCodeDelta =
    latestCode !== null && prevCode !== null ? latestCode - prevCode : null;

  return {
    latestVersion: latest.version,
    previousVersion: previous.version,
    latestDate: latest.releaseDate ?? null,
    previousDate: previous.releaseDate ?? null,
    latestApkSizeBytes: latestBytes,
    previousApkSizeBytes: prevBytes,
    sizeDeltaBytes,
    versionCodeDelta,
  };
}

/**
 * Inspects a released product for incomplete release metadata (missing checksum, checksumUrl,
 * versionCode, releaseNotes, or APK size).
 */
export function inspectReleaseCompleteness(product: Product): IncompleteReleaseNotice | null {
  if (product.status !== 'released') return null;

  const missingFields: string[] = [];
  if (!product.version) missingFields.push('version');
  if (!product.versionCode) missingFields.push('versionCode');
  if (!product.apkSize) missingFields.push('apkSize');
  if (!product.sha256Checksum || !isValidSha256Hex(product.sha256Checksum)) {
    missingFields.push('sha256Checksum');
  }
  if (!product.checksumUrl || !isAllowedReleaseHostUrl(product.checksumUrl)) {
    missingFields.push('checksumUrl');
  }
  if (!product.releaseNotes) missingFields.push('releaseNotes');

  if (missingFields.length === 0) return null;
  return {
    productId: product.id,
    productName: product.name,
    version: product.version,
    missingFields,
  };
}

/**
 * Compares previous vs incoming snapshots idempotently to surface changed release tags
 * without generating duplicate notices for identical versions.
 */
export function detectReleaseChanges(
  products: Product[],
  previousSnapshots: Record<string, ParsedReleaseSnapshot>,
  nextSnapshots: Record<string, ParsedReleaseSnapshot>,
  detectedAt: string = new Date().toISOString()
): ReleaseChangeEvent[] {
  const events: ReleaseChangeEvent[] = [];

  for (const product of products) {
    if (product.status !== 'released' || !product.githubRepo) continue;
    const repo = product.githubRepo;
    const nextSnap = nextSnapshots[repo];
    if (!nextSnap) continue;
    const prevSnap = previousSnapshots[repo];

    if (prevSnap && prevSnap.tagName !== nextSnap.tagName) {
      events.push({
        repo,
        productId: product.id,
        productName: product.name,
        previousTag: prevSnap.tagName,
        newTag: nextSnap.tagName,
        detectedAt,
      });
    } else if (!prevSnap && product.version && nextSnap.version !== product.version) {
      events.push({
        repo,
        productId: product.id,
        productName: product.name,
        previousTag: `v${product.version}`,
        newTag: nextSnap.tagName,
        detectedAt,
      });
    }
  }

  return events;
}

/**
 * Builds synchronized ChangelogEntry items from parsed release snapshots + baseline fallback.
 */
export function buildChangelogFromReleases(
  products: Product[],
  snapshots: Record<string, ParsedReleaseSnapshot>,
  baselineEntries: ChangelogEntry[]
): ChangelogEntry[] {
  const dynamicEntries: ChangelogEntry[] = [];

  for (const product of products) {
    if (product.status !== 'released' || !product.githubRepo) continue;
    const snapshot = snapshots[product.githubRepo];
    if (snapshot) {
      dynamicEntries.push({
        id: `${product.id}-${snapshot.version}`,
        productId: product.id,
        version: snapshot.version,
        date: snapshot.publishedDate ?? product.releaseDate ?? '',
        summary: snapshot.summary,
        changes: snapshot.changelogChanges,
      });
    }
  }

  // Merge with baseline entries without duplicating matching (productId + version)
  const seenKeys = new Set(dynamicEntries.map((e) => `${e.productId}@${e.version}`));
  const combined = [
    ...dynamicEntries,
    ...baselineEntries.filter((e) => !seenKeys.has(`${e.productId}@${e.version}`)),
  ];

  return combined.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}

export function readReleaseCache(expectedCatalogGeneratedAt?: string): ReleaseCacheStore {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return {};
    const raw = window.localStorage.getItem(GITHUB_RELEASE_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ReleaseCacheStore;
    if (!parsed || typeof parsed !== 'object') return {};
    if (!expectedCatalogGeneratedAt) return parsed;

    const filtered: ReleaseCacheStore = {};
    for (const [repo, rec] of Object.entries(parsed)) {
      if (rec && rec.catalogGeneratedAt === expectedCatalogGeneratedAt) {
        filtered[repo] = rec;
      }
    }
    return filtered;
  } catch {
    return {};
  }
}

export function writeReleaseCache(store: ReleaseCacheStore): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(GITHUB_RELEASE_CACHE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota or private-mode access errors
  }
}

export interface SyncReleasesResult {
  products: Product[];
  snapshots: Record<string, ParsedReleaseSnapshot>;
  syncedAt: string | null;
  usedCache: boolean;
  rateLimited: boolean;
  errorCount: number;
}

let inFlightSyncPromise: Promise<SyncReleasesResult> | null = null;

export function resetInFlightSyncForTests(): void {
  inFlightSyncPromise = null;
}

function isTransientHttpStatus(status: number): boolean {
  return status === 500 || status === 502 || status === 503 || status === 504;
}

async function sleepMs(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchGitHubJsonWithRetry<T>(
  endpoint: string,
  options?: {
    fetchFn?: typeof fetch;
    timeoutMs?: number;
    maxTransientRetries?: number;
    baseBackoffMs?: number;
  }
): Promise<{
  ok: boolean;
  data?: T;
  status: number | null;
  attempts: number;
  rateLimited?: boolean;
  error?: string;
}> {
  const fetchFn = options?.fetchFn ?? fetch;
  const timeoutMs = options?.timeoutMs ?? GITHUB_API_TIMEOUT_MS;
  const maxRetries = options?.maxTransientRetries ?? GITHUB_MAX_TRANSIENT_RETRIES;
  const baseBackoffMs = options?.baseBackoffMs ?? 300;

  let attempts = 0;
  let lastStatus: number | null = null;
  let lastError = 'Unknown network failure';

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    attempts += 1;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const res = await fetchFn(endpoint, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      });
      lastStatus = res.status;

      if (res.status === 403 || res.status === 429) {
        return {
          ok: false,
          status: res.status,
          attempts,
          rateLimited: true,
          error: `GitHub API rate limit (${res.status})`,
        };
      }

      if (!res.ok) {
        lastError = `GitHub API returned HTTP ${res.status}`;
        if (isTransientHttpStatus(res.status) && attempt < maxRetries) {
          await sleepMs(baseBackoffMs * Math.pow(2, attempt));
          continue;
        }
        return {
          ok: false,
          status: res.status,
          attempts,
          error: lastError,
        };
      }

      const json = (await res.json()) as T;
      return {
        ok: true,
        data: json,
        status: res.status,
        attempts,
      };
    } catch (err) {
      lastError =
        err instanceof Error && err.name === 'AbortError'
          ? 'GitHub API request timed out'
          : err instanceof Error
            ? err.message
            : 'Network error fetching GitHub release';
      if (attempt < maxRetries) {
        await sleepMs(baseBackoffMs * Math.pow(2, attempt));
        continue;
      }
      return {
        ok: false,
        status: lastStatus,
        attempts,
        error: lastError,
      };
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    ok: false,
    status: lastStatus,
    attempts,
    error: lastError,
  };
}

export async function fetchLatestReleaseFromGitHub(
  repo: string,
  fetchFn: typeof fetch = fetch,
  timeoutMs: number = GITHUB_API_TIMEOUT_MS
): Promise<{
  ok: boolean;
  snapshot?: ParsedReleaseSnapshot;
  rateLimited?: boolean;
  attempts?: number;
  lastHttpStatus?: number | null;
  error?: string;
}> {
  if (!isValidGitHubRepoSlug(repo)) {
    return { ok: false, error: `Invalid GitHub repository slug "${repo}".` };
  }

  const endpoint = `https://api.github.com/repos/${repo}/releases/latest`;
  const response = await fetchGitHubJsonWithRetry<GitHubReleasePayload>(endpoint, {
    fetchFn,
    timeoutMs,
    maxTransientRetries: GITHUB_MAX_TRANSIENT_RETRIES,
  });

  if (!response.ok || !response.data) {
    return {
      ok: false,
      rateLimited: response.rateLimited,
      attempts: response.attempts,
      lastHttpStatus: response.status,
      error: response.error ?? 'Failed to fetch GitHub release.',
    };
  }

  const validated = validateAndParseGitHubRelease(repo, response.data);
  if (validated.valid === false) {
    return {
      ok: false,
      attempts: response.attempts,
      lastHttpStatus: response.status,
      error: validated.reason,
    };
  }

  if (!isAllowedReleaseHostUrl(validated.snapshot.apkDownloadUrl)) {
    return {
      ok: false,
      attempts: response.attempts,
      lastHttpStatus: response.status,
      error: 'Release APK download URL host is outside official GitHub release domains.',
    };
  }

  return {
    ok: true,
    snapshot: validated.snapshot,
    attempts: response.attempts,
    lastHttpStatus: response.status,
  };
}

/**
 * Coordinates cached + live release synchronization across all released products
 * with githubRepo configured. Safe for concurrent React renders and handles API
 * downtime/rate limits transparently by retaining the last verified snapshot.
 */
export async function syncProductReleases(
  baselineProducts: Product[],
  options?: {
    force?: boolean;
    nowMs?: number;
    ttlMs?: number;
    fetchFn?: typeof fetch;
    catalogGeneratedAt?: string;
  }
): Promise<SyncReleasesResult> {
  const force = options?.force ?? false;
  if (inFlightSyncPromise && !force) {
    return inFlightSyncPromise;
  }

  const run = async (): Promise<SyncReleasesResult> => {
    const nowMs = options?.nowMs ?? Date.now();
    const ttlMs = options?.ttlMs ?? GITHUB_RELEASE_CACHE_TTL_MS;
    const fetchFn = options?.fetchFn ?? fetch;
    const catalogGeneratedAt = options?.catalogGeneratedAt;

    const cache = readReleaseCache(catalogGeneratedAt);
    const nextCache: ReleaseCacheStore = { ...cache };
    const snapshots: Record<string, ParsedReleaseSnapshot> = {};
    const sourceByRepo: Record<string, 'github-live' | 'github-cache'> = {};
    const errorByRepo: Record<string, string> = {};
    const metaByRepo: Record<string, { attempts?: number; lastHttpStatus?: number | null }> = {};

    let usedCache = false;
    let rateLimited = false;
    let errorCount = 0;

    const releasedWithRepos = baselineProducts.filter(
      (p) => p.status === 'released' && Boolean(p.githubRepo)
    );

    await Promise.all(
      releasedWithRepos.map(async (product) => {
        const repo = product.githubRepo!;
        const cached = cache[repo];
        const cacheFresh = cached && nowMs - cached.cachedAtMs < ttlMs;

        if (cacheFresh && !force) {
          snapshots[repo] = cached.snapshot;
          sourceByRepo[repo] = 'github-cache';
          usedCache = true;
          return;
        }

        const result = await fetchLatestReleaseFromGitHub(repo, fetchFn);
        metaByRepo[repo] = {
          attempts: result.attempts,
          lastHttpStatus: result.lastHttpStatus ?? null,
        };

        if (result.ok && result.snapshot) {
          snapshots[repo] = result.snapshot;
          sourceByRepo[repo] = 'github-live';
          nextCache[repo] = {
            snapshot: result.snapshot,
            cachedAtMs: nowMs,
            catalogGeneratedAt,
          };
          logHubEvent(
            'info',
            'release-sync',
            `Synced ${repo} @ ${result.snapshot.tagName} (${result.snapshot.apkSizeFormatted})`,
            `sync-ok:${repo}:${result.snapshot.tagName}`,
            nowMs
          );
          return;
        }

        errorCount += 1;
        if (result.rateLimited) {
          rateLimited = true;
        }
        if (result.error) {
          errorByRepo[repo] = result.error;
          logHubEvent(
            result.rateLimited ? 'warn' : 'error',
            'release-sync',
            `${repo}: ${result.error}`,
            `sync-err:${repo}:${result.error}`,
            nowMs
          );
        }
        if (cached?.snapshot) {
          snapshots[repo] = cached.snapshot;
          sourceByRepo[repo] = 'github-cache';
          usedCache = true;
        }
      })
    );

    writeReleaseCache(nextCache);

    const updatedProducts = baselineProducts.map((product) => {
      if (product.status !== 'released' || !product.githubRepo) {
        return product;
      }
      const snap = snapshots[product.githubRepo];
      const repoError = errorByRepo[product.githubRepo] ?? null;
      const meta = metaByRepo[product.githubRepo];
      if (!snap) {
        return {
          ...product,
          releaseSync: {
            source: 'baseline' as const,
            syncedAt: product.releaseSync?.syncedAt ?? null,
            stale: Boolean(repoError),
            rateLimited,
            errorMessage: repoError ?? null,
            attempts: meta?.attempts,
            lastHttpStatus: meta?.lastHttpStatus ?? null,
          },
        };
      }

      return applyReleaseSnapshotToProduct(
        product,
        snap,
        sourceByRepo[product.githubRepo] ?? 'github-live',
        {
          stale: Boolean(repoError),
          rateLimited,
          errorMessage: repoError,
          attempts: meta?.attempts,
          lastHttpStatus: meta?.lastHttpStatus ?? null,
        }
      );
    });

    const timestamps = Object.values(snapshots)
      .map((s) => s.fetchedAt)
      .sort()
      .reverse();

    return {
      products: updatedProducts,
      snapshots,
      syncedAt: timestamps[0] ?? null,
      usedCache,
      rateLimited,
      errorCount,
    };
  };

  inFlightSyncPromise = run().finally(() => {
    inFlightSyncPromise = null;
  });

  return inFlightSyncPromise;
}

export function readIntelligenceCache(
  expectedCatalogGeneratedAt?: string
): CachedIntelligenceRecord | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(GITHUB_INTELLIGENCE_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedIntelligenceRecord;
    if (!parsed || typeof parsed !== 'object' || !parsed.data) return null;
    if (
      expectedCatalogGeneratedAt &&
      parsed.catalogGeneratedAt !== expectedCatalogGeneratedAt
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function writeIntelligenceCache(record: CachedIntelligenceRecord): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(GITHUB_INTELLIGENCE_CACHE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

/**
 * Parses a `/repos/{owner}/{repo}/releases` array, separating verified stable releases
 * from draft/prerelease tags (which remain strictly excluded from downloads).
 */
export function parseReleaseListPayloads(
  repo: string,
  payloads: GitHubReleasePayload[]
): {
  stable: ParsedReleaseSnapshot[];
  excluded: ExcludedReleaseTagInfo[];
} {
  const stable: ParsedReleaseSnapshot[] = [];
  const excluded: ExcludedReleaseTagInfo[] = [];

  for (const item of payloads) {
    if (!item || typeof item !== 'object') continue;
    if (item.draft === true || item.prerelease === true) {
      excluded.push({
        repo,
        tagName: item.tag_name || '(untagged)',
        kind: item.draft ? 'draft' : 'prerelease',
        publishedAt: formatIsoDateOnly(item.published_at) ?? null,
        htmlUrl: isValidHttpsUrl(item.html_url) ? item.html_url : null,
      });
      continue;
    }

    const parsed = validateAndParseGitHubRelease(repo, item);
    if (parsed.valid && isAllowedReleaseHostUrl(parsed.snapshot.apkDownloadUrl)) {
      stable.push(parsed.snapshot);
    }
  }

  stable.sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
  return { stable, excluded };
}

interface GitHubWorkflowRunsApiResponse {
  workflow_runs?: Array<{
    name?: string | null;
    status?: string;
    conclusion?: string | null;
    html_url?: string;
    updated_at?: string;
    head_branch?: string | null;
  }>;
}

export async function fetchHubWorkflowRuns(
  fetchFn: typeof fetch = fetch,
  repo: string = HUB_DISPATCH_TARGET_REPO
): Promise<{ runs: WorkflowRunSummary[]; error: string | null }> {
  if (!isValidGitHubRepoSlug(repo)) {
    return { runs: [], error: 'Invalid repository slug for workflow inspection.' };
  }

  const endpoint = `https://api.github.com/repos/${repo}/actions/runs?per_page=5`;
  const res = await fetchGitHubJsonWithRetry<GitHubWorkflowRunsApiResponse>(endpoint, {
    fetchFn,
    timeoutMs: GITHUB_API_TIMEOUT_MS,
    maxTransientRetries: 1,
  });

  if (!res.ok || !res.data) {
    return {
      runs: [],
      error: res.error ?? 'Unable to verify GitHub Actions workflow runs.',
    };
  }

  const runs: WorkflowRunSummary[] = (res.data.workflow_runs ?? [])
    .filter((r) => r && isValidHttpsUrl(r.html_url))
    .map((r) => ({
      repo,
      workflowName: r.name?.trim() || 'Workflow Run',
      status: r.status || 'unknown',
      conclusion: r.conclusion ?? null,
      htmlUrl: r.html_url!,
      updatedAt: r.updated_at || '',
      branch: r.head_branch ?? null,
    }));

  return { runs, error: null };
}

/**
 * Fetches extended release intelligence (multi-version history, draft/prerelease detection,
 * download counts from GitHub assets, and public hub workflow runs) with caching.
 */
export async function syncReleaseIntelligence(
  baselineProducts: Product[],
  options?: {
    force?: boolean;
    nowMs?: number;
    ttlMs?: number;
    fetchFn?: typeof fetch;
    catalogGeneratedAt?: string;
  }
): Promise<ReleaseIntelligenceSnapshot> {
  const nowMs = options?.nowMs ?? Date.now();
  const ttlMs = options?.ttlMs ?? GITHUB_RELEASE_CACHE_TTL_MS;
  const force = options?.force ?? false;
  const fetchFn = options?.fetchFn ?? fetch;
  const catalogGeneratedAt = options?.catalogGeneratedAt;

  const cached = readIntelligenceCache(catalogGeneratedAt);
  if (cached && !force && nowMs - cached.cachedAtMs < ttlMs) {
    return cached.data;
  }

  const releasedWithRepos = baselineProducts.filter(
    (p) => p.status === 'released' && Boolean(p.githubRepo) && isValidGitHubRepoSlug(p.githubRepo)
  );

  const historyByRepo: Record<string, ParsedReleaseSnapshot[]> = {
    ...(cached?.data.historyByRepo ?? {}),
  };
  const excludedTagsByRepo: Record<string, ExcludedReleaseTagInfo[]> = {
    ...(cached?.data.excludedTagsByRepo ?? {}),
  };

  await Promise.all(
    releasedWithRepos.map(async (product) => {
      const repo = product.githubRepo!;
      const endpoint = `https://api.github.com/repos/${repo}/releases?per_page=15`;
      const res = await fetchGitHubJsonWithRetry<GitHubReleasePayload[]>(endpoint, {
        fetchFn,
        timeoutMs: GITHUB_API_TIMEOUT_MS,
        maxTransientRetries: 1,
      });

      if (res.ok && Array.isArray(res.data)) {
        const parsed = parseReleaseListPayloads(repo, res.data);
        historyByRepo[repo] = parsed.stable;
        excludedTagsByRepo[repo] = parsed.excluded;
      } else if (res.error) {
        logHubEvent(
          res.rateLimited ? 'warn' : 'error',
          'release-history',
          `${repo} history: ${res.error}`,
          `history-err:${repo}:${res.error}`,
          nowMs
        );
      }
    })
  );

  const workflowResult = await fetchHubWorkflowRuns(fetchFn, HUB_DISPATCH_TARGET_REPO);
  if (workflowResult.error) {
    logHubEvent(
      'warn',
      'workflow-status',
      `Actions status unverified: ${workflowResult.error}`,
      `workflow-err:${workflowResult.error}`,
      nowMs
    );
  }

  const snapshot: ReleaseIntelligenceSnapshot = {
    historyByRepo,
    excludedTagsByRepo,
    workflowRuns:
      workflowResult.runs.length > 0 ? workflowResult.runs : (cached?.data.workflowRuns ?? []),
    workflowStatusError: workflowResult.error,
    fetchedAt: new Date(nowMs).toISOString(),
  };

  writeIntelligenceCache({ data: snapshot, cachedAtMs: nowMs, catalogGeneratedAt });
  return snapshot;
}

export interface DispatchValidationResult {
  valid: boolean;
  issues: string[];
}

/**
 * Validates a GitHub `repository_dispatch` payload targeting `itsmecuya/itsme-cuya-developer-hub`.
 */
export function validateDispatchPayload(
  payload: Partial<ReleaseDispatchPayload> | null | undefined
): DispatchValidationResult {
  const issues: string[] = [];
  if (!payload || typeof payload !== 'object') {
    return { valid: false, issues: ['Dispatch payload must be a JSON object.'] };
  }

  if (payload.event_type !== HUB_DISPATCH_EVENT_TYPE) {
    issues.push(
      `Invalid event_type "${String(payload.event_type ?? '')}": expected "${HUB_DISPATCH_EVENT_TYPE}".`
    );
  }

  const client = payload.client_payload;
  if (!client || typeof client !== 'object') {
    issues.push('Missing client_payload object.');
    return { valid: false, issues };
  }

  if (!client.product || !client.product.trim() || client.product === 'REPLACE_WITH_PRODUCT_NAME') {
    issues.push('client_payload.product must be a non-empty official product name.');
  }

  if (!isValidGitHubRepoSlug(client.repository)) {
    issues.push(
      `Invalid client_payload.repository "${String(client.repository ?? '')}": expected "owner/repo".`
    );
  }

  if (!client.tag || !client.tag.trim()) {
    issues.push('client_payload.tag must be a non-empty release tag.');
  }

  if (!isValidHttpsUrl(client.release_url)) {
    issues.push('client_payload.release_url must be a valid HTTPS URL.');
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}

/**
 * Builds and validates a repository_dispatch payload from release metadata.
 */
export function buildDispatchPayloadFromRelease(input: {
  product: string;
  repository: string;
  tag: string;
  releaseUrl: string;
}): { ok: true; payload: ReleaseDispatchPayload } | { ok: false; issues: string[] } {
  const payload: ReleaseDispatchPayload = {
    event_type: HUB_DISPATCH_EVENT_TYPE,
    client_payload: {
      product: input.product.trim(),
      repository: input.repository.trim(),
      tag: input.tag.trim(),
      release_url: input.releaseUrl.trim(),
    },
  };

  const checked = validateDispatchPayload(payload);
  if (!checked.valid) {
    return { ok: false, issues: checked.issues };
  }

  return { ok: true, payload };
}

