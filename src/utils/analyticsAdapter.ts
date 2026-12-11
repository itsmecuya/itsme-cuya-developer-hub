import type { Product } from '../types/hub';
import { getProductLifecycleCounts } from './catalog';
import type { ParsedReleaseSnapshot } from './githubReleases';
import type { HubEventLogEntry } from './logger';

export type AnalyticsPeriod = '7d' | '30d' | '90d' | 'all';

export interface WebsiteTrafficReport {
  providerName: string;
  configured: boolean;
  totalVisits: number | null;
  uniqueVisitors: number | null;
  topProducts: { productId: string; productName: string; visits: number }[];
  reasonIfUnavailable: string;
}

export interface ProductDownloadMetric {
  productId: string;
  productName: string;
  productSlug: string;
  repo: string;
  latestVersion: string | null;
  totalReleaseDownloads: number | null;
  releaseCountTracked: number;
  sourceLabel: string;
}

export interface ReleaseTimelineBucket {
  periodKey: string; // YYYY-MM
  label: string;
  releaseCount: number;
  productNames: string[];
}

export interface AnalyticsSummary {
  period: AnalyticsPeriod;
  traffic: WebsiteTrafficReport;
  downloads: ProductDownloadMetric[];
  combinedGitHubDownloads: number | null;
  releaseTimeline: ReleaseTimelineBucket[];
  totalReleasesInPeriod: number;
  averageApkSizeBytes: number | null;
  lifecycleCounts: ReturnType<typeof getProductLifecycleCounts>;
  integrationAdoption: {
    linkedGitHubRepos: number;
    totalProducts: number;
    liveSyncedCount: number;
  };
  sessionIssueLogCount: number;
}

/**
 * Adapter contract for optional server-side website analytics providers
 * (Vercel Web Analytics, Plausible, or Umami via `/api/analytics`).
 */
export interface AnalyticsProviderAdapter {
  readonly id: string;
  readonly displayName: string;
  getTrafficReport(period: AnalyticsPeriod): Promise<WebsiteTrafficReport>;
}

export class UnconfiguredAnalyticsAdapter implements AnalyticsProviderAdapter {
  readonly id = 'unconfigured';
  readonly displayName = 'Vercel Web Analytics / Plausible (Not Configured)';

  async getTrafficReport(): Promise<WebsiteTrafficReport> {
    return {
      providerName: this.displayName,
      configured: false,
      totalVisits: null,
      uniqueVisitors: null,
      topProducts: [],
      reasonIfUnavailable:
        'Statistik kunjungan website dan produk paling banyak dikunjungi belum tersedia karena provider analitik server-side belum dikonfigurasi.',
    };
  }
}

export function getPeriodCutoffMs(period: AnalyticsPeriod, nowMs: number = Date.now()): number | null {
  if (period === 'all') return null;
  const days = period === '7d' ? 7 : period === '30d' ? 30 : 90;
  return nowMs - days * 24 * 60 * 60 * 1000;
}

export function buildAnalyticsSummary(
  products: Product[],
  historyByRepo: Record<string, ParsedReleaseSnapshot[]>,
  period: AnalyticsPeriod,
  nowMs: number = Date.now(),
  eventLogs: HubEventLogEntry[] = []
): AnalyticsSummary {
  const cutoffMs = getPeriodCutoffMs(period, nowMs);
  const releasedProducts = products.filter((p) => p.status === 'released');
  const lifecycleCounts = getProductLifecycleCounts(products);
  const linkedGitHubRepos = products.filter((p) => Boolean(p.githubRepo)).length;
  const liveSyncedCount = products.filter((p) => p.releaseSync?.source === 'github-live').length;
  const sessionIssueLogCount = eventLogs.filter((l) => l.level !== 'info').length;

  const downloads: ProductDownloadMetric[] = releasedProducts.map((product) => {
    const repo = product.githubRepo ?? '';
    const repoHistory = repo ? historyByRepo[repo] ?? [] : [];

    // Filter releases inside the selected period if timestamps exist
    const filteredSnaps = repoHistory.filter((snap) => {
      if (cutoffMs === null) return true;
      const dateStr = snap.publishedAt ?? snap.publishedDate;
      if (!dateStr) return false;
      const ms = Date.parse(dateStr);
      return Number.isFinite(ms) && ms >= cutoffMs;
    });

    const sourceItems =
      filteredSnaps.length > 0
        ? filteredSnaps.map((s) => ({ count: s.apkDownloadCount }))
        : cutoffMs === null
          ? product.versionHistory.map((h) => ({
              count: typeof h.downloadCount === 'number' ? h.downloadCount : null,
            }))
          : [];

    const validCounts = sourceItems
      .map((i) => i.count)
      .filter((c): c is number => typeof c === 'number' && Number.isFinite(c) && c >= 0);

    const totalReleaseDownloads =
      validCounts.length > 0 ? validCounts.reduce((acc, n) => acc + n, 0) : null;

    return {
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      repo: repo || 'Not linked',
      latestVersion: product.version,
      totalReleaseDownloads,
      releaseCountTracked:
        filteredSnaps.length > 0
          ? filteredSnaps.length
          : cutoffMs === null
            ? product.versionHistory.length
            : 0,
      sourceLabel:
        totalReleaseDownloads !== null
          ? 'GitHub Releases API (assets[].download_count)'
          : 'Data belum tersedia (menunggu live sync GitHub API)',
    };
  });

  const knownTotals = downloads
    .map((d) => d.totalReleaseDownloads)
    .filter((v): v is number => v !== null);
  const combinedGitHubDownloads =
    knownTotals.length > 0 ? knownTotals.reduce((a, b) => a + b, 0) : null;

  // Build real release activity buckets by YYYY-MM
  const bucketMap = new Map<string, { count: number; names: Set<string> }>();
  const sizeSamples: number[] = [];
  let totalReleasesInPeriod = 0;

  for (const product of releasedProducts) {
    const seenVersions = new Set<string>();
    const repoHistory = product.githubRepo ? historyByRepo[product.githubRepo] ?? [] : [];

    const records: { version: string; date: string | null; sizeBytes: number | null }[] =
      repoHistory.length > 0
        ? repoHistory.map((s) => ({
            version: s.version,
            date: s.publishedDate ?? s.publishedAt,
            sizeBytes: s.apkSizeBytes,
          }))
        : product.versionHistory.map((h) => ({
            version: h.version,
            date: h.releaseDate,
            sizeBytes: typeof h.apkSizeBytes === 'number' ? h.apkSizeBytes : null,
          }));

    for (const rec of records) {
      if (seenVersions.has(rec.version)) continue;
      seenVersions.add(rec.version);
      if (!rec.date) continue;
      const ms = Date.parse(rec.date);
      if (!Number.isFinite(ms)) continue;
      if (cutoffMs !== null && ms < cutoffMs) continue;

      totalReleasesInPeriod += 1;
      if (rec.sizeBytes && rec.sizeBytes > 0) {
        sizeSamples.push(rec.sizeBytes);
      }

      const periodKey = rec.date.slice(0, 7);
      const existing = bucketMap.get(periodKey) ?? { count: 0, names: new Set<string>() };
      existing.count += 1;
      existing.names.add(product.name);
      bucketMap.set(periodKey, existing);
    }
  }

  const releaseTimeline: ReleaseTimelineBucket[] = Array.from(bucketMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([periodKey, val]) => ({
      periodKey,
      label: periodKey,
      releaseCount: val.count,
      productNames: Array.from(val.names),
    }));

  const averageApkSizeBytes =
    sizeSamples.length > 0
      ? Math.round(sizeSamples.reduce((a, b) => a + b, 0) / sizeSamples.length)
      : null;

  return {
    period,
    traffic: {
      providerName: 'Vercel Web Analytics / Plausible (Not Configured)',
      configured: false,
      totalVisits: null,
      uniqueVisitors: null,
      topProducts: [],
      reasonIfUnavailable:
        'Provider analitik kunjungan website belum terhubung. Tidak ada angka kunjungan buatan yang ditampilkan.',
    },
    downloads,
    combinedGitHubDownloads,
    releaseTimeline,
    totalReleasesInPeriod,
    averageApkSizeBytes,
    lifecycleCounts,
    integrationAdoption: {
      linkedGitHubRepos,
      totalProducts: products.length,
      liveSyncedCount,
    },
    sessionIssueLogCount,
  };
}

export function exportAnalyticsReportJson(
  summary: AnalyticsSummary,
  freshnessState: 'live' | 'cached' | 'baseline'
): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      freshnessState,
      period: summary.period,
      traffic: {
        providerName: summary.traffic.providerName,
        configured: summary.traffic.configured,
        totalVisits: summary.traffic.totalVisits ?? 'Not Available',
        uniqueVisitors: summary.traffic.uniqueVisitors ?? 'Not Available',
      },
      combinedGitHubDownloads: summary.combinedGitHubDownloads ?? 'Not Available',
      totalReleasesInPeriod: summary.totalReleasesInPeriod,
      lifecycleCounts: summary.lifecycleCounts,
      integrationAdoption: summary.integrationAdoption,
      sessionIssueLogCount: summary.sessionIssueLogCount,
      downloadsByProduct: summary.downloads.map((d) => ({
        ...d,
        totalReleaseDownloads: d.totalReleaseDownloads ?? 'Not Available',
      })),
    },
    null,
    2
  );
}

export function exportAnalyticsReportCsv(summary: AnalyticsSummary): string {
  const headers = ['productId', 'productName', 'repo', 'latestVersion', 'trackedReleases', 'apkDownloads', 'source'];
  const rows = summary.downloads.map((d) =>
    [
      d.productId,
      `"${d.productName.replace(/"/g, '""')}"`,
      d.repo,
      d.latestVersion ?? 'Not Available',
      String(d.releaseCountTracked),
      d.totalReleaseDownloads !== null ? String(d.totalReleaseDownloads) : 'Not Available',
      `"${d.sourceLabel.replace(/"/g, '""')}"`,
    ].join(',')
  );
  return [headers.join(','), ...rows].join('\n');
}
