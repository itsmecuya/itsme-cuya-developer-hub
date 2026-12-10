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
  reverse?: boolean;
}

/**
 * Large-scale asymmetric product presentation for Released Android flagships
 * (CUYARA Core & CUYARA Lite).
 */
export function FlagshipShowcase({
  product,
  indexLabel,
  reverse = false,
}: FlagshipShowcaseProps) {
  const detailPath = buildProductPath(product.slug);

  return (
    <article className="grid grid-cols-1 items-stretch border border-[#1F212D] bg-[#13141C] lg:grid-cols-12">
      {/* Editorial Specification Column */}
      <div
        className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10 ${
          reverse ? 'lg:order-2 lg:border-l lg:border-[#1F212D]' : 'lg:border-r lg:border-[#1F212D]'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-[#8B5CF6]">{indexLabel}</span>
            <StatusLabel status={product.status} />
          </div>

          <div className="mt-6 flex items-center gap-4">
            <ProductLogoSlot product={product} size="md" />
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
                <Link to={detailPath} className="hover:text-[#C4B5FD] transition-colors">
                  {product.name}
                </Link>
              </h3>
              <p className="mt-0.5 text-xs text-[#A1A1AA]">
                {product.platform} <span aria-hidden="true">·</span> {product.category}
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
            {product.description}
          </p>
        </div>

        <div className="mt-8 space-y-6">
          {/* Hairline Technical Metadata Row */}
          <dl className="grid grid-cols-2 gap-4 border-t border-[#1F212D] pt-5 text-xs sm:grid-cols-3">
            <div>
              <dt className="text-[#71717A]">Latest Version</dt>
              <dd className="mt-1 font-mono tabular-nums text-[#F5F5F7]">
                {product.version ? `v${product.version}` : 'Pending metadata'}
              </dd>
            </div>
            <div>
              <dt className="text-[#71717A]">Architecture</dt>
              <dd className="mt-1 font-mono text-[#F5F5F7]">
                {product.architecture ?? 'Android APK'}
              </dd>
            </div>
            <div>
              <dt className="text-[#71717A]">Updated</dt>
              <dd className="mt-1 font-mono tabular-nums text-[#F5F5F7]">
                {product.updatedAt ?? 'Pending'}
              </dd>
            </div>
          </dl>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={detailPath}
              className="inline-flex items-center gap-2 bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#7C3AED] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <span>Inspect {product.name}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to={buildDocsPath(product.id)}
              className="inline-flex items-center gap-2 border border-[#272937] bg-[#0B0B10] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#3A3D52] whitespace-nowrap shrink-0"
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

      {/* Visual Android Device Stage */}
      <div
        className={`studio-grid-bg flex items-center justify-center bg-[#0D0E14] px-6 py-10 sm:py-12 lg:col-span-6 ${
          reverse ? 'lg:order-1' : ''
        }`}
      >
        <div className="transition-transform duration-200 hover:-translate-y-0.5">
          <AndroidDeviceFrame product={product} size="standard" />
        </div>
      </div>
    </article>
  );
}
