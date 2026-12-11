import { useMemo, useState } from 'react';
import { Download, ExternalLink, Info, RefreshCw, ShieldAlert, ShieldCheck } from 'lucide-react';
import { DownloadConfirmationModal } from '../components/DownloadConfirmationModal';
import { ProductLogoSlot } from '../components/ProductAssetSlots';
import { StatusLabel } from '../components/StatusLabel';
import { useReleases } from '../lib/releases';
import { Link, useRouter } from '../lib/router';
import type { Product } from '../types/hub';
import {
  canDownloadProduct,
  formatVerifiedReleaseDateLabel,
  getInDevelopmentProducts,
  getLatestReleasesProducts,
  hasGitHubReleaseUrl,
  isValidSha256Hex,
  resolveDownloadRequest,
} from '../utils/catalog';
import { buildDocsPath, buildProductPath } from '../utils/routes';

interface DownloadsPageProps {
  requestedSlug?: string;
}

export function DownloadsPage({ requestedSlug }: DownloadsPageProps) {
  const {
    products,
    excludedTagsByRepo,
    isSyncing,
    lastSyncedAt,
    rateLimited,
    errorCount,
    refreshReleases,
  } = useReleases();
  const { search } = useRouter();
  const releasedProducts = useMemo(() => getLatestReleasesProducts(products), [products]);
  const inDevProducts = useMemo(() => getInDevelopmentProducts(products), [products]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const excludedReleaseTagCount = useMemo(
    () =>
      Object.values(excludedTagsByRepo).reduce((sum, list) => sum + list.length, 0),
    [excludedTagsByRepo]
  );

  const targetSlug = useMemo(() => {
    if (requestedSlug) return requestedSlug;
    const params = new URLSearchParams(search);
    return params.get('product') ?? params.get('app') ?? params.get('slug') ?? undefined;
  }, [requestedSlug, search]);

  const directResolution = useMemo(() => {
    if (!targetSlug) return null;
    return resolveDownloadRequest(products, targetSlug);
  }, [products, targetSlug]);

  const formattedSyncTime = useMemo(() => {
    if (!lastSyncedAt) return null;
    try {
      return new Date(lastSyncedAt).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
    } catch {
      return lastSyncedAt;
    }
  }, [lastSyncedAt]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Asymmetric Release Manifest Header */}
      <header className="grid grid-cols-1 gap-8 border-b border-[#1F212D] pb-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
            Official Distribution
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
            Download Center
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Verified Android APK release distribution for released ITSME CUYA applications. Every active download points to official GitHub Releases and requires confirmation prior to download.
          </p>
        </div>

        <div className="border-t border-[#1F212D] pt-4 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
            Distribution Policy
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
            Strictly limited to graduated <span className="text-[#F5F5F7]">Released</span> builds ({releasedProducts.length} active tracks). In-development binaries are withheld.
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#1F212D] pt-2.5 text-[11px]">
            <span className="font-mono text-[#71717A]">
              {rateLimited
                ? 'API rate limit — using verified snapshot'
                : errorCount > 0
                  ? 'Offline fallback — using verified snapshot'
                  : formattedSyncTime
                    ? `Synced ${formattedSyncTime}`
                    : 'Verified GitHub release baseline'}
            </span>
            <button
              type="button"
              onClick={() => void refreshReleases(true)}
              disabled={isSyncing}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#C4B5FD] hover:text-[#F5F5F7] disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3 w-3 ${isSyncing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{isSyncing ? 'Syncing...' : 'Refresh'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Authoritative Direct-Route & Query-Param Download Guard Notice */}
      {directResolution && directResolution.status !== 'allowed' && (
        <section
          role="status"
          aria-live="polite"
          className="mt-8 border-t border-b border-[#272937] bg-[#13141C] px-5 py-5 studio-surface-bevel"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#F5F5F7]">
                  {directResolution.status === 'blocked_in_development'
                    ? `${directResolution.product.name} — Public Download Unavailable (In Development)`
                    : directResolution.status === 'missing_release_url'
                      ? `${directResolution.product.name} — Release Package Pending`
                      : `Unknown Release Target "${targetSlug}"`}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                  {directResolution.status === 'blocked_in_development'
                    ? 'Direct APK downloads are strictly blocked for projects in active development. Public builds are only unlocked after graduation to Released status.'
                    : directResolution.status === 'missing_release_url'
                      ? 'This product is marked Released, and its verified APK package link will appear here as soon as the release binary is published.'
                      : 'The requested product identifier does not match an active release in the ITSME CUYA distribution ledger.'}
                </p>
              </div>
            </div>

            {directResolution.product && (
              <Link
                to={buildProductPath(directResolution.product.slug)}
                className="text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7] whitespace-nowrap shrink-0"
              >
                Inspect {directResolution.product.name} →
              </Link>
            )}
          </div>
        </section>
      )}

      {/* Released Applications Distribution Manifest */}
      <section aria-labelledby="released-downloads-heading" className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#1F212D] pb-4">
          <h2
            id="released-downloads-heading"
            className="font-display text-2xl font-bold text-[#F5F5F7]"
          >
            Released Android Applications
          </h2>
          <span className="font-mono text-xs tabular-nums text-[#71717A]">
            {releasedProducts.length} released products
          </span>
        </div>

        <div className="divide-y divide-[#1F212D] border-b border-[#1F212D]">
          {releasedProducts.map((product, index) => {
            const downloadable = canDownloadProduct(product);
            const hasGithub = hasGitHubReleaseUrl(product);

            return (
              <article
                key={product.id}
                className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Left Column: Package Identity & Binary Manifest */}
                <div className="lg:col-span-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <ProductLogoSlot product={product} size="md" />
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-[#71717A]">
                          0{index + 1} · {product.platform}
                        </p>
                        <h3 className="mt-0.5 font-display text-2xl font-bold text-[#F5F5F7] truncate">
                          <Link
                            to={buildProductPath(product.slug)}
                            className="transition-colors hover:text-[#C4B5FD]"
                          >
                            {product.name}
                          </Link>
                        </h3>
                      </div>
                    </div>
                    <StatusLabel status={product.status} />
                  </div>

                  {/* Clean Binary Manifest Ledger */}
                  <dl className="mt-6 divide-y divide-[#1F212D] border-t border-b border-[#1F212D] text-xs">
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-[#71717A]">Latest Version</dt>
                      <dd className="font-mono tabular-nums text-[#F5F5F7]">
                        {product.version ? `v${product.version}` : 'Pending'}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-[#71717A]">Version Code</dt>
                      <dd className="font-mono tabular-nums text-[#F5F5F7]">
                        {product.versionCode ?? 'Pending'}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-[#71717A]">APK Size</dt>
                      <dd className="font-mono tabular-nums text-[#F5F5F7]">
                        {product.apkSize ?? 'Pending'}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-[#71717A]">Architecture</dt>
                      <dd className="font-mono text-right text-[#F5F5F7]">
                        {product.architectures?.length
                          ? product.architectures.join(', ')
                          : (product.architecture ?? 'Pending')}
                      </dd>
                    </div>
                    {product.minAndroidVersion && (
                      <div className="flex items-center justify-between py-2.5">
                        <dt className="text-[#71717A]">Minimum Android</dt>
                        <dd className="font-mono text-right text-[#A1A1AA]">
                          {product.minAndroidVersion}
                        </dd>
                      </div>
                    )}
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-[#71717A]">Package ID</dt>
                      <dd className="font-mono text-[#A1A1AA]">
                        {product.packageName ?? 'Pending'}
                      </dd>
                    </div>
                    {product.license && (
                      <div className="flex items-center justify-between py-2.5">
                        <dt className="text-[#71717A]">License</dt>
                        <dd className="font-mono text-[#A1A1AA]">{product.license}</dd>
                      </div>
                    )}
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-[#71717A]">Published Date</dt>
                      <dd className="font-mono tabular-nums text-[#A1A1AA]">
                        {formatVerifiedReleaseDateLabel(product)}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Right Column: Release Notes & Explicit Retrieval Controls */}
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <p className="text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                      {product.tagline}
                    </p>

                    <div className="mt-6 border-t border-[#1F212D] pt-5">
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                        Release Notes
                      </h4>
                      <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#A1A1AA]">
                        {product.releaseNotes ??
                          `Official release notes for ${product.name} will be published alongside the signed distribution package.`}
                      </p>
                    </div>

                    {product.signingCertificateFingerprint && (
                      <div className="mt-5 border-t border-[#1F212D] pt-4">
                        <p className="font-mono text-[11px] text-[#71717A]">
                          Signing Certificate Fingerprint (SHA-256)
                        </p>
                        <p className="mt-1 font-mono text-xs text-[#C4B5FD] break-all">
                          {product.signingCertificateFingerprint}
                        </p>
                      </div>
                    )}

                    {product.sha256Checksum && (
                      <div className="mt-5 border-t border-[#1F212D] pt-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-mono text-[11px] text-[#71717A]">
                            SHA-256 Checksum ·{' '}
                            {isValidSha256Hex(product.sha256Checksum)
                              ? 'Valid 64-hex format (verify local file after download)'
                              : 'Format unverified'}
                          </p>
                          {product.checksumUrl && (
                            <a
                              href={product.checksumUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#C4B5FD] hover:underline"
                            >
                              <span>Official .sha256 file</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                        <p className="mt-1 font-mono text-xs text-[#F5F5F7] break-all">
                          {product.sha256Checksum}
                        </p>
                        <p className="mt-2 font-mono text-[11px] text-[#71717A]">
                          Verify locally: <span className="text-[#A1A1AA]">sha256sum {product.slug}-v{product.version ?? 'latest'}.apk</span>
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Download Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3.5 border-t border-[#1F212D] pt-5">
                    {downloadable ? (
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="inline-flex items-center justify-center gap-2 bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#7C3AED] active:scale-[0.98] whitespace-nowrap shrink-0"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download APK</span>
                      </button>
                    ) : (
                      <span className="border border-[#272937] bg-[#11121A] px-4 py-2.5 text-xs text-[#A1A1AA]">
                        Official APK package pending release
                      </span>
                    )}

                    {hasGithub ? (
                      <a
                        href={product.githubReleaseUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 border border-[#272937] bg-[#13141C] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52] whitespace-nowrap shrink-0"
                      >
                        <span>GitHub Releases</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs text-[#71717A]">
                        GitHub Releases link pending
                      </span>
                    )}

                    <Link
                      to={buildDocsPath(product.id)}
                      className="ml-auto text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7] whitespace-nowrap shrink-0"
                    >
                      Installation Guide →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* In-Development Exclusion Notice (Open Hairline Strip) */}
      <section className="mt-12 border-b border-[#1F212D] pb-10">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-semibold text-[#F5F5F7]">
              Excluded In-Development Projects
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
              The following projects are currently in development and do not have public APK downloads:{' '}
              <span className="text-[#F5F5F7]">
                {inDevProducts.map((p) => p.name).join(', ')}
              </span>
              .{excludedReleaseTagCount > 0 && ` Additionally, ${excludedReleaseTagCount} draft or prerelease tag(s) detected via GitHub API remain excluded from public distribution.`}
            </p>
            <div className="mt-3 flex flex-wrap gap-5 text-xs">
              <Link to="/command-center" className="text-[#C4B5FD] hover:underline">
                View Release Sync Health in Command Center →
              </Link>
              <Link to="/security" className="text-[#A1A1AA] hover:text-[#F5F5F7]">
                Inspect URL &amp; SHA-256 Policy →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Installation & Security Guidance */}
      <section aria-labelledby="install-security-heading" className="mt-14">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />
          <h2
            id="install-security-heading"
            className="font-display text-2xl font-bold text-[#F5F5F7]"
          >
            Installation &amp; Security Verification
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="border-t border-[#272937] pt-5">
            <p className="font-mono text-xs text-[#8B5CF6]">01.</p>
            <h3 className="mt-2.5 text-sm font-semibold text-[#F5F5F7]">
              Verify Official Source
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
              Download APKs only from links verified inside this ITSME CUYA Download Center or the corresponding official GitHub Releases repository.
            </p>
          </div>
          <div className="border-t border-[#272937] pt-5">
            <p className="font-mono text-xs text-[#8B5CF6]">02.</p>
            <h3 className="mt-2.5 text-sm font-semibold text-[#F5F5F7]">
              Confirm Version &amp; Signature
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
              Check the displayed version tag, version code, and SHA-256 checksum (when published) prior to installing on your Android device.
            </p>
          </div>
          <div className="border-t border-[#272937] pt-5">
            <p className="font-mono text-xs text-[#8B5CF6]">03.</p>
            <h3 className="mt-2.5 text-sm font-semibold text-[#F5F5F7]">
              Android Sideload Permissions
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
              When installing outside a managed store, grant "Install unknown apps" temporarily for your trusted browser or file manager, then revoke it afterward.
            </p>
          </div>
        </div>
      </section>

      <DownloadConfirmationModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
