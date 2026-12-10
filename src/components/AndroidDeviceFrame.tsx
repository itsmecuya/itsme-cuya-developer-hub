import { useState } from 'react';
import { Image as ImageIcon, Maximize2 } from 'lucide-react';
import type { Product, ProductScreenshot } from '../types/hub';
import { ProductLogoSlot } from './ProductAssetSlots';
import { StatusLabel } from './StatusLabel';

interface AndroidDeviceFrameProps {
  product: Product;
  /** Optional specific screenshot to render; defaults to first screenshot if available */
  screenshot?: ProductScreenshot;
  /** Compact variant fits inside split hero / secondary stage; standard fits flagship & detail hero */
  size?: 'compact' | 'standard';
  onInspectScreenshot?: (shot: ProductScreenshot) => void;
}

/**
 * Precision-framed Android device shell for displaying real app screenshots
 * or an honest architectural display slot when official screenshots are not yet supplied.
 */
export function AndroidDeviceFrame({
  product,
  screenshot,
  size = 'standard',
  onInspectScreenshot,
}: AndroidDeviceFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const activeShot = screenshot ?? product.screenshots[0] ?? null;
  const hasRealImage = Boolean(activeShot?.src) && !imgFailed;

  const frameWidth =
    size === 'compact'
      ? 'w-[220px] sm:w-[236px]'
      : 'w-[244px] sm:w-[268px]';

  return (
    <div className={`relative mx-auto ${frameWidth} select-none`}>
      {/* Subtle hardware side button ticks */}
      <span
        aria-hidden="true"
        className="absolute -right-[2px] top-20 h-9 w-[2px] bg-[#2E3144]"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[2px] top-32 h-14 w-[2px] bg-[#2E3144]"
      />

      {/* Precision Hardware Bezel */}
      <div className="relative rounded-[28px] border border-[#2A2D3D] bg-gradient-to-b from-[#171925] to-[#11121A] p-2.5 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.9)] studio-surface-bevel">
        {/* Inner OLED Display */}
        <div className="relative flex aspect-[9/17] flex-col overflow-hidden rounded-[20px] border border-[#1E202B] bg-[#09090D]">
          {/* Punch-hole camera & minimal status header */}
          <div className="flex items-center justify-between border-b border-[#171922] px-4 py-2.5">
            <span className="font-mono text-[10px] tracking-tight text-[#71717A]">
              Android
            </span>
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full border border-[#272937] bg-[#14161F]"
            />
            <span className="font-mono text-[10px] tracking-tight text-[#71717A]">
              {product.version ? `v${product.version}` : 'Slot'}
            </span>
          </div>

          {hasRealImage && activeShot ? (
            <div className="relative flex-1 overflow-hidden bg-[#09090D]">
              <img
                src={activeShot.src}
                alt={activeShot.alt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
              {onInspectScreenshot && (
                <button
                  type="button"
                  onClick={() => onInspectScreenshot(activeShot)}
                  aria-label={`Expand screenshot: ${activeShot.alt}`}
                  className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center border border-[#2A2D3D] bg-[#0B0B10]/90 text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          ) : (
            /* Honest Display Slot (never renders fake UI widgets or fabricated metrics) */
            <div className="flex flex-1 flex-col justify-between p-4">
              <div className="flex items-center justify-between gap-2">
                <ProductLogoSlot product={product} size="sm" />
                <StatusLabel status={product.status} />
              </div>

              <div className="my-auto py-4">
                <p className="font-display text-base font-semibold tracking-tight text-[#F5F5F7]">
                  {product.name}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#A1A1AA]">
                  {product.category}
                </p>

                <div className="mt-5 space-y-1.5 border-t border-b border-dashed border-[#252736] py-3">
                  <div className="flex items-center gap-2 text-[#71717A]">
                    <ImageIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[10px]">Official Screenshot Slot</span>
                  </div>
                  <p className="font-mono text-[10px] leading-relaxed text-[#71717A] break-words">
                    screenshots/{product.slug}/01.png
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-2 border-t border-[#171922] pt-3">
                <span className="font-mono text-[10px] text-[#71717A]">
                  {product.status === 'released' ? 'Release Track' : 'Development Track'}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1 w-14 rounded-full bg-[#272937]"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
