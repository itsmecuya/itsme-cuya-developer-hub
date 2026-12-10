import { ArrowUpRight } from 'lucide-react';
import { Link } from '../lib/router';
import type { Product } from '../types/hub';
import { buildDocsPath, buildProductPath } from '../utils/routes';
import { ProductLogoSlot } from './ProductAssetSlots';
import { StatusLabel } from './StatusLabel';

interface ProductRowCardProps {
  product: Product;
}

export function ProductRowCard({ product }: ProductRowCardProps) {
  const detailPath = buildProductPath(product.slug);

  return (
    <article className="flex flex-col justify-between border border-[#1F212D] bg-[#13141C] p-6 transition-colors duration-150 hover:border-[#2E3142]">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <ProductLogoSlot product={product} size="md" />
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold text-[#F5F5F7] truncate">
                <Link to={detailPath} className="hover:text-[#C4B5FD] transition-colors">
                  {product.name}
                </Link>
              </h3>
              <p className="mt-0.5 text-xs text-[#A1A1AA] truncate">
                {product.platform} <span aria-hidden="true">·</span> {product.category}
              </p>
            </div>
          </div>

          <StatusLabel status={product.status} />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
          {product.tagline}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F212D] pt-4 text-xs">
        <div className="flex items-center gap-2 font-mono text-[#71717A] tabular-nums">
          <span>{product.version ? `v${product.version}` : 'Version pending'}</span>
          {product.updatedAt && (
            <>
              <span aria-hidden="true">/</span>
              <span>{product.updatedAt}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Link
            to={buildDocsPath(product.id)}
            className="text-[#A1A1AA] transition-colors hover:text-[#F5F5F7] whitespace-nowrap shrink-0"
          >
            Docs
          </Link>
          <Link
            to={detailPath}
            className="inline-flex items-center gap-1 font-medium text-[#C4B5FD] transition-colors hover:text-[#F5F5F7] whitespace-nowrap shrink-0"
          >
            <span>Inspect</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
