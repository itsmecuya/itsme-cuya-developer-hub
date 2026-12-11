import fs from 'node:fs/promises';
import path from 'node:path';
import type {
  ChangelogEntry,
  Product,
  ProductDocumentation,
  ProductScreenshot,
  UpdatePost,
} from '../types/hub';
import type {
  HubSyncStatusReport,
  NormalizedProductManifest,
  ProductRegistryConfig,
  ProductSyncRecord,
  RegisteredProductSource,
} from '../types/manifest';
import { validateProductCatalog } from '../utils/catalog';
import { validateManifestCollection, validateRegisteredRepository } from '../utils/manifestValidator';
import { importProductAssets } from './assetImporter';
import { importProductChangelogFromRepo, mergeAndDedupeChangelogEntries } from './changelogImporter';
import { importProductDocumentation } from './docsImporter';
import {
  fetchRepoTree,
  resolveBranchHeadSha,
  type GitHubFetchOptions,
  type GitHubTreeItem,
} from './githubClient';
import { syncProductReleaseFromGitHubServer } from './releaseSyncEngine';
import { fetchAndNormalizeProductManifest } from './repoManifestDiscovery';

export type SyncExecutionMode = 'content' | 'release' | 'reconcile' | 'full';

export interface RunCatalogSyncOptions {
  rootDir: string;
  registry: ProductRegistryConfig;
  baselineProducts: Product[];
  baselineDocs: ProductDocumentation[];
  baselineChangelog: ChangelogEntry[];
  baselineUpdates: UpdatePost[];
  previousProducts?: Product[];
  previousDocs?: ProductDocumentation[];
  previousChangelog?: ChangelogEntry[];
  mode?: SyncExecutionMode;
  targetRepo?: string | null;
  commitSha?: string | null;
  eventType?: string;
  dryRun?: boolean;
  githubToken?: string | null;
  fetchFn?: typeof fetch;
  now?: Date;
}

export interface RunCatalogSyncResult {
  products: Product[];
  documentationByProduct: ProductDocumentation[];
  changelogEntries: ChangelogEntry[];
  updatePosts: UpdatePost[];
  syncStatus: HubSyncStatusReport;
  changedFiles: string[];
  sitemapXml: string;
  catalogErrors: string[];
}

export function sortCatalogProducts(catalog: Product[]): Product[] {
  return [...catalog].sort((a, b) => {
    const featDiff = (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    if (featDiff !== 0) return featDiff;

    const orderDiff = (a.sortOrder ?? 100) - (b.sortOrder ?? 100);
    if (orderDiff !== 0) return orderDiff;

    const statusDiff =
      (a.status === 'released' ? 0 : 1) - (b.status === 'released' ? 0 : 1);
    if (statusDiff !== 0) return statusDiff;

    const dateDiff = (b.releaseDate ?? '').localeCompare(a.releaseDate ?? '');
    if (dateDiff !== 0) return dateDiff;

    return a.name.localeCompare(b.name);
  });
}

function buildUpdatePostsFromCatalog(
  catalog: Product[],
  baselineUpdates: UpdatePost[]
): UpdatePost[] {
  const releasedSorted = catalog
    .filter(
      (p) =>
        p.status === 'released' &&
        p.showInLatestUpdates !== false &&
        Boolean(p.releaseDate)
    )
    .sort((a, b) => (b.releaseDate ?? '').localeCompare(a.releaseDate ?? ''));

  const releasePosts: UpdatePost[] = releasedSorted.map((product) => ({
    id: `release-${product.id}-${product.version ?? 'latest'}`,
    title: `${product.name}${product.version ? ` v${product.version}` : ''}${
      product.versionCode ? ` (Build ${product.versionCode})` : ''
    } — Public Release Synchronized`,
    category: 'New Releases',
    publishedAt: product.releaseDate ?? product.updatedAt ?? null,
    summary:
      product.releaseNotes ??
      `${product.name} ${product.version ? `v${product.version}` : ''} is synchronized in the Developer Hub with verified release metadata.`,
    body: [
      `${product.name} (${product.packageName ?? product.slug}) is available under ${
        product.lifecycleStage ?? 'stable'
      } distribution.`,
      product.releaseNotes ?? product.tagline,
      product.sha256Checksum
        ? `Published APK SHA-256: ${product.sha256Checksum}`
        : 'Download and checksum verification details are available in the Download Center.',
    ],
    relatedProductId: product.id,
    isBaselineNotice: false,
  }));

  return [...releasePosts, ...baselineUpdates];
}

export function buildSitemapXml(catalog: Product[]): string {
  const baseUrl = 'https://itsme-cuya-hub.vercel.app';
  const staticPaths = [
    '/',
    '/products',
    '/downloads',
    '/changelog',
    '/docs',
    '/updates',
    '/command-center',
    '/analytics',
    '/security',
    '/integrations',
    '/onboarding',
    '/about',
    '/support',
  ];

  const productPaths = catalog.flatMap((p) => [
    `/products/${encodeURIComponent(p.slug)}`,
    `/docs/${encodeURIComponent(p.documentationSlug)}`,
  ]);

  const allPaths = Array.from(new Set([...staticPaths, ...productPaths]));
  const urlEntries = allPaths
    .map(
      (routePath) =>
        `  <url>\n    <loc>${baseUrl}${routePath === '/' ? '/' : routePath}</loc>\n    <changefreq>${
          routePath === '/' || routePath.startsWith('/products/') ? 'daily' : 'weekly'
        }</changefreq>\n  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
}

function stripEphemeralTimestamps(input: unknown): unknown {
  if (Array.isArray(input)) {
    return input.map(stripEphemeralTimestamps);
  }
  if (input && typeof input === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(input as Record<string, unknown>)) {
      if (
        key === 'syncedAt' ||
        key === 'fetchedAt' ||
        key === 'lastSyncedAt' ||
        key === 'lastAttemptedSyncAt' ||
        key === 'lastSuccessfulSyncAt' ||
        key === 'generatedAt' ||
        key === 'changedFiles'
      ) {
        continue;
      }
      out[key] = stripEphemeralTimestamps(val);
    }
    return out;
  }
  return input;
}

function applyManifestToProduct(
  manifest: NormalizedProductManifest,
  baseline: Product,
  importedAssets: Record<string, { publicUrl: string }>,
  registryEntry: RegisteredProductSource
): Product {
  const isReleased = manifest.status === 'released';
  const logoUrl =
    importedAssets.logo?.publicUrl ??
    (manifest.logo.sourceUrlOrPath?.startsWith('/assets/')
      ? manifest.logo.sourceUrlOrPath
      : baseline.logo.assetUrl);

  const bannerAsset =
    manifest.banner && (importedAssets.banner?.publicUrl || baseline.banner)
      ? {
          src:
            importedAssets.banner?.publicUrl ??
            manifest.banner.sourceUrlOrPath ??
            baseline.banner!.src,
          alt: manifest.banner.alt,
          aspectRatio: baseline.banner?.aspectRatio,
        }
      : baseline.banner ?? null;

  const archDiagramAsset =
    manifest.architectureDiagram &&
    (importedAssets['architecture-diagram']?.publicUrl || baseline.architectureDiagram)
      ? {
          src:
            importedAssets['architecture-diagram']?.publicUrl ??
            manifest.architectureDiagram.sourceUrlOrPath ??
            baseline.architectureDiagram!.src,
          alt: manifest.architectureDiagram.alt,
          caption: manifest.architectureDiagram.caption,
        }
      : baseline.architectureDiagram ?? null;

  const screenshots: ProductScreenshot[] = manifest.screenshots.map((shot, idx) => {
    const slotKey = `screenshot-${idx + 1}-${shot.id}`;
    return {
      id: shot.id,
      src: importedAssets[slotKey]?.publicUrl ?? shot.sourceUrlOrPath,
      alt: shot.alt,
      caption: shot.caption,
      aspectRatio: shot.aspectRatio,
    };
  });

  const resolvedArchitectures =
    manifest.architectures.length > 0
      ? manifest.architectures
      : baseline.architectures ?? [];

  return {
    ...baseline,
    id: manifest.productId,
    name: manifest.name,
    slug: manifest.slug,
    tagline: manifest.tagline,
    description: manifest.description,
    status: manifest.status,
    lifecycleStage: manifest.lifecycleStage,
    visibility: manifest.visibility,
    sortOrder: registryEntry.sortOrder ?? manifest.sortOrder,
    badges: manifest.badges.length > 0 ? manifest.badges : baseline.badges,
    showInLatestUpdates: manifest.showInLatestUpdates,
    platform: manifest.platform,
    category: manifest.category,
    featured: manifest.featured,
    recentlyUpdated: isReleased ? manifest.recentlyUpdated : false,
    githubRepo: isReleased ? manifest.repository ?? baseline.githubRepo ?? null : null,
    website: manifest.website ?? baseline.website ?? null,
    developer: manifest.developer ?? baseline.developer ?? 'Surya Alfarizky',
    developerHandle: manifest.developerHandle ?? baseline.developerHandle ?? '@itsme.cuya',
    license: manifest.license ?? baseline.license ?? null,
    accentColor: manifest.accentColor ?? baseline.accentColor ?? null,
    logo: {
      assetUrl: logoUrl ?? null,
      monogram: manifest.logo.monogram,
      recommendedPath: baseline.logo.recommendedPath,
      variant: manifest.logo.variant,
    },
    banner: bannerAsset,
    architectureDiagram: archDiagramAsset,
    features: manifest.features,
    featureGroups:
      manifest.featureGroups.length > 0 ? manifest.featureGroups : baseline.featureGroups,
    highlights: manifest.highlights.length > 0 ? manifest.highlights : baseline.highlights,
    useCases: manifest.useCases.length > 0 ? manifest.useCases : baseline.useCases,
    screenshots: screenshots.length > 0 ? screenshots : baseline.screenshots,
    version: isReleased ? manifest.version ?? baseline.version : null,
    versionCode: isReleased ? manifest.versionCode ?? baseline.versionCode : null,
    apkSize: isReleased ? manifest.apkSize ?? baseline.apkSize : null,
    architecture: isReleased
      ? resolvedArchitectures.length > 0
        ? resolvedArchitectures.join(', ')
        : baseline.architecture
      : null,
    architectures: resolvedArchitectures,
    minAndroidVersion: manifest.minAndroidVersion ?? baseline.minAndroidVersion,
    targetAndroidVersion: manifest.targetAndroidVersion ?? baseline.targetAndroidVersion,
    packageName: manifest.packageName ?? baseline.packageName,
    sha256Checksum: isReleased ? manifest.sha256 ?? baseline.sha256Checksum : null,
    checksumUrl: isReleased ? manifest.checksumUrl ?? baseline.checksumUrl : null,
    signingCertificateFingerprint:
      manifest.signingCertificateFingerprint ?? baseline.signingCertificateFingerprint ?? null,
    supportedPlatforms:
      manifest.supportedPlatforms.length > 0
        ? manifest.supportedPlatforms
        : baseline.supportedPlatforms,
    requirements:
      manifest.requirements.length > 0 ? manifest.requirements : baseline.requirements,
    permissions:
      manifest.permissions.length > 0 ? manifest.permissions : baseline.permissions,
    technologies:
      manifest.technologies.length > 0 ? manifest.technologies : baseline.technologies,
    integrations:
      manifest.integrations.length > 0 ? manifest.integrations : baseline.integrations,
    faq: manifest.faq.length > 0 ? manifest.faq : baseline.faq,
    troubleshooting:
      manifest.troubleshooting.length > 0
        ? manifest.troubleshooting
        : baseline.troubleshooting,
    updatedAt:
      manifest.lastUpdated ??
      manifest.releaseDate ??
      baseline.updatedAt ??
      null,
    releaseDate: isReleased ? manifest.releaseDate ?? baseline.releaseDate : null,
    releaseNotes: isReleased ? manifest.releaseNotes ?? baseline.releaseNotes : null,
    repositoryUrl: isReleased ? manifest.repositoryUrl ?? baseline.repositoryUrl : null,
    downloadUrl: isReleased ? manifest.downloadUrl ?? baseline.downloadUrl : null,
    githubReleaseUrl: isReleased ? manifest.latestReleaseUrl ?? baseline.githubReleaseUrl : null,
    documentationSlug: manifest.slug,
    supportStatus: manifest.supportStatus,
    ecosystemRole: manifest.ecosystemRole ?? baseline.ecosystemRole,
    relatedProductIds:
      manifest.relatedProductIds.length > 0
        ? manifest.relatedProductIds
        : baseline.relatedProductIds,
    roadmapNote: manifest.roadmapNote ?? baseline.roadmapNote,
    compatibilityNotes: manifest.compatibilityNotes ?? baseline.compatibilityNotes,
    keywords: manifest.keywords.length > 0 ? manifest.keywords : baseline.keywords,
  };
}

function renderGeneratedCatalogTs(bundle: {
  generatedAt: string;
  products: Product[];
  documentationByProduct: ProductDocumentation[];
  changelogEntries: ChangelogEntry[];
  updatePosts: UpdatePost[];
  syncStatus: HubSyncStatusReport;
}): string {
  return `/* eslint-disable */
// AUTO-GENERATED FILE by scripts/sync-hub.ts — DO NOT EDIT MANUALLY.
// Canonical synchronized catalog generated from registry/products.json, upstream product manifests, docs, assets, and GitHub Releases.

import type {
  ChangelogEntry,
  Product,
  ProductDocumentation,
  UpdatePost,
} from '../types/hub';
import type { HubSyncStatusReport } from '../types/manifest';

export const generatedAt: string = ${JSON.stringify(bundle.generatedAt)};

export const generatedProducts: Product[] = ${JSON.stringify(bundle.products, null, 2)};

export const generatedDocumentationByProduct: ProductDocumentation[] = ${JSON.stringify(
    bundle.documentationByProduct,
    null,
    2
  )};

export const generatedChangelogEntries: ChangelogEntry[] = ${JSON.stringify(
    bundle.changelogEntries,
    null,
    2
  )};

export const generatedUpdatePosts: UpdatePost[] = ${JSON.stringify(
    bundle.updatePosts,
    null,
    2
  )};

export const generatedSyncStatus: HubSyncStatusReport = ${JSON.stringify(
    bundle.syncStatus,
    null,
    2
  )};
`;
}

export async function runCatalogSync(
  options: RunCatalogSyncOptions
): Promise<RunCatalogSyncResult> {
  const now = options.now ?? new Date();
  const nowIso = now.toISOString();
  const mode = options.mode ?? 'full';
  const dryRun = Boolean(options.dryRun);
  const fetchOptions: GitHubFetchOptions = {
    token: options.githubToken ?? process.env.GITHUB_TOKEN ?? null,
    fetchFn: options.fetchFn,
  };

  if (options.targetRepo) {
    const allowedCheck = validateRegisteredRepository(options.targetRepo, options.registry);
    if (!allowedCheck.allowed) {
      throw new Error(
        `Blocked sync for unauthorized repository: ${allowedCheck.reason ?? options.targetRepo}`
      );
    }
  }

  const publicRootDir = path.resolve(options.rootDir, 'public');
  const nextProducts: Product[] = [];
  const nextDocs: ProductDocumentation[] = [];
  const changelogGroups: ChangelogEntry[][] = [];
  const syncRecords: ProductSyncRecord[] = [];
  const normalizedManifests: NormalizedProductManifest[] = [];
  const globalErrors: string[] = [];

  for (const regEntry of options.registry.products) {
    const baseline =
      options.baselineProducts.find((p) => p.id === regEntry.productId) ??
      options.previousProducts?.find((p) => p.id === regEntry.productId);
    const previous = options.previousProducts?.find((p) => p.id === regEntry.productId) ?? baseline;
    const prevDoc =
      options.previousDocs?.find((d) => d.productId === regEntry.productId) ??
      options.baselineDocs.find((d) => d.productId === regEntry.productId);
    const prevChangelogs = (options.previousChangelog ?? options.baselineChangelog).filter(
      (c) => c.productId === regEntry.productId
    );

    if (!baseline || !previous) {
      globalErrors.push(`No baseline product record found for registered product "${regEntry.productId}".`);
      continue;
    }

    const isTargetedOutOfScope =
      Boolean(options.targetRepo) &&
      (!regEntry.repository ||
        regEntry.repository.toLowerCase() !== options.targetRepo!.trim().toLowerCase());

    if (!regEntry.syncEnabled || !regEntry.repository) {
      nextProducts.push({
        ...previous,
        sortOrder: regEntry.sortOrder ?? previous.sortOrder ?? 100,
        syncMetadata: {
          manifestSource: 'baseline-manual',
          migrationStatus: 'pending-repository',
          syncedAt: previous.syncMetadata?.syncedAt ?? null,
        },
      });
      if (prevDoc) nextDocs.push(prevDoc);
      if (prevChangelogs.length > 0) changelogGroups.push(prevChangelogs);
      syncRecords.push({
        productId: regEntry.productId,
        productName: previous.name,
        sourceRepository: regEntry.repository,
        sourceCommitSha: null,
        manifestSource: 'baseline-manual',
        migrationStatus: 'pending-repository',
        syncOutcome: 'skipped-private',
        importedAssetsCount: 0,
        importedDocsCount: 0,
        releaseVersion: previous.version,
        releaseVersionCode: previous.versionCode,
        validationErrors: [],
        validationWarnings: [],
        lastSyncedAt: nowIso,
      });
      continue;
    }

    if (isTargetedOutOfScope) {
      nextProducts.push(previous);
      if (prevDoc) nextDocs.push(prevDoc);
      if (prevChangelogs.length > 0) changelogGroups.push(prevChangelogs);
      syncRecords.push({
        productId: regEntry.productId,
        productName: previous.name,
        sourceRepository: regEntry.repository,
        sourceCommitSha: previous.syncMetadata?.sourceCommitSha ?? null,
        manifestSource: previous.syncMetadata?.manifestSource ?? 'baseline-manual',
        migrationStatus: previous.syncMetadata?.migrationStatus ?? 'pending-manifest',
        syncOutcome: 'unchanged',
        importedAssetsCount: previous.syncMetadata?.importedAssetsCount ?? 0,
        importedDocsCount: previous.syncMetadata?.importedDocsCount ?? 0,
        releaseVersion: previous.version,
        releaseVersionCode: previous.versionCode,
        validationErrors: [],
        validationWarnings: [],
        lastSyncedAt: previous.syncMetadata?.syncedAt ?? nowIso,
      });
      continue;
    }

    const repo = regEntry.repository;
    const branch = regEntry.defaultBranch || 'main';
    const recordErrors: string[] = [];
    const recordWarnings: string[] = [];

    let sourceCommitSha: string | null =
      options.commitSha && /^[a-fA-F0-9]{40}$/.test(options.commitSha) ? options.commitSha : null;
    if (!sourceCommitSha) {
      const headRes = await resolveBranchHeadSha(repo, branch, fetchOptions);
      if (headRes.ok && headRes.sha) {
        sourceCommitSha = headRes.sha;
      } else if (headRes.error) {
        recordErrors.push(headRes.error);
      }
    }

    if (!sourceCommitSha && recordErrors.length > 0) {
      nextProducts.push(previous);
      if (prevDoc) nextDocs.push(prevDoc);
      if (prevChangelogs.length > 0) changelogGroups.push(prevChangelogs);
      syncRecords.push({
        productId: regEntry.productId,
        productName: previous.name,
        sourceRepository: repo,
        sourceCommitSha: previous.syncMetadata?.sourceCommitSha ?? null,
        manifestSource: previous.syncMetadata?.manifestSource ?? 'baseline-manual',
        migrationStatus: previous.syncMetadata?.migrationStatus ?? 'pending-manifest',
        syncOutcome: 'failed-preserved-baseline',
        importedAssetsCount: previous.syncMetadata?.importedAssetsCount ?? 0,
        importedDocsCount: previous.syncMetadata?.importedDocsCount ?? 0,
        releaseVersion: previous.version,
        releaseVersionCode: previous.versionCode,
        validationErrors: recordErrors,
        validationWarnings: recordWarnings,
        lastSyncedAt: nowIso,
      });
      globalErrors.push(...recordErrors);
      continue;
    }

    let tree: GitHubTreeItem[] = [];
    const treeRes = await fetchRepoTree(repo, sourceCommitSha ?? branch, fetchOptions);
    if (treeRes.ok) {
      tree = treeRes.tree;
    } else if (treeRes.error) {
      recordWarnings.push(treeRes.error);
    }

    const manifestDiscovery = await fetchAndNormalizeProductManifest({
      registryEntry: regEntry,
      baselineProduct: baseline,
      ref: sourceCommitSha ?? branch,
      tree,
      fetchOptions,
    });
    recordWarnings.push(...manifestDiscovery.validationWarnings);

    if (manifestDiscovery.validationErrors.length > 0) {
      recordErrors.push(...manifestDiscovery.validationErrors);
      nextProducts.push(previous);
      if (prevDoc) nextDocs.push(prevDoc);
      if (prevChangelogs.length > 0) changelogGroups.push(prevChangelogs);
      syncRecords.push({
        productId: regEntry.productId,
        productName: previous.name,
        sourceRepository: repo,
        sourceCommitSha,
        manifestSource: previous.syncMetadata?.manifestSource ?? 'baseline-manual',
        migrationStatus: previous.syncMetadata?.migrationStatus ?? 'pending-manifest',
        syncOutcome: 'failed-preserved-baseline',
        importedAssetsCount: previous.syncMetadata?.importedAssetsCount ?? 0,
        importedDocsCount: previous.syncMetadata?.importedDocsCount ?? 0,
        releaseVersion: previous.version,
        releaseVersionCode: previous.versionCode,
        validationErrors: recordErrors,
        validationWarnings: recordWarnings,
        lastSyncedAt: nowIso,
      });
      globalErrors.push(...recordErrors);
      continue;
    }

    const manifest = manifestDiscovery.manifest;
    if (
      regEntry.expectedPackageName &&
      manifest.packageName &&
      manifest.packageName !== regEntry.expectedPackageName
    ) {
      recordErrors.push(
        `${repo}: Package name "${manifest.packageName}" does not match expected "${regEntry.expectedPackageName}".`
      );
      nextProducts.push(previous);
      if (prevDoc) nextDocs.push(prevDoc);
      if (prevChangelogs.length > 0) changelogGroups.push(prevChangelogs);
      syncRecords.push({
        productId: regEntry.productId,
        productName: previous.name,
        sourceRepository: repo,
        sourceCommitSha,
        manifestSource: previous.syncMetadata?.manifestSource ?? 'baseline-manual',
        migrationStatus: previous.syncMetadata?.migrationStatus ?? 'pending-manifest',
        syncOutcome: 'failed-preserved-baseline',
        importedAssetsCount: previous.syncMetadata?.importedAssetsCount ?? 0,
        importedDocsCount: previous.syncMetadata?.importedDocsCount ?? 0,
        releaseVersion: previous.version,
        releaseVersionCode: previous.versionCode,
        validationErrors: recordErrors,
        validationWarnings: recordWarnings,
        lastSyncedAt: nowIso,
      });
      globalErrors.push(...recordErrors);
      continue;
    }

    normalizedManifests.push(manifest);

    const assetsToImport: Array<{ slotKey: string; sourceUrlOrPath: string }> = [];
    if (manifest.logo.sourceUrlOrPath) {
      assetsToImport.push({ slotKey: 'logo', sourceUrlOrPath: manifest.logo.sourceUrlOrPath });
    }
    if (manifest.banner?.sourceUrlOrPath) {
      assetsToImport.push({ slotKey: 'banner', sourceUrlOrPath: manifest.banner.sourceUrlOrPath });
    }
    if (manifest.architectureDiagram?.sourceUrlOrPath) {
      assetsToImport.push({
        slotKey: 'architecture-diagram',
        sourceUrlOrPath: manifest.architectureDiagram.sourceUrlOrPath,
      });
    }
    manifest.screenshots.forEach((shot, idx) => {
      assetsToImport.push({
        slotKey: `screenshot-${idx + 1}-${shot.id}`,
        sourceUrlOrPath: shot.sourceUrlOrPath,
      });
    });

    const assetResult = await importProductAssets({
      publicRootDir,
      productId: manifest.productId,
      repo,
      ref: branch,
      sourceCommitSha,
      assetsToImport,
      fetchOptions,
      dryRun,
    });
    recordWarnings.push(...assetResult.warnings);

    let product = applyManifestToProduct(manifest, baseline, assetResult.importedBySlot, regEntry);

    const releaseSyncResult = await syncProductReleaseFromGitHubServer({
      product,
      repo,
      ref: branch,
      expectedSigningCertSha256: regEntry.expectedSigningCertSha256 ?? null,
      fetchOptions,
    });
    recordWarnings.push(...releaseSyncResult.warnings);
    if (releaseSyncResult.error) {
      recordWarnings.push(releaseSyncResult.error);
    }
    product = releaseSyncResult.product;

    const latestDateCandidate = [manifest.lastUpdated, product.releaseDate, product.updatedAt]
      .filter((d): d is string => Boolean(d && d.trim()))
      .sort()
      .reverse()[0];
    product.updatedAt = latestDateCandidate ?? product.updatedAt;

    const docsResult = await importProductDocumentation({
      manifest,
      repo,
      ref: branch,
      sourceCommitSha,
      tree,
      fetchOptions,
      fallbackSections: prevDoc?.sections,
    });
    recordWarnings.push(...docsResult.warnings);

    const repoChangelog =
      mode !== 'release'
        ? await importProductChangelogFromRepo({
            productId: product.id,
            repo,
            ref: branch,
            sourceCommitSha,
            fetchOptions,
          })
        : [];

    const releaseChangelog: ChangelogEntry[] = releaseSyncResult.latestSnapshot
      ? [
          {
            id: `${product.id}-${releaseSyncResult.latestSnapshot.version}`,
            productId: product.id,
            version: releaseSyncResult.latestSnapshot.version,
            date:
              releaseSyncResult.latestSnapshot.publishedDate ??
              product.releaseDate ??
              '',
            summary: releaseSyncResult.latestSnapshot.summary,
            releaseTag: releaseSyncResult.latestSnapshot.tagName,
            releaseCommit: sourceCommitSha ?? undefined,
            changes: releaseSyncResult.latestSnapshot.changelogChanges,
          },
        ]
      : [];

    const mergedProductChangelogs = mergeAndDedupeChangelogEntries([
      manifest.changelog,
      repoChangelog,
      releaseChangelog,
      prevChangelogs,
    ]);
    if (mergedProductChangelogs.length > 0) {
      changelogGroups.push(mergedProductChangelogs);
    }

    const migrationStatus: ProductSyncRecord['migrationStatus'] =
      manifestDiscovery.manifestSource === 'remote-manifest' ? 'synced' : 'pending-manifest';

    product.syncMetadata = {
      manifestSource: manifestDiscovery.manifestSource,
      manifestPath: manifestDiscovery.manifestPath,
      sourceCommitSha,
      syncedAt: nowIso,
      migrationStatus,
      importedAssetsCount: Object.keys(assetResult.importedBySlot).length,
      importedDocsCount: docsResult.importedCount,
    };

    nextProducts.push(product);
    nextDocs.push(docsResult.documentation);
    syncRecords.push({
      productId: product.id,
      productName: product.name,
      sourceRepository: repo,
      sourceCommitSha,
      manifestSource: manifestDiscovery.manifestSource,
      migrationStatus,
      syncOutcome: 'updated',
      importedAssetsCount: Object.keys(assetResult.importedBySlot).length,
      importedDocsCount: docsResult.importedCount,
      releaseVersion: product.version,
      releaseVersionCode: product.versionCode,
      validationErrors: recordErrors,
      validationWarnings: recordWarnings,
      lastSyncedAt: nowIso,
    });
  }

  const sortedProducts = sortCatalogProducts(nextProducts);
  const docsById = new Map(nextDocs.map((d) => [d.productId, d]));
  const sortedDocs = sortedProducts
    .map((p) => docsById.get(p.id))
    .filter((d): d is ProductDocumentation => Boolean(d));

  const mergedChangelog = mergeAndDedupeChangelogEntries(changelogGroups);
  const updatePosts = buildUpdatePostsFromCatalog(sortedProducts, options.baselineUpdates);
  const sitemapXml = buildSitemapXml(sortedProducts);

  const collectionIssues = validateManifestCollection(normalizedManifests);
  const catalogIssues = validateProductCatalog(sortedProducts);
  const allInvariantErrors = [...globalErrors, ...collectionIssues, ...catalogIssues];

  const failedProductsCount = syncRecords.filter(
    (r) => r.syncOutcome === 'failed-preserved-baseline'
  ).length;
  const syncedProductsCount = syncRecords.filter(
    (r) => r.migrationStatus === 'synced'
  ).length;
  const pendingMigrationCount = syncRecords.filter(
    (r) => r.migrationStatus !== 'synced'
  ).length;
  const importedAssetsTotal = syncRecords.reduce((acc, r) => acc + r.importedAssetsCount, 0);
  const importedDocsTotal = syncRecords.reduce((acc, r) => acc + r.importedDocsCount, 0);

  const overallStatus: HubSyncStatusReport['overallStatus'] =
    catalogIssues.length > 0 || collectionIssues.length > 0
      ? 'failed'
      : failedProductsCount > 0
        ? 'partial'
        : 'success';

  const syncStatus: HubSyncStatusReport = {
    schemaVersion: '1.0.0',
    lastAttemptedSyncAt: nowIso,
    lastSuccessfulSyncAt: overallStatus === 'failed' ? null : nowIso,
    eventType: options.eventType ?? mode,
    triggerRepository: options.targetRepo ?? null,
    triggerCommitSha: options.commitSha ?? null,
    overallStatus,
    changedFiles: [],
    totals: {
      totalProducts: sortedProducts.length,
      syncedProducts: syncedProductsCount,
      pendingMigration: pendingMigrationCount,
      failedProducts: failedProductsCount,
      importedAssets: importedAssetsTotal,
      importedDocs: importedDocsTotal,
    },
    products: syncRecords,
    errors: allInvariantErrors,
  };

  const changedFiles: string[] = [];

  if (!dryRun) {
    const generatedDir = path.resolve(options.rootDir, 'src', 'generated');
    await fs.mkdir(generatedDir, { recursive: true });

    const catalogTsPath = path.resolve(generatedDir, 'productCatalog.ts');
    const syncStatusPath = path.resolve(generatedDir, 'syncStatus.json');
    const sitemapPath = path.resolve(publicRootDir, 'sitemap.xml');

    let hasSemanticCatalogChange = true;
    try {
      const prevStatusRaw = await fs.readFile(syncStatusPath, 'utf8');
      const prevStatus = JSON.parse(prevStatusRaw) as HubSyncStatusReport;
      const prevCatalogExists = await fs
        .access(catalogTsPath)
        .then(() => true)
        .catch(() => false);

      if (
        prevCatalogExists &&
        JSON.stringify(stripEphemeralTimestamps(prevStatus)) ===
          JSON.stringify(stripEphemeralTimestamps(syncStatus)) &&
        options.previousProducts &&
        JSON.stringify(stripEphemeralTimestamps(options.previousProducts)) ===
          JSON.stringify(stripEphemeralTimestamps(sortedProducts)) &&
        options.previousDocs &&
        JSON.stringify(stripEphemeralTimestamps(options.previousDocs)) ===
          JSON.stringify(stripEphemeralTimestamps(sortedDocs)) &&
        options.previousChangelog &&
        JSON.stringify(stripEphemeralTimestamps(options.previousChangelog)) ===
          JSON.stringify(stripEphemeralTimestamps(mergedChangelog))
      ) {
        hasSemanticCatalogChange = false;
      }
    } catch {
      hasSemanticCatalogChange = true;
    }

    if (hasSemanticCatalogChange) {
      changedFiles.push('src/generated/productCatalog.ts', 'src/generated/syncStatus.json');
      syncStatus.changedFiles = [...changedFiles];

      const catalogTsContent = renderGeneratedCatalogTs({
        generatedAt: nowIso,
        products: sortedProducts,
        documentationByProduct: sortedDocs,
        changelogEntries: mergedChangelog,
        updatePosts,
        syncStatus,
      });

      await fs.writeFile(catalogTsPath, catalogTsContent, 'utf8');
      await fs.writeFile(syncStatusPath, JSON.stringify(syncStatus, null, 2) + '\n', 'utf8');
    }

    await fs.mkdir(publicRootDir, { recursive: true });
    const prevSitemap = await fs.readFile(sitemapPath, 'utf8').catch(() => '');
    if (prevSitemap !== sitemapXml) {
      await fs.writeFile(sitemapPath, sitemapXml, 'utf8');
      changedFiles.push('public/sitemap.xml');
    }
  }

  return {
    products: sortedProducts,
    documentationByProduct: sortedDocs,
    changelogEntries: mergedChangelog,
    updatePosts,
    syncStatus,
    changedFiles,
    sitemapXml,
    catalogErrors: allInvariantErrors,
  };
}
