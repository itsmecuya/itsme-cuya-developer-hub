import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { changelogEntries as baselineChangelogEntries } from '../data/changelog';
import { products as baselineProducts } from '../data/products';
import type { ChangelogEntry, Product } from '../types/hub';
import {
  applyReleaseSnapshotToProduct,
  buildChangelogFromReleases,
  type ParsedReleaseSnapshot,
  readReleaseCache,
  syncProductReleases,
} from '../utils/githubReleases';

interface ReleaseContextValue {
  products: Product[];
  changelogEntries: ChangelogEntry[];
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
  syncedAt: string | null;
  usedCache: boolean;
} {
  const cache = readReleaseCache();
  const snapshots: Record<string, ParsedReleaseSnapshot> = {};

  for (const [repo, rec] of Object.entries(cache)) {
    if (rec?.snapshot) {
      snapshots[repo] = rec.snapshot;
    }
  }

  const hydratedProducts = baselineProducts.map((product) => {
    if (product.status !== 'released' || !product.githubRepo) return product;
    const snap = snapshots[product.githubRepo];
    if (!snap) return product;
    return applyReleaseSnapshotToProduct(product, snap, 'github-cache');
  });

  const timestamps = Object.values(snapshots)
    .map((s) => s.fetchedAt)
    .sort()
    .reverse();

  return {
    products: hydratedProducts,
    snapshots,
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
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(initial.syncedAt);
  const [usedCache, setUsedCache] = useState(initial.usedCache);
  const [rateLimited, setRateLimited] = useState(false);
  const [errorCount, setErrorCount] = useState(0);

  const refreshReleases = useCallback(async (force = false) => {
    setIsSyncing(true);
    try {
      const result = await syncProductReleases(baselineProducts, { force });
      setProducts(result.products);
      setSnapshots((prev) => ({ ...prev, ...result.snapshots }));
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

  const changelogEntries = useMemo(
    () => buildChangelogFromReleases(products, snapshots, baselineChangelogEntries),
    [products, snapshots]
  );

  const value = useMemo(
    () => ({
      products,
      changelogEntries,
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
