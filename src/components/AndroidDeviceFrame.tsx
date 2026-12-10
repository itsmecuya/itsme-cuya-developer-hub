import { useState } from 'react';
import { Image as ImageIcon, Maximize2 } from 'lucide-react';
import type { Product, ProductScreenshot } from '../types/hub';
import { ProductLogoSlot } from './ProductAssetSlots';
import { StatusLabel } from './StatusLabel';

interface AndroidDeviceFrameProps {
  product: Product;
  /** Optional specific screenshot to render; defaults to first screenshot if available */
  screenshot?: ProductScreenshot;
  /** Compact variant fits inside split hero / catalog showcase; standard fits detail hero */
  size?: 'compact' | 'standard';
  onInspectScreenshot?: (shot: ProductScreenshot) => void;
}

/**
 * Precision-framed Android device shell for displaying real app screenshots
 * or an honest architectural screen slot when official screenshots are not yet supplied.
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
      ? 'w-[228px] sm:w-[248px]'
      : 'w-[248px] sm:w-[272px]';

  return (
    <div className={`relative mx-auto ${frameWidth} select-none`}>
      {/* Subtle hardware side button ticks */}
      <span
        aria-hidden="true"
        className="absolute -right-[3px] top-20 h-9 w-[2px] bg-[#2D3042]"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[3px] top-32 h-14 w-[2px] bg-[#2D3042]"
      />

      {/* Device Bezel */}
      <div className="relative rounded-[28px] border border-[#2A2D3D] bg-[#141620] p-2.5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]">
        {/* Inner Display */}
        <div className="relative flex aspect-[9/17] flex-col overflow-hidden rounded-[20px] border border-[#1F212D] bg-[#0B0B10]">
          {/* Punch-hole camera & clean status header */}
          <div className="flex items-center justify-between border-b border-[#191B26] px-4 py-2.5">
            <span className="font-mono text-[10px] tracking-tight text-[#71717A]">
              Android
            </span>
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full border border-[#272937] bg-[#171923]"
            />
            <span className="font-mono text-[10px] tracking-tight text-[#71717A]">
              {product.version ? `v${product.version}` : 'Preview'}
            </span>
          </div>

          {hasRealImage && activeShot ? (
            <div className="relative flex-1 overflow-hidden bg-[#0B0B10]">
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
            /* Clean Architectural Surface Slot (no fake screenshots or fake UI metrics) */
            <div className="flex flex-1 flex-col justify-between p-4">
              <div className="flex items-center justify-between">
                <ProductLogoSlot product={product} size="sm" />
                <StatusLabel status={product.status} />
              </div>

              <div className="my-auto py-4">
                <p className="font-display text-base font-semibold text-[#F5F5F7]">
                  {product.name}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#A1A1AA]">
                  {product.category}
                </p>

                {/* Structural Wireframe Guides */}
                <div className="mt-5 space-y-2 border border-dashed border-[#252736] bg-[#11121A] p-3">
                  <div className="flex items-center gap-2 text-[#71717A]">
                    <ImageIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[10px]">Screenshot Slot</span>
                  </div>
                  <p className="font-mono text-[10px] leading-relaxed text-[#71717A] break-all">
                    public/assets/screenshots/{product.slug}/01.png
                  </p>
                </div>
              </div>

              {/* Bottom Navigation Bar Indicator */}
              <div className="flex flex-col items-center gap-2 border-t border-[#191B26] pt-3">
                <span className="font-mono text-[10px] text-[#71717A]">
                  {product.status === 'released' ? 'Official Release Track' : 'Development Track'}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1 w-16 rounded-full bg-[#2A2D3D]"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
