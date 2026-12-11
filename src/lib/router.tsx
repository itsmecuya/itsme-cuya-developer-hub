import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { developerProfile } from '../data/developer';
import type { Product } from '../types/hub';
import { findProductBySlugOrId } from '../utils/catalog';
import { type AppRoute, getRouteMeta, normalizePathname, parseRoute } from '../utils/routes';
import { useReleases } from './releases';

interface RouterContextValue {
  pathname: string;
  search: string;
  route: AppRoute;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function upsertMeta(selector: string, attrName: 'name' | 'property', attrVal: string, content: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function resolveSeoImageUrl(product?: Product): string | null {
  if (!product) return null;
  const candidate =
    product.banner?.src ??
    product.screenshots[0]?.src ??
    product.logo.assetUrl ??
    null;
  if (!candidate) return null;
  if (/^https?:\/\//i.test(candidate)) return candidate;
  if (candidate.startsWith('/') && typeof window !== 'undefined') {
    return `${window.location.origin}${candidate}`;
  }
  return null;
}

function removeMetaIfExists(selector: string) {
  const el = document.querySelector(selector);
  if (el) el.remove();
}

function buildStructuredData(route: AppRoute, canonicalUrl: string, product?: Product) {
  if (route.page === 'product-detail' && product) {
    const schema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: product.name,
      operatingSystem: product.minAndroidVersion
        ? `${product.platform} (${product.minAndroidVersion})`
        : product.platform,
      applicationCategory: product.category,
      description: product.description,
      url: canonicalUrl,
      author: {
        '@type': 'Person',
        name: product.developer ?? developerProfile.name,
        alternateName: product.developerHandle ?? developerProfile.username,
      },
    };
    if (product.version) {
      schema.softwareVersion = product.version;
    }
    if (product.status === 'released' && product.downloadUrl) {
      schema.downloadUrl = product.downloadUrl;
    }
    if (product.license) {
      schema.license = product.license;
    }
    const imageUrl = resolveSeoImageUrl(product);
    if (imageUrl) {
      schema.image = imageUrl;
    }
    if (product.screenshots.length > 0 && typeof window !== 'undefined') {
      schema.screenshot = product.screenshots.slice(0, 5).map((shot) =>
        shot.src.startsWith('/') ? `${window.location.origin}${shot.src}` : shot.src
      );
    }
    return schema;
  }

  if (route.page === 'about') {
    return {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: canonicalUrl,
      mainEntity: {
        '@type': 'Person',
        name: developerProfile.name,
        alternateName: developerProfile.username,
        jobTitle: developerProfile.role,
        description: developerProfile.bio,
      },
    };
  }

  if (route.page === 'products') {
    return {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Product Catalog — ITSME CUYA',
      url: canonicalUrl,
      description: 'Official catalog of Released and In-Development Android software by ITSME CUYA.',
    };
  }

  if (route.page === 'support') {
    return {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Support & Feedback Center — ITSME CUYA',
      url: canonicalUrl,
      description: 'Official bug reporting and feature proposal guide via GitHub Issues.',
    };
  }

  if (route.page === 'integrations' || route.page === 'onboarding') {
    return {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline:
        route.page === 'integrations'
          ? 'API & Integration Center — ITSME CUYA'
          : 'Developer Onboarding & Readiness — ITSME CUYA',
      url: canonicalUrl,
      author: {
        '@type': 'Person',
        name: developerProfile.name,
        alternateName: developerProfile.username,
      },
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: developerProfile.brandName,
    alternateName: 'ITSME CUYA Official Developer Hub',
    url: canonicalUrl,
    description: developerProfile.hubSubtitle,
    creator: {
      '@type': 'Person',
      name: developerProfile.name,
      alternateName: developerProfile.username,
    },
  };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const { products } = useReleases();
  const [locationState, setLocationState] = useState<{ pathname: string; search: string }>(() => ({
    pathname: typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/',
    search: typeof window !== 'undefined' ? window.location.search : '',
  }));

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: normalizePathname(window.location.pathname),
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const route = useMemo(() => parseRoute(locationState.pathname), [locationState.pathname]);

  const navigate = useCallback((to: string) => {
    const [rawPath, rawSearch] = to.split('?');
    const nextPath = normalizePathname(rawPath);
    const nextSearch = rawSearch ? `?${rawSearch.split('#')[0]}` : '';
    if (typeof window !== 'undefined') {
      const currentFull = `${normalizePathname(window.location.pathname)}${window.location.search}`;
      const targetFull = `${nextPath}${nextSearch}`;
      if (currentFull !== targetFull) {
        window.history.pushState({}, '', targetFull);
      }
      setLocationState({ pathname: nextPath, search: nextSearch });
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  // Synchronize document title, meta descriptions, canonical URL, OpenGraph/Twitter tags, and JSON-LD
  useEffect(() => {
    let matchedProduct: Product | undefined;
    if (route.page === 'product-detail') {
      matchedProduct = findProductBySlugOrId(products, route.slug);
    } else if (route.page === 'docs' && route.productId) {
      matchedProduct = findProductBySlugOrId(products, route.productId);
    } else if (route.page === 'downloads' && route.requestedSlug) {
      matchedProduct = findProductBySlugOrId(products, route.requestedSlug);
    }

    const meta = getRouteMeta(route, matchedProduct?.name);
    const canonicalUrl = `${window.location.origin}${locationState.pathname}`;
    const seoImageUrl = resolveSeoImageUrl(matchedProduct);

    document.title = meta.title;
    upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    if (seoImageUrl) {
      upsertMeta('meta[property="og:image"]', 'property', 'og:image', seoImageUrl);
      upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', seoImageUrl);
    } else {
      removeMetaIfExists('meta[property="og:image"]');
      removeMetaIfExists('meta[name="twitter:image"]');
    }

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    let ldScript = document.querySelector('script[type="application/ld+json"]');
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.setAttribute('type', 'application/ld+json');
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(buildStructuredData(route, canonicalUrl, matchedProduct));
  }, [route, locationState.pathname, products]);

  const value = useMemo(
    () => ({
      pathname: locationState.pathname,
      search: locationState.search,
      route,
      navigate,
    }),
    [locationState.pathname, locationState.search, route, navigate]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
