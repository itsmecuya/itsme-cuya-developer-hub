import type {
  ChangelogCategory,
  ChangelogEntry,
  DocSection,
  Product,
  ProductDocumentation,
  ProductLifecycleStage,
  ProductStatus,
  UpdateCategory,
  UpdatePost,
} from '../types/hub';

/**
 * Validates that a URL is a well-formed HTTPS URL.
 * Rejects http:, javascript:, data:, relative paths, and malformed URLs.
 */
export function isValidHttpsUrl(rawUrl: string | null | undefined): boolean {
  if (!rawUrl) return false;
  const trimmed = rawUrl.trim();
  if (!trimmed.startsWith('https://')) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

const ALLOWED_RELEASE_HOSTS = new Set([
  'github.com',
  'api.github.com',
  'objects.githubusercontent.com',
  'release-assets.githubusercontent.com',
]);

/**
 * Validates that a release download/asset URL uses HTTPS and points to an official GitHub release host.
 */
export function isAllowedReleaseHostUrl(rawUrl: string | null | undefined): boolean {
  if (!isValidHttpsUrl(rawUrl)) return false;
  try {
    const hostname = new URL(rawUrl!.trim()).hostname.toLowerCase();
    return ALLOWED_RELEASE_HOSTS.has(hostname);
  } catch {
    return false;
  }
}

/**
 * Validates whether a product is strictly eligible for APK download.
 * In-Development products are NEVER downloadable, even if a URL is mistakenly populated.
 */
export function canDownloadProduct(product: Product): boolean {
  if (product.status !== 'released') {
    return false;
  }
  return isValidHttpsUrl(product.downloadUrl);
}

/**
 * Validates whether a product has a verified external GitHub Release URL.
 */
export function hasGitHubReleaseUrl(product: Product): boolean {
  if (product.status !== 'released') {
    return false;
  }
  return isValidHttpsUrl(product.githubReleaseUrl);
}

export type DownloadResolution =
  | { status: 'allowed'; product: Product }
  | { status: 'blocked_in_development'; product: Product }
  | { status: 'missing_release_url'; product: Product }
  | { status: 'not_found'; product: null };

/**
 * Authoritative download guard resolver for direct URLs, route params, and query strings.
 * Prevents In-Development projects from ever resolving as downloadable.
 */
export function resolveDownloadRequest(
  catalog: Product[],
  slugOrId: string | null | undefined
): DownloadResolution {
  if (!slugOrId || !slugOrId.trim()) {
    return { status: 'not_found', product: null };
  }
  const product = findProductBySlugOrId(catalog, slugOrId);
  if (!product) {
    return { status: 'not_found', product: null };
  }
  if (product.status !== 'released') {
    return { status: 'blocked_in_development', product };
  }
  if (!canDownloadProduct(product)) {
    return { status: 'missing_release_url', product };
  }
  return { status: 'allowed', product };
}

/**
 * Validates that a GitHub repository slug matches `owner/repo` cleanly without URLs or whitespace.
 */
export function isValidGitHubRepoSlug(repo: string | null | undefined): boolean {
  if (!repo) return false;
  return /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo.trim());
}

/**
 * Validates a lowercase or uppercase 64-character SHA-256 hex checksum.
 */
export function isValidSha256Hex(checksum: string | null | undefined): boolean {
  if (!checksum) return false;
  return /^[a-fA-F0-9]{64}$/.test(checksum.trim());
}

export interface ProductRegistrationInput {
  id: string;
  name: string;
  slug?: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  platform?: string;
  category: string;
  githubRepo?: string | null;
  monogram: string;
  logoUrl?: string | null;
  logoVariant?: 'square' | 'wide';
  featured?: boolean;
  recentlyUpdated?: boolean;
  architecture?: string | null;
  minAndroidVersion?: string | null;
  packageName?: string | null;
  downloadUrl?: string | null;
  githubReleaseUrl?: string | null;
  checksumUrl?: string | null;
  sha256Checksum?: string | null;
  version?: string | null;
  versionCode?: number | null;
  apkSize?: string | null;
  releaseDate?: string | null;
  releaseNotes?: string | null;
  features?: string[];
}

/**
 * Standard product registration factory ensuring new ITSME CUYA applications follow
 * the single catalog schema and automatically lock downloads when in_development.
 */
export function createProductRegistration(input: ProductRegistrationInput): Product {
  const id = input.id.trim().toLowerCase();
  const slug = (input.slug ?? id).trim().toLowerCase();
  const githubRepo = input.githubRepo ? input.githubRepo.trim() : null;
  const repositoryUrl =
    githubRepo && isValidGitHubRepoSlug(githubRepo) ? `https://github.com/${githubRepo}` : null;
  const isReleased = input.status === 'released';

  return {
    id,
    name: input.name.trim(),
    slug,
    tagline: input.tagline.trim(),
    description: input.description.trim(),
    status: input.status,
    platform: (input.platform ?? 'Android').trim(),
    category: input.category.trim(),
    featured: Boolean(input.featured),
    recentlyUpdated: isReleased ? Boolean(input.recentlyUpdated) : false,
    githubRepo: isReleased ? githubRepo : null,
    logo: {
      assetUrl: input.logoUrl ?? null,
      monogram: input.monogram.trim().toUpperCase().slice(0, 3),
      recommendedPath: `public/assets/logos/${slug}.png`,
      variant: input.logoVariant ?? 'square',
    },
    features: isReleased ? (input.features ?? []) : [],
    screenshots: [],
    version: isReleased ? (input.version ?? null) : null,
    versionCode: isReleased ? (input.versionCode ?? null) : null,
    apkSize: isReleased ? (input.apkSize ?? null) : null,
    architecture: isReleased ? (input.architecture ?? null) : null,
    minAndroidVersion: isReleased ? (input.minAndroidVersion ?? null) : null,
    packageName: isReleased ? (input.packageName ?? null) : null,
    sha256Checksum: isReleased ? (input.sha256Checksum ?? null) : null,
    checksumUrl: isReleased ? (input.checksumUrl ?? null) : null,
    updatedAt: isReleased ? (input.releaseDate ?? null) : null,
    releaseDate: isReleased ? (input.releaseDate ?? null) : null,
    releaseNotes: isReleased ? (input.releaseNotes ?? null) : null,
    repositoryUrl: isReleased ? repositoryUrl : null,
    downloadUrl: isReleased ? (input.downloadUrl ?? null) : null,
    githubReleaseUrl: isReleased ? (input.githubReleaseUrl ?? null) : null,
    documentationSlug: slug,
    versionHistory: [],
    releaseSync: isReleased
      ? {
          source: 'baseline',
          syncedAt: null,
        }
      : undefined,
  };
}

/**
 * Validates catalog invariants across all products.
 * Returns human-readable violation messages (empty array when valid).
 */
export function validateProductCatalog(catalog: Product[]): string[] {
  const issues: string[] = [];
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const seenRepos = new Set<string>();

  for (const product of catalog) {
    const label = product.name?.trim() || product.id || '(unnamed product)';

    if (!product.id.trim()) {
      issues.push('Product missing non-empty id.');
    } else if (seenIds.has(product.id)) {
      issues.push(`Duplicate product id: ${product.id}`);
    }
    seenIds.add(product.id);

    if (!product.slug.trim()) {
      issues.push(`Product "${label}" missing slug.`);
    } else if (seenSlugs.has(product.slug)) {
      issues.push(`Duplicate product slug: ${product.slug}`);
    }
    seenSlugs.add(product.slug);

    if (!product.name.trim()) {
      issues.push(`Product "${product.id}" missing non-empty name.`);
    }
    if (!product.tagline.trim()) {
      issues.push(`Product "${label}" missing non-empty tagline.`);
    }
    if (!product.description.trim()) {
      issues.push(`Product "${label}" missing non-empty description.`);
    }
    if (!product.category.trim()) {
      issues.push(`Product "${label}" missing non-empty category.`);
    }
    if (!product.documentationSlug.trim()) {
      issues.push(`Product "${label}" missing documentationSlug.`);
    }

    if (product.githubRepo !== undefined && product.githubRepo !== null) {
      if (!isValidGitHubRepoSlug(product.githubRepo)) {
        issues.push(
          `Invalid githubRepo "${product.githubRepo}" for "${label}": expected "owner/repo".`
        );
      } else {
        const repoKey = product.githubRepo.trim().toLowerCase();
        if (seenRepos.has(repoKey)) {
          issues.push(`Duplicate githubRepo "${product.githubRepo}" on "${label}".`);
        }
        seenRepos.add(repoKey);
      }
    }

    if (product.status === 'in_development' && product.downloadUrl) {
      issues.push(
        `Invalid state: "${label}" is in_development but defines a downloadUrl.`
      );
    }

    if (product.status === 'in_development' && product.githubReleaseUrl) {
      issues.push(
        `Invalid state: "${label}" is in_development but defines a githubReleaseUrl.`
      );
    }

    if (product.downloadUrl && !isValidHttpsUrl(product.downloadUrl)) {
      issues.push(`Invalid downloadUrl protocol for "${label}": must be HTTPS.`);
    }

    if (product.githubReleaseUrl && !isValidHttpsUrl(product.githubReleaseUrl)) {
      issues.push(`Invalid githubReleaseUrl protocol for "${label}": must be HTTPS.`);
    }

    if (product.repositoryUrl && !isValidHttpsUrl(product.repositoryUrl)) {
      issues.push(`Invalid repositoryUrl protocol for "${label}": must be HTTPS.`);
    }

    if (product.checksumUrl && !isValidHttpsUrl(product.checksumUrl)) {
      issues.push(`Invalid checksumUrl protocol for "${label}": must be HTTPS.`);
    }

    if (product.sha256Checksum && !isValidSha256Hex(product.sha256Checksum)) {
      issues.push(`Invalid sha256Checksum format for "${label}": expected 64 hex characters.`);
    }

    if (product.status === 'released' && product.githubRepo && !product.repositoryUrl) {
      issues.push(`Released product "${label}" with githubRepo must also define repositoryUrl.`);
    }

    if (product.relatedProductIds && product.relatedProductIds.length > 0) {
      const knownIds = new Set(catalog.map((c) => c.id));
      for (const relId of product.relatedProductIds) {
        if (relId === product.id) {
          issues.push(`Product "${label}" cannot reference itself in relatedProductIds.`);
        } else if (catalog.length > 1 && !knownIds.has(relId)) {
          issues.push(`Product "${label}" references unknown relatedProductId "${relId}".`);
        }
      }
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

export function getProductLifecycleStage(product: Product): ProductLifecycleStage {
  if (product.lifecycleStage) {
    return product.lifecycleStage;
  }
  return product.status === 'released' ? 'stable' : 'development';
}

export function getProductLifecycleCounts(catalog: Product[]): {
  total: number;
  planning: number;
  development: number;
  testing: number;
  beta: number;
  stable: number;
  deprecated: number;
  archived: number;
} {
  let planning = 0;
  let development = 0;
  let testing = 0;
  let beta = 0;
  let stable = 0;
  let deprecated = 0;
  let archived = 0;

  for (const product of catalog) {
    const stage = getProductLifecycleStage(product);
    if (stage === 'planning') planning += 1;
    else if (stage === 'testing') testing += 1;
    else if (stage === 'beta') beta += 1;
    else if (stage === 'stable') stable += 1;
    else if (stage === 'deprecated') deprecated += 1;
    else if (stage === 'archived') archived += 1;
    else development += 1;
  }

  return {
    total: catalog.length,
    planning,
    development,
    testing,
    beta,
    stable,
    deprecated,
    archived,
  };
}

export function formatSupportStatusText(product: Product): string {
  const status =
    product.supportStatus ??
    (product.status === 'released' ? 'active' : 'internal-only');
  switch (status) {
    case 'active':
      return 'Active Support';
    case 'maintenance':
      return 'Security & Maintenance';
    case 'limited':
      return 'Limited Support';
    case 'end-of-support':
      return 'End of Support';
    default:
      return 'Internal Only (Pre-Release)';
  }
}

export function detectMetadataReleaseConflicts(product: Product): string[] {
  const warnings: string[] = [];
  if (product.status === 'in_development') {
    if (product.version) {
      warnings.push('In-development entry should not publish a public version string.');
    }
    return warnings;
  }

  if (product.githubRepo && product.repositoryUrl) {
    const expectedRepoUrl = `https://github.com/${product.githubRepo}`;
    if (product.repositoryUrl.toLowerCase() !== expectedRepoUrl.toLowerCase()) {
      warnings.push(`repositoryUrl (${product.repositoryUrl}) differs from githubRepo (${expectedRepoUrl}).`);
    }
  }
  if (product.downloadUrl && product.githubRepo) {
    const repoFragment = `/${product.githubRepo.toLowerCase()}/`;
    if (!product.downloadUrl.toLowerCase().includes(repoFragment) && !product.downloadUrl.toLowerCase().includes('githubusercontent.com')) {
      warnings.push('APK downloadUrl host does not match registered githubRepo.');
    }
  }
  if (product.version && product.githubReleaseUrl && !product.githubReleaseUrl.includes(product.version)) {
    warnings.push(`githubReleaseUrl tag does not reference current version v${product.version}.`);
  }
  return warnings;
}

export function getProductCategories(catalog: Product[]): string[] {
  const seen = new Set<string>();
  const categories: string[] = [];
  for (const product of catalog) {
    const cat = product.category.trim();
    if (cat && !seen.has(cat)) {
      seen.add(cat);
      categories.push(cat);
    }
  }
  return categories;
}

export function filterProducts(
  catalog: Product[],
  options: {
    status?: ProductStatus | 'all';
    category?: string | 'all';
    lifecycleStage?: ProductLifecycleStage | 'all';
    query?: string;
  }
): Product[] {
  const statusFilter = options.status ?? 'all';
  const categoryFilter = options.category ?? 'all';
  const stageFilter = options.lifecycleStage ?? 'all';
  const query = (options.query ?? '').trim().toLowerCase();

  return catalog.filter((product) => {
    if (statusFilter !== 'all' && product.status !== statusFilter) {
      return false;
    }
    if (categoryFilter !== 'all' && product.category !== categoryFilter) {
      return false;
    }
    if (stageFilter !== 'all' && getProductLifecycleStage(product) !== stageFilter) {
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
      product.packageName ?? '',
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
