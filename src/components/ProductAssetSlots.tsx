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
      title={`Logo slot: ${product.logo.recommendedPath}`}
      aria-label={`${product.name} logo asset slot`}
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
      <div className="grid grid-cols-1 gap-px border border-[#1F212D] bg-[#1F212D] sm:grid-cols-3">
        {[1, 2, 3].map((slotIndex) => (
          <div
            key={slotIndex}
            className="flex aspect-[16/10] flex-col items-center justify-center bg-[#0D0E14] px-5 text-center"
          >
            <ImageIcon className="mb-2.5 h-4 w-4 text-[#71717A]" aria-hidden="true" />
            <p className="text-xs font-medium text-[#A1A1AA]">
              Screenshot Slot 0{slotIndex}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#71717A] break-all">
              public/assets/screenshots/{product.slug}/0{slotIndex}.png
            </p>
          </div>
        ))}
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
