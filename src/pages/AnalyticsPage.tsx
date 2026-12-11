import { useMemo, useState } from 'react';
import { BarChart3, Download, Globe, Info, TrendingUp } from 'lucide-react';
import { ConsoleSubNav } from '../components/ConsoleSubNav';
import { useReleases } from '../lib/releases';
import { Link } from '../lib/router';
import {
  type AnalyticsPeriod,
  buildAnalyticsSummary,
  exportAnalyticsReportCsv,
  exportAnalyticsReportJson,
} from '../utils/analyticsAdapter';
import { formatByteSize } from '../utils/githubReleases';
import { buildProductPath } from '../utils/routes';

const PERIOD_OPTIONS: { value: AnalyticsPeriod; label: string }[] = [
  { value: '7d', label: '7 Days' },
  { value: '30d', label: '30 Days' },
  { value: '90d', label: '90 Days' },
  { value: 'all', label: 'All Time' },
];

function triggerTextDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function AnalyticsPage() {
  const { products, historyByRepo, eventLogs, freshnessState } = useReleases();
  const [period, setPeriod] = useState<AnalyticsPeriod>('all');

  const summary = useMemo(
    () => buildAnalyticsSummary(products, historyByRepo, period, Date.now(), eventLogs),
    [products, historyByRepo, period, eventLogs]
  );

  const maxTimelineCount = Math.max(
    1,
    ...summary.releaseTimeline.map((bucket) => bucket.releaseCount)
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="space-y-8 border-b border-[#1F212D] pb-8">
        <ConsoleSubNav />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
              Factual Telemetry &amp; Adapters
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
              Product Analytics
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Verified release activity over time, public GitHub Release asset download telemetry when available, and transparent empty states for unconfigured website analytics providers.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  triggerTextDownload(
                    `itsme-cuya-analytics-${period}.json`,
                    exportAnalyticsReportJson(summary, freshnessState),
                    'application/json'
                  )
                }
                className="border border-[#272937] bg-[#13141C] px-3 py-1.5 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
              >
                Export JSON
              </button>
              <button
                type="button"
                onClick={() =>
                  triggerTextDownload(
                    `itsme-cuya-analytics-${period}.csv`,
                    exportAnalyticsReportCsv(summary),
                    'text/csv'
                  )
                }
                className="border border-[#272937] bg-[#13141C] px-3 py-1.5 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
              >
                Export CSV
              </button>
            </div>

            <div
              role="group"
              aria-label="Filter analytics period"
              className="inline-flex items-center border border-[#1F212D] bg-[#13141C] p-1"
            >
              {PERIOD_OPTIONS.map((opt) => {
                const active = period === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setPeriod(opt.value)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#8B5CF6] text-white'
                        : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* 1. Honest Summary KPI Row */}
      <section aria-labelledby="analytics-kpi-heading" className="mt-10">
        <h2 id="analytics-kpi-heading" className="sr-only">
          Analytics Summary
        </h2>
        <dl className="grid grid-cols-1 border border-[#1F212D] bg-[#13141C] sm:grid-cols-2 lg:grid-cols-4 studio-surface-bevel">
          <div className="border-b border-[#1F212D] p-5 sm:border-r lg:border-b-0">
            <dt className="text-xs text-[#71717A]">Website Visits</dt>
            <dd className="mt-2 font-mono text-xl font-semibold tabular-nums text-[#A1A1AA]">
              {summary.traffic.totalVisits !== null
                ? summary.traffic.totalVisits.toLocaleString()
                : 'Belum tersedia'}
            </dd>
            <p className="mt-1 text-[11px] text-[#71717A]">Provider analitik belum terhubung</p>
          </div>

          <div className="border-b border-[#1F212D] p-5 lg:border-b-0 lg:border-r">
            <dt className="text-xs text-[#71717A]">GitHub APK Downloads</dt>
            <dd className="mt-2 font-mono text-xl font-semibold tabular-nums text-[#F5F5F7]">
              {summary.combinedGitHubDownloads !== null
                ? summary.combinedGitHubDownloads.toLocaleString()
                : 'Belum tersedia'}
            </dd>
            <p className="mt-1 text-[11px] text-[#71717A]">
              Sumber: GitHub Releases API
            </p>
          </div>

          <div className="border-b border-[#1F212D] p-5 sm:border-b-0 sm:border-r">
            <dt className="text-xs text-[#71717A]">Releases in Period</dt>
            <dd className="mt-2 font-mono text-xl font-semibold tabular-nums text-[#C4B5FD]">
              {summary.totalReleasesInPeriod}
            </dd>
            <p className="mt-1 text-[11px] text-[#71717A]">Verified stable builds</p>
          </div>

          <div className="p-5">
            <dt className="text-xs text-[#71717A]">Average APK Footprint</dt>
            <dd className="mt-2 font-mono text-xl font-semibold tabular-nums text-[#F5F5F7]">
              {summary.averageApkSizeBytes !== null
                ? formatByteSize(summary.averageApkSizeBytes)
                : 'Belum tersedia'}
            </dd>
            <p className="mt-1 text-[11px] text-[#71717A]">Across releases with size metadata</p>
          </div>
        </dl>
      </section>

      {/* 2. Release Activity Chart & Website Traffic Adapter Empty State */}
      <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Release Activity Over Time */}
        <article className="border border-[#1F212D] bg-[#13141C] p-6 lg:col-span-7 studio-surface-bevel">
          <div className="flex items-center justify-between border-b border-[#1F212D] pb-4">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <div>
                <h2 className="font-display text-lg font-semibold text-[#F5F5F7]">
                  Release Activity Over Time
                </h2>
                <p className="text-xs text-[#71717A]">
                  Monthly published stable releases from verified catalog &amp; GitHub history
                </p>
              </div>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#C4B5FD]">
              {summary.totalReleasesInPeriod} total
            </span>
          </div>

          {summary.releaseTimeline.length === 0 ? (
            <div className="py-12 text-center">
              <BarChart3 className="mx-auto h-6 w-6 text-[#71717A]" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium text-[#F5F5F7]">
                No releases published inside "{PERIOD_OPTIONS.find((p) => p.value === period)?.label}".
              </p>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Switch the period filter to "All Time" to inspect all historical stable releases.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {summary.releaseTimeline.map((bucket) => {
                const widthPercent = Math.max(
                  12,
                  Math.round((bucket.releaseCount / maxTimelineCount) * 100)
                );
                return (
                  <div key={bucket.periodKey} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono tabular-nums text-[#F5F5F7]">
                        {bucket.label}
                      </span>
                      <span className="text-[#A1A1AA]">
                        {bucket.productNames.join(', ')} ·{' '}
                        <span className="font-mono tabular-nums text-[#C4B5FD]">
                          {bucket.releaseCount} {bucket.releaseCount === 1 ? 'release' : 'releases'}
                        </span>
                      </span>
                    </div>
                    <div className="h-2.5 w-full bg-[#0B0B10] border border-[#1F212D]">
                      <div
                        className="h-full bg-[#8B5CF6]"
                        style={{ width: `${widthPercent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </article>

        {/* Website Visits & Most Visited Products (Honest Empty State) */}
        <article className="border border-[#1F212D] bg-[#13141C] p-6 lg:col-span-5 studio-surface-bevel">
          <div className="flex items-center justify-between border-b border-[#1F212D] pb-4">
            <div className="flex items-center gap-2.5">
              <Globe className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <div>
                <h2 className="font-display text-lg font-semibold text-[#F5F5F7]">
                  Website Visits &amp; Top Products
                </h2>
                <p className="font-mono text-[11px] text-[#71717A]">
                  {summary.traffic.providerName}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-4 text-xs leading-relaxed text-[#A1A1AA]">
            <div className="flex items-start gap-2.5 border border-[#1F212D] bg-[#0B0B10] p-4">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
              <div>
                <p className="font-medium text-[#F5F5F7]">Data Kunjungan Belum Tersedia</p>
                <p className="mt-1">{summary.traffic.reasonIfUnavailable}</p>
              </div>
            </div>

            <div className="space-y-2 border-t border-[#1F212D] pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                Server-Side Adapter Variables
              </p>
              <ul className="space-y-1 font-mono text-[11px] text-[#D4D4D8]">
                <li>ANALYTICS_PROVIDER=vercel | plausible | umami</li>
                <li>ANALYTICS_API_TOKEN= (server-side only)</li>
                <li>ANALYTICS_ENDPOINT_URL= (optional proxy endpoint)</li>
              </ul>
              <Link
                to="/docs"
                className="inline-block pt-2 text-xs font-medium text-[#C4B5FD] hover:underline"
              >
                Read Analytics Adapter Setup →
              </Link>
            </div>
          </div>
        </article>
      </section>

      {/* 3. Per-Product GitHub Release Asset Downloads */}
      <section aria-labelledby="download-telemetry-heading" className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#1F212D] pb-4">
          <div className="flex items-center gap-2.5">
            <Download className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
            <h2 id="download-telemetry-heading" className="font-display text-2xl font-bold text-[#F5F5F7]">
              GitHub Release Download Telemetry
            </h2>
          </div>
          <span className="font-mono text-xs text-[#71717A]">
            Released products only · Real API values
          </span>
        </div>

        <div className="overflow-x-auto border-b border-[#1F212D]">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#1F212D] font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                <th className="py-3.5 pr-4 font-medium">Product</th>
                <th className="py-3.5 px-3 font-medium">Repository</th>
                <th className="py-3.5 px-3 font-medium">Latest Version</th>
                <th className="py-3.5 px-3 font-medium">Tracked Releases</th>
                <th className="py-3.5 px-3 font-medium">APK Downloads</th>
                <th className="py-3.5 pl-3 font-medium">Data Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F212D]">
              {summary.downloads.map((item) => (
                <tr key={item.productId} className="hover:bg-[#13141C]/60">
                  <td className="py-3.5 pr-4 font-display text-sm font-semibold text-[#F5F5F7]">
                    <Link to={buildProductPath(item.productSlug)} className="hover:text-[#C4B5FD]">
                      {item.productName}
                    </Link>
                  </td>
                  <td className="py-3.5 px-3 font-mono text-[#A1A1AA]">{item.repo}</td>
                  <td className="py-3.5 px-3 font-mono tabular-nums text-[#F5F5F7]">
                    {item.latestVersion ? `v${item.latestVersion}` : '—'}
                  </td>
                  <td className="py-3.5 px-3 font-mono tabular-nums text-[#A1A1AA]">
                    {item.releaseCountTracked}
                  </td>
                  <td className="py-3.5 px-3 font-mono tabular-nums text-[#C4B5FD]">
                    {item.totalReleaseDownloads !== null
                      ? item.totalReleaseDownloads.toLocaleString()
                      : 'Belum tersedia'}
                  </td>
                  <td className="py-3.5 pl-3 text-[#71717A]">{item.sourceLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Ecosystem Lifecycle & Integration Adoption */}
      <section aria-labelledby="ecosystem-bi-heading" className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#1F212D] pb-4">
          <h2 id="ecosystem-bi-heading" className="font-display text-2xl font-bold text-[#F5F5F7]">
            Ecosystem Lifecycle &amp; Integration Adoption
          </h2>
          <span className="font-mono text-xs text-[#71717A]">
            Data freshness: {freshnessState}
          </span>
        </div>

        <dl className="mt-6 grid grid-cols-2 border border-[#1F212D] bg-[#13141C] sm:grid-cols-4 studio-surface-bevel">
          <div className="border-b border-r border-[#1F212D] p-5 sm:border-b-0">
            <dt className="text-xs text-[#71717A]">GitHub Repo Adoption</dt>
            <dd className="mt-2 font-mono text-xl font-semibold tabular-nums text-[#C4B5FD]">
              {summary.integrationAdoption.linkedGitHubRepos}/{summary.integrationAdoption.totalProducts}
            </dd>
            <p className="mt-1 text-[11px] text-[#71717A]">Linked public release repos</p>
          </div>
          <div className="border-b border-[#1F212D] p-5 sm:border-b-0 sm:border-r">
            <dt className="text-xs text-[#71717A]">Live-Synced Channels</dt>
            <dd className="mt-2 font-mono text-xl font-semibold tabular-nums text-[#F5F5F7]">
              {summary.integrationAdoption.liveSyncedCount}
            </dd>
            <p className="mt-1 text-[11px] text-[#71717A]">Active REST snapshots</p>
          </div>
          <div className="border-r border-[#1F212D] p-5">
            <dt className="text-xs text-[#71717A]">Stable / In-Dev Split</dt>
            <dd className="mt-2 font-mono text-xl font-semibold tabular-nums text-[#F5F5F7]">
              {summary.lifecycleCounts.stable} / {summary.lifecycleCounts.development}
            </dd>
            <p className="mt-1 text-[11px] text-[#71717A]">Released vs In-Development</p>
          </div>
          <div className="p-5">
            <dt className="text-xs text-[#71717A]">Session Warn/Error Events</dt>
            <dd className="mt-2 font-mono text-xl font-semibold tabular-nums text-[#A1A1AA]">
              {summary.sessionIssueLogCount}
            </dd>
            <p className="mt-1 text-[11px] text-[#71717A]">Tracked in runtime logger</p>
          </div>
        </dl>
      </section>
    </div>
  );
}
