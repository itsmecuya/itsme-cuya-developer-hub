import { useState } from 'react';
import { Download, ExternalLink, Info, ShieldCheck } from 'lucide-react';
import { AndroidDeviceFrame } from '../components/AndroidDeviceFrame';
import { DownloadConfirmationModal } from '../components/DownloadConfirmationModal';
import { ProductLogoSlot } from '../components/ProductAssetSlots';
import { StatusLabel } from '../components/StatusLabel';
import { products } from '../data/products';
import { Link } from '../lib/router';
import type { Product } from '../types/hub';
import {
  canDownloadProduct,
  getInDevelopmentProducts,
  getReleasedProducts,
  hasGitHubReleaseUrl,
} from '../utils/catalog';
import { buildDocsPath, buildProductPath } from '../utils/routes';

export function DownloadsPage() {
  const releasedProducts = getReleasedProducts(products);
  const inDevProducts = getInDevelopmentProducts(products);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-[#1F212D] pb-10">
        <p className="font-mono text-xs text-[#8B5CF6]">Official Distribution</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
          Download Center
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          Verified Android APK release distribution for released ITSME CUYA applications. Every active download requires explicit version and source confirmation prior to file retrieval.
        </p>
      </header>

      {/* Released Applications Distribution List */}
      <section aria-labelledby="released-downloads-heading" className="mt-12">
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

        <div className="mt-8 space-y-8">
          {releasedProducts.map((product) => {
            const downloadable = canDownloadProduct(product);
            const hasGithub = hasGitHubReleaseUrl(product);

            return (
              <article
                key={product.id}
                className="grid grid-cols-1 items-stretch border border-[#1F212D] bg-[#13141C] lg:grid-cols-12"
              >
                <div className="studio-grid-bg flex items-center justify-center border-b border-[#1F212D] bg-[#0D0E14] p-6 lg:col-span-4 lg:border-b-0 lg:border-r">
                  <AndroidDeviceFrame product={product} size="compact" />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <ProductLogoSlot product={product} size="md" />
                        <div>
                          <h3 className="font-display text-2xl font-semibold text-[#F5F5F7]">
                            <Link
                              to={buildProductPath(product.slug)}
                              className="hover:text-[#C4B5FD]"
                            >
                              {product.name}
                            </Link>
                          </h3>
                          <p className="mt-0.5 text-xs text-[#A1A1AA]">
                            {product.platform} · {product.category}
                          </p>
                        </div>
                      </div>
                      <StatusLabel status={product.status} />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                      {product.tagline}
                    </p>

                    {/* Technical Release Metadata */}
                    <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-b border-[#1F212D] py-4 text-xs sm:grid-cols-4">
                      <div>
                        <dt className="text-[#71717A]">Latest Version</dt>
                        <dd className="mt-1 font-mono tabular-nums text-[#F5F5F7]">
                          {product.version ? `v${product.version}` : 'Pending'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#71717A]">Version Code</dt>
                        <dd className="mt-1 font-mono tabular-nums text-[#F5F5F7]">
                          {product.versionCode ?? 'Pending'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#71717A]">APK Size</dt>
                        <dd className="mt-1 font-mono tabular-nums text-[#F5F5F7]">
                          {product.apkSize ?? 'Pending'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#71717A]">Architecture</dt>
                        <dd className="mt-1 font-mono text-[#F5F5F7]">
                          {product.architecture ?? 'Pending'}
                        </dd>
                      </div>
                    </dl>

                    {/* Release Notes */}
                    <div className="mt-5">
                      <h4 className="text-xs font-semibold text-[#F5F5F7]">
                        Release Notes
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {product.releaseNotes ??
                          'Release notes will appear here once package release metadata is populated in src/data/products.ts.'}
                      </p>
                    </div>
                  </div>

                  {/* Download Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#1F212D] pt-5">
                    {downloadable ? (
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="inline-flex items-center justify-center gap-2 bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#7C3AED] active:scale-[0.98]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download APK</span>
                      </button>
                    ) : (
                      <span className="border border-dashed border-[#2A2D3D] bg-[#0B0B10] px-4 py-2.5 text-xs text-[#A1A1AA]">
                        Official APK link not yet published in catalog
                      </span>
                    )}

                    {hasGithub ? (
                      <a
                        href={product.githubReleaseUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 border border-[#272937] bg-[#0B0B10] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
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
                      className="ml-auto text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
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

      {/* In-Development Exclusion Notice */}
      <section className="mt-12 border border-[#1F212D] bg-[#13141C] p-6">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-semibold text-[#F5F5F7]">
              Excluded In-Development Projects
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
              The following projects are currently in development and do not have public APK downloads:{' '}
              {inDevProducts.map((p) => p.name).join(', ')}.
            </p>
          </div>
        </div>
      </section>

      {/* Installation & Security Guidance */}
      <section
        aria-labelledby="install-security-heading"
        className="mt-12 border-t border-[#1F212D] pt-12"
      >
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />
          <h2
            id="install-security-heading"
            className="font-display text-2xl font-bold text-[#F5F5F7]"
          >
            Installation &amp; Security Verification
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="border-t border-[#272937] pt-4">
            <p className="font-mono text-xs text-[#8B5CF6]">01.</p>
            <h3 className="mt-2 text-sm font-semibold text-[#F5F5F7]">
              Verify Official Source
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
              Download APKs only from links verified inside this ITSME CUYA Download Center or the corresponding official GitHub Releases repository.
            </p>
          </div>
          <div className="border-t border-[#272937] pt-4">
            <p className="font-mono text-xs text-[#8B5CF6]">02.</p>
            <h3 className="mt-2 text-sm font-semibold text-[#F5F5F7]">
              Confirm Version &amp; Signature
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
              Check the displayed version tag, version code, and SHA-256 checksum (when published) prior to installing on your Android device.
            </p>
          </div>
          <div className="border-t border-[#272937] pt-4">
            <p className="font-mono text-xs text-[#8B5CF6]">03.</p>
            <h3 className="mt-2 text-sm font-semibold text-[#F5F5F7]">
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
