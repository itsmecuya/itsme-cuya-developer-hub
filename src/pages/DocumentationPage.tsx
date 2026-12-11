import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Compass, Search } from 'lucide-react';
import { StatusLabel } from '../components/StatusLabel';
import {
  DOC_SECTION_ORDER,
  documentationByProduct,
  hubGuideArticles,
} from '../data/documentation';
import { useReleases } from '../lib/releases';
import { Link, useRouter } from '../lib/router';
import type { DocSectionKey, HubGuideCategoryKey } from '../types/hub';
import { findProductBySlugOrId, searchDocumentation } from '../utils/catalog';
import { buildDocsPath, buildProductPath } from '../utils/routes';

interface DocumentationPageProps {
  initialProductId?: string;
}

type DocsViewMode = 'hub-guides' | 'product-docs';

export function DocumentationPage({ initialProductId }: DocumentationPageProps) {
  const { products } = useReleases();
  const { navigate } = useRouter();
  const matchedInitial = initialProductId
    ? findProductBySlugOrId(products, initialProductId)
    : undefined;
  const unknownProductId = Boolean(initialProductId && !matchedInitial);
  const resolvedProduct = matchedInitial || products[0];

  const [viewMode, setViewMode] = useState<DocsViewMode>(
    initialProductId ? 'product-docs' : 'hub-guides'
  );
  const [activeGuideKey, setActiveGuideKey] = useState<HubGuideCategoryKey>('getting-started');
  const [activeSectionKey, setActiveSectionKey] = useState<DocSectionKey>('getting-started');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (initialProductId) {
      setViewMode('product-docs');
    }
  }, [initialProductId]);

  const activeDoc =
    documentationByProduct.find((d) => d.productId === resolvedProduct.id) ??
    documentationByProduct[0];

  const activeGuide =
    hubGuideArticles.find((g) => g.categoryKey === activeGuideKey) ?? hubGuideArticles[0];

  const productHits = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchDocumentation(documentationByProduct, searchQuery, 'all');
  }, [searchQuery]);

  const guideHits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return hubGuideArticles.filter((article) => {
      const haystack = [
        article.categoryLabel,
        article.title,
        article.summary,
        ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery]);

  const activeSectionIndex = activeDoc.sections.findIndex(
    (s) => s.key === activeSectionKey
  );
  const currentSection =
    activeDoc.sections[activeSectionIndex >= 0 ? activeSectionIndex : 0];
  const prevSection =
    activeSectionIndex > 0 ? activeDoc.sections[activeSectionIndex - 1] : null;
  const nextSection =
    activeSectionIndex >= 0 && activeSectionIndex < activeDoc.sections.length - 1
      ? activeDoc.sections[activeSectionIndex + 1]
      : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-[#1F212D] pb-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
              Developer Center &amp; Reference
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
              Documentation Center
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Structured platform architecture, GitHub integration, release management, security practices, and per-product Android guides.
            </p>
          </div>

          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="docs-search" className="sr-only">
              Search documentation
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]"
              aria-hidden="true"
            />
            <input
              id="docs-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides, API, GitHub, APK..."
              className="w-full border border-[#1F212D] bg-[#11121A] py-2 pl-9 pr-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>
        </div>

        {/* Top-Level Mode Switcher: Developer Hub Guides vs Per-Product Docs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F212D] pt-5">
          <div role="tablist" aria-label="Documentation track" className="inline-flex items-center gap-6">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'hub-guides'}
              onClick={() => setViewMode('hub-guides')}
              className={`relative inline-flex items-center gap-2 pb-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'hub-guides'
                  ? 'text-[#F5F5F7]'
                  : 'text-[#71717A] hover:text-[#A1A1AA]'
              }`}
            >
              <Compass className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
              <span>Platform &amp; Integration Guides</span>
              {viewMode === 'hub-guides' && (
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-[#8B5CF6]" />
              )}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'product-docs'}
              onClick={() => setViewMode('product-docs')}
              className={`relative inline-flex items-center gap-2 pb-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'product-docs'
                  ? 'text-[#F5F5F7]'
                  : 'text-[#71717A] hover:text-[#A1A1AA]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
              <span>Per-Product Guides</span>
              {viewMode === 'product-docs' && (
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-[#8B5CF6]" />
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link to="/onboarding" className="text-[#C4B5FD] hover:text-[#F5F5F7]">
              Onboarding →
            </Link>
            <Link to="/integrations" className="text-[#A1A1AA] hover:text-[#F5F5F7]">
              API &amp; Integrations →
            </Link>
            <Link to="/changelog" className="text-[#A1A1AA] hover:text-[#F5F5F7]">
              Changelog →
            </Link>
            <Link to="/support" className="text-[#A1A1AA] hover:text-[#F5F5F7]">
              Support →
            </Link>
          </div>
        </div>

        {/* Hairline Product Selector Tabs (when viewing per-product docs) */}
        {viewMode === 'product-docs' && (
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#1F212D] pt-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
              Product
            </span>
            {products.map((product) => {
              const selected = product.id === resolvedProduct.id;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    navigate(buildDocsPath(product.id));
                  }}
                  aria-pressed={selected}
                  className={`relative pb-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selected ? 'text-[#F5F5F7]' : 'text-[#71717A] hover:text-[#A1A1AA]'
                  }`}
                >
                  {product.name}
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#8B5CF6]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {unknownProductId && (
        <div className="mt-6 border border-[#272937] bg-[#13141C] px-4 py-3 text-xs text-[#A1A1AA]">
          No product documentation matched "{initialProductId}". Showing {resolvedProduct.name} instead.
        </div>
      )}

      {/* Search Results View across both Hub Guides & Product Docs */}
      {searchQuery.trim() ? (
        <section aria-label="Documentation Search Results" className="mt-10">
          <div className="flex items-center justify-between border-b border-[#1F212D] pb-3.5">
            <h2 className="font-display text-lg font-semibold text-[#F5F5F7]">
              Search Results for "{searchQuery.trim()}" ({guideHits.length + productHits.length})
            </h2>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
            >
              Clear Search
            </button>
          </div>

          {guideHits.length === 0 && productHits.length === 0 ? (
            <div className="border-b border-[#1F212D] py-10">
              <p className="text-sm font-medium text-[#F5F5F7]">
                No matching documentation sections found.
              </p>
              <p className="mt-1.5 text-xs text-[#A1A1AA]">
                Try searching for "Installation", "GitHub", "Dispatch", "SHA-256", or a product name.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#1F212D] border-b border-[#1F212D]">
              {guideHits.map((guide) => (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setViewMode('hub-guides');
                    setActiveGuideKey(guide.categoryKey);
                  }}
                  className="flex w-full flex-col gap-1 py-4 text-left transition-colors hover:bg-[#13141C]/60 sm:px-3"
                >
                  <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                    <span className="font-medium text-[#C4B5FD]">{guide.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.title}</span>
                  </div>
                  <p className="text-sm text-[#F5F5F7]">{guide.summary}</p>
                </button>
              ))}
              {productHits.map((hit) => (
                <button
                  key={`${hit.productId}-${hit.section.key}`}
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setViewMode('product-docs');
                    setActiveSectionKey(hit.section.key);
                    navigate(buildDocsPath(hit.productId));
                  }}
                  className="flex w-full flex-col gap-1 py-4 text-left transition-colors hover:bg-[#13141C]/60 sm:px-3"
                >
                  <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                    <span className="font-medium text-[#C4B5FD]">{hit.productName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{hit.section.title}</span>
                  </div>
                  <p className="text-sm text-[#F5F5F7]">{hit.section.summary}</p>
                </button>
              ))}
            </div>
          )}
        </section>
      ) : viewMode === 'hub-guides' ? (
        /* Platform & Integration Guides View with Sidebar + Table of Contents */
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-3 lg:border-r lg:border-[#1F212D] lg:pr-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
              Developer Center
            </p>
            <nav aria-label="Platform Guide Categories" className="mt-4">
              <ul className="space-y-0.5">
                {hubGuideArticles.map((article) => {
                  const active = article.categoryKey === activeGuide.categoryKey;
                  return (
                    <li key={article.id}>
                      <button
                        type="button"
                        onClick={() => setActiveGuideKey(article.categoryKey)}
                        aria-current={active ? 'location' : undefined}
                        className={`w-full border-l-2 py-2 pl-3 pr-2 text-left text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#8B5CF6] bg-[#13141C] text-[#F5F5F7]'
                            : 'border-transparent text-[#A1A1AA] hover:border-[#2A2D3D] hover:text-[#F5F5F7]'
                        }`}
                      >
                        {article.categoryLabel}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-6 border-t border-[#1F212D] pt-4 text-xs">
              <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#71717A]">
                Quick Cross-Links
              </p>
              <div className="mt-2.5 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode('product-docs')}
                  className="text-left font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
                >
                  Per-Product Guides →
                </button>
                <Link to="/changelog" className="text-[#A1A1AA] hover:text-[#F5F5F7]">
                  Release Changelog →
                </Link>
              </div>
            </div>
          </aside>

          <article className="lg:col-span-9">
            <div className="border-b border-[#1F212D] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs text-[#71717A]">
                  Developer Center <span aria-hidden="true">/</span>{' '}
                  <span className="text-[#A1A1AA]">{activeGuide.categoryLabel}</span>
                </p>
                {activeGuide.versionLabel && (
                  <span className="font-mono text-[11px] text-[#C4B5FD]">
                    {activeGuide.versionLabel}
                  </span>
                )}
              </div>
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
                {activeGuide.title}
              </h2>
              <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-[#A1A1AA]">
                {activeGuide.summary}
              </p>
              <p className="mt-2 font-mono text-[11px] text-[#71717A]">
                Source: {activeGuide.sourceDoc}
              </p>
            </div>

            {/* Table of Contents */}
            {activeGuide.sections.length > 1 && (
              <div className="mt-6 border border-[#1F212D] bg-[#11121A] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                  On This Page
                </p>
                <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-xs">
                  {activeGuide.sections.map((sec, idx) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="text-[#C4B5FD] hover:underline"
                      >
                        0{idx + 1}. {sec.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 space-y-10 max-w-[68ch]">
              {activeGuide.sections.map((sec) => (
                <section key={sec.id} id={sec.id} className="space-y-4">
                  <h3 className="font-display text-xl font-semibold text-[#F5F5F7]">
                    {sec.heading}
                  </h3>
                  {sec.paragraphs.map((p, i) => (
                    <p key={i} className="text-sm leading-[1.75] text-[#D4D4D8] sm:text-[15px]">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#A1A1AA]">
                      {sec.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {sec.codeSnippet && (
                    <div className="border border-[#1F212D] bg-[#11121A] p-4 studio-surface-bevel">
                      <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                        {sec.codeSnippet.label}
                      </p>
                      <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#F5F5F7]">
                        <code>{sec.codeSnippet.code}</code>
                      </pre>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {((activeGuide.relatedArticleIds && activeGuide.relatedArticleIds.length > 0) ||
              (activeGuide.relatedRoutes && activeGuide.relatedRoutes.length > 0)) && (
              <div className="mt-10 space-y-3 border-t border-[#1F212D] pt-6 text-xs">
                {activeGuide.relatedArticleIds && activeGuide.relatedArticleIds.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] uppercase text-[#71717A]">
                      Related Guides:
                    </span>
                    {activeGuide.relatedArticleIds.map((id) => {
                      const target = hubGuideArticles.find((a) => a.categoryKey === id);
                      if (!target) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setActiveGuideKey(id)}
                          className="border border-[#1F212D] bg-[#13141C] px-2.5 py-1 font-medium text-[#C4B5FD] hover:border-[#3A3D52] hover:text-[#F5F5F7]"
                        >
                          {target.categoryLabel}
                        </button>
                      );
                    })}
                  </div>
                )}

                {activeGuide.relatedRoutes && activeGuide.relatedRoutes.length > 0 && (
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="font-mono text-[11px] uppercase text-[#71717A]">
                      Hub Routes:
                    </span>
                    {activeGuide.relatedRoutes.map((rel) => (
                      <Link
                        key={rel.to}
                        to={rel.to}
                        className="font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
                      >
                        {rel.label} →
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </article>
        </div>
      ) : (
        /* Per-Product Two-Column Reader */
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-3 lg:border-r lg:border-[#1F212D] lg:pr-6">
            <div className="border-b border-[#1F212D] pb-4">
              <p className="font-display text-sm font-semibold text-[#F5F5F7]">
                {resolvedProduct.name}
              </p>
              <div className="mt-2">
                <StatusLabel status={resolvedProduct.status} />
              </div>
            </div>

            <nav aria-label="Documentation Sections" className="mt-4">
              <ul className="space-y-0.5">
                {DOC_SECTION_ORDER.map((item) => {
                  const active = item.key === currentSection.key;
                  return (
                    <li key={item.key}>
                      <button
                        type="button"
                        onClick={() => setActiveSectionKey(item.key)}
                        aria-current={active ? 'location' : undefined}
                        className={`w-full border-l-2 py-2 pl-3 pr-2 text-left text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#8B5CF6] bg-[#13141C] text-[#F5F5F7]'
                            : 'border-transparent text-[#A1A1AA] hover:border-[#2A2D3D] hover:text-[#F5F5F7]'
                        }`}
                      >
                        {item.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-6 border-t border-[#1F212D] pt-4 space-y-2">
              <Link
                to={buildProductPath(resolvedProduct.slug)}
                className="block text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
              >
                View Product Overview →
              </Link>
              <Link
                to="/downloads"
                className="block text-xs text-[#A1A1AA] hover:text-[#F5F5F7]"
              >
                Download Center →
              </Link>
            </div>
          </aside>

          <article className="lg:col-span-9">
            <div className="border-b border-[#1F212D] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs text-[#71717A]">
                  {resolvedProduct.name} <span aria-hidden="true">/</span>{' '}
                  <span className="text-[#A1A1AA]">{currentSection.title}</span>
                </p>
                {currentSection.sourceFile && (
                  <span className="font-mono text-[11px] text-[#C4B5FD]">
                    Synced: {resolvedProduct.githubRepo ? `${resolvedProduct.githubRepo}/` : ''}
                    {currentSection.sourceFile}
                  </span>
                )}
              </div>
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
                {currentSection.title}
              </h2>
              <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-[#A1A1AA]">
                {currentSection.summary}
              </p>
              {(activeDoc.lastReviewed || resolvedProduct.syncMetadata?.sourceCommitSha) && (
                <p className="mt-2 font-mono text-[11px] text-[#71717A]">
                  {activeDoc.lastReviewed ? `Updated ${activeDoc.lastReviewed}` : ''}
                  {activeDoc.lastReviewed && resolvedProduct.syncMetadata?.sourceCommitSha ? ' · ' : ''}
                  {resolvedProduct.syncMetadata?.sourceCommitSha
                    ? `Commit ${resolvedProduct.syncMetadata.sourceCommitSha.slice(0, 7)}`
                    : ''}
                </p>
              )}
            </div>

            <div className="mt-7 max-w-[68ch] space-y-5 text-sm leading-[1.75] text-[#D4D4D8] sm:text-[15px]">
              {currentSection.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              {currentSection.bullets && currentSection.bullets.length > 0 && (
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#A1A1AA]">
                  {currentSection.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {currentSection.tables && currentSection.tables.length > 0 && (
                <div className="space-y-6 pt-2">
                  {currentSection.tables.map((table, tableIdx) => (
                    <div
                      key={tableIdx}
                      className="overflow-x-auto border border-[#1F212D] bg-[#11121A]"
                    >
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-[#1F212D] font-mono text-[11px] text-[#A1A1AA]">
                            {table.headers.map((header, hIdx) => (
                              <th key={hIdx} className="px-4 py-2.5 font-medium">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#1F212D]">
                          {table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-[#13141C]/60">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-4 py-2.5 text-[#D4D4D8]">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              )}

              {currentSection.codeSnippet && (
                <div className="mt-6 border border-[#1F212D] bg-[#11121A] p-4 studio-surface-bevel">
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                    {currentSection.codeSnippet.label}
                  </p>
                  <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#F5F5F7]">
                    <code>{currentSection.codeSnippet.code}</code>
                  </pre>
                </div>
              )}
            </div>

            {currentSection.isPendingProductDetails && (
              <div className="mt-8 border-t border-b border-dashed border-[#2A2D3D] py-3.5 text-xs text-[#A1A1AA]">
                Technical reference for <span className="text-[#F5F5F7]">{resolvedProduct.name}</span>{' '}
                will expand automatically as detailed feature specifications and release notes are published.
              </div>
            )}

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F212D] pt-6">
              {prevSection ? (
                <button
                  type="button"
                  aria-label={`Previous section: ${prevSection.title}`}
                  onClick={() => setActiveSectionKey(prevSection.key)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{prevSection.title}</span>
                </button>
              ) : (
                <span />
              )}

              {nextSection && (
                <button
                  type="button"
                  aria-label={`Next section: ${nextSection.title}`}
                  onClick={() => setActiveSectionKey(nextSection.key)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#C4B5FD] transition-colors hover:text-[#F5F5F7]"
                >
                  <span>{nextSection.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
