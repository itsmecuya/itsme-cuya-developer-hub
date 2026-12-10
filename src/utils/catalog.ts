import type {
  ChangelogCategory,
  ChangelogEntry,
  DocSection,
  Product,
  ProductDocumentation,
  ProductStatus,
  UpdateCategory,
  UpdatePost,
} from '../types/hub';

/**
 * Validates whether a product is strictly eligible for APK download.
 * In-Development products are NEVER downloadable, even if a URL is mistakenly populated.
 */
export function canDownloadProduct(product: Product): boolean {
  if (product.status !== 'released') {
    return false;
  }
  if (!product.downloadUrl) {
    return false;
  }
  const trimmed = product.downloadUrl.trim();
  return trimmed.startsWith('https://');
}

/**
 * Validates whether a product has a verified external GitHub Release URL.
 */
export function hasGitHubReleaseUrl(product: Product): boolean {
  if (product.status !== 'released' || !product.githubReleaseUrl) {
    return false;
  }
  return product.githubReleaseUrl.trim().startsWith('https://');
}

/**
 * Validates catalog invariants across all products.
 * Returns human-readable violation messages (empty array when valid).
 */
export function validateProductCatalog(catalog: Product[]): string[] {
  const issues: string[] = [];
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const product of catalog) {
    if (!product.id.trim()) {
      issues.push('Product missing non-empty id.');
    } else if (seenIds.has(product.id)) {
      issues.push(`Duplicate product id: ${product.id}`);
    }
    seenIds.add(product.id);

    if (!product.slug.trim()) {
      issues.push(`Product "${product.id}" missing slug.`);
    } else if (seenSlugs.has(product.slug)) {
      issues.push(`Duplicate product slug: ${product.slug}`);
    }
    seenSlugs.add(product.slug);

    if (product.status === 'in_development' && product.downloadUrl) {
      issues.push(
        `Invalid state: "${product.name}" is in_development but defines a downloadUrl.`
      );
    }

    if (product.status === 'in_development' && product.githubReleaseUrl) {
      issues.push(
        `Invalid state: "${product.name}" is in_development but defines a githubReleaseUrl.`
      );
    }
  }

  return issues;
}

export function getReleasedProducts(catalog: Product[]): Product[] {
  return catalog.filter((p) => p.status === 'released');
}

export function getInDevelopmentProducts(catalog: Product[]): Product[] {
  return catalog.filter((p) => p.status === 'in_development');
}

export function getFeaturedProducts(catalog: Product[]): Product[] {
  return catalog.filter((p) => p.featured);
}

export function getRecentlyUpdatedProducts(catalog: Product[]): Product[] {
  return catalog.filter((p) => p.status === 'released' && (p.recentlyUpdated || Boolean(p.updatedAt)));
}

export function findProductBySlugOrId(catalog: Product[], slugOrId: string): Product | undefined {
  const normalized = slugOrId.trim().toLowerCase();
  return catalog.find(
    (p) => p.slug.toLowerCase() === normalized || p.id.toLowerCase() === normalized
  );
}

export function filterProducts(
  catalog: Product[],
  options: {
    status?: ProductStatus | 'all';
    query?: string;
  }
): Product[] {
  const statusFilter = options.status ?? 'all';
  const query = (options.query ?? '').trim().toLowerCase();

  return catalog.filter((product) => {
    if (statusFilter !== 'all' && product.status !== statusFilter) {
      return false;
    }
    if (!query) {
      return true;
    }
    const haystack = [
      product.name,
      product.tagline,
      product.description,
      product.category,
      product.platform,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });
}

export function filterChangelogEntries(
  entries: ChangelogEntry[],
  options: {
    productId?: string | 'all';
    category?: ChangelogCategory | 'all';
  }
): ChangelogEntry[] {
  const productId = options.productId ?? 'all';
  const category = options.category ?? 'all';

  return entries.filter((entry) => {
    if (productId !== 'all' && entry.productId !== productId) {
      return false;
    }
    if (category !== 'all') {
      const items = entry.changes[category];
      return Array.isArray(items) && items.length > 0;
    }
    return true;
  });
}

export interface DocSearchHit {
  productId: string;
  productName: string;
  section: DocSection;
}

export function searchDocumentation(
  docs: ProductDocumentation[],
  query: string,
  productId: string | 'all' = 'all'
): DocSearchHit[] {
  const normalizedQuery = query.trim().toLowerCase();
  const scopedDocs =
    productId === 'all' ? docs : docs.filter((doc) => doc.productId === productId);

  const hits: DocSearchHit[] = [];

  for (const doc of scopedDocs) {
    for (const section of doc.sections) {
      if (!normalizedQuery) {
        hits.push({
          productId: doc.productId,
          productName: doc.productName,
          section,
        });
        continue;
      }

      const haystack = [
        doc.productName,
        section.title,
        section.summary,
        ...section.content,
      ]
        .join(' ')
        .toLowerCase();

      if (haystack.includes(normalizedQuery)) {
        hits.push({
          productId: doc.productId,
          productName: doc.productName,
          section,
        });
      }
    }
  }

  return hits;
}

export function filterUpdates(
  posts: UpdatePost[],
  category: UpdateCategory | 'all' = 'all'
): UpdatePost[] {
  if (category === 'all') {
    return posts;
  }
  return posts.filter((post) => post.category === category);
}

export function formatStatusText(status: ProductStatus): string {
  return status === 'released' ? 'Released' : 'In Development';
}

export function extractHostname(url: string | null): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}
