import { useEffect, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { Product, ProductScreenshot } from '../types/hub';
import { ProductLogoSlot } from './ProductAssetSlots';
import { StatusLabel } from './StatusLabel';

interface AndroidDeviceFrameProps {
  product: Product;
  /** Optional specific screenshot to render; defaults to first screenshot if available */
  screenshot?: ProductScreenshot;
  /** Compact variant fits inside split hero; standard fits flagship & detail hero */
  size?: 'compact' | 'standard';
  onInspectScreenshot?: (shot: ProductScreenshot) => void;
}

/**
 * Precision-framed Android hardware shell for displaying verified product screenshots
 * or an intentional studio identity display when screenshots have not yet been published.
 */
export function AndroidDeviceFrame({
  product,
  screenshot,
  size = 'standard',
  onInspectScreenshot,
}: AndroidDeviceFrameProps) {
  const activeShot =
    screenshot ??
    product.screenshots.find((s) => s.aspectRatio === '9:16') ??
    product.screenshots[0] ??
    null;

  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [activeShot?.src]);

  const hasRealImage = Boolean(activeShot?.src) && !imgFailed;
  const isPortraitShot = activeShot?.aspectRatio === '9:16';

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
          <div className="flex items-center justify-between border-b border-[#171922] px-4 py-2.5 shrink-0">
            <span className="font-mono text-[10px] tracking-tight text-[#71717A]">
              {product.platform}
            </span>
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full border border-[#272937] bg-[#14161F]"
            />
            <span className="font-mono text-[10px] tracking-tight text-[#71717A]">
              {product.version ? `v${product.version}` : product.status === 'released' ? 'Released' : 'Preview'}
            </span>
          </div>

          {hasRealImage && activeShot ? (
            isPortraitShot ? (
              <div className="relative flex-1 overflow-hidden bg-[#09090D]">
                <img
                  src={activeShot.src}
                  alt={activeShot.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top"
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
              /* Landscape screenshot framed cleanly inside device shell without cropping edges */
              <div className="studio-grid-bg relative flex flex-1 flex-col justify-between p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <ProductLogoSlot product={product} size="sm" />
                  <StatusLabel status={product.status} />
                </div>

                <div className="my-auto space-y-2.5">
                  <div>
                    <p className="font-display text-sm font-bold tracking-tight text-[#F5F5F7]">
                      {product.name}
                    </p>
                    <p className="text-[10px] text-[#A1A1AA]">{product.category}</p>
                  </div>

                  <div className="relative overflow-hidden border border-[#242636] bg-[#0B0B10]">
                    <img
                      src={activeShot.src}
                      alt={activeShot.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => setImgFailed(true)}
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                    {onInspectScreenshot && (
                      <button
                        type="button"
                        onClick={() => onInspectScreenshot(activeShot)}
                        aria-label={`Expand screenshot: ${activeShot.alt}`}
                        className="absolute bottom-2 right-2 inline-flex h-7 w-7 items-center justify-center border border-[#2A2D3D] bg-[#0B0B10]/90 text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]"
                      >
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#171922] pt-2 font-mono text-[10px] text-[#71717A]">
                  <span>{product.packageName ?? product.platform}</span>
                  <span>{product.architecture ? 'ARM64' : 'Official'}</span>
                </div>
              </div>
            )
          ) : (
            /* Intentional Architectural Identity Display (no fake UI chrome, no raw paths) */
            <div className="studio-grid-bg flex flex-1 flex-col justify-between p-4">
              <div className="flex items-center justify-between gap-2">
                <ProductLogoSlot product={product} size="sm" />
                <StatusLabel status={product.status} />
              </div>

              <div className="my-auto py-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8B5CF6]">
                  ITSME CUYA
                </p>
                <p className="mt-1.5 font-display text-lg font-bold tracking-tight text-[#F5F5F7]">
                  {product.name}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#A1A1AA]">
                  {product.category}
                </p>

                <div className="mt-6 space-y-2 border-t border-[#1C1E2A] pt-3.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-[#71717A]">Platform</span>
                    <span className="font-mono text-[#D4D4D8]">{product.platform}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-[#71717A]">Release Status</span>
                    <span className="font-mono text-[#D4D4D8]">
                      {product.status === 'released' ? 'Published' : 'Active Build'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-2 border-t border-[#171922] pt-3">
                <span className="font-mono text-[10px] text-[#71717A]">
                  {product.status === 'released' ? 'Official Edition' : 'In Engineering'}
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
