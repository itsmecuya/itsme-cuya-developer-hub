import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { products } from '../data/products';
import { Link } from '../lib/router';
import { getInDevelopmentProducts, getReleasedProducts } from '../utils/catalog';
import { buildDocsPath, buildProductPath } from '../utils/routes';
import { AndroidDeviceFrame } from './AndroidDeviceFrame';
import { StatusLabel } from './StatusLabel';

/**
 * Interactive layered software ecosystem showcase for the Hero section.
 * Allows visitors to switch between released Android flagships and inspect the studio pipeline.
 */
export function HeroEcosystemStage() {
  const released = getReleasedProducts(products);
  const inDev = getInDevelopmentProducts(products);
  const [selectedId, setSelectedId] = useState<string>(released[0]?.id ?? products[0].id);

  const activeProduct =
    products.find((p) => p.id === selectedId) ?? released[0] ?? products[0];

  return (
    <div className="relative border border-[#1F212D] bg-[#13141C]">
      {/* Top Studio Stage Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F212D] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 text-xs font-medium text-[#F5F5F7]">
          <Layers className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
          <span>Product Ecosystem Preview</span>
        </div>

        <div
          role="tablist"
          aria-label="Preview featured Android applications"
          className="inline-flex items-center gap-1 bg-[#0B0B10] p-0.5 border border-[#1F212D]"
        >
          {released.map((item) => {
            const isSelected = item.id === activeProduct.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={`px-3 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#8B5CF6] text-white'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Layered Interior: Device Frame + Ecosystem Directory */}
      <div className="grid grid-cols-1 items-center gap-6 p-5 sm:grid-cols-12 sm:p-6">
        {/* Android Device Presentation */}
        <div className="sm:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <AndroidDeviceFrame product={activeProduct} size="compact" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Ecosystem Inspector & Pipeline Ledger */}
        <div className="flex flex-col justify-between gap-6 sm:col-span-6">
          <div className="border-b border-[#1F212D] pb-5">
            <StatusLabel status={activeProduct.status} />
            <h2 className="mt-2 font-display text-xl font-semibold text-[#F5F5F7]">
              {activeProduct.name}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
              {activeProduct.tagline}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
              <Link
                to={buildProductPath(activeProduct.slug)}
                className="inline-flex items-center gap-1 font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
              >
                <span>Open Product</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to={buildDocsPath(activeProduct.id)}
                className="text-[#A1A1AA] hover:text-[#F5F5F7]"
              >
                Docs
              </Link>
            </div>
          </div>

          {/* Pipeline Index (In Development tracks) */}
          <div>
            <p className="text-xs font-medium text-[#71717A]">
              Active Development Pipeline
            </p>
            <ul className="mt-2.5 divide-y divide-[#1F212D] border-t border-[#1F212D]">
              {inDev.map((proj) => {
                const isSelected = proj.id === activeProduct.id;
                return (
                  <li key={proj.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(proj.id)}
                      className={`flex w-full items-center justify-between py-2 text-left text-xs transition-colors ${
                        isSelected
                          ? 'text-[#C4B5FD]'
                          : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                      }`}
                    >
                      <span className="font-medium truncate pr-2">{proj.name}</span>
                      <span className="font-mono text-[11px] text-[#71717A] shrink-0">
                        {isSelected ? 'Previewing' : 'In Dev'}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
