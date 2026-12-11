import type {
  ExcludedReleaseTagInfo,
  IncompleteReleaseNotice,
  Product,
  ProductLifecycleStage,
  ReleaseChangeEvent,
  WorkflowRunSummary,
} from '../types/hub';
import {
  getProductLifecycleCounts,
  getProductLifecycleStage,
  isAllowedReleaseHostUrl,
  isValidGitHubRepoSlug,
  isValidHttpsUrl,
  isValidSha256Hex,
} from './catalog';
import type { ParsedReleaseSnapshot } from './githubReleases';
import {
  classifyHubFailure,
  type FailureCategory,
  type HubEventLogEntry,
  redactSensitiveText,
} from './logger';

export type IntegrationHealthStatus = 'healthy' | 'issue' | 'unverified';

export interface ProductOperationalRow {
  product: Product;
  lifecycleStage: ProductLifecycleStage;
  syncSource: 'github-live' | 'github-cache' | 'baseline' | 'not-applicable';
  health: IntegrationHealthStatus;
  healthReason: string;
  latestVersion: string | null;
  lastReleaseDate: string | null;
  syncedAt: string | null;
  checksumFormatValid: boolean | null;
  apkUrlValid: boolean | null;
  excludedTagCount: number;
}

export interface ReleaseActivityItem {
  id: string;
  productId: string;
  productName: string;
  productSlug: string;
  version: string;
  date: string;
  summary: string;
  apkSize: string | null;
  releaseUrl: string | null;
  channel: 'stable' | 'prerelease' | 'draft';
}

export interface IntegrationErrorSummaryItem {
  scope: string;
  message: string;
  source: 'sync' | 'workflow' | 'validation';
  category: FailureCategory;
  retryRecommended: boolean;
  guidance: string;
}

export interface DeploymentAdapterStatus {
  provider: 'vercel';
  configured: boolean;
  statusLabel: string;
  detail: string;
  productionUrl: string;
}

export function getDeploymentAdapterStatus(): DeploymentAdapterStatus {
  // Static SPA builds do not embed private Vercel API tokens in client bundles.
  // Deployment status stays explicitly decoupled from GitHub Release sync unless
  // a read-only server-side proxy endpoint supplies verified deployment telemetry.
  return {
    provider: 'vercel',
    configured: false,
    statusLabel: 'Not Connected (Requires Server-Side Token)',
    detail:
      'Production deployment runs on Vercel (itsme-cuya-hub.vercel.app), triggered via GitHub Actions VERCEL_DEPLOY_HOOK_URL. Live Vercel Deployment API status requires a server-side VERCEL_API_TOKEN proxy.',
    productionUrl: 'https://itsme-cuya-hub.vercel.app/',
  };
}

export function evaluateProductIntegrationHealth(
  product: Product,
  excludedTagsCount: number = 0
): ProductOperationalRow {
  const lifecycleStage = getProductLifecycleStage(product);

  if (product.status === 'in_development') {
    const leakedUrl = Boolean(product.downloadUrl || product.githubReleaseUrl);
    return {
      product,
      lifecycleStage,
      syncSource: 'not-applicable',
      health: leakedUrl ? 'issue' : 'unverified',
      healthReason: leakedUrl
        ? 'Blocked state violation: in_development product has release URL.'
        : 'In development — public repository & APK release remain locked.',
      latestVersion: null,
      lastReleaseDate: null,
      syncedAt: null,
      checksumFormatValid: null,
      apkUrlValid: null,
      excludedTagCount: 0,
    };
  }

  const syncSource = product.releaseSync?.source ?? 'baseline';
  const apkUrlValid = isAllowedReleaseHostUrl(product.downloadUrl);
  const checksumFormatValid = product.sha256Checksum
    ? isValidSha256Hex(product.sha256Checksum)
    : null;
  const repoValid = isValidGitHubRepoSlug(product.githubRepo);

  if (!repoValid || !apkUrlValid || !isValidHttpsUrl(product.githubReleaseUrl)) {
    return {
      product,
      lifecycleStage,
      syncSource,
      health: 'issue',
      healthReason: 'Missing or invalid HTTPS GitHub release URL or repository slug.',
      latestVersion: product.version,
      lastReleaseDate: product.releaseDate,
      syncedAt: product.releaseSync?.syncedAt ?? null,
      checksumFormatValid,
      apkUrlValid,
      excludedTagCount: excludedTagsCount,
    };
  }

  if (product.releaseSync?.errorMessage) {
    return {
      product,
      lifecycleStage,
      syncSource,
      health: 'issue',
      healthReason: product.releaseSync.errorMessage,
      latestVersion: product.version,
      lastReleaseDate: product.releaseDate,
      syncedAt: product.releaseSync?.syncedAt ?? null,
      checksumFormatValid,
      apkUrlValid,
      excludedTagCount: excludedTagsCount,
    };
  }

  if (syncSource === 'baseline') {
    return {
      product,
      lifecycleStage,
      syncSource,
      health: 'unverified',
      healthReason: 'Using verified baseline catalog snapshot; live GitHub API sync not yet completed.',
      latestVersion: product.version,
      lastReleaseDate: product.releaseDate,
      syncedAt: null,
      checksumFormatValid,
      apkUrlValid,
      excludedTagCount: excludedTagsCount,
    };
  }

  return {
    product,
    lifecycleStage,
    syncSource,
    health: 'healthy',
    healthReason:
      syncSource === 'github-live'
        ? 'Live GitHub Releases sync active and HTTPS APK asset verified.'
        : 'Served from verified 15-minute GitHub Releases cache.',
    latestVersion: product.version,
    lastReleaseDate: product.releaseDate,
    syncedAt: product.releaseSync?.syncedAt ?? null,
    checksumFormatValid,
    apkUrlValid,
    excludedTagCount: excludedTagsCount,
  };
}

export function buildCommandCenterSnapshot(
  products: Product[],
  historyByRepo: Record<string, ParsedReleaseSnapshot[]>,
  excludedTagsByRepo: Record<string, ExcludedReleaseTagInfo[]>,
  workflowRuns: WorkflowRunSummary[],
  workflowStatusError: string | null
) {
  const counts = getProductLifecycleCounts(products);

  const rows: ProductOperationalRow[] = products.map((product) => {
    const excludedCount = product.githubRepo
      ? (excludedTagsByRepo[product.githubRepo]?.length ?? 0)
      : 0;
    return evaluateProductIntegrationHealth(product, excludedCount);
  });

  const healthyCount = rows.filter((r) => r.health === 'healthy').length;
  const issueCount = rows.filter((r) => r.health === 'issue').length;
  const unverifiedCount = rows.filter((r) => r.health === 'unverified').length;

  const activity: ReleaseActivityItem[] = [];
  const seenActivity = new Set<string>();

  for (const product of products) {
    if (product.status !== 'released') continue;
    for (const item of product.versionHistory) {
      const key = `${product.id}@${item.version}`;
      if (seenActivity.has(key)) continue;
      seenActivity.add(key);
      activity.push({
        id: key,
        productId: product.id,
        productName: product.name,
        productSlug: product.slug,
        version: item.version,
        date: item.releaseDate,
        summary: item.summary,
        apkSize: item.apkSize ?? null,
        releaseUrl: item.githubReleaseUrl ?? product.githubReleaseUrl,
        channel: item.releaseChannel ?? 'stable',
      });
    }

    if (product.githubRepo) {
      const hist = historyByRepo[product.githubRepo] ?? [];
      for (const snap of hist) {
        const key = `${product.id}@${snap.version}`;
        if (seenActivity.has(key)) continue;
        seenActivity.add(key);
        activity.push({
          id: key,
          productId: product.id,
          productName: product.name,
          productSlug: product.slug,
          version: snap.version,
          date: snap.publishedDate ?? '',
          summary: snap.summary,
          apkSize: snap.apkSizeFormatted,
          releaseUrl: snap.htmlUrl,
          channel: 'stable',
        });
      }
    }
  }

  activity.sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  const errors: IntegrationErrorSummaryItem[] = [];
  for (const row of rows) {
    if (row.health === 'issue') {
      const classified = classifyHubFailure(row.healthReason, row.product.releaseSync?.lastHttpStatus);
      errors.push({
        scope: row.product.name,
        message: row.healthReason,
        source: 'sync',
        category: classified.category,
        retryRecommended:
          classified.category === 'network-timeout' || classified.category === 'http-error',
        guidance: classified.retryGuidance,
      });
    }
  }
  if (workflowStatusError) {
    const classified = classifyHubFailure(workflowStatusError);
    errors.push({
      scope: 'GitHub Actions Workflow',
      message: workflowStatusError,
      source: 'workflow',
      category: classified.category,
      retryRecommended:
        classified.category === 'network-timeout' || classified.category === 'http-error',
      guidance: classified.retryGuidance,
    });
  }

  const latestWorkflowRun = workflowRuns[0] ?? null;

  return {
    counts,
    rows,
    healthTotals: {
      healthy: healthyCount,
      issue: issueCount,
      unverified: unverifiedCount,
    },
    activity,
    errors,
    latestWorkflowRun,
    deployment: getDeploymentAdapterStatus(),
  };
}

export function formatFreshnessLabel(state: 'live' | 'cached' | 'baseline'): string {
  switch (state) {
    case 'live':
      return 'Live Data (GitHub REST API)';
    case 'cached':
      return 'Cached Data (15-min Snapshot)';
    default:
      return 'Last Known Baseline (Verified Catalog)';
  }
}

export function buildSanitizedDiagnosticReport(
  snapshot: ReturnType<typeof buildCommandCenterSnapshot>,
  eventLogs: HubEventLogEntry[],
  releaseChanges: ReleaseChangeEvent[],
  incompleteReleases: IncompleteReleaseNotice[],
  freshnessState: 'live' | 'cached' | 'baseline'
): string {
  const payload = {
    generatedAt: new Date().toISOString(),
    freshness: formatFreshnessLabel(freshnessState),
    counts: snapshot.counts,
    healthTotals: snapshot.healthTotals,
    deployment: snapshot.deployment,
    incompleteReleases,
    releaseChanges,
    errors: snapshot.errors.map((err) => ({
      ...err,
      message: redactSensitiveText(err.message),
    })),
    recentSanitizedLogs: eventLogs.slice(0, 30).map((entry) => ({
      ...entry,
      message: redactSensitiveText(entry.message),
    })),
  };

  return JSON.stringify(payload, null, 2);
}
