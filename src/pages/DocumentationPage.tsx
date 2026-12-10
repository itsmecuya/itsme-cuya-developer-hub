import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { StatusLabel } from '../components/StatusLabel';
import { DOC_SECTION_ORDER, documentationByProduct } from '../data/documentation';
import { products } from '../data/products';
import { Link, useRouter } from '../lib/router';
import type { DocSectionKey } from '../types/hub';
import { findProductBySlugOrId, searchDocumentation } from '../utils/catalog';
import { buildDocsPath, buildProductPath } from '../utils/routes';

interface DocumentationPageProps {
  initialProductId?: string;
}

export function DocumentationPage({ initialProductId }: DocumentationPageProps) {
  const { navigate } = useRouter();
  const resolvedProduct =
    (initialProductId && findProductBySlugOrId(products, initialProductId)) || products[0];

  const [activeSectionKey, setActiveSectionKey] =
    useState<DocSectionKey>('getting-started');
  const [searchQuery, setSearchQuery] = useState('');

  const activeDoc =
    documentationByProduct.find((d) => d.productId === resolvedProduct.id) ??
    documentationByProduct[0];

  const searchHits = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchDocumentation(documentationByProduct, searchQuery, 'all');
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
      <header className="border-b border-[#1F212D] pb-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-[#F5F5F7] sm:text-4xl">
              Documentation Center
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Structured installation, configuration, usage, and troubleshooting documentation per product.
            </p>
          </div>

          {/* Search across all documentation */}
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
              placeholder="Search guides, installation, FAQ..."
              className="w-full border border-[#1F212D] bg-[#13141C] py-2.5 pl-9 pr-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>
        </div>

        {/* Product Selector Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-xs font-medium text-[#71717A]">Product:</span>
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
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
                  selected
                    ? 'border-[#8B5CF6] bg-[#8B5CF6] text-white'
                    : 'border-[#1F212D] bg-[#13141C] text-[#A1A1AA] hover:text-[#F5F5F7]'
                }`}
              >
                {product.name}
              </button>
            );
          })}
        </div>
      </header>

      {/* Search Results View */}
      {searchQuery.trim() ? (
        <section aria-label="Documentation Search Results" className="mt-10">
          <div className="flex items-center justify-between border-b border-[#1F212D] pb-3">
            <h2 className="font-display text-lg font-semibold text-[#F5F5F7]">
              Search Results for "{searchQuery.trim()}"
            </h2>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
            >
              Clear Search
            </button>
          </div>

          {searchHits.length === 0 ? (
            <div className="mt-6 border border-[#1F212D] bg-[#13141C] p-8">
              <p className="text-sm text-[#F5F5F7]">No matching documentation sections found.</p>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Try searching for "Installation", "FAQ", "Troubleshooting", or a product name.
              </p>
            </div>
          ) : (
            <div className="mt-6 divide-y divide-[#1F212D] border border-[#1F212D] bg-[#13141C]">
              {searchHits.map((hit) => (
                <button
                  key={`${hit.productId}-${hit.section.key}`}
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveSectionKey(hit.section.key);
                    navigate(buildDocsPath(hit.productId));
                  }}
                  className="flex w-full flex-col gap-1 px-5 py-4 text-left transition-colors hover:bg-[#191B26]"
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
      ) : (
        /* Two-Column Documentation Reader */
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="border border-[#1F212D] bg-[#13141C] p-4">
              <div className="border-b border-[#1F212D] pb-3">
                <p className="text-xs font-semibold text-[#F5F5F7]">
                  {resolvedProduct.name}
                </p>
                <div className="mt-1.5">
                  <StatusLabel status={resolvedProduct.status} />
                </div>
              </div>

              <nav aria-label="Documentation Sections" className="mt-3">
                <ul className="space-y-1">
                  {DOC_SECTION_ORDER.map((item) => {
                    const active = item.key === currentSection.key;
                    return (
                      <li key={item.key}>
                        <button
                          type="button"
                          onClick={() => setActiveSectionKey(item.key)}
                          aria-current={active ? 'location' : undefined}
                          className={`w-full px-3 py-2 text-left text-xs font-medium transition-colors ${
                            active
                              ? 'bg-[#8B5CF6] text-white'
                              : 'text-[#A1A1AA] hover:bg-[#191B26] hover:text-[#F5F5F7]'
                          }`}
                        >
                          {item.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-4 border-t border-[#1F212D] pt-3">
                <Link
                  to={buildProductPath(resolvedProduct.slug)}
                  className="text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
                >
                  View Product Overview →
                </Link>
              </div>
            </div>
          </aside>

          <article className="lg:col-span-9">
            <div className="border border-[#1F212D] bg-[#13141C] p-6 sm:p-8">
              <div className="border-b border-[#1F212D] pb-5">
                <p className="text-xs text-[#A1A1AA]">
                  {resolvedProduct.name} <span aria-hidden="true">/</span>{' '}
                  {currentSection.title}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#F5F5F7]">
                  {currentSection.title}
                </h2>
                <p className="mt-2 text-sm text-[#A1A1AA]">{currentSection.summary}</p>
              </div>

              <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-[#F5F5F7]">
                {currentSection.content.map((paragraph, index) => (
                  <p key={index} className="text-[#D4D4D8]">
                    {paragraph}
                  </p>
                ))}

                {currentSection.codeSnippet && (
                  <div className="mt-6 border border-[#1F212D] bg-[#0B0B10] p-4">
                    <p className="mb-2 font-mono text-xs text-[#A1A1AA]">
                      {currentSection.codeSnippet.label}
                    </p>
                    <pre className="overflow-x-auto font-mono text-xs text-[#F5F5F7]">
                      <code>{currentSection.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}
              </div>

              {currentSection.isPendingProductDetails && (
                <div className="mt-8 border border-dashed border-[#2A2D3D] bg-[#0B0B10] px-4 py-3 text-xs text-[#A1A1AA]">
                  Content slot active: extend product-specific copy in{' '}
                  <span className="font-mono text-[#F5F5F7]">src/data/documentation.ts</span>{' '}
                  for <span className="font-mono text-[#F5F5F7]">{resolvedProduct.id}</span>.
                </div>
              )}

              {/* Prev / Next Section Navigation */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F212D] pt-6">
                {prevSection ? (
                  <button
                    type="button"
                    aria-label={`Previous section: ${prevSection.title}`}
                    onClick={() => setActiveSectionKey(prevSection.key)}
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F7]"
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
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
                  >
                    <span>{nextSection.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
