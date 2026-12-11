import test from 'node:test';
import assert from 'node:assert/strict';
import { changelogEntries } from '../data/changelog';
import { documentationByProduct, hubGuideArticles } from '../data/documentation';
import { products } from '../data/products';
import {
  buildAnalyticsSummary,
  exportAnalyticsReportCsv,
  exportAnalyticsReportJson,
} from './analyticsAdapter';
import { buildCommandCenterSnapshot, buildSanitizedDiagnosticReport, formatFreshnessLabel } from './commandCenter';
import {
  detectReleaseChanges,
  inspectReleaseCompleteness,
  type ParsedReleaseSnapshot,
} from './githubReleases';
import {
  buildIntegrationRegistry,
  DISPATCH_WEBHOOK_SPEC,
  getApiEndpointCatalog,
} from './integrationRegistry';
import { classifyHubFailure } from './logger';
import {
  buildOnboardingConfigSnippet,
  evaluateAllProductsOnboarding,
} from './onboardingChecklist';
import { runSecurityAndReliabilityAudit } from './securityAudit';

test('Phase 5: inspectReleaseCompleteness & detectReleaseChanges accurately report deltas and gaps', () => {
  const core = products.find((p) => p.id === 'cuyara-core')!;
  assert.equal(inspectReleaseCompleteness(core), null);

  const incomplete = inspectReleaseCompleteness({
    ...core,
    sha256Checksum: null,
    apkSize: null,
  });
  assert.ok(incomplete);
  assert.ok(incomplete.missingFields.includes('sha256Checksum'));
  assert.ok(incomplete.missingFields.includes('apkSize'));

  const prev: Record<string, ParsedReleaseSnapshot> = {
    'itsmecuya/CUYARA-Core': {
      repo: 'itsmecuya/CUYARA-Core',
      tagName: 'v1.0.0',
      version: '1.0.0',
      versionCode: 1,
      releaseTitle: 'CUYARA Core v1.0.0',
      publishedAt: '2026-12-10T00:00:00Z',
      publishedDate: '2026-12-10',
      htmlUrl: 'https://github.com/itsmecuya/CUYARA-Core/releases/tag/v1.0.0',
      apkDownloadUrl: 'https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/app.apk',
      apkName: 'app.apk',
      apkSizeBytes: 1000,
      apkSizeFormatted: '1.0 KB',
      apkDownloadCount: 10,
      sha256Checksum: 'a'.repeat(64),
      checksumUrl: null,
      summary: 'Initial release',
      changelogChanges: {},
      fetchedAt: '2026-12-10T00:00:00Z',
    },
  };
  const next: Record<string, ParsedReleaseSnapshot> = {
    'itsmecuya/CUYARA-Core': {
      ...prev['itsmecuya/CUYARA-Core'],
      tagName: 'v1.0.1',
      version: '1.0.1',
    },
  };
  const events = detectReleaseChanges(products, prev, next);
  assert.equal(events.length, 1);
  assert.equal(events[0].previousTag, 'v1.0.0');
  assert.equal(events[0].newTag, 'v1.0.1');
});

test('Phase 6: Documentation Center includes developer-guide, migration-guide, and relatedArticleIds', () => {
  const keys = hubGuideArticles.map((a) => a.categoryKey);
  assert.ok(keys.includes('developer-guide'));
  assert.ok(keys.includes('migration-guide'));
  const devGuide = hubGuideArticles.find((a) => a.categoryKey === 'developer-guide')!;
  assert.ok(devGuide.versionLabel);
  assert.ok(devGuide.relatedArticleIds && devGuide.relatedArticleIds.length >= 2);
});

test('Phase 7: API catalog & Integration Registry maintain honest live vs unconfigured states', () => {
  const endpoints = getApiEndpointCatalog();
  assert.ok(endpoints.length >= 6);
  assert.ok(endpoints.some((e) => e.id === 'analytics-proxy-adapter' && e.status === 'not-configured'));
  assert.equal(DISPATCH_WEBHOOK_SPEC.eventType, 'product-release-published');

  const registry = buildIntegrationRegistry(products, [], null, 'baseline');
  const vercelEntry = registry.find((r) => r.id === 'vercel-deploy-hook');
  const analyticsEntry = registry.find((r) => r.id === 'website-analytics-adapter');
  assert.equal(vercelEntry?.state, 'not-connected');
  assert.equal(analyticsEntry?.state, 'not-configured');
});

test('Phase 8: Onboarding readiness evaluates all 7 products and builds safe snippets', () => {
  const reports = evaluateAllProductsOnboarding(products, documentationByProduct, changelogEntries);
  assert.equal(reports.length, 7);
  assert.ok(reports.every((r) => r.readyForPublicRelease === true));

  const snippet = buildOnboardingConfigSnippet({
    productName: 'CUYAX',
    repoName: 'CUYAX',
    slug: 'cuyax',
    category: 'Android Suite',
    status: 'in_development',
  });
  assert.ok(snippet.catalogSnippet.includes("status: 'in_development'"));
  assert.ok(snippet.workflowEnvLine.includes('PRODUCT_NAME: "CUYAX"'));
});

test('Phase 9 & 11: Failure classification, sanitized diagnostics, and factual analytics exports work', () => {
  const rateLimit = classifyHubFailure('API rate limit exceeded', 403);
  assert.equal(rateLimit.category, 'rate-limit');
  assert.equal(formatFreshnessLabel('cached'), 'Cached Data (15-min Snapshot)');

  const snapshot = buildCommandCenterSnapshot(products, {}, {}, [], null);
  const diag = buildSanitizedDiagnosticReport(snapshot, [], [], [], 'baseline');
  assert.ok(diag.includes('Last Known Baseline'));

  const analytics = buildAnalyticsSummary(products, {}, 'all');
  const json = exportAnalyticsReportJson(analytics, 'baseline');
  const csv = exportAnalyticsReportCsv(analytics);
  assert.ok(json.includes('"totalVisits": "Not Available"'));
  assert.ok(csv.includes('CUYARA Core'));
});

test('Phase 10: Security audit includes XSS, header defense, data minimization, and recovery checks', () => {
  const report = runSecurityAndReliabilityAudit(products, {}, [], []);
  assert.ok(report.checks.some((c) => c.id === 'xss-and-header-defense' && c.outcome === 'pass'));
  assert.ok(report.checks.some((c) => c.id === 'data-minimization-and-recovery' && c.outcome === 'pass'));
});
