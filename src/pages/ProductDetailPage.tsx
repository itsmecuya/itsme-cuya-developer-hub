import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Download,
  ExternalLink,
  FolderGit2,
  ShieldAlert,
  X,
} from 'lucide-react';
import { AndroidDeviceFrame } from '../components/AndroidDeviceFrame';
import { DownloadConfirmationModal } from '../components/DownloadConfirmationModal';
import { ProductLogoSlot, ScreenshotGallery } from '../components/ProductAssetSlots';
import { StatusLabel } from '../components/StatusLabel';
import { useReleases } from '../lib/releases';
import { Link } from '../lib/router';
import type { ChangelogCategory, ProductScreenshot } from '../types/hub';
import {
  canDownloadProduct,
  detectMetadataReleaseConflicts,
  findProductBySlugOrId,
  formatSupportStatusText,
  hasGitHubReleaseUrl,
  isValidHttpsUrl,
  isValidSha256Hex,
} from '../utils/catalog';
import {
  compareVersionHistoryItems,
  formatSignedByteDelta,
} from '../utils/githubReleases';
import { buildDocsPath } from '../utils/routes';

interface ProductDetailPageProps {
  slug: string;
}

const ORDERED_CHANGE_CATEGORIES: ChangelogCategory[] = [
  'Added',
  'Changed',
  'Fixed',
  'Removed',
  'Security',
];

export function ProductDetailPage({ slug }: ProductDetailPageProps) {
  const { products, changelogEntries, excludedTagsByRepo, incompleteReleases } = useReleases();
  const product = findProductBySlugOrId(products, slug);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [activeScreenshot, setActiveScreenshot] = useState<ProductScreenshot | null>(null);
  const [bannerFailed, setBannerFailed] = useState(false);
  const [archDiagramFailed, setArchDiagramFailed] = useState(false);

  useEffect(() => {
    setBannerFailed(false);
    setArchDiagramFailed(false);
  }, [product?.id]);

  useEffect(() => {
    if (!activeScreenshot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveScreenshot(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeScreenshot]);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="border-t border-b border-[#1F212D] py-10">
          <p className="font-mono text-xs text-[#8B5CF6]">404 · Catalog</p>
          <h1 className="mt-2 font-display text-2xl font-bold text-[#F5F5F7] sm:text-3xl">
            Product Not Found
          </h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            No product matches "{slug}" in the ITSME CUYA directory.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#7C3AED]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Product Catalog</span>
          </Link>
        </div>
      </div>
    );
  }

  const productChangelog = changelogEntries.filter(
    (entry) => entry.productId === product.id
  );
  const downloadable = canDownloadProduct(product);
  const hasGithubRelease = hasGitHubReleaseUrl(product);
  const hasValidRepo = isValidHttpsUrl(product.repositoryUrl);
  const isReleased = product.status === 'released';

  const supportStatusText = formatSupportStatusText(product);
  const relatedProducts = (product.relatedProductIds ?? [])
    .map((id) => findProductBySlugOrId(products, id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const incompleteNotice = incompleteReleases.find((n) => n.productId === product.id) ?? null;
  const metadataConflicts = detectMetadataReleaseConflicts(product);

  const architectureText = product.architectures?.length
    ? product.architectures.join(', ')
    : (product.architecture ?? 'Pending');

  const specRows: { label: string; value: string; mono?: boolean; href?: string | null }[] = [
    { label: 'Platform', value: product.platform },
    { label: 'Category', value: product.category },
    { label: 'Support Track', value: supportStatusText },
    ...(product.developer
      ? [
          {
            label: 'Developer',
            value: product.developerHandle
              ? `${product.developer} (${product.developerHandle})`
              : product.developer,
          },
        ]
      : []),
    ...(product.license ? [{ label: 'License', value: product.license, mono: true }] : []),
    {
      label: 'Ecosystem Role',
      value: product.ecosystemRole ?? 'Standalone studio product',
    },
    {
      label: 'Latest Version',
      value: product.version ? `v${product.version}` : 'Not published',
      mono: true,
    },
    {
      label: 'Version Code',
      value: product.versionCode ? String(product.versionCode) : 'Not published',
      mono: true,
    },
    { label: 'APK Size', value: product.apkSize ?? 'Pending', mono: true },
    { label: 'Architecture', value: architectureText, mono: true },
    {
      label: 'Minimum Android',
      value: product.minAndroidVersion ?? 'Pending',
      mono: true,
    },
    ...(product.targetAndroidVersion
      ? [{ label: 'Target Android', value: product.targetAndroidVersion, mono: true }]
      : []),
    {
      label: 'Package Identifier',
      value: product.packageName ?? 'Pending',
      mono: true,
    },
    { label: 'Last Updated', value: product.updatedAt ?? 'Pending', mono: true },
    ...(product.signingCertificateFingerprint
      ? [
          {
            label: 'Signing Cert (SHA-256)',
            value: product.signingCertificateFingerprint,
            mono: true,
          },
        ]
      : []),
    ...(product.website && isValidHttpsUrl(product.website)
      ? [{ label: 'Product Website', value: product.website, mono: true, href: product.website }]
      : []),
    {
      label: 'Compatibility Notes',
      value: product.compatibilityNotes ?? 'Pending verified compatibility baseline',
    },
    {
      label: 'Public Roadmap Note',
      value: product.roadmapNote ?? 'Maintained in studio release track',
    },
    ...(product.syncMetadata
      ? [
          {
            label: 'Catalog Sync Source',
            value: `${product.syncMetadata.manifestSource}${
              product.syncMetadata.sourceCommitSha
                ? ` · ${product.syncMetadata.sourceCommitSha.slice(0, 7)}`
                : ''
            }`,
            mono: true,
          },
        ]
      : []),
    {
      label: 'SHA-256 Checksum',
      value: product.sha256Checksum ?? 'Pending release signature',
      mono: true,
      href: product.checksumUrl,
    },
  ];

  const versionComparison = compareVersionHistoryItems(product.versionHistory);
  const excludedTags = product.githubRepo ? excludedTagsByRepo[product.githubRepo] ?? [] : [];
  const latestHistoryItem = product.versionHistory[0];
  const hasValidShaFormat = isValidSha256Hex(product.sha256Checksum);

  return (
    <div className="divide-y divide-[#1F212D]">
      {/* 1. Product Hero Stage */}
      <section className="studio-hero-ambient">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-10">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Product Catalog</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Product Identity & Distribution Actions */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3.5">
                <ProductLogoSlot product={product} size="md" />
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <StatusLabel status={product.status} />
                  <span className="text-[#71717A]" aria-hidden="true">·</span>
                  <span className="text-[#A1A1AA]">
                    {product.platform} · {product.category}
                  </span>
                  {product.license && (
                    <>
                      <span className="text-[#71717A]" aria-hidden="true">·</span>
                      <span className="font-mono text-[#C4B5FD]">{product.license}</span>
                    </>
                  )}
                </div>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl lg:text-[3.25rem]">
                {product.name}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                {product.tagline}
              </p>

              {/* Open Hairline Distribution Band */}
              <div className="mt-9 border-t border-b border-[#1F212D] py-6">
                {!isReleased ? (
                  <div className="flex items-start gap-3">
                    <ShieldAlert
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#A1A1AA]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#F5F5F7]">
                        In Development — Public APK Unavailable
                      </p>
                      <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#A1A1AA]">
                        {product.name} is currently in active development. Official release binaries and download actions remain disabled until graduation to Released status.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#F5F5F7]">
                        Official Android Distribution
                      </p>
                      <p className="mt-1 text-xs text-[#A1A1AA]">
                        {product.version
                          ? `Latest build v${product.version}${product.versionCode ? ` (Build ${product.versionCode})` : ''}${product.apkSize ? ` · ${product.apkSize}` : ''}`
                          : 'Release package pending publication'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {downloadable ? (
                        <button
                          type="button"
                          onClick={() => setDownloadModalOpen(true)}
                          className="inline-flex items-center gap-2 bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#7C3AED] active:scale-[0.98] whitespace-nowrap shrink-0"
                        >
                          <Download className="h-4 w-4" aria-hidden="true" />
                          <span>Download APK</span>
                        </button>
                      ) : (
                        <span className="border border-[#272937] bg-[#11121A] px-3.5 py-2 text-xs text-[#A1A1AA]">
                          APK Package Pending
                        </span>
                      )}

                      {hasGithubRelease && (
                        <a
                          href={product.githubReleaseUrl!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-[#272937] bg-[#13141C] px-3.5 py-2 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52] whitespace-nowrap shrink-0"
                        >
                          <span>GitHub Releases</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-6 pt-4 text-xs">
                  <Link
                    to={buildDocsPath(product.id)}
                    className="inline-flex items-center gap-1.5 font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Product Documentation</span>
                  </Link>
                  <Link
                    to="/changelog"
                    className="inline-flex items-center gap-1 text-[#A1A1AA] hover:text-[#F5F5F7]"
                  >
                    <span>Changelog</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {hasValidRepo && (
                    <a
                      href={product.repositoryUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#A1A1AA] hover:text-[#F5F5F7]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Android Device Visual Preview */}
            <div className="relative flex items-center justify-center lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-10 rounded-full bg-[#8B5CF6]/[0.06] blur-3xl"
              />
              <div className="relative">
                <AndroidDeviceFrame
                  product={product}
                  size="standard"
                  onInspectScreenshot={(shot) => setActiveScreenshot(shot)}
                />
              </div>
            </div>
          </div>

          {/* Official Product Banner (when published in repo) */}
          {product.banner?.src && !bannerFailed && (
            <div className="mt-14 overflow-hidden border border-[#1F212D] bg-[#090A0F]">
              <img
                src={product.banner.src}
                alt={product.banner.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setBannerFailed(true)}
                className="w-full h-auto object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* 2. Product Overview & Feature Presentation (Editorial Split) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
              01 · Overview
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F5F5F7]">
              Product Architecture &amp; Scope
            </h2>
          </div>

          <div className="space-y-8 lg:col-span-8">
            <p className="max-w-[65ch] text-base leading-relaxed text-[#D4D4D8]">
              {product.description}
            </p>

            <div className="border-t border-[#1F212D] pt-6">
              <h3 className="text-sm font-semibold text-[#F5F5F7]">
                Feature Specification
              </h3>
              {product.featureGroups && product.featureGroups.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {product.featureGroups.map((group) => (
                    <div
                      key={group.title}
                      className="border border-[#1F212D] bg-[#13141C]/60 p-4"
                    >
                      <h4 className="font-display text-sm font-semibold text-[#F5F5F7]">
                        {group.title}
                      </h4>
                      <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                        {group.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-mono text-[#8B5CF6]">·</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : product.features.length > 0 ? (
                <ul className="mt-4 divide-y divide-[#1F212D] border-t border-b border-[#1F212D]">
                  {product.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-baseline gap-4 py-3.5 text-sm text-[#F5F5F7]"
                    >
                      <span className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2.5 text-sm text-[#71717A]">
                  Verified feature documentation for {product.name} will be published here once confirmed for public release.
                </p>
              )}
            </div>

            {product.supportedPlatforms && product.supportedPlatforms.length > 0 && (
              <div className="border-t border-[#1F212D] pt-6">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#F5F5F7]">
                    Supported Platforms
                  </h3>
                  <span className="font-mono text-xs text-[#C4B5FD]">
                    {product.supportedPlatforms.length} platforms
                  </span>
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3 md:grid-cols-4">
                  {product.supportedPlatforms.map((plat) => (
                    <li
                      key={plat}
                      className="border border-[#1F212D] bg-[#11121A] px-3 py-2 font-mono text-[#D4D4D8]"
                    >
                      {plat}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.integrations && product.integrations.length > 0 && (
              <div className="border-t border-[#1F212D] pt-6">
                <h3 className="text-sm font-semibold text-[#F5F5F7]">
                  Platform &amp; Service Integration Status
                </h3>
                <ul className="mt-4 divide-y divide-[#1F212D] border-t border-b border-[#1F212D]">
                  {product.integrations.map((item) => (
                    <li
                      key={item.name}
                      className="flex flex-col gap-1.5 py-3 text-xs sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <span className="font-semibold text-[#F5F5F7]">{item.name}</span>
                        {item.note && (
                          <p className="mt-0.5 text-[#A1A1AA]">{item.note}</p>
                        )}
                      </div>
                      <span
                        className={`font-mono text-[11px] uppercase shrink-0 ${
                          item.status === 'active'
                            ? 'text-emerald-400'
                            : item.status === 'partial'
                              ? 'text-amber-300'
                              : item.status === 'maintenance'
                                ? 'text-amber-400'
                                : 'text-[#71717A]'
                        }`}
                      >
                        {item.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.architectureDiagram?.src && !archDiagramFailed && (
              <figure className="border-t border-[#1F212D] pt-6">
                <h3 className="mb-4 text-sm font-semibold text-[#F5F5F7]">
                  Runtime Architecture Diagram
                </h3>
                <div className="overflow-hidden border border-[#1F212D] bg-[#090A0F]">
                  <img
                    src={product.architectureDiagram.src}
                    alt={product.architectureDiagram.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    onError={() => setArchDiagramFailed(true)}
                    className="w-full h-auto object-contain"
                  />
                </div>
                {product.architectureDiagram.caption && (
                  <figcaption className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {product.architectureDiagram.caption}
                  </figcaption>
                )}
              </figure>
            )}

            {relatedProducts.length > 0 && (
              <div className="border-t border-[#1F212D] pt-6">
                <h3 className="text-sm font-semibold text-[#F5F5F7]">
                  Ecosystem Relationships &amp; Companion Products
                </h3>
                <p className="mt-1 text-xs text-[#71717A]">
                  {product.ecosystemRole ?? 'Connected products in the ITSME CUYA suite.'}
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {relatedProducts.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/products/${encodeURIComponent(rel.slug)}`}
                      className="flex items-center justify-between border border-[#1F212D] bg-[#13141C] px-4 py-3 text-xs transition-colors hover:border-[#3A3D52]"
                    >
                      <div>
                        <p className="font-display font-semibold text-[#F5F5F7]">{rel.name}</p>
                        <p className="mt-0.5 text-[11px] text-[#71717A]">{rel.category}</p>
                      </div>
                      <StatusLabel status={rel.status} />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Screenshot Gallery */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 pb-6 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
              02 · Interface
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#F5F5F7]">
              Screenshot Gallery
            </h2>
          </div>
          <span className="font-mono text-xs text-[#71717A]">
            {product.screenshots.length > 0
              ? `${product.screenshots.length} official screenshots`
              : 'No screenshots published yet'}
          </span>
        </div>

        <ScreenshotGallery
          product={product}
          onSelectScreenshot={(shot) => setActiveScreenshot(shot)}
        />
      </section>

      {/* 4. Technical Specifications Ledger (Unboxed Hairlines) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
              03 · Specifications
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F5F5F7]">
              Technical Metadata
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              Package identifiers, target architecture, and verification details published for {product.name}.
            </p>
          </div>

          <div className="lg:col-span-8">
            <dl className="divide-y divide-[#1F212D] border-t border-b border-[#1F212D]">
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 py-3.5 transition-colors hover:bg-[#13141C]/50 sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-3"
                >
                  <dt className="text-xs font-medium text-[#71717A] sm:col-span-4">
                    {row.label}
                  </dt>
                  <dd
                    className={`text-sm text-[#F5F5F7] sm:col-span-8 break-all ${
                      row.mono ? 'font-mono text-xs tabular-nums' : ''
                    }`}
                  >
                    <span>{row.value}</span>
                    {row.href && isValidHttpsUrl(row.href) && (
                      <a
                        href={row.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-[#C4B5FD] hover:underline sm:ml-3 sm:mt-0"
                      >
                        <span>Official .sha256</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            {product.sha256Checksum && (
              <p className="mt-3 text-xs leading-relaxed text-[#71717A]">
                Integrity boundary:{' '}
                <span className="text-[#A1A1AA]">
                  {hasValidShaFormat
                    ? 'Published SHA-256 format is valid (64 hex characters). Because static web browsers do not download and hash remote APK payloads automatically, verify the local file checksum on your device after downloading.'
                    : 'Published checksum string does not match standard 64-character SHA-256 hex format.'}
                </span>
              </p>
            )}

            {((product.requirements && product.requirements.length > 0) ||
              (product.permissions && product.permissions.length > 0) ||
              (product.technologies && product.technologies.length > 0)) && (
              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#1F212D] pt-6 sm:grid-cols-2">
                {product.requirements && product.requirements.length > 0 && (
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                      System Requirements
                    </h3>
                    <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs text-[#D4D4D8]">
                      {product.requirements.map((req, idx) => (
                        <li key={idx}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {product.permissions && product.permissions.length > 0 && (
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                      Android Permissions
                    </h3>
                    <ul className="mt-2.5 list-disc space-y-1.5 pl-4 font-mono text-[11px] text-[#A1A1AA]">
                      {product.permissions.map((perm, idx) => (
                        <li key={idx}>{perm}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {product.technologies && product.technologies.length > 0 && (
                  <div className="sm:col-span-2">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                      Technology Stack
                    </h3>
                    <p className="mt-2 font-mono text-xs text-[#C4B5FD]">
                      {product.technologies.join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Release Information & Version History */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
              04 · Releases
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F5F5F7]">
              Version History &amp; Changelog
            </h2>
            <div className="mt-5 flex flex-col gap-2.5 text-xs">
              <Link
                to="/changelog"
                className="font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
              >
                Open Full Changelog →
              </Link>
              <Link
                to={buildDocsPath(product.id)}
                className="text-[#A1A1AA] hover:text-[#F5F5F7]"
              >
                Read {product.name} Documentation →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {isReleased && (
              <div className="border-t border-b border-[#1F212D] bg-[#13141C]/50 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#F5F5F7]">
                    Release Intelligence Summary
                  </h3>
                  <Link
                    to="/command-center"
                    className="font-mono text-[11px] text-[#C4B5FD] hover:underline"
                  >
                    Open Command Center →
                  </Link>
                </div>

                <dl className="grid grid-cols-1 gap-4 border-t border-[#1F212D] pt-4 text-xs sm:grid-cols-3">
                  <div>
                    <dt className="text-[#71717A]">Latest Stable Tag</dt>
                    <dd className="mt-1 font-mono text-[#F5F5F7] tabular-nums">
                      {product.version ? `v${product.version}` : 'Pending'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#71717A]">GitHub Asset Downloads</dt>
                    <dd className="mt-1 font-mono text-[#F5F5F7] tabular-nums">
                      {typeof latestHistoryItem?.downloadCount === 'number'
                        ? latestHistoryItem.downloadCount.toLocaleString()
                        : 'Data belum tersedia'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#71717A]">Version Comparison</dt>
                    <dd className="mt-1 font-mono text-[#A1A1AA] tabular-nums">
                      {versionComparison
                        ? `v${versionComparison.latestVersion} vs v${versionComparison.previousVersion}`
                        : 'Single stable release published'}
                    </dd>
                  </div>
                </dl>

                {versionComparison && (
                  <p className="border-t border-[#1F212D] pt-3 text-xs text-[#A1A1AA]">
                    Delta vs previous stable release (v{versionComparison.previousVersion}):{' '}
                    <span className="font-mono text-[#F5F5F7] tabular-nums">
                      {versionComparison.sizeDeltaBytes !== null
                        ? formatSignedByteDelta(versionComparison.sizeDeltaBytes)
                        : 'APK size delta unavailable'}
                    </span>
                    {versionComparison.versionCodeDelta !== null && (
                      <span className="font-mono text-[#A1A1AA] tabular-nums">
                        {' '}· Build {versionComparison.versionCodeDelta >= 0 ? `+${versionComparison.versionCodeDelta}` : versionComparison.versionCodeDelta}
                      </span>
                    )}
                  </p>
                )}

                {excludedTags.length > 0 && (
                  <p className="border-t border-[#1F212D] pt-3 text-xs text-[#A1A1AA]">
                    Draft / prerelease tags excluded from public downloads:{' '}
                    <span className="font-mono text-[#F5F5F7]">
                      {excludedTags.map((t) => `${t.tagName} (${t.kind})`).join(', ')}
                    </span>
                  </p>
                )}

                {(incompleteNotice || metadataConflicts.length > 0) && (
                  <div className="border-t border-[#1F212D] pt-3 text-xs text-amber-300 space-y-1">
                    {incompleteNotice && (
                      <p>
                        Release completeness notice: missing{' '}
                        <span className="font-mono">{incompleteNotice.missingFields.join(', ')}</span>.
                      </p>
                    )}
                    {metadataConflicts.map((warn, idx) => (
                      <p key={idx}>Metadata check: {warn}</p>
                    ))}
                  </div>
                )}
              </div>
            )}

            {product.versionHistory.length === 0 && productChangelog.length === 0 ? (
              <div className="border-t border-b border-[#1F212D] py-6">
                <p className="text-sm text-[#A1A1AA]">
                  No published version history or changelog records exist for {product.name} yet.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#1F212D] border-t border-b border-[#1F212D]">
                {(productChangelog.length > 0 ? productChangelog : []).map((entry) => {
                  const visibleCategories = ORDERED_CHANGE_CATEGORIES.filter((cat) => {
                    const list = entry.changes[cat];
                    return Array.isArray(list) && list.length > 0;
                  });

                  return (
                    <div key={entry.id} className="py-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-sm font-semibold text-[#F5F5F7] tabular-nums">
                          v{entry.version}
                        </span>
                        <span className="font-mono text-xs text-[#71717A] tabular-nums">
                          {entry.date}
                        </span>
                      </div>
                      {entry.summary && (
                        <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                          {entry.summary}
                        </p>
                      )}
                      {visibleCategories.length > 0 && (
                        <div className="mt-4 space-y-3">
                          {visibleCategories.map((cat) => (
                            <div key={cat}>
                              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8B5CF6]">
                                {cat}
                              </p>
                              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[#A1A1AA]">
                                {entry.changes[cat]?.map((line, idx) => (
                                  <li key={idx}>{line}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                {productChangelog.length === 0 &&
                  product.versionHistory.map((item) => (
                    <div key={item.version} className="py-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-sm font-semibold text-[#F5F5F7] tabular-nums">
                          v{item.version}
                        </span>
                        <span className="font-mono text-xs text-[#71717A] tabular-nums">
                          {item.releaseDate}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-[#A1A1AA]">{item.summary}</p>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. Synced FAQ & Troubleshooting (only rendered when populated) */}
      {((product.faq && product.faq.length > 0) ||
        (product.troubleshooting && product.troubleshooting.length > 0)) && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
                05 · Reference
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#F5F5F7]">
                FAQ &amp; Troubleshooting
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                Synchronized guidance directly from {product.name}&apos;s repository documentation.
              </p>
            </div>

            <div className="space-y-8 lg:col-span-8">
              {product.faq && product.faq.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F5F7]">
                    Frequently Asked Questions
                  </h3>
                  <dl className="mt-4 divide-y divide-[#1F212D] border-t border-b border-[#1F212D]">
                    {product.faq.map((item, idx) => (
                      <div key={idx} className="py-4">
                        <dt className="text-sm font-medium text-[#F5F5F7]">
                          {item.question}
                        </dt>
                        <dd className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                          {item.answer}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {product.troubleshooting && product.troubleshooting.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F5F7]">
                    Troubleshooting Notes
                  </h3>
                  <dl className="mt-4 divide-y divide-[#1F212D] border-t border-b border-[#1F212D]">
                    {product.troubleshooting.map((item, idx) => (
                      <div key={idx} className="py-4">
                        <dt className="font-mono text-xs font-medium text-[#C4B5FD]">
                          {item.issue}
                        </dt>
                        {item.cause && (
                          <dd className="mt-1 text-xs text-[#71717A]">
                            Cause: {item.cause}
                          </dd>
                        )}
                        <dd className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                          <ul className="list-disc space-y-1 pl-4">
                            {item.resolution.map((step, sIdx) => (
                              <li key={sIdx}>{step}</li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Download Confirmation Dialog */}
      <DownloadConfirmationModal
        product={downloadModalOpen ? product : null}
        onClose={() => setDownloadModalOpen(false)}
      />

      {/* Screenshot Lightbox */}
      {activeScreenshot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeScreenshot.alt}
          onClick={() => setActiveScreenshot(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl border border-[#272937] bg-[#13141C]"
          >
            <div className="flex items-center justify-between border-b border-[#1F212D] px-4 py-3">
              <p className="text-sm font-medium text-[#F5F5F7]">
                {activeScreenshot.caption ?? activeScreenshot.alt}
              </p>
              <button
                type="button"
                onClick={() => setActiveScreenshot(null)}
                aria-label="Close screenshot preview"
                className="inline-flex h-8 w-8 items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F7]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <img
              src={activeScreenshot.src}
              alt={activeScreenshot.alt}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-full object-contain bg-[#0B0B10]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
