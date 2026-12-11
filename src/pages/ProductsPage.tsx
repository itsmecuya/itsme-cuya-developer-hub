import { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { FlagshipShowcase } from '../components/FlagshipShowcase';
import { ProductLogoSlot } from '../components/ProductAssetSlots';
import { StatusLabel } from '../components/StatusLabel';
import { useReleases } from '../lib/releases';
import { Link } from '../lib/router';
import type { ProductStatus } from '../types/hub';
import {
  type CatalogSortMode,
  filterProducts,
  formatVerifiedReleaseDateLabel,
  getProductCategories,
  sortProductsByMode,
} from '../utils/catalog';
import { buildDocsPath, buildProductPath } from '../utils/routes';

type StatusFilter = 'all' | ProductStatus;

const FILTER_TABS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All Products' },
  { value: 'released', label: 'Released' },
  { value: 'in_development', label: 'In Development' },
];

export function ProductsPage() {
  const { products } = useReleases();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<CatalogSortMode>('featured');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => getProductCategories(products), [products]);

  const filtered = useMemo(() => {
    const matching = filterProducts(products, {
      status: statusFilter,
      category: categoryFilter,
      query,
    });
    return sortProductsByMode(matching, sortBy);
  }, [products, statusFilter, categoryFilter, query, sortBy]);

  const releasedList = useMemo(
    () => filtered.filter((p) => p.status === 'released'),
    [filtered]
  );

  const inDevList = useMemo(
    () => filtered.filter((p) => p.status === 'in_development'),
    [filtered]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-[#1F212D] pb-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
              Software Directory
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
              Product Catalog
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Released Android flagships and active studio development tracks, unified under one centralized product registry.
            </p>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="font-mono text-xs tabular-nums text-[#71717A]">
              Showing {filtered.length} of {products.length} catalog entries
            </p>
          </div>
        </div>

        {/* Hairline Filter Tabs + Minimal Search & Sort */}
        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div
            role="group"
            aria-label="Filter products by release status"
            className="flex flex-wrap items-center gap-6 border-b border-[#1F212D] sm:border-b-0"
          >
            {FILTER_TABS.map((tab) => {
              const active = statusFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setStatusFilter(tab.value)}
                  aria-pressed={active}
                  className={`relative pb-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#F5F5F7]'
                      : 'text-[#71717A] hover:text-[#A1A1AA]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#8B5CF6]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <div className="sm:w-44">
              <label htmlFor="catalog-category-filter" className="sr-only">
                Filter by category
              </label>
              <select
                id="catalog-category-filter"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full border border-[#1F212D] bg-[#11121A] px-3 py-2 text-xs text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:w-48">
              <label htmlFor="catalog-sort-select" className="sr-only">
                Sort products
              </label>
              <select
                id="catalog-sort-select"
                aria-label="Sort product catalog"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as CatalogSortMode)}
                className="w-full border border-[#1F212D] bg-[#11121A] px-3 py-2 text-xs text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="newest-release">Sort: Newest Release</option>
                <option value="latest-updated">Sort: Latest Updated</option>
                <option value="alphabetical">Sort: Alphabetical (A–Z)</option>
              </select>
            </div>

            <div className="relative w-full sm:w-56">
              <label htmlFor="catalog-search" className="sr-only">
                Search products
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by name or category..."
                className="w-full border border-[#1F212D] bg-[#11121A] py-2 pl-9 pr-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className="mt-14 border-t border-b border-[#1F212D] py-12">
          <p className="font-display text-lg font-semibold text-[#F5F5F7]">
            No matching products found.
          </p>
          <p className="mt-1.5 text-sm text-[#A1A1AA]">
            Adjust your search query or reset the active filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('all');
              setCategoryFilter('all');
              setSortBy('featured');
              setQuery('');
            }}
            className="mt-5 border border-[#272937] bg-[#13141C] px-4 py-2 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
          >
            Reset Filters
          </button>
        </div>
      ) : sortBy !== 'featured' ? (
        <section aria-labelledby="sorted-catalog-heading" className="mt-14">
          <div className="flex items-baseline justify-between border-b border-[#1F212D] pb-4">
            <div>
              <h2
                id="sorted-catalog-heading"
                className="font-display text-2xl font-bold text-[#F5F5F7]"
              >
                {sortBy === 'newest-release'
                  ? 'Sorted by Newest Verified Release'
                  : sortBy === 'latest-updated'
                    ? 'Sorted by Latest Updated'
                    : 'Sorted Alphabetically (A–Z)'}
              </h2>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Unified catalog view ordered directly by your selected sort preference.
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#71717A]">
              {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          <div className="divide-y divide-[#1F212D] border-b border-[#1F212D]">
            {filtered.map((product, idx) => (
              <article
                key={product.id}
                data-product-id={product.id}
                className="grid grid-cols-1 items-center gap-4 py-5 transition-colors hover:bg-[#13141C]/70 md:grid-cols-12 md:px-4"
              >
                <div className="flex items-center gap-4 md:col-span-4 min-w-0">
                  <span className="font-mono text-xs text-[#71717A] tabular-nums w-6 shrink-0">
                    0{idx + 1}
                  </span>
                  <ProductLogoSlot product={product} size="md" />
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-[#F5F5F7] truncate">
                      <Link
                        to={buildProductPath(product.slug)}
                        className="hover:text-[#C4B5FD]"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-[#71717A] truncate">
                      {product.platform} · {product.category}
                      {product.version ? ` · v${product.version}` : ''}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm leading-relaxed text-[#A1A1AA]">
                    {product.tagline}
                  </p>
                  <p className="mt-1 font-mono text-[11px] tabular-nums text-[#71717A]">
                    {product.status === 'released'
                      ? `Published ${formatVerifiedReleaseDateLabel(product)}`
                      : (product.roadmapNote ?? 'Release schedule pending')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-3 md:justify-end">
                  <StatusLabel status={product.status} />
                  <div className="flex items-center gap-3 text-xs">
                    <Link
                      to={buildDocsPath(product.id)}
                      className="text-[#A1A1AA] hover:text-[#F5F5F7]"
                    >
                      Docs
                    </Link>
                    <Link
                      to={buildProductPath(product.slug)}
                      className="inline-flex items-center gap-1 font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
                    >
                      <span>Inspect</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <div className="mt-14 space-y-20">
          {/* Released Showcase Section */}
          {releasedList.length > 0 && (
            <section aria-labelledby="released-heading">
              <div className="flex items-baseline justify-between border-b border-[#1F212D] pb-4">
                <div>
                  <h2 id="released-heading" className="font-display text-2xl font-bold text-[#F5F5F7]">
                    Released
                  </h2>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    Official released Android applications with dedicated release metadata and documentation.
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#71717A]">
                  {releasedList.length} {releasedList.length === 1 ? 'application' : 'applications'}
                </span>
              </div>

              <div className="mt-10 space-y-14">
                {releasedList.map((product, index) => (
                  <FlagshipShowcase
                    key={product.id}
                    product={product}
                    indexLabel={`0${index + 1}`}
                    variant={index === 0 ? 'primary-stage' : 'compact-edition'}
                  />
                ))}
              </div>
            </section>
          )}

          {/* In-Development Studio Index (Open Hairline Directory) */}
          {inDevList.length > 0 && (
            <section aria-labelledby="indev-heading">
              <div className="flex items-baseline justify-between border-b border-[#1F212D] pb-4">
                <div>
                  <h2 id="indev-heading" className="font-display text-2xl font-bold text-[#F5F5F7]">
                    In Development
                  </h2>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    Active engineering tracks. Public APK distribution remains disabled until official release.
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#71717A]">
                  {inDevList.length} {inDevList.length === 1 ? 'project' : 'projects'}
                </span>
              </div>

              <div className="divide-y divide-[#1F212D] border-b border-[#1F212D]">
                {inDevList.map((product, idx) => (
                  <article
                    key={product.id}
                    className="grid grid-cols-1 items-center gap-4 py-5 transition-colors hover:bg-[#13141C]/70 md:grid-cols-12 md:px-4"
                  >
                    <div className="flex items-center gap-4 md:col-span-4 min-w-0">
                      <span className="font-mono text-xs text-[#71717A] tabular-nums w-6 shrink-0">
                        0{idx + 1}
                      </span>
                      <ProductLogoSlot product={product} size="md" />
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-[#F5F5F7] truncate">
                          <Link
                            to={buildProductPath(product.slug)}
                            className="hover:text-[#C4B5FD]"
                          >
                            {product.name}
                          </Link>
                        </h3>
                        <p className="text-xs text-[#71717A] truncate">
                          {product.platform} · {product.category}
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-5">
                      <p className="text-sm leading-relaxed text-[#A1A1AA]">
                        {product.tagline}
                      </p>
                      {product.roadmapNote && (
                        <p className="mt-1 text-xs text-[#71717A]">
                          {product.roadmapNote}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-3 md:justify-end">
                      <StatusLabel status={product.status} />
                      <div className="flex items-center gap-3 text-xs">
                        <Link
                          to={buildDocsPath(product.id)}
                          className="text-[#A1A1AA] hover:text-[#F5F5F7]"
                        >
                          Docs
                        </Link>
                        <Link
                          to={buildProductPath(product.slug)}
                          className="inline-flex items-center gap-1 font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
                        >
                          <span>Inspect</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
