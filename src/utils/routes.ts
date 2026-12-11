export type AppRoute =
  | { page: 'home' }
  | { page: 'command-center' }
  | { page: 'analytics' }
  | { page: 'security' }
  | { page: 'integrations' }
  | { page: 'onboarding' }
  | { page: 'support' }
  | { page: 'products' }
  | { page: 'product-detail'; slug: string }
  | { page: 'downloads'; requestedSlug?: string }
  | { page: 'changelog' }
  | { page: 'docs'; productId?: string }
  | { page: 'updates' }
  | { page: 'about' }
  | { page: 'not-found'; path: string };

export interface RouteMeta {
  title: string;
  description: string;
}

export const NAV_ITEMS: { label: string; path: string; page: AppRoute['page'] }[] = [
  { label: 'Home', path: '/', page: 'home' },
  { label: 'Console', path: '/command-center', page: 'command-center' },
  { label: 'Products', path: '/products', page: 'products' },
  { label: 'Downloads', path: '/downloads', page: 'downloads' },
  { label: 'Changelog', path: '/changelog', page: 'changelog' },
  { label: 'Docs', path: '/docs', page: 'docs' },
  { label: 'Updates', path: '/updates', page: 'updates' },
  { label: 'About', path: '/about', page: 'about' },
];

export const CONSOLE_TABS: {
  label: string;
  path: string;
  page: 'command-center' | 'analytics' | 'security' | 'integrations' | 'onboarding';
}[] = [
  { label: 'Command Center', path: '/command-center', page: 'command-center' },
  { label: 'Product Analytics', path: '/analytics', page: 'analytics' },
  { label: 'API & Integrations', path: '/integrations', page: 'integrations' },
  { label: 'Onboarding', path: '/onboarding', page: 'onboarding' },
  { label: 'Security & Reliability', path: '/security', page: 'security' },
];

export function normalizePathname(pathname: string): string {
  const withoutQuery = pathname.split('?')[0].split('#')[0];
  if (withoutQuery.length > 1 && withoutQuery.endsWith('/')) {
    return withoutQuery.slice(0, -1);
  }
  return withoutQuery || '/';
}

export function parseRoute(pathname: string): AppRoute {
  const path = normalizePathname(pathname);

  if (path === '/') {
    return { page: 'home' };
  }
  if (path === '/command-center' || path === '/console') {
    return { page: 'command-center' };
  }
  if (path === '/analytics') {
    return { page: 'analytics' };
  }
  if (path === '/security') {
    return { page: 'security' };
  }
  if (path === '/integrations') {
    return { page: 'integrations' };
  }
  if (path === '/onboarding') {
    return { page: 'onboarding' };
  }
  if (path === '/support') {
    return { page: 'support' };
  }
  if (path === '/products') {
    return { page: 'products' };
  }
  if (path.startsWith('/products/')) {
    const slug = decodeURIComponent(path.slice('/products/'.length)).trim();
    if (slug && !slug.includes('/')) {
      return { page: 'product-detail', slug };
    }
    return { page: 'not-found', path };
  }
  if (path === '/downloads') {
    return { page: 'downloads' };
  }
  if (path.startsWith('/downloads/')) {
    const requestedSlug = decodeURIComponent(path.slice('/downloads/'.length)).trim();
    if (requestedSlug && !requestedSlug.includes('/')) {
      return { page: 'downloads', requestedSlug };
    }
    return { page: 'not-found', path };
  }
  if (path === '/changelog') {
    return { page: 'changelog' };
  }
  if (path === '/docs') {
    return { page: 'docs' };
  }
  if (path.startsWith('/docs/')) {
    const productId = decodeURIComponent(path.slice('/docs/'.length)).trim();
    if (productId && !productId.includes('/')) {
      return { page: 'docs', productId };
    }
    return { page: 'not-found', path };
  }
  if (path === '/updates') {
    return { page: 'updates' };
  }
  if (path === '/about') {
    return { page: 'about' };
  }

  return { page: 'not-found', path };
}

export function buildProductPath(slug: string): string {
  return `/products/${encodeURIComponent(slug)}`;
}

export function buildDocsPath(productId?: string): string {
  if (!productId) return '/docs';
  return `/docs/${encodeURIComponent(productId)}`;
}

export function getRouteMeta(route: AppRoute, productName?: string): RouteMeta {
  switch (route.page) {
    case 'home':
      return {
        title: 'ITSME CUYA — Official Developer Hub',
        description:
          'Official Developer Hub by Surya Alfarizky (@itsme.cuya) — Android apps, digital products, releases, and documentation.',
      };
    case 'command-center':
      return {
        title: 'Developer Command Center — ITSME CUYA',
        description:
          'Operational hub monitoring registered products, release synchronization, GitHub Actions workflow status, and integration health.',
      };
    case 'analytics':
      return {
        title: 'Product Analytics — ITSME CUYA',
        description:
          'Honest product release timelines, GitHub Release asset metrics, and analytics provider integration status.',
      };
    case 'security':
      return {
        title: 'Security & Reliability Center — ITSME CUYA',
        description:
          'Live catalog invariant verification, URL allowlist checks, SHA-256 format inspection, secret boundary audit, and dispatch validator.',
      };
    case 'integrations':
      return {
        title: 'API & Integration Center — ITSME CUYA',
        description:
          'Authoritative endpoint catalog, live GitHub & Vercel adapter status registry, and cross-repository dispatch schema.',
      };
    case 'onboarding':
      return {
        title: 'Developer Onboarding & Readiness — ITSME CUYA',
        description:
          '5-step repository integration workflow, automated catalog readiness checks, and registration snippet generator.',
      };
    case 'support':
      return {
        title: 'Support & Feedback Center — ITSME CUYA',
        description:
          'Official GitHub Issue trackers, structured bug report builder, and maintainer channels for ITSME CUYA applications.',
      };
    case 'products':
      return {
        title: 'Product Catalog — ITSME CUYA',
        description:
          'Browse released Android applications and active in-development projects from ITSME CUYA.',
      };
    case 'product-detail':
      return {
        title: productName ? `${productName} — ITSME CUYA` : 'Product Detail — ITSME CUYA',
        description: productName
          ? `Overview, specifications, documentation, and release status for ${productName} by ITSME CUYA.`
          : 'Product specification and release status in the ITSME CUYA Developer Hub.',
      };
    case 'downloads':
      return {
        title: productName
          ? `${productName} Download — ITSME CUYA`
          : 'Download Center — ITSME CUYA',
        description:
          'Official Android APK distribution center for released ITSME CUYA applications with version and source verification.',
      };
    case 'changelog':
      return {
        title: 'Changelog — ITSME CUYA',
        description:
          'Centralized version history and change records across ITSME CUYA software products.',
      };
    case 'docs':
      return {
        title: productName ? `${productName} Docs — ITSME CUYA` : 'Documentation — ITSME CUYA',
        description:
          'Installation guides, setup instructions, troubleshooting, and product documentation for ITSME CUYA.',
      };
    case 'updates':
      return {
        title: 'News & Updates — ITSME CUYA',
        description:
          'Official product announcements, development updates, and release notices from ITSME CUYA.',
      };
    case 'about':
      return {
        title: 'About Surya Alfarizky (@itsme.cuya) — ITSME CUYA',
        description:
          'Developer profile, technology stack, engineering principles, and contact links for Surya Alfarizky (@itsme.cuya).',
      };
    case 'not-found':
      return {
        title: 'Page Not Found — ITSME CUYA',
        description: 'The requested page could not be found in the ITSME CUYA Developer Hub.',
      };
  }
}
