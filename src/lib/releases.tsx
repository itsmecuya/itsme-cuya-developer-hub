import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { changelogEntries as baselineChangelogEntries } from '../data/changelog';
import { products as baselineProducts } from '../data/products';
import type {
  ChangelogEntry,
  ExcludedReleaseTagInfo,
  Product,
  WorkflowRunSummary,
} from '../types/hub';
import {
  applyReleaseHistoryToProduct,
  applyReleaseSnapshotToProduct,
  buildChangelogFromReleases,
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
  historyByRepo: Record<string, ParsedReleaseSnapshot[]>;
  excludedTagsByRepo: Record<string, ExcludedReleaseTagInfo[]>;
  workflowRuns: WorkflowRunSummary[];
  workflowStatusError: string | null;
  eventLogs: HubEventLogEntry[];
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
  const cache = readReleaseCache();
  const intelCache = readIntelligenceCache();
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
  const [eventLogs, setEventLogs] = useState<HubEventLogEntry[]>(() => getHubEventLogs());
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(initial.syncedAt);
  const [usedCache, setUsedCache] = useState(initial.usedCache);
  const [rateLimited, setRateLimited] = useState(false);
  const [errorCount, setErrorCount] = useState(0);

  const refreshReleases = useCallback(async (force = false) => {
    setIsSyncing(true);
    try {
      const [result, intel] = await Promise.all([
        syncProductReleases(baselineProducts, { force }),
        syncReleaseIntelligence(baselineProducts, { force }),
      ]);

      const mergedProducts = result.products.map((product) => {
        if (product.status !== 'released' || !product.githubRepo) return product;
        const repoHistory = intel.historyByRepo[product.githubRepo];
        return repoHistory && repoHistory.length > 0
          ? applyReleaseHistoryToProduct(product, repoHistory)
          : product;
      });

      setProducts(mergedProducts);
      setSnapshots((prev) => ({ ...prev, ...result.snapshots }));
      setHistoryByRepo(intel.historyByRepo);
      setExcludedTagsByRepo(intel.excludedTagsByRepo);
      setWorkflowRuns(intel.workflowRuns);
      setWorkflowStatusError(intel.workflowStatusError);
      setEventLogs(getHubEventLogs());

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

  const value = useMemo(
    () => ({
      products,
      changelogEntries,
      historyByRepo,
      excludedTagsByRepo,
      workflowRuns,
      workflowStatusError,
      eventLogs,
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
      historyByRepo,
      excludedTagsByRepo,
      workflowRuns,
      workflowStatusError,
      eventLogs,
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
