import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Download } from 'lucide-react';
import { Link } from '../lib/router';
import type { Product } from '../types/hub';
import { buildDocsPath, buildProductPath } from '../utils/routes';
import { AndroidDeviceFrame } from './AndroidDeviceFrame';
import { ProductLogoSlot } from './ProductAssetSlots';
import { StatusLabel } from './StatusLabel';

interface FlagshipShowcaseProps {
  product: Product;
  indexLabel: string;
  /** 'primary-stage' highlights CUYARA Core with tall device showcase; 'compact-edition' gives CUYARA Lite a contrasting horizontal composition */
  variant?: 'primary-stage' | 'compact-edition';
}

/**
 * Distinct asymmetric presentations for Released Android flagships
 * (CUYARA Core & CUYARA Lite) avoiding repetitive cloned cards.
 */
export function FlagshipShowcase({
  product,
  indexLabel,
  variant = 'primary-stage',
}: FlagshipShowcaseProps) {
  const detailPath = buildProductPath(product.slug);
  const firstShot = product.screenshots[0] ?? null;
  const editionVisual = product.banner?.src
    ? { src: product.banner.src, alt: product.banner.alt }
    : firstShot
      ? { src: firstShot.src, alt: firstShot.alt }
      : null;
  const [visualFailed, setVisualFailed] = useState(false);

  useEffect(() => {
    setVisualFailed(false);
  }, [editionVisual?.src]);

  if (variant === 'compact-edition') {
    return (
      <article className="border-t border-[#1F212D] pt-12 lg:pt-14">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Architectural Edition Preview Plate */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F212D] bg-[#11121A] p-6 studio-surface-bevel">
              <div className="flex items-center justify-between border-b border-[#1F212D] pb-4">
                <div className="flex items-center gap-3">
                  <ProductLogoSlot product={product} size="sm" />
                  <span className="font-mono text-xs text-[#A1A1AA]">
                    {product.category}
                  </span>
                </div>
                <StatusLabel status={product.status} />
              </div>

              <div className="mt-5">
                {editionVisual && !visualFailed ? (
                  <Link
                    to={detailPath}
                    aria-label={`View ${product.name} details`}
                    className="block overflow-hidden border border-[#1F212D] bg-[#09090D]"
                  >
                    <img
                      src={editionVisual.src}
                      alt={editionVisual.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => setVisualFailed(true)}
                      className="aspect-[16/9] w-full object-cover transition-transform duration-200 hover:scale-[1.02]"
                    />
                  </Link>
                ) : (
                  <div className="studio-grid-bg flex aspect-[16/10] flex-col justify-between border border-[#1F212D] bg-[#0B0B10] p-5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#71717A]">
                      <span>{product.platform}</span>
                      <span>{product.version ? `v${product.version}` : 'Edition Profile'}</span>
                    </div>
                    <div className="my-auto py-3">
                      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
                        CUYARA Suite
                      </p>
                      <p className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#F5F5F7]">
                        {product.name}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                        {product.tagline}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#1F212D] pt-2.5 font-mono text-[10px] text-[#71717A]">
                      <span>Streamlined Footprint</span>
                      <span>Official Release</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Editorial Specification Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#8B5CF6]">{indexLabel}</span>
                <span className="text-xs text-[#71717A]" aria-hidden="true">/</span>
                <span className="text-xs text-[#A1A1AA]">
                  {product.platform} · {product.category}
                </span>
              </div>

              <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
                <Link to={detailPath} className="transition-colors hover:text-[#C4B5FD]">
                  {product.name}
                </Link>
              </h3>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                {product.description}
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-b border-[#1F212D] py-5 text-xs sm:grid-cols-4">
              <div>
                <dt className="text-[#71717A]">Version</dt>
                <dd className="mt-1.5 font-mono tabular-nums text-[#F5F5F7]">
                  {product.version ? `v${product.version}` : 'Pending'}
                </dd>
              </div>
              <div>
                <dt className="text-[#71717A]">APK Size</dt>
                <dd className="mt-1.5 font-mono tabular-nums text-[#F5F5F7]">
                  {product.apkSize ?? 'Pending'}
                </dd>
              </div>
              <div>
                <dt className="text-[#71717A]">Architecture</dt>
                <dd className="mt-1.5 font-mono text-[#F5F5F7]">
                  {product.architecture ?? 'Android APK'}
                </dd>
              </div>
              <div>
                <dt className="text-[#71717A]">Updated</dt>
                <dd className="mt-1.5 font-mono tabular-nums text-[#F5F5F7]">
                  {product.updatedAt ?? 'Pending'}
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to={detailPath}
                className="inline-flex items-center gap-2 bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#7C3AED] active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <span>Inspect {product.name}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to={buildDocsPath(product.id)}
                className="inline-flex items-center gap-2 border border-[#272937] bg-[#13141C] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#3A3D52] whitespace-nowrap shrink-0"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                <span>Documentation</span>
              </Link>
              <Link
                to="/downloads"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F5F5F7] whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Release Center</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  /* Variant: 'primary-stage' — Open Editorial Flagship Showcase for CUYARA Core */
  return (
    <article className="pt-4">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Editorial Specification */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F212D] pb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#8B5CF6]">{indexLabel}</span>
                <span className="text-xs text-[#71717A]" aria-hidden="true">/</span>
                <span className="text-xs text-[#A1A1AA]">
                  {product.platform} · {product.category}
                </span>
              </div>
              <StatusLabel status={product.status} />
            </div>

            <div className="mt-7 flex items-center gap-4">
              <ProductLogoSlot product={product} size="lg" />
              <div>
                <h3 className="font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
                  <Link to={detailPath} className="transition-colors hover:text-[#C4B5FD]">
                    {product.name}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-[#A1A1AA]">{product.tagline}</p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
              {product.description}
            </p>
          </div>

          <div className="mt-8 space-y-6">
            <dl className="grid grid-cols-2 gap-6 border-t border-b border-[#1F212D] py-5 text-xs sm:grid-cols-3">
              <div>
                <dt className="text-[#71717A]">Latest Version</dt>
                <dd className="mt-1.5 font-mono tabular-nums text-[#F5F5F7]">
                  {product.version ? `v${product.version}` : 'Pending release'}
                </dd>
              </div>
              <div>
                <dt className="text-[#71717A]">Architecture</dt>
                <dd className="mt-1.5 font-mono text-[#F5F5F7]">
                  {product.architecture ?? 'Android APK'}
                </dd>
              </div>
              <div>
                <dt className="text-[#71717A]">Updated</dt>
                <dd className="mt-1.5 font-mono tabular-nums text-[#F5F5F7]">
                  {product.updatedAt ?? 'Pending'}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                to={detailPath}
                className="inline-flex items-center gap-2 bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#7C3AED] active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <span>Inspect {product.name}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to={buildDocsPath(product.id)}
                className="inline-flex items-center gap-2 border border-[#272937] bg-[#13141C] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#3A3D52] whitespace-nowrap shrink-0"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                <span>Documentation</span>
              </Link>
              <Link
                to="/downloads"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F5F5F7] whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Release Center</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Studio Architectural Hardware Stage */}
        <div className="relative lg:col-span-6">
          <div className="studio-grid-bg relative flex items-center justify-center border border-[#1F212D] bg-[#0D0E14] px-6 py-10 sm:py-12 studio-surface-bevel">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-12 rounded-full bg-[#8B5CF6]/[0.05] blur-3xl"
            />
            <div className="relative transition-transform duration-200 hover:-translate-y-0.5">
              <AndroidDeviceFrame product={product} size="standard" />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
