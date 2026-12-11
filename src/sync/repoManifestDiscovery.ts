import type { Product } from '../types/hub';
import type {
  ManifestLifecycleStage,
  NormalizedProductManifest,
  RegisteredProductSource,
} from '../types/manifest';
import { validateAndNormalizeManifest } from '../utils/manifestValidator';
import { fetchRawRepoText, type GitHubFetchOptions, type GitHubTreeItem } from './githubClient';

function mapProductLifecycleToManifestStage(product: Product): ManifestLifecycleStage {
  switch (product.lifecycleStage) {
    case 'archived':
      return 'discontinued';
    case 'testing':
      return 'alpha';
    case 'beta':
      return 'beta';
    case 'deprecated':
      return 'deprecated';
    case 'stable':
      return 'stable';
    default:
      return product.status === 'released' ? 'stable' : 'development';
  }
}

export function buildManifestFromBaselineProduct(
  product: Product,
  registryEntry: RegisteredProductSource
): NormalizedProductManifest {
  const fallbackRaw = {
    schemaVersion: '1.0.0',
    manifestVersion: '1.0.0-baseline',
    productId: product.id,
    name: product.name,
    slug: product.slug,
    tagline: product.tagline,
    description: product.description,
    developer: product.developer ?? 'Surya Alfarizky',
    developerHandle: product.developerHandle ?? '@itsme.cuya',
    repository: registryEntry.repository ?? product.githubRepo ?? null,
    website: product.website ?? null,
    category: product.category,
    platform: product.platform,
    license: product.license ?? null,
    status: product.status,
    lifecycleStage: mapProductLifecycleToManifestStage(product),
    supportStatus: product.supportStatus,
    visibility: product.visibility ?? 'public',
    featured: registryEntry.featured ?? Boolean(product.featured),
    sortOrder: registryEntry.sortOrder ?? product.sortOrder ?? 100,
    recentlyUpdated: Boolean(product.recentlyUpdated),
    showInLatestUpdates: product.showInLatestUpdates ?? true,
    badges: product.badges ?? [],
    logo: product.logo.assetUrl
      ? {
          url: product.logo.assetUrl,
          monogram: product.logo.monogram,
          variant: product.logo.variant ?? 'square',
        }
      : {
          monogram: product.logo.monogram,
          variant: product.logo.variant ?? 'square',
        },
    banner: product.banner
      ? {
          url: product.banner.src,
          alt: product.banner.alt,
        }
      : null,
    architectureDiagram: product.architectureDiagram
      ? {
          url: product.architectureDiagram.src,
          alt: product.architectureDiagram.alt,
          caption: product.architectureDiagram.caption,
        }
      : null,
    screenshots: product.screenshots.map((s) => ({
      id: s.id,
      url: s.src,
      alt: s.alt,
      caption: s.caption,
      aspectRatio: s.aspectRatio,
    })),
    features: product.features,
    featureGroups: product.featureGroups,
    highlights: product.highlights,
    useCases: product.useCases,
    packageName: product.packageName,
    version: product.version,
    versionCode: product.versionCode,
    minAndroidVersion: product.minAndroidVersion,
    targetAndroidVersion: product.targetAndroidVersion,
    architectures: product.architectures ?? (product.architecture ? [product.architecture] : []),
    supportedPlatforms: product.supportedPlatforms ?? [],
    requirements: product.requirements ?? [],
    permissions: product.permissions ?? [],
    technologies: product.technologies ?? [],
    integrations: product.integrations ?? [],
    releaseRepository: product.githubRepo ?? null,
    latestReleaseTag: product.version ? `v${product.version}` : null,
    latestReleaseUrl: product.githubReleaseUrl,
    releaseDate: product.releaseDate,
    releaseNotes: product.releaseNotes,
    downloadAssets: product.downloadUrl
      ? [
          {
            name: `${product.slug}.apk`,
            url: product.downloadUrl,
            sha256: product.sha256Checksum ?? undefined,
            checksumUrl: product.checksumUrl ?? undefined,
          },
        ]
      : [],
    apkSize: product.apkSize,
    sha256: product.sha256Checksum,
    checksumUrl: product.checksumUrl,
    signingCertificateFingerprint: product.signingCertificateFingerprint ?? null,
    ecosystemRole: product.ecosystemRole,
    relatedProductIds: product.relatedProductIds,
    roadmapNote: product.roadmapNote,
    compatibilityNotes: product.compatibilityNotes,
    lastUpdated: product.updatedAt,
  };

  const validated = validateAndNormalizeManifest(fallbackRaw, {
    expectedRepo: registryEntry.repository,
    allowLegacyFormat: true,
  });

  if (!validated.valid || !validated.normalized) {
    throw new Error(
      `Baseline product "${product.id}" failed manifest normalization: ${validated.errors.join('; ')}`
    );
  }

  return validated.normalized;
}

export async function fetchAndNormalizeProductManifest(params: {
  registryEntry: RegisteredProductSource;
  baselineProduct: Product;
  ref: string;
  tree: GitHubTreeItem[];
  fetchOptions?: GitHubFetchOptions;
}): Promise<{
  manifest: NormalizedProductManifest;
  manifestSource: 'remote-manifest' | 'repo-derived' | 'baseline-manual';
  manifestPath: string | null;
  validationErrors: string[];
  validationWarnings: string[];
}> {
  const { registryEntry, baselineProduct, ref, tree, fetchOptions } = params;
  const repo = registryEntry.repository;

  if (!repo || !registryEntry.syncEnabled) {
    return {
      manifest: buildManifestFromBaselineProduct(baselineProduct, registryEntry),
      manifestSource: 'baseline-manual',
      manifestPath: null,
      validationErrors: [],
      validationWarnings: [],
    };
  }

  const candidatePaths = Array.from(
    new Set(
      [
        'developer-hub/product.json',
        registryEntry.manifestPath,
        `developer-hub/${registryEntry.productId}.product.json`,
      ].filter((p): p is string => Boolean(p && p.trim()))
    )
  );

  for (const candidatePath of candidatePaths) {
    const existsInTree =
      tree.length === 0 || tree.some((t) => t.type === 'blob' && t.path === candidatePath);
    if (!existsInTree) continue;

    const res = await fetchRawRepoText(repo, ref, candidatePath, fetchOptions);
    if (!res.ok || !res.text) continue;

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(res.text);
    } catch (err) {
      return {
        manifest: buildManifestFromBaselineProduct(baselineProduct, registryEntry),
        manifestSource: 'baseline-manual',
        manifestPath: candidatePath,
        validationErrors: [
          `Invalid JSON in ${repo}/${candidatePath}: ${err instanceof Error ? err.message : String(err)}`,
        ],
        validationWarnings: [],
      };
    }

    const validated = validateAndNormalizeManifest(parsedJson, {
      expectedRepo: repo,
      allowLegacyFormat: true,
    });

    if (!validated.valid || !validated.normalized) {
      return {
        manifest: buildManifestFromBaselineProduct(baselineProduct, registryEntry),
        manifestSource: 'baseline-manual',
        manifestPath: candidatePath,
        validationErrors: validated.errors,
        validationWarnings: validated.warnings,
      };
    }

    const normalized = validated.normalized;
    if (
      registryEntry.sortOrder !== undefined &&
      (parsedJson as Record<string, unknown>).sortOrder === undefined
    ) {
      normalized.sortOrder = registryEntry.sortOrder;
    }

    return {
      manifest: normalized,
      manifestSource: 'remote-manifest',
      manifestPath: candidatePath,
      validationErrors: [],
      validationWarnings: validated.warnings,
    };
  }

  const derived = buildManifestFromBaselineProduct(baselineProduct, registryEntry);
  return {
    manifest: derived,
    manifestSource: 'repo-derived',
    manifestPath: null,
    validationErrors: [],
    validationWarnings: [
      `${repo}: No developer-hub/product.json found yet; using repo-derived assets, docs, changelog, and GitHub Releases.`,
    ],
  };
}
