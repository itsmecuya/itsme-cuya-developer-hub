import type { Product, WorkflowRunSummary } from '../types/hub';
import { HUB_DISPATCH_EVENT_TYPE, GITHUB_API_TIMEOUT_MS, GITHUB_MAX_TRANSIENT_RETRIES, GITHUB_RELEASE_CACHE_TTL_MS } from './githubReleases';

export type IntegrationAdapterState =
  | 'active'
  | 'cached'
  | 'baseline'
  | 'not-connected'
  | 'not-configured'
  | 'unavailable'
  | 'failed';

export interface ApiEndpointSpec {
  id: string;
  name: string;
  method: 'GET' | 'POST';
  endpoint: string;
  authModel: string;
  versioning: string;
  rateLimitPolicy: string;
  idempotency: string;
  errorContract: string;
  description: string;
  status: 'active' | 'not-configured';
}

export interface IntegrationRegistryEntry {
  id: string;
  name: string;
  provider: string;
  scope: string;
  state: IntegrationAdapterState;
  stateLabel: string;
  detail: string;
  targetUrl?: string | null;
  requiresServerSideSecret: boolean;
}

export const DISPATCH_WEBHOOK_SPEC = {
  eventType: HUB_DISPATCH_EVENT_TYPE,
  endpoint: 'https://api.github.com/repos/itsmecuya/itsme-cuya-developer-hub/dispatches',
  requiredHeader: 'Authorization: Bearer <DEVELOPER_HUB_DISPATCH_TOKEN>',
  requiredPermission: 'Fine-Grained PAT scoped to itsmecuya/itsme-cuya-developer-hub (Contents: Read and write)',
  retryPolicy: `Browser client: ${GITHUB_API_TIMEOUT_MS}ms timeout, max ${GITHUB_MAX_TRANSIENT_RETRIES} transient retries (exponential backoff); zero retries on 403/429.`,
  cachePolicy: `${Math.round(GITHUB_RELEASE_CACHE_TTL_MS / 60_000)}-minute localStorage snapshot TTL with baseline fallback.`,
  idempotency: 'Release snapshots dedupe by repository + release tag; repeat dispatches trigger deterministic verification builds.',
  sampleCurl: `curl -X POST \\\n  -H "Accept: application/vnd.github+json" \\\n  -H "Authorization: Bearer $DEVELOPER_HUB_DISPATCH_TOKEN" \\\n  https://api.github.com/repos/itsmecuya/itsme-cuya-developer-hub/dispatches \\\n  -d '{"event_type":"${HUB_DISPATCH_EVENT_TYPE}","client_payload":{"product":"CUYARA Core","repository":"itsmecuya/CUYARA-Core","tag":"v1.0.0","release_url":"https://github.com/itsmecuya/CUYARA-Core/releases/tag/v1.0.0"}}'`,
};

export function getApiEndpointCatalog(): ApiEndpointSpec[] {
  return [
    {
      id: 'github-release-latest',
      name: 'GitHub Release Latest',
      method: 'GET',
      endpoint: 'https://api.github.com/repos/itsmecuya/{repo}/releases/latest',
      authModel: 'Public unauthenticated REST API (read-only public repositories)',
      versioning: 'Accept: application/vnd.github+json (REST v3)',
      rateLimitPolicy: '60 req/hr unauthenticated per IP · immediate fallback to cache on 403/429',
      idempotency: 'Idempotent read · 15-minute localStorage snapshot cache',
      errorContract: 'HTTP 403/429 -> cached/baseline fallback + sanitized event log',
      description: 'Fetches the latest stable GitHub Release for registered released products, excluding drafts and prereleases.',
      status: 'active',
    },
    {
      id: 'github-release-history',
      name: 'GitHub Release History',
      method: 'GET',
      endpoint: 'https://api.github.com/repos/itsmecuya/{repo}/releases?per_page=15',
      authModel: 'Public unauthenticated REST API',
      versioning: 'REST v3',
      rateLimitPolicy: 'Shared IP quota · bounded retry on 5xx/network only',
      idempotency: 'Idempotent read · deduped by productId@version',
      errorContract: 'Graceful degradation to catalog baseline versionHistory',
      description: 'Populates multi-version history, APK asset sizes, download counts, and excluded draft/prerelease tag diagnostics.',
      status: 'active',
    },
    {
      id: 'github-actions-runs',
      name: 'Hub CI Workflow Runs',
      method: 'GET',
      endpoint: 'https://api.github.com/repos/itsmecuya/itsme-cuya-developer-hub/actions/runs?per_page=5',
      authModel: 'Public read-only GitHub Actions API',
      versioning: 'REST v3',
      rateLimitPolicy: 'Cached via intelligence snapshot (15-min TTL)',
      idempotency: 'Idempotent read',
      errorContract: 'Shows explicit workflowStatusError instead of synthetic green state',
      description: 'Retrieves latest Release Sync & Vercel Deploy workflow status for the Command Center.',
      status: 'active',
    },
    {
      id: 'github-repository-dispatch',
      name: 'Cross-Repo Release Dispatch',
      method: 'POST',
      endpoint: 'https://api.github.com/repos/itsmecuya/itsme-cuya-developer-hub/dispatches',
      authModel: 'GitHub Secret DEVELOPER_HUB_DISPATCH_TOKEN (server/CI only)',
      versioning: 'event_type: "product-release-published"',
      rateLimitPolicy: 'Triggered once per GitHub release publication',
      idempotency: 'Receiver workflow re-verifies full catalog build and tests deterministically',
      errorContract: 'HTTP 401/403 indicates missing token scope; HTTP 404 indicates repository/token mismatch',
      description: 'Used by templates/github-workflows/notify-developer-hub.yml to notify the Developer Hub when an app publishes a release.',
      status: 'active',
    },
    {
      id: 'analytics-proxy-adapter',
      name: 'Website Analytics Adapter',
      method: 'GET',
      endpoint: '/api/analytics?period=7d|30d|90d|all',
      authModel: 'Server-side ANALYTICS_API_TOKEN only (never exposed to browser)',
      versioning: 'Adapter v1 contract (UnconfiguredAnalyticsAdapter)',
      rateLimitPolicy: 'Controlled by server-side serverless route when provisioned',
      idempotency: 'Read-only aggregation query',
      errorContract: 'Returns configured: false and null counters until server adapter is deployed',
      description: 'Optional serverless proxy contract for connecting Vercel Web Analytics, Plausible, or Umami.',
      status: 'not-configured',
    },
    {
      id: 'vercel-deployment-proxy',
      name: 'Vercel Deployment Status Adapter',
      method: 'GET',
      endpoint: '/api/deployment-status',
      authModel: 'Server-side VERCEL_API_TOKEN + VERCEL_PROJECT_ID only',
      versioning: 'Adapter v1 contract (getDeploymentAdapterStatus)',
      rateLimitPolicy: 'Controlled by server-side proxy when provisioned',
      idempotency: 'Read-only status lookup',
      errorContract: 'Reports "Not Connected (Requires Server-Side Token)" instead of guessing production status',
      description: 'Optional read-only deployment telemetry adapter separate from GitHub Release sync and CI build status.',
      status: 'not-configured',
    },
  ];
}

export function buildIntegrationRegistry(
  products: Product[],
  workflowRuns: WorkflowRunSummary[],
  workflowStatusError: string | null,
  freshnessState: 'live' | 'cached' | 'baseline'
): IntegrationRegistryEntry[] {
  const entries: IntegrationRegistryEntry[] = [];

  for (const product of products) {
    if (product.status !== 'released' || !product.githubRepo) continue;
    const src = product.releaseSync?.source ?? 'baseline';
    const hasErr = Boolean(product.releaseSync?.errorMessage);
    let state: IntegrationAdapterState = 'baseline';
    let stateLabel = 'Last Known Baseline';

    if (hasErr) {
      state = 'failed';
      stateLabel = 'Sync Failed (Fallback Active)';
    } else if (src === 'github-live') {
      state = 'active';
      stateLabel = 'Live Data Active';
    } else if (src === 'github-cache') {
      state = 'cached';
      stateLabel = 'Cached Snapshot';
    }

    entries.push({
      id: `github-release-${product.id}`,
      name: `${product.name} Releases`,
      provider: 'GitHub Releases API',
      scope: product.githubRepo,
      state,
      stateLabel,
      detail: hasErr
        ? product.releaseSync!.errorMessage!
        : src === 'github-live'
          ? `Synchronized live v${product.version ?? '—'}`
          : src === 'github-cache'
            ? `Serving verified 15m cached snapshot v${product.version ?? '—'}`
            : `Verified catalog baseline v${product.version ?? '—'} (live sync pending)`,
      targetUrl: product.githubReleaseUrl,
      requiresServerSideSecret: false,
    });
  }

  entries.push({
    id: 'hub-actions-workflow',
    name: 'Release Sync & Vercel Deploy CI',
    provider: 'GitHub Actions API',
    scope: 'itsmecuya/itsme-cuya-developer-hub',
    state: workflowStatusError
      ? 'unavailable'
      : workflowRuns.length > 0
        ? freshnessState === 'live'
          ? 'active'
          : 'cached'
        : 'unavailable',
    stateLabel: workflowStatusError
      ? 'Unavailable'
      : workflowRuns.length > 0
        ? workflowRuns[0].conclusion ?? workflowRuns[0].status
        : 'Unavailable',
    detail: workflowStatusError
      ? workflowStatusError
      : workflowRuns.length > 0
        ? `Latest run: ${workflowRuns[0].workflowName} (${workflowRuns[0].updatedAt.slice(0, 10)})`
        : 'No public Actions workflow run metadata loaded yet.',
    targetUrl: 'https://github.com/itsmecuya/itsme-cuya-developer-hub/actions',
    requiresServerSideSecret: false,
  });

  entries.push({
    id: 'vercel-deploy-hook',
    name: 'Vercel Production Deploy Hook',
    provider: 'GitHub Actions -> Vercel',
    scope: 'itsme-cuya-hub',
    state: 'not-connected',
    stateLabel: 'Not Connected to Browser',
    detail: 'Triggered server-side from release-sync-deploy.yml via secrets.VERCEL_DEPLOY_HOOK_URL; live Deployment API readout requires a server proxy.',
    targetUrl: 'https://itsme-cuya-hub.vercel.app/',
    requiresServerSideSecret: true,
  });

  entries.push({
    id: 'website-analytics-adapter',
    name: 'Website Traffic Analytics',
    provider: 'Vercel / Plausible / Umami Adapter',
    scope: 'UnconfiguredAnalyticsAdapter',
    state: 'not-configured',
    stateLabel: 'Not Configured',
    detail: 'No client-side synthetic counters. Provision /api/analytics with server-side ANALYTICS_API_TOKEN to activate traffic reporting.',
    targetUrl: null,
    requiresServerSideSecret: true,
  });

  return entries;
}
