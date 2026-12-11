import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { changelogEntries as baselineChangelogEntries } from '../data/changelog';
import { catalogGeneratedAt, products as baselineProducts } from '../data/products';
import { updatePosts as baselineUpdatePosts } from '../data/updates';
import type {
  ChangelogEntry,
  ExcludedReleaseTagInfo,
  IncompleteReleaseNotice,
  Product,
  ReleaseChangeEvent,
  UpdatePost,
  WorkflowRunSummary,
} from '../types/hub';
import { getLatestReleasesProducts } from '../utils/catalog';
import {
  applyReleaseHistoryToProduct,
  applyReleaseSnapshotToProduct,
  buildChangelogFromReleases,
  detectReleaseChanges,
  inspectReleaseCompleteness,
  type ParsedReleaseSnapshot,
  readIntelligenceCache,
  readReleaseCache,
  syncProductReleases,
  syncReleaseIntelligence,
} from '../utils/githubReleases';
import { getHubEventLogs, type HubEventLogEntry } from '../utils/logger';

interface ReleaseContextValue {
  products: Product[];
  changelogEntries: ChangelogEntry[];
  updatePosts: UpdatePost[];
  catalogGeneratedAt: string;
  historyByRepo: Record<string, ParsedReleaseSnapshot[]>;
  excludedTagsByRepo: Record<string, ExcludedReleaseTagInfo[]>;
  releaseChanges: ReleaseChangeEvent[];
  incompleteReleases: IncompleteReleaseNotice[];
  workflowRuns: WorkflowRunSummary[];
  workflowStatusError: string | null;
  eventLogs: HubEventLogEntry[];
  freshnessState: 'live' | 'cached' | 'baseline';
  isSyncing: boolean;
  lastSyncedAt: string | null;
  usedCache: boolean;
  rateLimited: boolean;
  errorCount: number;
  refreshReleases: (force?: boolean) => Promise<void>;
}

const ReleaseContext = createContext<ReleaseContextValue | null>(null);

function hydrateInitialState(): {
  products: Product[];
  snapshots: Record<string, ParsedReleaseSnapshot>;
  historyByRepo: Record<string, ParsedReleaseSnapshot[]>;
  excludedTagsByRepo: Record<string, ExcludedReleaseTagInfo[]>;
  workflowRuns: WorkflowRunSummary[];
  workflowStatusError: string | null;
  syncedAt: string | null;
  usedCache: boolean;
} {
  const cache = readReleaseCache(catalogGeneratedAt);
  const intelCache = readIntelligenceCache(catalogGeneratedAt);
  const snapshots: Record<string, ParsedReleaseSnapshot> = {};

  for (const [repo, rec] of Object.entries(cache)) {
    if (rec?.snapshot) {
      snapshots[repo] = rec.snapshot;
    }
  }

  const historyByRepo = intelCache?.data.historyByRepo ?? {};
  const excludedTagsByRepo = intelCache?.data.excludedTagsByRepo ?? {};
  const workflowRuns = intelCache?.data.workflowRuns ?? [];
  const workflowStatusError = intelCache?.data.workflowStatusError ?? null;

  const hydratedProducts = baselineProducts.map((product) => {
    if (product.status !== 'released' || !product.githubRepo) return product;
    const snap = snapshots[product.githubRepo];
    const withLatest = snap ? applyReleaseSnapshotToProduct(product, snap, 'github-cache') : product;
    const repoHistory = historyByRepo[product.githubRepo];
    return repoHistory && repoHistory.length > 0
      ? applyReleaseHistoryToProduct(withLatest, repoHistory)
      : withLatest;
  });

  const timestamps = Object.values(snapshots)
    .map((s) => s.fetchedAt)
    .sort()
    .reverse();

  return {
    products: hydratedProducts,
    snapshots,
    historyByRepo,
    excludedTagsByRepo,
    workflowRuns,
    workflowStatusError,
    syncedAt: timestamps[0] ?? null,
    usedCache: Object.keys(snapshots).length > 0,
  };
}

export function ReleaseDataProvider({ children }: { children: React.ReactNode }) {
  const initial = useMemo(() => hydrateInitialState(), []);
  const [products, setProducts] = useState<Product[]>(initial.products);
  const [snapshots, setSnapshots] = useState<Record<string, ParsedReleaseSnapshot>>(
    initial.snapshots
  );
  const [historyByRepo, setHistoryByRepo] = useState<Record<string, ParsedReleaseSnapshot[]>>(
    initial.historyByRepo
  );
  const [excludedTagsByRepo, setExcludedTagsByRepo] = useState<
    Record<string, ExcludedReleaseTagInfo[]>
  >(initial.excludedTagsByRepo);
  const [workflowRuns, setWorkflowRuns] = useState<WorkflowRunSummary[]>(initial.workflowRuns);
  const [workflowStatusError, setWorkflowStatusError] = useState<string | null>(
    initial.workflowStatusError
  );
  const [releaseChanges, setReleaseChanges] = useState<ReleaseChangeEvent[]>([]);
  const [eventLogs, setEventLogs] = useState<HubEventLogEntry[]>(() => getHubEventLogs());
  const [freshnessState, setFreshnessState] = useState<'live' | 'cached' | 'baseline'>(
    initial.usedCache ? 'cached' : 'baseline'
  );
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(initial.syncedAt);
  const [usedCache, setUsedCache] = useState(initial.usedCache);
  const [rateLimited, setRateLimited] = useState(false);
  const [errorCount, setErrorCount] = useState(0);

  const refreshReleases = useCallback(async (force = false) => {
    setIsSyncing(true);
    try {
      const [result, intel] = await Promise.all([
        syncProductReleases(baselineProducts, { force, catalogGeneratedAt }),
        syncReleaseIntelligence(baselineProducts, { force, catalogGeneratedAt }),
      ]);

      const mergedProducts = result.products.map((product) => {
        if (product.status !== 'released' || !product.githubRepo) return product;
        const repoHistory = intel.historyByRepo[product.githubRepo];
        return repoHistory && repoHistory.length > 0
          ? applyReleaseHistoryToProduct(product, repoHistory)
          : product;
      });

      setProducts(mergedProducts);
      setSnapshots((prev) => {
        const detected = detectReleaseChanges(baselineProducts, prev, result.snapshots);
        if (detected.length > 0) {
          setReleaseChanges((existing) => {
            const seen = new Set(existing.map((e) => `${e.repo}:${e.newTag}`));
            const fresh = detected.filter((e) => !seen.has(`${e.repo}:${e.newTag}`));
            return fresh.length > 0 ? [...fresh, ...existing].slice(0, 20) : existing;
          });
        }
        return { ...prev, ...result.snapshots };
      });
      setHistoryByRepo(intel.historyByRepo);
      setExcludedTagsByRepo(intel.excludedTagsByRepo);
      setWorkflowRuns(intel.workflowRuns);
      setWorkflowStatusError(intel.workflowStatusError);
      setEventLogs(getHubEventLogs());

      const hasLive = mergedProducts.some((p) => p.releaseSync?.source === 'github-live');
      const hasCache = mergedProducts.some((p) => p.releaseSync?.source === 'github-cache');
      setFreshnessState(hasLive ? 'live' : hasCache ? 'cached' : 'baseline');

      if (result.syncedAt) {
        setLastSyncedAt(result.syncedAt);
      }
      setUsedCache(result.usedCache);
      setRateLimited(result.rateLimited);
      setErrorCount(result.errorCount);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    void refreshReleases(false);
  }, [refreshReleases]);

  const changelogEntries = useMemo(() => {
    const mergedSnapshots: Record<string, ParsedReleaseSnapshot> = { ...snapshots };
    for (const [repo, list] of Object.entries(historyByRepo)) {
      if (list[0] && !mergedSnapshots[repo]) {
        mergedSnapshots[repo] = list[0];
      }
    }
    const base = buildChangelogFromReleases(products, mergedSnapshots, baselineChangelogEntries);

    // Also include older stable releases discovered in historyByRepo without duplicates
    const seenKeys = new Set(base.map((e) => `${e.productId}@${e.version}`));
    const extraHistorical: ChangelogEntry[] = [];
    for (const product of products) {
      if (product.status !== 'released' || !product.githubRepo) continue;
      const list = historyByRepo[product.githubRepo] ?? [];
      for (const snap of list) {
        const key = `${product.id}@${snap.version}`;
        if (seenKeys.has(key)) continue;
        seenKeys.add(key);
        extraHistorical.push({
          id: `${product.id}-${snap.version}`,
          productId: product.id,
          version: snap.version,
          date: snap.publishedDate ?? '',
          summary: snap.summary,
          changes: snap.changelogChanges,
        });
      }
    }

    return [...base, ...extraHistorical].sort((a, b) =>
      (b.date || '').localeCompare(a.date || '')
    );
  }, [products, snapshots, historyByRepo]);

  const incompleteReleases = useMemo(
    () =>
      products
        .map((p) => inspectReleaseCompleteness(p))
        .filter((n): n is IncompleteReleaseNotice => n !== null),
    [products]
  );

  const updatePosts = useMemo<UpdatePost[]>(() => {
    const latestReleased = getLatestReleasesProducts(products).filter(
      (p) => p.showInLatestUpdates !== false && Boolean(p.releasePublishedAt || p.releaseDate)
    );
    const releasePosts: UpdatePost[] = latestReleased.map((product) => ({
      id: `release-${product.id}-${product.version ?? 'latest'}`,
      title: `${product.name}${product.version ? ` v${product.version}` : ''}${
        product.versionCode ? ` (Build ${product.versionCode})` : ''
      } — Public Release Synchronized`,
      category: 'New Releases',
      publishedAt: product.releaseDate ?? product.updatedAt ?? null,
      summary:
        product.releaseNotes ??
        `${product.name} ${product.version ? `v${product.version}` : ''} is synchronized in the Developer Hub with verified release metadata.`,
      body: [
        `${product.name} (${product.packageName ?? product.slug}) is available under ${
          product.lifecycleStage ?? 'stable'
        } distribution.`,
        product.releaseNotes ?? product.tagline,
        product.sha256Checksum
          ? `Published APK SHA-256: ${product.sha256Checksum}`
          : 'Download and checksum verification details are available in the Download Center.',
      ],
      relatedProductId: product.id,
      isBaselineNotice: false,
    }));

    const nonReleaseBaseline = baselineUpdatePosts.filter((post) => post.category !== 'New Releases');
    return [...releasePosts, ...nonReleaseBaseline];
  }, [products]);

  const value = useMemo(
    () => ({
      products,
      changelogEntries,
      updatePosts,
      catalogGeneratedAt,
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
      usedCache,
      rateLimited,
      errorCount,
      refreshReleases,
    }),
    [
      products,
      changelogEntries,
      updatePosts,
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
      usedCache,
      rateLimited,
      errorCount,
      refreshReleases,
    ]
  );

  return <ReleaseContext.Provider value={value}>{children}</ReleaseContext.Provider>;
}

export function useReleases(): ReleaseContextValue {
  const ctx = useContext(ReleaseContext);
  if (!ctx) {
    throw new Error('useReleases must be used inside ReleaseDataProvider');
  }
  return ctx;
}
