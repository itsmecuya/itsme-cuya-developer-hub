import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { Product, ProductScreenshot } from '../types/hub';

interface ProductLogoSlotProps {
  product: Product;
  size?: 'sm' | 'md' | 'lg';
}

export function ProductLogoSlot({ product, size = 'md' }: ProductLogoSlotProps) {
  const [failed, setFailed] = useState(false);
  const hasAsset = Boolean(product.logo.assetUrl) && !failed;

  const dimensions =
    size === 'sm'
      ? 'h-9 w-9 text-[11px]'
      : size === 'lg'
        ? 'h-14 w-14 text-base'
        : 'h-11 w-11 text-xs';

  if (hasAsset) {
    return (
      <div
        className={`${dimensions} shrink-0 overflow-hidden border border-[#242636] bg-[#0B0B10] flex items-center justify-center`}
      >
        <img
          src={product.logo.assetUrl!}
          alt={`${product.name} logo`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-1.5"
        />
      </div>
    );
  }

  return (
    <div
      aria-label={`${product.name} emblem`}
      className={`${dimensions} shrink-0 border border-[#262838] bg-[#11121A] flex items-center justify-center font-mono font-semibold tracking-tight text-[#C4B5FD]/90 studio-surface-bevel`}
    >
      {product.logo.monogram}
    </div>
  );
}

interface ScreenshotGalleryProps {
  product: Product;
  onSelectScreenshot?: (shot: ProductScreenshot) => void;
}

export function ScreenshotGallery({ product, onSelectScreenshot }: ScreenshotGalleryProps) {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  if (product.screenshots.length === 0) {
    return (
      <div className="border-t border-b border-[#1F212D] py-8">
        <div className="flex items-start gap-3">
          <ImageIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#71717A]" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-[#F5F5F7]">
              Official Interface Gallery Pending
            </p>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#A1A1AA]">
              Verified screenshots for {product.name} will appear here once published by the studio. No simulated or placeholder interface captures are shown.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {product.screenshots.map((shot) => {
        const failed = Boolean(failedIds[shot.id]);
        return (
          <figure key={shot.id} className="group border-b border-[#1F212D] pb-3">
            {failed ? (
              <div className="flex aspect-[16/10] flex-col items-center justify-center border border-[#1F212D] bg-[#0D0E14] p-4 text-center">
                <ImageIcon className="mb-2 h-5 w-5 text-[#71717A]" aria-hidden="true" />
                <span className="text-xs text-[#A1A1AA]">{shot.alt}</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onSelectScreenshot?.(shot)}
                className="block w-full overflow-hidden border border-[#1F212D] bg-[#0B0B10] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                aria-label={`Inspect screenshot: ${shot.alt}`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() =>
                    setFailedIds((prev) => ({ ...prev, [shot.id]: true }))
                  }
                  className="aspect-[16/10] w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </button>
            )}
            {shot.caption && (
              <figcaption className="pt-2.5 text-xs text-[#A1A1AA]">
                {shot.caption}
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
}
