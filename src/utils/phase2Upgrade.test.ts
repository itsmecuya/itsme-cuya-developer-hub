import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../data/products';
import { hubGuideArticles } from '../data/documentation';
import { buildAnalyticsSummary, UnconfiguredAnalyticsAdapter } from './analyticsAdapter';
import { buildCommandCenterSnapshot, getDeploymentAdapterStatus } from './commandCenter';
import {
  applyReleaseHistoryToProduct,
  compareVersionHistoryItems,
  fetchGitHubJsonWithRetry,
  fetchHubWorkflowRuns,
  formatSignedByteDelta,
  parseReleaseListPayloads,
  type GitHubReleasePayload,
} from './githubReleases';
import {
  clearHubEventLogs,
  getHubEventLogs,
  logHubEvent,
  redactSensitiveText,
} from './logger';
import { inspectClientEnvKeys, runSecurityAndReliabilityAudit } from './securityAudit';

test('redactSensitiveText scrubs PATs, Bearer tokens, API keys, and query parameters', () => {
  const raw =
    'Failed ghp_1234567890abcdef12345 github_pat_1234567890abcdef1234567890 Bearer secretToken123456 https://example.com?token=abc123&apikey=xyz999';
  const safe = redactSensitiveText(raw);

  assert.equal(safe.includes('ghp_1234567890'), false);
  assert.equal(safe.includes('github_pat_1234567890'), false);
  assert.equal(safe.includes('secretToken123456'), false);
  assert.equal(safe.includes('abc123'), false);
  assert.equal(safe.includes('xyz999'), false);
  assert.ok(safe.includes('[REDACTED_GITHUB_TOKEN]'));
  assert.ok(safe.includes('[REDACTED_GITHUB_PAT]'));
});

test('logHubEvent deduplicates repeated identical events inside 30s window', () => {
  clearHubEventLogs();
  const baseMs = Date.parse('2026-10-01T12:00:00Z');
  logHubEvent('warn', 'sync', 'Transient timeout', 'timeout:core', baseMs);
  logHubEvent('warn', 'sync', 'Transient timeout', 'timeout:core', baseMs + 5000);
  logHubEvent('warn', 'sync', 'Transient timeout', 'timeout:core', baseMs + 60_000);

  const logs = getHubEventLogs();
  assert.equal(logs.length, 2);
  assert.equal(logs[1].occurrences, 2);
  assert.equal(logs[0].occurrences, 1);
  clearHubEventLogs();
});

test('fetchGitHubJsonWithRetry retries 5xx failures cleanly and never retries 403 rate limits', async () => {
  let transientCalls = 0;
  const transientFetch = (async () => {
    transientCalls += 1;
    if (transientCalls === 1) {
      return new Response('upstream error', { status: 503 });
    }
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  }) as unknown as typeof fetch;

  const recovered = await fetchGitHubJsonWithRetry<{ ok: boolean }>(
    'https://api.github.com/repos/itsmecuya/CUYARA-Core/releases/latest',
    { fetchFn: transientFetch, maxTransientRetries: 2, baseBackoffMs: 1 }
  );
  assert.equal(recovered.ok, true);
  assert.equal(recovered.attempts, 2);

  let rateLimitCalls = 0;
  const rateLimitFetch = (async () => {
    rateLimitCalls += 1;
    return new Response('rate limit', { status: 403 });
  }) as unknown as typeof fetch;

  const rateLimited = await fetchGitHubJsonWithRetry(
    'https://api.github.com/repos/itsmecuya/CUYARA-Core/releases/latest',
    { fetchFn: rateLimitFetch, maxTransientRetries: 2, baseBackoffMs: 1 }
  );
  assert.equal(rateLimited.ok, false);
  assert.equal(rateLimited.rateLimited, true);
  assert.equal(rateLimitCalls, 1);
});

test('parseReleaseListPayloads separates stable releases from draft/prerelease tags and preserves download_count', () => {
  const samplePayloads: GitHubReleasePayload[] = [
    {
      tag_name: 'v1.2.0-beta.1',
      name: 'Beta Build',
      published_at: '2026-08-01T00:00:00Z',
      html_url: 'https://github.com/itsmecuya/CUYARA-Core/releases/tag/v1.2.0-beta.1',
      prerelease: true,
      draft: false,
      assets: [],
    },
    {
      tag_name: 'v1.1.0-draft',
      name: 'Draft Build',
      published_at: '2026-07-01T00:00:00Z',
      html_url: 'https://github.com/itsmecuya/CUYARA-Core/releases/tag/v1.1.0-draft',
      prerelease: false,
      draft: true,
      assets: [],
    },
    {
      tag_name: 'v1.1.0',
      name: 'Stable v1.1.0',
      published_at: '2026-06-01T00:00:00Z',
      html_url: 'https://github.com/itsmecuya/CUYARA-Core/releases/tag/v1.1.0',
      prerelease: false,
      draft: false,
      body: '### Added\n- Added multi-profile export',
      assets: [
        {
          name: 'CUYARA.Core.v1.1.0.2.apk',
          size: 170_000_000,
          download_count: 42,
          browser_download_url:
            'https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.1.0/CUYARA.Core.v1.1.0.2.apk',
          content_type: 'application/vnd.android.package-archive',
        },
      ],
    },
    {
      tag_name: 'v1.0.0',
      name: 'Stable v1.0.0',
      published_at: '2026-05-01T00:00:00Z',
      html_url: 'https://github.com/itsmecuya/CUYARA-Core/releases/tag/v1.0.0',
      prerelease: false,
      draft: false,
      body: 'Initial public release.',
      assets: [
        {
          name: 'CUYARA.Core.v1.0.0.1.apk',
          size: 165_000_000,
          download_count: 100,
          browser_download_url:
            'https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/CUYARA.Core.v1.0.0.1.apk',
          content_type: 'application/vnd.android.package-archive',
        },
      ],
    },
  ];

  const parsed = parseReleaseListPayloads('itsmecuya/CUYARA-Core', samplePayloads);
  assert.equal(parsed.stable.length, 2);
  assert.equal(parsed.excluded.length, 2);
  assert.equal(parsed.stable[0].version, '1.1.0');
  assert.equal(parsed.stable[0].apkDownloadCount, 42);

  const updatedCore = applyReleaseHistoryToProduct(products[0], parsed.stable);
  const comparison = compareVersionHistoryItems(updatedCore.versionHistory);
  assert.ok(comparison !== null);
  assert.equal(comparison!.latestVersion, '1.1.0');
  assert.equal(comparison!.previousVersion, '1.0.0');
  assert.equal(comparison!.sizeDeltaBytes, 5_000_000);
  assert.equal(comparison!.versionCodeDelta, 1);
  assert.ok(formatSignedByteDelta(5_000_000).startsWith('+'));
});

test('fetchHubWorkflowRuns returns workflow summaries on 200 and clean error on failure', async () => {
  const okFetch = (async () =>
    new Response(
      JSON.stringify({
        workflow_runs: [
          {
            name: 'Release Sync & Vercel Deploy',
            status: 'completed',
            conclusion: 'success',
            html_url: 'https://github.com/itsmecuya/itsme-cuya-developer-hub/actions/runs/1',
            updated_at: '2026-08-01T02:00:00Z',
            head_branch: 'main',
          },
        ],
      }),
      { status: 200 }
    )) as unknown as typeof fetch;

  const okRes = await fetchHubWorkflowRuns(okFetch);
  assert.equal(okRes.error, null);
  assert.equal(okRes.runs.length, 1);
  assert.equal(okRes.runs[0].conclusion, 'success');

  const failFetch = (async () => new Response('not found', { status: 404 })) as unknown as typeof fetch;
  const failRes = await fetchHubWorkflowRuns(failFetch);
  assert.equal(failRes.runs.length, 0);
  assert.ok(failRes.error && failRes.error.includes('404'));
});

test('buildCommandCenterSnapshot tracks product breakdown, health, and keeps deployment decoupled', () => {
  const snapshot = buildCommandCenterSnapshot(
    products,
    {},
    {},
    [],
    'Workflow API not polled'
  );
  assert.equal(snapshot.counts.total, 7);
  assert.equal(snapshot.counts.stable, 2);
  assert.equal(snapshot.counts.development, 5);
  assert.equal(snapshot.errors.length, 1);
  assert.equal(snapshot.deployment.configured, false);
  assert.equal(getDeploymentAdapterStatus().provider, 'vercel');
});

test('analytics adapter returns honest unconfigured traffic state and respects period filtering', async () => {
  const adapter = new UnconfiguredAnalyticsAdapter();
  const traffic = await adapter.getTrafficReport();
  assert.equal(traffic.configured, false);
  assert.equal(traffic.totalVisits, null);
  assert.deepEqual(traffic.topProducts, []);

  const nowMs = Date.parse('2027-02-01T00:00:00Z');
  const recentSnap = parseReleaseListPayloads('itsmecuya/CUYARA-Core', [
    {
      tag_name: 'v1.2.0',
      published_at: '2027-01-20T00:00:00Z',
      html_url: 'https://github.com/itsmecuya/CUYARA-Core/releases/tag/v1.2.0',
      prerelease: false,
      draft: false,
      assets: [
        {
          name: 'CUYARA.Core.v1.2.0.3.apk',
          size: 150_000_000,
          download_count: 15,
          browser_download_url:
            'https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.2.0/CUYARA.Core.v1.2.0.3.apk',
        },
      ],
    },
  ]).stable;

  const summary30d = buildAnalyticsSummary(
    products,
    { 'itsmecuya/CUYARA-Core': recentSnap },
    '30d',
    nowMs
  );
  assert.equal(summary30d.traffic.totalVisits, null);
  assert.equal(summary30d.combinedGitHubDownloads, 15);
  assert.equal(summary30d.totalReleasesInPeriod, 1);

  const summary7d = buildAnalyticsSummary(
    products,
    { 'itsmecuya/CUYARA-Core': recentSnap },
    '7d',
    nowMs
  );
  assert.equal(summary7d.combinedGitHubDownloads, null);
  assert.equal(summary7d.totalReleasesInPeriod, 0);
});

test('security audit detects exposed env secrets cleanly and validates clean hub state', () => {
  const safeEnv = inspectClientEnvKeys(['MODE', 'DEV', 'BASE_URL']);
  assert.equal(safeEnv.safe, true);

  const leakyEnv = inspectClientEnvKeys(['MODE', 'VITE_GITHUB_TOKEN']);
  assert.equal(leakyEnv.safe, false);
  assert.deepEqual(leakyEnv.flaggedKeys, ['VITE_GITHUB_TOKEN']);

  const report = runSecurityAndReliabilityAudit(products, {}, [], ['MODE', 'BASE_URL']);
  assert.equal(report.totals.fail, 0);
  const shaCheck = report.checks.find((c) => c.id === 'sha256-integrity');
  assert.equal(shaCheck?.outcome, 'unverified');
});

test('documentation hub covers all required structured developer center categories', () => {
  const categories = new Set(hubGuideArticles.map((a) => a.categoryKey));
  for (const required of [
    'getting-started',
    'installation-config',
    'api-integration',
    'github-integration',
    'release-management',
    'troubleshooting',
    'faq',
    'security-practices',
    'contribution-guide',
  ] as const) {
    assert.ok(categories.has(required), `Missing hub guide category: ${required}`);
  }
});
