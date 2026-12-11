import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { developerProfile } from '../data/developer';
import { Link, useRouter } from '../lib/router';
import { CONSOLE_TABS, NAV_ITEMS } from '../utils/routes';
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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#8B5CF6] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      {/* Sticky Studio Top Bar — Strict 3-Zone Single-Row Contract */}
      <header className="sticky top-0 z-40 border-b border-[#1F212D] bg-[#0B0B10]/90 backdrop-blur-md">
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
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.page === route.page ||
                (item.page === 'products' && route.page === 'product-detail') ||
                (item.page === 'command-center' &&
                  (route.page === 'analytics' ||
                    route.page === 'security' ||
                    route.page === 'integrations' ||
                    route.page === 'onboarding'));

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#F5F5F7]'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#8B5CF6]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/downloads"
              className="hidden sm:inline-flex items-center justify-center border border-[#8B5CF6]/70 bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#7C3AED] whitespace-nowrap shrink-0"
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
                  (item.page === 'products' && route.page === 'product-detail') ||
                  (item.page === 'command-center' &&
                    (route.page === 'analytics' ||
                      route.page === 'security' ||
                      route.page === 'integrations' ||
                      route.page === 'onboarding'));

                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex min-h-[44px] items-center justify-between py-2 text-sm font-medium ${
                        isActive ? 'text-[#F5F5F7]' : 'text-[#A1A1AA]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="font-mono text-[11px] text-[#8B5CF6]">Current</span>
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
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>

      {/* Editorial Studio Footer */}
      <footer className="border-t border-[#1F212D] bg-[#0B0B10]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <BrandMark variant="compact" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
                {developerProfile.hubSubtitle}
              </p>
              <p className="mt-4 text-xs text-[#71717A]">
                Engineered &amp; maintained by{' '}
                <span className="font-medium text-[#F5F5F7]">{developerProfile.name}</span>{' '}
                <span className="font-mono text-[#A1A1AA]">({developerProfile.username})</span>
              </p>
            </div>

            <div className="md:col-span-3">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                Studio Index
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_ITEMS.filter((item) => item.page !== 'command-center').map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {CONSOLE_TABS.map((tab) => (
                  <li key={tab.path}>
                    <Link
                      to={tab.path}
                      className="text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
                    >
                      {tab.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/support"
                    className="text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
                  >
                    Support &amp; Feedback
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                Channels &amp; Source
              </h2>
              <ul className="mt-4 divide-y divide-[#1F212D] border-t border-b border-[#1F212D] text-sm">
                {developerProfile.socialLinks.map((social) => (
                  <li key={social.id} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="text-xs text-[#A1A1AA]">{social.label}</span>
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
                        {social.handleOrDisplay} · Unpublished
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-[#1F212D] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {developerProfile.brandName} · {developerProfile.name}
            </p>
            <p className="font-mono text-[11px]">
              Independent Android &amp; Software Studio
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
