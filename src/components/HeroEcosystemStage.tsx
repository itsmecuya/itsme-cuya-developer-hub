import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from '../lib/router';
import { useReleases } from '../lib/releases';
import {
  formatVerifiedReleaseDateLabel,
  getInDevelopmentProducts,
  getLatestReleasesProducts,
} from '../utils/catalog';
import { buildDocsPath, buildProductPath } from '../utils/routes';
import { AndroidDeviceFrame } from './AndroidDeviceFrame';
import { StatusLabel } from './StatusLabel';

/**
 * Interactive studio console for the Hero section.
 * Presents released Android flagships (ordered by latest verified release)
 * alongside the active development index using layered depth and crisp hairlines.
 */
export function HeroEcosystemStage() {
  const { products } = useReleases();
  const released = getLatestReleasesProducts(products);
  const inDev = getInDevelopmentProducts(products);
  const [selectedId, setSelectedId] = useState<string>(released[0]?.id ?? products[0].id);

  const activeProduct =
    products.find((p) => p.id === selectedId) ?? released[0] ?? products[0];

  return (
    <div className="relative">
      {/* Hairline Stage Header & Released Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F212D] pb-3.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
          Studio Preview
        </span>

        <div
          role="tablist"
          aria-label="Preview featured Android applications"
          className="inline-flex items-center gap-4"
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
                className={`relative pb-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'text-[#F5F5F7]'
                    : 'text-[#71717A] hover:text-[#A1A1AA]'
                }`}
              >
                {item.name}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#8B5CF6]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Layered Open Stage: Hardware Shell + Ecosystem Index */}
      <div className="mt-7 grid grid-cols-1 items-center gap-8 sm:grid-cols-12">
        {/* Android Device Hardware Stage */}
        <div className="relative flex items-center justify-center py-2 sm:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full bg-[#8B5CF6]/[0.06] blur-3xl"
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <AndroidDeviceFrame product={activeProduct} size="compact" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Active Inspector + Unboxed Pipeline Index */}
        <div className="flex flex-col justify-between gap-7 sm:col-span-6">
          <div className="border-b border-[#1F212D] pb-5">
            <StatusLabel status={activeProduct.status} />
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#F5F5F7]">
              {activeProduct.name}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
              {activeProduct.tagline}
            </p>
            {activeProduct.status === 'released' && (
              <p className="mt-2 font-mono text-[11px] tabular-nums text-[#71717A]">
                {activeProduct.version ? `v${activeProduct.version}` : 'Version pending'}
                {activeProduct.versionCode ? ` · Build ${activeProduct.versionCode}` : ''}
                {` · ${formatVerifiedReleaseDateLabel(activeProduct)}`}
              </p>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-5 text-xs">
              <Link
                to={buildProductPath(activeProduct.slug)}
                className="inline-flex items-center gap-1 font-medium text-[#C4B5FD] transition-colors hover:text-[#F5F5F7]"
              >
                <span>Open Product</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to={buildDocsPath(activeProduct.id)}
                className="text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
              >
                Documentation
              </Link>
            </div>
          </div>

          {/* Pipeline Index (In Development tracks) */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
              Development Tracks
            </p>
            <ul className="mt-3 divide-y divide-[#1F212D] border-t border-b border-[#1F212D]">
              {inDev.map((proj) => {
                const isSelected = proj.id === activeProduct.id;
                return (
                  <li key={proj.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(proj.id)}
                      className={`flex w-full items-center justify-between py-2.5 text-left text-xs transition-colors ${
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
