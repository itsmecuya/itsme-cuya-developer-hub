import type {
  ChangelogChanges,
  ChangelogEntry,
  Product,
  ProductVersionHistoryItem,
} from '../types/hub';
import { isValidGitHubRepoSlug, isValidHttpsUrl } from './catalog';

export const GITHUB_RELEASE_CACHE_KEY = 'itsme-cuya-github-releases-v2';
export const GITHUB_RELEASE_CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
export const GITHUB_API_TIMEOUT_MS = 6000;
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
}

type ReleaseCacheStore = Record<string, CachedRepoRecord>;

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
  return baseMatch ?? null;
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
    // Strip inline Markdown link wrappers [label](url) -> label
    normalized = normalized.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1');
  }

  normalized = decodeHtmlEntities(normalized).replace(/\r\n/g, '\n');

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
  const versionCode = extractVersionCodeFromApkName(apkAsset.name, version);
  const sha256Checksum = normalizeSha256Digest(apkAsset.digest);
  const publishedDate = formatIsoDateOnly(payload.published_at);
  const { summary, changes } = parseReleaseNotesBody(payload.body);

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
  options?: { stale?: boolean; rateLimited?: boolean; errorMessage?: string | null }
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
    versionCode: nextVersionCode ?? undefined,
    releaseDate: snapshot.publishedDate ?? product.releaseDate ?? 'Published',
    summary: snapshot.summary,
    architecture: product.architecture ?? undefined,
    apkSize: snapshot.apkSizeFormatted,
    downloadUrl: snapshot.apkDownloadUrl,
    githubReleaseUrl: snapshot.htmlUrl,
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
    },
  };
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

export function readReleaseCache(): ReleaseCacheStore {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return {};
    const raw = window.localStorage.getItem(GITHUB_RELEASE_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ReleaseCacheStore;
    return parsed && typeof parsed === 'object' ? parsed : {};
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

export async function fetchLatestReleaseFromGitHub(
  repo: string,
  fetchFn: typeof fetch = fetch,
  timeoutMs: number = GITHUB_API_TIMEOUT_MS
): Promise<{
  ok: boolean;
  snapshot?: ParsedReleaseSnapshot;
  rateLimited?: boolean;
  error?: string;
}> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const endpoint = `https://api.github.com/repos/${repo}/releases/latest`;
    const res = await fetchFn(endpoint, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    });

    if (res.status === 403 || res.status === 429) {
      return {
        ok: false,
        rateLimited: true,
        error: `GitHub API rate limit (${res.status})`,
      };
    }

    if (!res.ok) {
      return {
        ok: false,
        error: `GitHub API returned HTTP ${res.status}`,
      };
    }

    const json = (await res.json()) as GitHubReleasePayload;
    const validated = validateAndParseGitHubRelease(repo, json);
    if (validated.valid === false) {
      return { ok: false, error: validated.reason };
    }

    return { ok: true, snapshot: validated.snapshot };
  } catch (err) {
    const message =
      err instanceof Error && err.name === 'AbortError'
        ? 'GitHub API request timed out'
        : err instanceof Error
          ? err.message
          : 'Network error fetching GitHub release';
    return { ok: false, error: message };
  } finally {
    clearTimeout(timer);
  }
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

    const cache = readReleaseCache();
    const nextCache: ReleaseCacheStore = { ...cache };
    const snapshots: Record<string, ParsedReleaseSnapshot> = {};
    const sourceByRepo: Record<string, 'github-live' | 'github-cache'> = {};
    const errorByRepo: Record<string, string> = {};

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
        if (result.ok && result.snapshot) {
          snapshots[repo] = result.snapshot;
          sourceByRepo[repo] = 'github-live';
          nextCache[repo] = {
            snapshot: result.snapshot,
            cachedAtMs: nowMs,
          };
          return;
        }

        errorCount += 1;
        if (result.rateLimited) {
          rateLimited = true;
        }
        if (result.error) {
          errorByRepo[repo] = result.error;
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
      if (!snap) {
        return {
          ...product,
          releaseSync: {
            source: 'baseline' as const,
            syncedAt: product.releaseSync?.syncedAt ?? null,
            stale: Boolean(repoError),
            rateLimited,
            errorMessage: repoError ?? null,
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

