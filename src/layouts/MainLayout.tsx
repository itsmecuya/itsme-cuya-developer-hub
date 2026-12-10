import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { developerProfile } from '../data/developer';
import { Link, useRouter } from '../lib/router';
import { NAV_ITEMS } from '../utils/routes';
import { BrandMark } from '../components/BrandMark';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { route, pathname } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B10] text-[#F5F5F7]">
      {/* Sticky Top Bar — Strict 3-Zone Contract, <= 64px height */}
      <header className="sticky top-0 z-40 border-b border-[#1F212D] bg-[#0B0B10]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            aria-label={`${developerProfile.brandName} Home`}
            className="shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <BrandMark variant="compact" />
          </Link>

          {/* Zone 2: Desktop Primary Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.page === route.page ||
                (item.page === 'products' && route.page === 'product-detail');

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#F5F5F7] underline decoration-[#8B5CF6] decoration-2 underline-offset-8'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/downloads"
              className="hidden sm:inline-flex items-center justify-center bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#7C3AED] whitespace-nowrap shrink-0"
            >
              Release Center
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#1F212D] bg-[#13141C] text-[#F5F5F7] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            className="border-t border-[#1F212D] bg-[#0B0B10] px-4 py-4 lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-[#1F212D]">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.page === route.page ||
                  (item.page === 'products' && route.page === 'product-detail');

                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex min-h-[44px] items-center justify-between py-2 text-sm font-medium ${
                        isActive ? 'text-[#C4B5FD]' : 'text-[#A1A1AA]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-xs font-mono text-[#8B5CF6]">Active</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#1F212D] bg-[#0B0B10]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <BrandMark variant="compact" />
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
                {developerProfile.hubSubtitle}
              </p>
              <p className="mt-4 text-xs text-[#71717A]">
                Developed & maintained by{' '}
                <span className="font-medium text-[#F5F5F7]">{developerProfile.name}</span>{' '}
                <span className="font-mono">({developerProfile.username})</span>
              </p>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-xs font-semibold text-[#F5F5F7]">
                Hub Sections
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-xs font-semibold text-[#F5F5F7]">
                Repositories & Channels
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                {developerProfile.socialLinks.map((social) => (
                  <li key={social.id} className="flex items-center justify-between gap-3">
                    <span className="text-[#A1A1AA]">{social.label}</span>
                    {social.url ? (
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-[#C4B5FD] hover:underline"
                      >
                        {social.handleOrDisplay}
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-[#71717A]">
                        {social.handleOrDisplay}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-[#1F212D] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {developerProfile.brandName} · {developerProfile.name}
            </p>
            <p className="font-mono">
              Official static hub · No third-party tracking
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
