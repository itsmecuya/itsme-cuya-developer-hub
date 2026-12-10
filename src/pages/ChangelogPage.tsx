import { useMemo, useState } from 'react';
import { changelogEntries } from '../data/changelog';
import { products } from '../data/products';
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
  const [selectedProductId, setSelectedProductId] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | ChangelogCategory>('all');

  const entries = useMemo(
    () =>
      filterChangelogEntries(changelogEntries, {
        productId: selectedProductId,
        category: selectedCategory,
      }),
    [selectedProductId, selectedCategory]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-[#1F212D] pb-8">
        <h1 className="font-display text-3xl font-bold text-[#F5F5F7] sm:text-4xl">
          Changelog
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          Centralized version history across ITSME CUYA software releases, organized by Added, Changed, Fixed, Removed, and Security records.
        </p>

        {/* Filters */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label htmlFor="changelog-product-select" className="text-xs font-medium text-[#A1A1AA]">
              Application
            </label>
            <select
              id="changelog-product-select"
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="border border-[#1F212D] bg-[#13141C] px-3 py-2 text-xs text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
            >
              <option value="all">All Products</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
          </div>

          <div
            role="group"
            aria-label="Filter changelog by change type"
            className="inline-flex flex-wrap items-center gap-1 border border-[#1F212D] bg-[#13141C] p-1"
          >
            {CHANGE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#8B5CF6] text-white'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                  }`}
                >
                  {category === 'all' ? 'All Changes' : category}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {entries.length === 0 ? (
        <div className="mt-10 border border-[#1F212D] bg-[#13141C] p-8">
          <h2 className="font-display text-lg font-semibold text-[#F5F5F7]">
            No Published Changelog Entries Yet
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
            {changelogEntries.length === 0
              ? 'No release changelogs have been published yet. Verified version entries added to src/data/changelog.ts will appear here automatically without fabricating placeholder history.'
              : 'No changelog records match the selected application and category filter.'}
          </p>
          {(selectedProductId !== 'all' || selectedCategory !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSelectedProductId('all');
                setSelectedCategory('all');
              }}
              className="mt-4 border border-[#272937] bg-[#0B0B10] px-4 py-2 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div className="mt-10 space-y-6">
          {entries.map((entry) => {
            const product = findProductBySlugOrId(products, entry.productId);
            const visibleCategories = ORDERED_SECTION_KEYS.filter((cat) => {
              if (selectedCategory !== 'all' && cat !== selectedCategory) return false;
              const list = entry.changes[cat];
              return Array.isArray(list) && list.length > 0;
            });

            return (
              <article
                key={entry.id}
                className="border border-[#1F212D] bg-[#13141C] p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#1F212D] pb-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-display text-lg font-semibold text-[#F5F5F7]">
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
                  <p className="mt-4 text-sm text-[#A1A1AA]">{entry.summary}</p>
                )}

                <div className="mt-5 space-y-4">
                  {visibleCategories.map((cat) => (
                    <div key={cat}>
                      <h3 className="text-xs font-semibold text-[#F5F5F7]">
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
      )}
    </div>
  );
}
