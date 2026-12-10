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
      ? 'h-10 w-10 text-xs'
      : size === 'lg'
        ? 'h-16 w-16 text-lg'
        : 'h-12 w-12 text-sm';

  if (hasAsset) {
    return (
      <div
        className={`${dimensions} shrink-0 overflow-hidden border border-[#1F212D] bg-[#0B0B10] flex items-center justify-center`}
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
      className={`${dimensions} shrink-0 border border-dashed border-[#2A2D3D] bg-[#0B0B10] flex items-center justify-center font-mono font-semibold tracking-tight text-[#A1A1AA]`}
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((slotIndex) => (
          <div
            key={slotIndex}
            className="flex aspect-[16/10] flex-col items-center justify-center border border-dashed border-[#272937] bg-[#13141C] px-4 text-center"
          >
            <ImageIcon className="mb-2 h-5 w-5 text-[#71717A]" aria-hidden="true" />
            <p className="text-xs font-medium text-[#A1A1AA]">
              Screenshot Slot 0{slotIndex}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#71717A]">
              public/assets/screenshots/{product.slug}/0{slotIndex}.png
            </p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {product.screenshots.map((shot) => {
        const failed = Boolean(failedIds[shot.id]);
        return (
          <figure key={shot.id} className="border border-[#1F212D] bg-[#13141C]">
            {failed ? (
              <div className="flex aspect-[16/10] flex-col items-center justify-center bg-[#0B0B10] p-4 text-center">
                <ImageIcon className="mb-2 h-5 w-5 text-[#71717A]" aria-hidden="true" />
                <span className="text-xs text-[#A1A1AA]">{shot.alt}</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onSelectScreenshot?.(shot)}
                className="block w-full overflow-hidden bg-[#0B0B10] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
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
                  className="aspect-[16/10] w-full object-cover transition-transform duration-200 hover:scale-[1.02]"
                />
              </button>
            )}
            {shot.caption && (
              <figcaption className="border-t border-[#1F212D] px-3 py-2 text-xs text-[#A1A1AA]">
                {shot.caption}
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
}
