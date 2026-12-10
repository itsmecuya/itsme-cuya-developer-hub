import { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { FlagshipShowcase } from '../components/FlagshipShowcase';
import { ProductLogoSlot } from '../components/ProductAssetSlots';
import { StatusLabel } from '../components/StatusLabel';
import { products } from '../data/products';
import { Link } from '../lib/router';
import type { ProductStatus } from '../types/hub';
import { filterProducts } from '../utils/catalog';
import { buildDocsPath, buildProductPath } from '../utils/routes';

type StatusFilter = 'all' | ProductStatus;

const FILTER_TABS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All Products' },
  { value: 'released', label: 'Released' },
  { value: 'in_development', label: 'In Development' },
];

export function ProductsPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => filterProducts(products, { status: statusFilter, query }),
    [statusFilter, query]
  );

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
      <header className="border-b border-[#1F212D] pb-10">
        <p className="font-mono text-xs text-[#8B5CF6]">Software Directory</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
          Product Catalog
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          Released Android flagships and active studio development tracks, managed from a single centralized configuration.
        </p>

        {/* Filter & Search Bar */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter products by release status"
            className="inline-flex flex-wrap items-center gap-1 border border-[#1F212D] bg-[#13141C] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = statusFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setStatusFilter(tab.value)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#8B5CF6] text-white'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:max-w-xs">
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
              placeholder="Search products or categories..."
              className="w-full border border-[#1F212D] bg-[#13141C] py-2.5 pl-9 pr-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className="mt-12 border border-[#1F212D] bg-[#13141C] p-10 text-center">
          <p className="text-sm font-medium text-[#F5F5F7]">
            No matching products found.
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            Adjust your search query or reset the status filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('all');
              setQuery('');
            }}
            className="mt-4 border border-[#272937] bg-[#0B0B10] px-4 py-2 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-12 space-y-16">
          {/* Released Showcase Section (Wide Android Device Frame Presentation) */}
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

              <div className="mt-8 space-y-8">
                {releasedList.map((product, index) => (
                  <FlagshipShowcase
                    key={product.id}
                    product={product}
                    indexLabel={`0${index + 1}`}
                    reverse={index % 2 === 1}
                  />
                ))}
              </div>
            </section>
          )}

          {/* In-Development Studio Showcase (Distinct Architectural Ledger) */}
          {inDevList.length > 0 && (
            <section aria-labelledby="indev-heading">
              <div className="flex items-baseline justify-between border-b border-[#1F212D] pb-4">
                <div>
                  <h2 id="indev-heading" className="font-display text-2xl font-bold text-[#F5F5F7]">
                    In Development
                  </h2>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    Active engineering tracks. APK distribution stays disabled until official release.
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#71717A]">
                  {inDevList.length} {inDevList.length === 1 ? 'project' : 'projects'}
                </span>
              </div>

              <div className="mt-6 divide-y divide-[#1F212D] border border-[#1F212D] bg-[#13141C]">
                {inDevList.map((product, idx) => (
                  <article
                    key={product.id}
                    className="grid grid-cols-1 items-center gap-4 p-5 transition-colors hover:bg-[#171923] md:grid-cols-12 md:px-6"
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

                    <p className="text-sm leading-relaxed text-[#A1A1AA] md:col-span-5">
                      {product.tagline}
                    </p>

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
