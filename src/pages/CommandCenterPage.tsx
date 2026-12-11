import { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  GitBranch,
  RefreshCw,
  Server,
  ShieldAlert,
} from 'lucide-react';
import { ConsoleSubNav } from '../components/ConsoleSubNav';
import { ProductLogoSlot } from '../components/ProductAssetSlots';
import { StatusLabel } from '../components/StatusLabel';
import syncStatusData from '../generated/syncStatus.json';
import { useReleases } from '../lib/releases';
import { Link } from '../lib/router';
import type { HubSyncStatusReport } from '../types/manifest';
import {
  buildCommandCenterSnapshot,
  buildSanitizedDiagnosticReport,
  formatFreshnessLabel,
  type IntegrationHealthStatus,
} from '../utils/commandCenter';
import { buildProductPath } from '../utils/routes';

const syncStatusReport = syncStatusData as HubSyncStatusReport;

function HealthIndicator({ health }: { health: IntegrationHealthStatus }) {
  if (health === 'healthy') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 whitespace-nowrap shrink-0">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Healthy</span>
      </span>
    );
  }
  if (health === 'issue') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400 whitespace-nowrap shrink-0">
        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Issue Detected</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] whitespace-nowrap shrink-0">
      <Clock className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
      <span>Unverified</span>
    </span>
  );
}

export function CommandCenterPage() {
  const {
    products,
    historyByRepo,
    excludedTagsByRepo,
    releaseChanges,
    incompleteReleases,
    workflowRuns,
    workflowStatusError,
    eventLogs,
    freshnessState,
    isSyncing,
    lastSyncedAt,
    rateLimited,
    refreshReleases,
  } = useReleases();
  const [visibleActivityCount, setVisibleActivityCount] = useState(8);

  const snapshot = useMemo(
    () =>
      buildCommandCenterSnapshot(
        products,
        historyByRepo,
        excludedTagsByRepo,
        workflowRuns,
        workflowStatusError
      ),
    [products, historyByRepo, excludedTagsByRepo, workflowRuns, workflowStatusError]
  );

  const formattedSyncTime = useMemo(() => {
    if (!lastSyncedAt) return 'Not yet synced in this session';
    try {
      return new Date(lastSyncedAt).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
    } catch {
      return lastSyncedAt;
    }
  }, [lastSyncedAt]);

  const handleExportDiagnostics = () => {
    const json = buildSanitizedDiagnosticReport(
      snapshot,
      eventLogs,
      releaseChanges,
      incompleteReleases,
      freshnessState
    );
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `itsme-cuya-hub-diagnostics-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="space-y-8 border-b border-[#1F212D] pb-8">
        <ConsoleSubNav />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
              Operational Hub
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
              Developer Command Center
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Real-time operational overview of registered ITSME CUYA products, GitHub Release sync states, verifiable Actions workflow status, and deployment boundaries.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleExportDiagnostics}
                className="inline-flex items-center gap-1.5 border border-[#272937] bg-[#13141C] px-3.5 py-2.5 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52] whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Export Diagnostics</span>
              </button>
              <button
                type="button"
                onClick={() => void refreshReleases(true)}
                disabled={isSyncing}
                className="inline-flex items-center gap-2 bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#7C3AED] disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>{isSyncing ? 'Syncing Repositories...' : 'Force Sync All'}</span>
              </button>
            </div>
            <p className="font-mono text-[11px] text-[#71717A] tabular-nums">
              {formatFreshnessLabel(freshnessState)} ·{' '}
              {rateLimited ? 'Rate limit active · ' : ''}
              Last sync: {formattedSyncTime}
            </p>
          </div>
        </div>
      </header>

      {/* 1. Real Catalog & Lifecycle KPI Strip */}
      <section aria-labelledby="command-kpi-heading" className="mt-10">
        <h2 id="command-kpi-heading" className="sr-only">
          Catalog &amp; Integration Metrics
        </h2>
        <dl className="grid grid-cols-2 border border-[#1F212D] bg-[#13141C] sm:grid-cols-3 lg:grid-cols-6 studio-surface-bevel">
          <div className="border-b border-r border-[#1F212D] p-5 lg:border-b-0">
            <dt className="text-xs text-[#71717A]">Registered Products</dt>
            <dd className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#F5F5F7]">
              {snapshot.counts.total}
            </dd>
          </div>
          <div className="border-b border-[#1F212D] p-5 sm:border-r lg:border-b-0">
            <dt className="text-xs text-[#71717A]">Stable</dt>
            <dd className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#C4B5FD]">
              {snapshot.counts.stable}
            </dd>
          </div>
          <div className="border-b border-r border-[#1F212D] p-5 sm:border-r-0 lg:border-b-0 lg:border-r">
            <dt className="text-xs text-[#71717A]">Beta</dt>
            <dd className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#F5F5F7]">
              {snapshot.counts.beta}
            </dd>
          </div>
          <div className="border-b border-[#1F212D] p-5 sm:border-r sm:border-b-0">
            <dt className="text-xs text-[#71717A]">Development</dt>
            <dd className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#A1A1AA]">
              {snapshot.counts.development}
            </dd>
          </div>
          <div className="border-r border-[#1F212D] p-5">
            <dt className="text-xs text-[#71717A]">Archived</dt>
            <dd className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#71717A]">
              {snapshot.counts.archived}
            </dd>
          </div>
          <div className="p-5">
            <dt className="text-xs text-[#71717A]">Healthy Integrations</dt>
            <dd className="mt-2 font-mono text-2xl font-semibold tabular-nums text-emerald-400">
              {snapshot.healthTotals.healthy}/{snapshot.counts.stable}
            </dd>
          </div>
        </dl>
      </section>

      {/* 2. Separate Status Domains: Release Sync vs GitHub Actions Workflow vs Vercel Deployment */}
      <section aria-labelledby="pipeline-status-heading" className="mt-12">
        <div className="border-b border-[#1F212D] pb-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
            Pipeline Separation
          </p>
          <h2 id="pipeline-status-heading" className="mt-1.5 font-display text-2xl font-bold text-[#F5F5F7]">
            Workflow &amp; Deployment Verification
          </h2>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            GitHub Release availability, GitHub Actions CI status, and Vercel Production Deployment status are reported separately and never conflated.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Verifiable GitHub Actions Workflow Status */}
          <article className="border border-[#1F212D] bg-[#13141C] p-6 studio-surface-bevel">
            <div className="flex items-start justify-between gap-4 border-b border-[#1F212D] pb-4">
              <div className="flex items-center gap-2.5">
                <GitBranch className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                    GitHub Actions Workflow
                  </h3>
                  <p className="font-mono text-[11px] text-[#71717A]">
                    itsmecuya/itsme-cuya-developer-hub · release-sync-deploy.yml
                  </p>
                </div>
              </div>
              {snapshot.latestWorkflowRun ? (
                <span className="font-mono text-xs text-[#C4B5FD]">
                  {snapshot.latestWorkflowRun.conclusion ?? snapshot.latestWorkflowRun.status}
                </span>
              ) : (
                <span className="font-mono text-xs text-[#71717A]">Unverified</span>
              )}
            </div>

            {workflowRuns.length > 0 ? (
              <ul className="mt-4 divide-y divide-[#1F212D] text-xs">
                {workflowRuns.slice(0, 4).map((run, idx) => (
                  <li key={`${run.htmlUrl}-${idx}`} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <p className="font-medium text-[#F5F5F7] truncate">{run.workflowName}</p>
                      <p className="font-mono text-[11px] text-[#71717A] tabular-nums">
                        {run.branch ?? 'main'} · {run.updatedAt ? run.updatedAt.slice(0, 10) : 'Recent'}
                      </p>
                    </div>
                    <a
                      href={run.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[#C4B5FD] hover:underline shrink-0"
                    >
                      <span>{run.conclusion ?? run.status}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-4 space-y-2 text-xs text-[#A1A1AA]">
                <p>
                  {workflowStatusError
                    ? `Unable to verify workflow runs from public GitHub API: ${workflowStatusError}`
                    : 'No workflow runs returned yet for itsmecuya/itsme-cuya-developer-hub.'}
                </p>
                <a
                  href="https://github.com/itsmecuya/itsme-cuya-developer-hub/actions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#C4B5FD] hover:underline"
                >
                  <span>Inspect GitHub Actions directly</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            )}
          </article>

          {/* Distinct Vercel Deployment Status */}
          <article className="border border-[#1F212D] bg-[#13141C] p-6 studio-surface-bevel">
            <div className="flex items-start justify-between gap-4 border-b border-[#1F212D] pb-4">
              <div className="flex items-center gap-2.5">
                <Server className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                    Vercel Production Deployment
                  </h3>
                  <p className="font-mono text-[11px] text-[#71717A]">
                    https://itsme-cuya-hub.vercel.app/
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-[#A1A1AA]">
                {snapshot.deployment.configured ? 'Connected' : 'Not Connected'}
              </span>
            </div>

            <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#A1A1AA]">
              <p className="font-medium text-[#F5F5F7]">{snapshot.deployment.statusLabel}</p>
              <p>{snapshot.deployment.detail}</p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={snapshot.deployment.productionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#C4B5FD] hover:underline"
                >
                  <span>Open Production URL</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <Link
                  to="/docs"
                  className="font-mono text-[11px] text-[#A1A1AA] hover:text-[#F5F5F7]"
                >
                  Setup Vercel Deploy Hook →
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 2b. Automated Upstream Sync & Migration Observability */}
      <section aria-labelledby="sync-engine-heading" className="mt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#1F212D] pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
              Manifest &amp; Asset Engine
            </p>
            <h2 id="sync-engine-heading" className="mt-1.5 font-display text-2xl font-bold text-[#F5F5F7]">
              Automated Catalog Synchronization Report
            </h2>
            <p className="mt-1 text-xs text-[#A1A1AA]">
              Generated snapshot from upstream product manifests, local asset imports, repository docs, and changelogs.
            </p>
          </div>
          <span className="font-mono text-xs text-[#C4B5FD]">
            Status: {syncStatusReport.overallStatus} · Event: {syncStatusReport.eventType}
          </span>
        </div>

        <dl className="mt-6 grid grid-cols-2 border border-[#1F212D] bg-[#13141C] text-xs sm:grid-cols-4 studio-surface-bevel">
          <div className="border-b border-r border-[#1F212D] p-4 sm:border-b-0">
            <dt className="text-[#71717A]">Manifest-Synced Apps</dt>
            <dd className="mt-1.5 font-mono text-xl font-semibold tabular-nums text-[#F5F5F7]">
              {syncStatusReport.totals.syncedProducts}/{syncStatusReport.totals.totalProducts}
            </dd>
          </div>
          <div className="border-b border-[#1F212D] p-4 sm:border-b-0 sm:border-r">
            <dt className="text-[#71717A]">Imported Local Assets</dt>
            <dd className="mt-1.5 font-mono text-xl font-semibold tabular-nums text-[#C4B5FD]">
              {syncStatusReport.totals.importedAssets}
            </dd>
          </div>
          <div className="border-r border-[#1F212D] p-4">
            <dt className="text-[#71717A]">Imported Doc Sections</dt>
            <dd className="mt-1.5 font-mono text-xl font-semibold tabular-nums text-[#F5F5F7]">
              {syncStatusReport.totals.importedDocs}
            </dd>
          </div>
          <div className="p-4">
            <dt className="text-[#71717A]">Last Engine Sync</dt>
            <dd className="mt-1.5 font-mono text-xs tabular-nums text-[#A1A1AA]">
              {syncStatusReport.lastSuccessfulSyncAt
                ? syncStatusReport.lastSuccessfulSyncAt.slice(0, 19).replace('T', ' ') + ' UTC'
                : 'Not recorded'}
            </dd>
          </div>
        </dl>

        <div className="mt-4 overflow-x-auto border border-[#1F212D]">
          <table className="w-full min-w-[720px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#1F212D] bg-[#11121A] font-mono text-[11px] uppercase text-[#71717A]">
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-3 py-3 font-medium">Manifest Source</th>
                <th className="px-3 py-3 font-medium">Migration Status</th>
                <th className="px-3 py-3 font-medium">Commit</th>
                <th className="px-3 py-3 font-medium">Assets</th>
                <th className="px-3 py-3 font-medium">Docs</th>
                <th className="px-4 py-3 font-medium">Notes / Warnings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F212D]">
              {syncStatusReport.products.map((item) => (
                <tr key={item.productId} className="hover:bg-[#13141C]/60">
                  <td className="px-4 py-3 font-medium text-[#F5F5F7]">
                    {item.productName}
                  </td>
                  <td className="px-3 py-3 font-mono text-[#A1A1AA]">
                    {item.manifestSource}
                  </td>
                  <td className="px-3 py-3 font-mono">
                    <span
                      className={
                        item.migrationStatus === 'synced'
                          ? 'text-emerald-400'
                          : item.migrationStatus === 'pending-manifest'
                            ? 'text-amber-300'
                            : 'text-[#71717A]'
                      }
                    >
                      {item.migrationStatus}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-mono text-[#A1A1AA]">
                    {item.sourceCommitSha ? item.sourceCommitSha.slice(0, 7) : '—'}
                  </td>
                  <td className="px-3 py-3 font-mono tabular-nums text-[#F5F5F7]">
                    {item.importedAssetsCount}
                  </td>
                  <td className="px-3 py-3 font-mono tabular-nums text-[#F5F5F7]">
                    {item.importedDocsCount}
                  </td>
                  <td className="px-4 py-3 text-[#A1A1AA]">
                    {item.validationErrors.length > 0
                      ? item.validationErrors[0]
                      : item.validationWarnings.length > 0
                        ? item.validationWarnings[0]
                        : 'Verified cleanly'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Registered Products Operational Table */}
      <section aria-labelledby="product-matrix-heading" className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#1F212D] pb-4">
          <div>
            <h2 id="product-matrix-heading" className="font-display text-2xl font-bold text-[#F5F5F7]">
              Registered Product &amp; Sync Matrix
            </h2>
            <p className="mt-1 text-xs text-[#A1A1AA]">
              Click any product name to open its dedicated specification, release comparison, and download guard view.
            </p>
          </div>
          <span className="font-mono text-xs tabular-nums text-[#71717A]">
            {snapshot.rows.length} registered entries
          </span>
        </div>

        <div className="overflow-x-auto border-b border-[#1F212D]">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#1F212D] font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                <th className="py-3.5 pr-4 font-medium">Product</th>
                <th className="py-3.5 px-3 font-medium">Stage</th>
                <th className="py-3.5 px-3 font-medium">Latest Version</th>
                <th className="py-3.5 px-3 font-medium">Last Release</th>
                <th className="py-3.5 px-3 font-medium">Sync Source</th>
                <th className="py-3.5 px-3 font-medium">Integration Health</th>
                <th className="py-3.5 pl-3 text-right font-medium">Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F212D]">
              {snapshot.rows.map((row) => (
                <tr key={row.product.id} className="transition-colors hover:bg-[#13141C]/70">
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-3">
                      <ProductLogoSlot product={row.product} size="sm" />
                      <div>
                        <Link
                          to={buildProductPath(row.product.slug)}
                          className="font-display text-sm font-semibold text-[#F5F5F7] hover:text-[#C4B5FD]"
                        >
                          {row.product.name}
                        </Link>
                        <p className="font-mono text-[11px] text-[#71717A]">
                          {row.product.githubRepo ?? 'Private / Local Track'}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="space-y-0.5">
                      <StatusLabel status={row.product.status} />
                      <p className="font-mono text-[10px] uppercase text-[#71717A]">
                        {row.lifecycleStage}
                      </p>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 font-mono tabular-nums text-[#F5F5F7]">
                    {row.latestVersion ? `v${row.latestVersion}` : '—'}
                  </td>
                  <td className="py-3.5 px-3 font-mono tabular-nums text-[#A1A1AA]">
                    {row.lastReleaseDate ?? '—'}
                  </td>
                  <td className="py-3.5 px-3 font-mono text-[#A1A1AA]">
                    {row.syncSource}
                    {row.excludedTagCount > 0 ? ` (${row.excludedTagCount} pre/draft)` : ''}
                  </td>
                  <td className="py-3.5 px-3">
                    <HealthIndicator health={row.health} />
                    <p className="mt-0.5 max-w-[26ch] text-[11px] text-[#71717A] truncate" title={row.healthReason}>
                      {row.healthReason}
                    </p>
                  </td>
                  <td className="py-3.5 pl-3 text-right">
                    <Link
                      to={buildProductPath(row.product.slug)}
                      className="inline-flex items-center gap-1 font-medium text-[#C4B5FD] hover:text-[#F5F5F7] whitespace-nowrap"
                    >
                      <span>Inspect</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Release Activity Ledger + Integration Error Summary */}
      <section className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#1F212D] pb-4">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
                Release Activity History
              </h2>
            </div>
            <Link to="/changelog" className="text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7]">
              Full Changelog →
            </Link>
          </div>

          {snapshot.activity.length === 0 ? (
            <p className="py-8 text-sm text-[#A1A1AA]">No release activity records available yet.</p>
          ) : (
            <div>
              <ul className="divide-y divide-[#1F212D] border-b border-[#1F212D]">
                {snapshot.activity.slice(0, visibleActivityCount).map((item) => (
                  <li key={item.id} className="py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <Link
                          to={buildProductPath(item.productSlug)}
                          className="font-display text-sm font-semibold text-[#F5F5F7] hover:text-[#C4B5FD]"
                        >
                          {item.productName}
                        </Link>
                        <span className="font-mono text-xs text-[#C4B5FD] tabular-nums">
                          v{item.version}
                        </span>
                        {item.apkSize && (
                          <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
                            · {item.apkSize}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-xs text-[#71717A] tabular-nums">
                        {item.date || 'Published'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">{item.summary}</p>
                  </li>
                ))}
              </ul>
              {snapshot.activity.length > visibleActivityCount && (
                <button
                  type="button"
                  onClick={() => setVisibleActivityCount((prev) => prev + 8)}
                  className="mt-4 border border-[#272937] bg-[#13141C] px-3.5 py-2 text-xs font-medium text-[#C4B5FD] hover:border-[#3A3D52]"
                >
                  Show More Activity ({snapshot.activity.length - visibleActivityCount} remaining)
                </button>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#1F212D] pb-4">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
                Integration Error &amp; Release Intelligence
              </h2>
            </div>
            <Link to="/security" className="text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7]">
              Security Center →
            </Link>
          </div>

          {releaseChanges.length > 0 && (
            <div className="mt-4 border border-[#1F212D] bg-[#13141C] p-3.5 text-xs">
              <p className="font-mono text-[11px] uppercase text-[#C4B5FD]">
                Detected Release Transitions ({releaseChanges.length})
              </p>
              <ul className="mt-1.5 space-y-1 text-[#A1A1AA]">
                {releaseChanges.slice(0, 4).map((evt) => (
                  <li key={`${evt.repo}:${evt.newTag}`} className="font-mono text-[11px]">
                    {evt.productName}: {evt.previousTag ?? 'baseline'} → {evt.newTag}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {incompleteReleases.length > 0 && (
            <div className="mt-4 border border-amber-500/30 bg-[#13141C] p-3.5 text-xs">
              <p className="font-mono text-[11px] uppercase text-amber-400">
                Incomplete Release Metadata ({incompleteReleases.length})
              </p>
              <ul className="mt-1.5 space-y-1 text-[#D4D4D8]">
                {incompleteReleases.map((item) => (
                  <li key={item.productId}>
                    {item.productName}: missing {item.missingFields.join(', ')}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {snapshot.errors.length === 0 ? (
            <div className="border-b border-[#1F212D] py-6 text-xs leading-relaxed text-[#A1A1AA]">
              <p className="font-medium text-emerald-400">No active integration errors detected.</p>
              <p className="mt-1">
                All configured released repositories passed sync or baseline verification without active HTTP/network failures.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#1F212D] border-b border-[#1F212D]">
              {snapshot.errors.map((err, idx) => (
                <li key={`${err.scope}-${idx}`} className="py-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[11px] uppercase text-amber-400">
                      {err.source} · {err.scope}
                    </p>
                    <span className="font-mono text-[10px] text-[#71717A]">
                      [{err.category}] {err.retryRecommended ? 'Retryable' : 'Action Needed'}
                    </span>
                  </div>
                  <p className="mt-1 text-[#D4D4D8]">{err.message}</p>
                  <p className="mt-1 text-[11px] text-[#A1A1AA]">Guidance: {err.guidance}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
