import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Download,
  History,
  LifeBuoy,
  PlugZap,
  Rocket,
  Search,
  ShieldCheck,
  User,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { FlagshipShowcase } from '../components/FlagshipShowcase';
import { HeroEcosystemStage } from '../components/HeroEcosystemStage';
import { ProductLogoSlot } from '../components/ProductAssetSlots';
import { StatusLabel } from '../components/StatusLabel';
import { developerProfile } from '../data/developer';
import { updatePosts } from '../data/updates';
import { useReleases } from '../lib/releases';
import { Link } from '../lib/router';
import type { ProductStatus } from '../types/hub';
import {
  getFeaturedProducts,
  getInDevelopmentProducts,
  getRecentlyUpdatedProducts,
  getReleasedProducts,
} from '../utils/catalog';
import { buildDocsPath, buildProductPath } from '../utils/routes';

type HomeCatalogSort = 'featured' | 'updated' | 'name';

export function HomePage() {
  const { products } = useReleases();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<'all' | ProductStatus>('all');
  const [sortBy, setSortBy] = useState<HomeCatalogSort>('featured');

  const featuredProducts = getFeaturedProducts(products);
  const releasedCount = getReleasedProducts(products).length;
  const recentlyUpdated = useMemo(
    () =>
      [...getRecentlyUpdatedProducts(products)].sort((a, b) =>
        (b.updatedAt ?? b.releaseDate ?? '').localeCompare(a.updatedAt ?? a.releaseDate ?? '')
      ),
    [products]
  );
  const inDevelopment = getInDevelopmentProducts(products);
  const latestUpdates = updatePosts.slice(0, 4);

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))).filter(Boolean),
    [products]
  );

  const filteredDirectoryProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
      if (selectedStatus !== 'all' && product.status !== selectedStatus) return false;
      if (!q) return true;
      const hay = [
        product.name,
        product.tagline,
        product.category,
        product.platform,
        product.githubRepo ?? '',
        ...(product.keywords ?? []),
        ...(product.supportedPlatforms ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'updated') {
      return [...list].sort((a, b) =>
        (b.updatedAt ?? b.releaseDate ?? '').localeCompare(a.updatedAt ?? a.releaseDate ?? '')
      );
    }
    return list;
  }, [products, searchQuery, selectedCategory, selectedStatus, sortBy]);

  const hasActiveFilter =
    Boolean(searchQuery.trim()) || selectedCategory !== 'all' || selectedStatus !== 'all';

  return (
    <div className="divide-y divide-[#1F212D]">
      {/* 1. Studio Hero + Interactive Ecosystem Inspector */}
      <section className="studio-hero-ambient relative">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Identity & Thesis */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.02em] text-[#A1A1AA]">
                <span className="text-[#F5F5F7]">{developerProfile.name}</span>
                <span className="mx-2 text-[#71717A]" aria-hidden="true">·</span>
                <span className="font-mono text-[#C4B5FD]">
                  {developerProfile.username}
                </span>
              </p>

              <h1 className="mt-5 text-balance font-display text-[2.6rem] font-bold leading-[1.01] tracking-[-0.04em] text-[#F5F5F7] sm:text-[3.5rem] lg:text-[3.8rem]">
                {developerProfile.brandName}
                <span className="mt-3 block text-[1.45rem] font-medium leading-[1.18] tracking-[-0.025em] text-[#A1A1AA] sm:text-[1.85rem] lg:text-[2rem]">
                  Independent Android &amp; Software Studio.
                </span>
              </h1>

              <p className="mt-6 max-w-[44ch] text-sm leading-[1.7] text-[#A1A1AA] sm:text-base">
                {developerProfile.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 bg-[#8B5CF6] px-5 py-3 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#7C3AED] active:scale-[0.98] sm:text-sm whitespace-nowrap shrink-0"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/downloads"
                  className="inline-flex items-center gap-2 border border-[#272937] bg-[#13141C] px-5 py-3 text-xs font-medium text-[#F5F5F7] transition-colors duration-150 hover:border-[#3A3D52] sm:text-sm whitespace-nowrap shrink-0 studio-surface-bevel"
                >
                  <Download className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                  <span>Release Center</span>
                </Link>
              </div>

              <div className="mt-10 space-y-3 border-t border-[#1F212D] pt-6">
                <BrandMark variant="inline" />
                <p className="font-mono text-[11px] tabular-nums text-[#71717A]">
                  {releasedCount} Released · {inDevelopment.length} In Development
                </p>
              </div>
            </div>

            {/* Open Studio Preview Stage */}
            <div className="lg:col-span-7">
              <HeroEcosystemStage />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Flagship Released Suite + Synchronized Directory Filter */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-[#1F212D] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
              Released Line
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
              Featured Android Products
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#A1A1AA]">
              Official released editions across the ITSME CUYA studio suite, synchronized automatically from upstream repositories with verified builds, technical specs, and documentation.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C4B5FD] transition-colors hover:text-[#F5F5F7] whitespace-nowrap shrink-0"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 space-y-14">
          {featuredProducts.map((product, index) => (
            <FlagshipShowcase
              key={product.id}
              product={product}
              indexLabel={`0${index + 1}`}
              variant={index === 0 ? 'primary-stage' : 'compact-edition'}
            />
          ))}
        </div>

        {/* Synchronized Multi-Product Quick Finder */}
        <div className="mt-16 border-t border-[#1F212D] pt-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                Synchronized Catalog Index
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F5F5F7]">
                Filter Studio Products ({filteredDirectoryProducts.length}/{products.length})
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
              <div className="relative">
                <label htmlFor="home-catalog-search" className="sr-only">
                  Search studio products
                </label>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717A]"
                  aria-hidden="true"
                />
                <input
                  id="home-catalog-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, platform, tag..."
                  className="w-full border border-[#1F212D] bg-[#11121A] py-2 pl-8 pr-3 text-xs text-[#F5F5F7] placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:outline-none lg:w-52"
                />
              </div>

              <select
                aria-label="Filter by product category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-[#1F212D] bg-[#11121A] px-3 py-2 text-xs text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by release status"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as 'all' | ProductStatus)}
                className="border border-[#1F212D] bg-[#11121A] px-3 py-2 text-xs text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="released">Released Only</option>
                <option value="in_development">In Development</option>
              </select>

              <select
                aria-label="Sort catalog"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as HomeCatalogSort)}
                className="border border-[#1F212D] bg-[#11121A] px-3 py-2 text-xs text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
              >
                <option value="featured">Sort: Catalog Order</option>
                <option value="updated">Sort: Latest Update</option>
                <option value="name">Sort: Name (A–Z)</option>
              </select>
            </div>
          </div>

          {filteredDirectoryProducts.length === 0 ? (
            <div className="mt-6 border border-[#1F212D] bg-[#11121A] px-5 py-8 text-center">
              <p className="text-sm font-medium text-[#F5F5F7]">
                No studio products match the active filter criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedStatus('all');
                  setSortBy('featured');
                }}
                className="mt-3 border border-[#272937] bg-[#13141C] px-3.5 py-1.5 text-xs font-medium text-[#C4B5FD] hover:border-[#3A3D52]"
              >
                Reset Catalog Filters
              </button>
            </div>
          ) : (
            <div className="mt-6 divide-y divide-[#1F212D] border-t border-b border-[#1F212D]">
              {filteredDirectoryProducts.map((product) => (
                <div
                  key={product.id}
                  className="grid grid-cols-1 items-center gap-4 py-4 transition-colors hover:bg-[#13141C]/65 sm:grid-cols-12 sm:px-3"
                >
                  <div className="flex items-center gap-3 sm:col-span-5 min-w-0">
                    <ProductLogoSlot product={product} size="sm" />
                    <div className="min-w-0">
                      <Link
                        to={buildProductPath(product.slug)}
                        className="font-display text-sm font-semibold text-[#F5F5F7] hover:text-[#C4B5FD] truncate block"
                      >
                        {product.name}
                      </Link>
                      <p className="text-[11px] text-[#71717A] truncate">
                        {product.platform} · {product.category}
                        {product.version ? ` · v${product.version}` : ''}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-[#A1A1AA] sm:col-span-4 line-clamp-2">
                    {product.tagline}
                  </p>
                  <div className="flex items-center justify-between gap-3 sm:col-span-3 sm:justify-end">
                    <StatusLabel status={product.status} />
                    <Link
                      to={buildDocsPath(product.id)}
                      className="font-mono text-[11px] text-[#A1A1AA] hover:text-[#F5F5F7]"
                    >
                      Docs
                    </Link>
                    <Link
                      to={buildProductPath(product.slug)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {hasActiveFilter && filteredDirectoryProducts.length > 0 && (
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedStatus('all');
                }}
                className="text-xs text-[#A1A1AA] hover:text-[#F5F5F7]"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Engineering Pipeline (Open Hairline Ledger) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
              Engineering Pipeline
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
              In Development
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              Active software tracks under active engineering. Public APK distribution remains disabled until a project graduates to Released status.
            </p>
            <div className="mt-6">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#C4B5FD] transition-colors hover:text-[#F5F5F7]"
              >
                <span>Explore Full Product Directory</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#1F212D] border-t border-b border-[#1F212D]">
              {inDevelopment.map((product, index) => (
                <Link
                  key={product.id}
                  to={buildProductPath(product.slug)}
                  className="group grid grid-cols-1 items-center gap-4 py-5 transition-colors hover:bg-[#13141C]/75 sm:grid-cols-12 sm:px-4"
                >
                  <div className="flex items-center gap-3.5 sm:col-span-5 min-w-0">
                    <span className="font-mono text-xs text-[#71717A] tabular-nums w-6 shrink-0">
                      0{index + 1}
                    </span>
                    <ProductLogoSlot product={product} size="sm" />
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-semibold text-[#F5F5F7] transition-colors group-hover:text-[#C4B5FD] truncate">
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#71717A] truncate">
                        {product.platform} · {product.category}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-[#A1A1AA] sm:col-span-4">
                    {product.tagline}
                  </p>

                  <div className="flex items-center justify-between gap-3 sm:col-span-3 sm:justify-end">
                    <StatusLabel status={product.status} />
                    <ArrowUpRight
                      className="h-4 w-4 text-[#71717A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7] shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Studio Pulse & Open Hub Directory */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left: Recently Updated + Dispatches */}
          <div className="space-y-14 lg:col-span-7">
            <div>
              <div className="flex items-baseline justify-between border-b border-[#1F212D] pb-3.5">
                <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
                  Recently Updated Products
                </h2>
                <Link
                  to="/downloads"
                  className="text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
                >
                  Release Center →
                </Link>
              </div>
              <div className="divide-y divide-[#1F212D]">
                {recentlyUpdated.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <Link
                        to={buildProductPath(product.slug)}
                        className="font-display text-sm font-semibold text-[#F5F5F7] hover:text-[#C4B5FD]"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-[#71717A]">
                        {product.version
                          ? `v${product.version}`
                          : 'Release version metadata pending'}
                        {product.updatedAt ? ` · ${product.updatedAt}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <StatusLabel status={product.status} />
                      <Link
                        to={buildProductPath(product.slug)}
                        className="text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F7]"
                      >
                        Release Overview →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between border-b border-[#1F212D] pb-3.5">
                <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
                  Studio Dispatches
                </h2>
                <Link
                  to="/updates"
                  className="text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
                >
                  All Updates →
                </Link>
              </div>
              <div className="divide-y divide-[#1F212D]">
                {latestUpdates.map((post) => (
                  <article key={post.id} className="py-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                      <span className="font-medium text-[#C4B5FD]">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.publishedAt ?? 'Hub Baseline Notice'}</span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold text-[#F5F5F7]">
                      <Link to="/updates" className="hover:text-[#C4B5FD]">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {post.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Open Studio Directory (No boxed enclosure) */}
          <div className="lg:col-span-5 lg:border-l lg:border-[#1F212D] lg:pl-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
              Navigation Index
            </p>
            <h2 className="mt-2 font-display text-xl font-semibold text-[#F5F5F7]">
              Developer Hub Resources
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              Jump directly to official Android binary verification, product documentation, version history, or the developer profile.
            </p>

            <div className="mt-6 divide-y divide-[#1F212D] border-t border-b border-[#1F212D]">
              <Link
                to="/command-center"
                className="group flex items-center justify-between py-4 text-sm text-[#F5F5F7] transition-colors hover:text-[#C4B5FD]"
              >
                <span className="flex items-center gap-3">
                  <Activity className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Developer Command Center</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]" aria-hidden="true" />
              </Link>
              <Link
                to="/analytics"
                className="group flex items-center justify-between py-4 text-sm text-[#F5F5F7] transition-colors hover:text-[#C4B5FD]"
              >
                <span className="flex items-center gap-3">
                  <BarChart3 className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Product Analytics</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]" aria-hidden="true" />
              </Link>
              <Link
                to="/security"
                className="group flex items-center justify-between py-4 text-sm text-[#F5F5F7] transition-colors hover:text-[#C4B5FD]"
              >
                <span className="flex items-center gap-3">
                  <ShieldCheck className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Security &amp; Reliability Center</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]" aria-hidden="true" />
              </Link>
              <Link
                to="/downloads"
                className="group flex items-center justify-between py-4 text-sm text-[#F5F5F7] transition-colors hover:text-[#C4B5FD]"
              >
                <span className="flex items-center gap-3">
                  <Download className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Android Download Center</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]" aria-hidden="true" />
              </Link>
              <Link
                to="/docs"
                className="group flex items-center justify-between py-4 text-sm text-[#F5F5F7] transition-colors hover:text-[#C4B5FD]"
              >
                <span className="flex items-center gap-3">
                  <BookOpen className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Product Documentation</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]" aria-hidden="true" />
              </Link>
              <Link
                to="/changelog"
                className="group flex items-center justify-between py-4 text-sm text-[#F5F5F7] transition-colors hover:text-[#C4B5FD]"
              >
                <span className="flex items-center gap-3">
                  <History className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Centralized Changelog</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]" aria-hidden="true" />
              </Link>
              <Link
                to="/integrations"
                className="group flex items-center justify-between py-4 text-sm text-[#F5F5F7] transition-colors hover:text-[#C4B5FD]"
              >
                <span className="flex items-center gap-3">
                  <PlugZap className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>API &amp; Integration Center</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]" aria-hidden="true" />
              </Link>
              <Link
                to="/onboarding"
                className="group flex items-center justify-between py-4 text-sm text-[#F5F5F7] transition-colors hover:text-[#C4B5FD]"
              >
                <span className="flex items-center gap-3">
                  <Rocket className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Developer Onboarding</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]" aria-hidden="true" />
              </Link>
              <Link
                to="/support"
                className="group flex items-center justify-between py-4 text-sm text-[#F5F5F7] transition-colors hover:text-[#C4B5FD]"
              >
                <span className="flex items-center gap-3">
                  <LifeBuoy className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Support &amp; Feedback Center</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="group flex items-center justify-between py-4 text-sm text-[#F5F5F7] transition-colors hover:text-[#C4B5FD]"
              >
                <span className="flex items-center gap-3">
                  <User className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>About {developerProfile.name}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
