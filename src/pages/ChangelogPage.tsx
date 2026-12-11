import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useReleases } from '../lib/releases';
import type { ChangelogCategory } from '../types/hub';
import { filterChangelogEntries, findProductBySlugOrId } from '../utils/catalog';

const CHANGE_CATEGORIES: ('all' | ChangelogCategory)[] = [
  'all',
  'Added',
  'Changed',
  'Fixed',
  'Removed',
  'Security',
];

const ORDERED_SECTION_KEYS: ChangelogCategory[] = [
  'Added',
  'Changed',
  'Fixed',
  'Removed',
  'Security',
];

export function ChangelogPage() {
  const { products, changelogEntries, isSyncing, refreshReleases } = useReleases();
  const [selectedProductId, setSelectedProductId] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | ChangelogCategory>('all');
  const [visibleCount, setVisibleCount] = useState(10);

  const entries = useMemo(
    () =>
      filterChangelogEntries(changelogEntries, {
        productId: selectedProductId,
        category: selectedCategory,
      }),
    [changelogEntries, selectedProductId, selectedCategory]
  );

  const visibleEntries = entries.slice(0, visibleCount);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="flex flex-col gap-6 border-b border-[#1F212D] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
            Release Ledger
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
            Changelog
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Centralized version history across ITSME CUYA software releases, synchronized from official GitHub Releases and organized by Added, Changed, Fixed, Removed, and Security records.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refreshReleases(true)}
          disabled={isSyncing}
          className="inline-flex items-center gap-2 border border-[#272937] bg-[#13141C] px-3.5 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#3A3D52] disabled:opacity-60 whitespace-nowrap shrink-0"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>{isSyncing ? 'Syncing Releases...' : 'Sync Releases'}</span>
        </button>
      </header>

      {/* Asymmetric Timeline Split: Left Filter Rail / Right Release Ledger */}
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <aside className="space-y-8 lg:col-span-4 lg:border-r lg:border-[#1F212D] lg:pr-8">
          <div>
            <label
              htmlFor="changelog-product-select"
              className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]"
            >
              Application
            </label>
            <select
              id="changelog-product-select"
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="mt-2.5 w-full border border-[#1F212D] bg-[#11121A] px-3 py-2 text-xs text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
            >
              <option value="all">All Products</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
              Change Type
            </p>
            <div
              role="group"
              aria-label="Filter changelog by change type"
              className="mt-3 flex flex-col divide-y divide-[#1F212D] border-t border-b border-[#1F212D]"
            >
              {CHANGE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`flex items-center justify-between py-2.5 text-left text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-[#F5F5F7]'
                        : 'text-[#71717A] hover:text-[#A1A1AA]'
                    }`}
                  >
                    <span>{category === 'all' ? 'All Changes' : category}</span>
                    {active && (
                      <span className="font-mono text-[11px] text-[#8B5CF6]">Active</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8">
          {entries.length === 0 ? (
            <div className="border-t border-b border-[#1F212D] py-8">
              <h2 className="font-display text-lg font-semibold text-[#F5F5F7]">
                No Published Changelog Entries Yet
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A1A1AA]">
                {changelogEntries.length === 0
                  ? 'No release changelogs have been published yet. Verified version histories for released ITSME CUYA applications will appear here once published.'
                  : 'No changelog records match the selected application and category filter.'}
              </p>
              {(selectedProductId !== 'all' || selectedCategory !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProductId('all');
                    setSelectedCategory('all');
                  }}
                  className="mt-5 border border-[#272937] bg-[#13141C] px-4 py-2 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
                >
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            <div>
              <div className="divide-y divide-[#1F212D] border-t border-b border-[#1F212D]">
                {visibleEntries.map((entry) => {
                  const product = findProductBySlugOrId(products, entry.productId);
                  const visibleCategories = ORDERED_SECTION_KEYS.filter((cat) => {
                    if (selectedCategory !== 'all' && cat !== selectedCategory) return false;
                    const list = entry.changes[cat];
                    return Array.isArray(list) && list.length > 0;
                  });

                  return (
                    <article key={entry.id} className="py-8">
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="font-display text-xl font-bold text-[#F5F5F7]">
                            {product?.name ?? entry.productId}
                          </h2>
                          <span className="font-mono text-sm font-medium text-[#C4B5FD] tabular-nums">
                            v{entry.version}
                          </span>
                        </div>
                        <time className="font-mono text-xs text-[#71717A] tabular-nums">
                          {entry.date}
                        </time>
                      </div>

                      {entry.summary && (
                        <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#D4D4D8]">
                          {entry.summary}
                        </p>
                      )}

                      <div className="mt-5 space-y-4">
                        {visibleCategories.map((cat) => (
                          <div key={cat}>
                            <h3 className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8B5CF6]">
                              {cat}
                            </h3>
                            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[#A1A1AA]">
                              {entry.changes[cat]?.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>

              {entries.length > visibleCount && (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 10)}
                  className="mt-6 border border-[#272937] bg-[#13141C] px-4 py-2.5 text-xs font-medium text-[#C4B5FD] hover:border-[#3A3D52]"
                >
                  Show More Releases ({entries.length - visibleCount} remaining)
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
