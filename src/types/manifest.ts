import type {
  ChangelogEntry,
  ProductDocumentation,
  ProductFaqItem,
  ProductFeatureGroup,
  ProductIntegrationSpec,
  ProductLifecycleStage,
  ProductPromotionalMedia,
  ProductStatus,
  ProductSupportStatus,
  ProductTroubleshootingItem,
  UpdatePost,
} from './hub';

export type ManifestLifecycleStage =
  | 'development'
  | 'alpha'
  | 'beta'
  | 'stable'
  | 'deprecated'
  | 'discontinued';

export type ManifestVisibility = 'public' | 'unlisted' | 'internal';

export type ManifestReleaseChannel = 'stable' | 'beta' | 'alpha' | 'canary' | 'internal';

export interface ManifestAssetReference {
  path?: string;
  url?: string;
  alt?: string;
  caption?: string;
  aspectRatio?: '16:10' | '16:9' | '9:16' | '4:3' | '3:2';
  id?: string;
  variant?: 'square' | 'wide';
  monogram?: string;
}

export interface ManifestDownloadAsset {
  name: string;
  url: string;
  sizeBytes?: number;
  sizeFormatted?: string;
  sha256?: string;
  checksumUrl?: string;
  architecture?: string;
  contentType?: string;
}

export interface ManifestDocumentationMap {
  overview?: string;
  installation?: string;
  userGuide?: string;
  features?: string;
  compatibility?: string;
  faq?: string;
  troubleshooting?: string;
  privacy?: string;
  security?: string;
  developerGuide?: string;
}

export interface ProductManifestV1 {
  schemaVersion: string;
  manifestVersion?: string;
  productId: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  developer?: string;
  developerHandle?: string;
  repository: string | null;
  website?: string | null;
  category: string;
  platform: string;
  license?: string | null;

  status?: ProductStatus;
  lifecycleStage: ManifestLifecycleStage;
  supportStatus?: ProductSupportStatus;
  visibility?: ManifestVisibility;
  featured?: boolean;
  sortOrder?: number;
  recentlyUpdated?: boolean;
  releaseChannel?: ManifestReleaseChannel;
  showInLatestUpdates?: boolean;
  badges?: string[];

  logo?: string | ManifestAssetReference | null;
  banner?: string | ManifestAssetReference | null;
  architectureDiagram?: string | ManifestAssetReference | null;
  theme?: string;
  accentColor?: string | null;
  screenshots?: Array<string | ManifestAssetReference>;
  gallery?: Array<string | ManifestAssetReference>;
  promotionalMedia?: Array<string | ManifestAssetReference>;

  featureGroups?: ProductFeatureGroup[];
  features?: string[];
  highlights?: string[];
  useCases?: string[];

  packageName?: string | null;
  version?: string | null;
  versionCode?: number | null;
  minAndroidVersion?: string | null;
  targetAndroidVersion?: string | null;
  architectures?: string[];
  supportedPlatforms?: string[];
  requirements?: string[];
  permissions?: string[];
  technologies?: string[];
  integrations?: Array<string | ProductIntegrationSpec>;

  releaseRepository?: string | null;
  latestReleaseTag?: string | null;
  latestReleaseUrl?: string | null;
  releaseDate?: string | null;
  releaseNotes?: string | null;
  downloadAssets?: ManifestDownloadAsset[];
  apkSize?: string | null;
  sha256?: string | null;
  checksumUrl?: string | null;
  signingCertificateFingerprint?: string | null;

  documentation?: ManifestDocumentationMap;
  faq?: ProductFaqItem[];
  troubleshooting?: ProductTroubleshootingItem[];
  changelog?: Array<{
    id?: string;
    version: string;
    date: string;
    summary?: string;
    releaseTag?: string;
    releaseCommit?: string;
    changes?: {
      Added?: string[];
      Changed?: string[];
      Fixed?: string[];
      Removed?: string[];
      Security?: string[];
    };
  }>;

  ecosystemRole?: string | null;
  relatedProductIds?: string[];
  roadmapNote?: string | null;
  compatibilityNotes?: string | null;

  lastUpdated?: string | null;
  maintainers?: string[];
  keywords?: string[];
}

export interface RegisteredProductSource {
  productId: string;
  name: string;
  slug: string;
  repository: string | null;
  defaultBranch?: string;
  manifestPath?: string;
  visibility: 'public' | 'private-local';
  syncEnabled: boolean;
  featured?: boolean;
  sortOrder?: number;
  expectedPackageName?: string | null;
  expectedSigningCertSha256?: string | null;
  notes?: string;
}

export interface ProductRegistryConfig {
  schemaVersion: string;
  hubRepository: string;
  allowedOwners: string[];
  products: RegisteredProductSource[];
}

export interface ManifestValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  normalized: NormalizedProductManifest | null;
}

export interface NormalizedProductManifest {
  schemaVersion: string;
  manifestVersion: string;
  productId: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  developer: string;
  developerHandle: string;
  repository: string | null;
  repositoryUrl: string | null;
  website: string | null;
  category: string;
  platform: string;
  license: string | null;

  status: ProductStatus;
  lifecycleStage: ProductLifecycleStage;
  rawLifecycleStage: ManifestLifecycleStage;
  supportStatus: ProductSupportStatus;
  visibility: ManifestVisibility;
  featured: boolean;
  sortOrder: number;
  recentlyUpdated: boolean;
  releaseChannel: ManifestReleaseChannel;
  showInLatestUpdates: boolean;
  badges: string[];

  logo: {
    sourceUrlOrPath: string | null;
    monogram: string;
    variant: 'square' | 'wide';
  };
  banner: {
    sourceUrlOrPath: string | null;
    alt: string;
  } | null;
  architectureDiagram: {
    sourceUrlOrPath: string | null;
    alt: string;
    caption?: string;
  } | null;
  accentColor: string | null;
  screenshots: Array<{
    id: string;
    sourceUrlOrPath: string;
    alt: string;
    caption?: string;
    aspectRatio?: '16:10' | '16:9' | '9:16' | '4:3' | '3:2';
  }>;
  promotionalMedia: ProductPromotionalMedia[];

  features: string[];
  featureGroups: ProductFeatureGroup[];
  highlights: string[];
  useCases: string[];

  packageName: string | null;
  version: string | null;
  versionCode: number | null;
  minAndroidVersion: string | null;
  targetAndroidVersion: string | null;
  architectures: string[];
  supportedPlatforms: string[];
  requirements: string[];
  permissions: string[];
  technologies: string[];
  integrations: ProductIntegrationSpec[];

  releaseRepository: string | null;
  latestReleaseTag: string | null;
  latestReleaseUrl: string | null;
  releaseDate: string | null;
  releaseNotes: string | null;
  downloadUrl: string | null;
  apkSize: string | null;
  sha256: string | null;
  checksumUrl: string | null;
  signingCertificateFingerprint: string | null;

  documentationPaths: ManifestDocumentationMap;
  faq: ProductFaqItem[];
  troubleshooting: ProductTroubleshootingItem[];
  changelog: ChangelogEntry[];

  ecosystemRole: string | null;
  relatedProductIds: string[];
  roadmapNote: string | null;
  compatibilityNotes: string | null;

  lastUpdated: string | null;
  maintainers: string[];
  keywords: string[];
}

export interface ProductSyncRecord {
  productId: string;
  productName: string;
  sourceRepository: string | null;
  sourceCommitSha: string | null;
  manifestSource: 'remote-manifest' | 'repo-derived' | 'baseline-manual';
  migrationStatus: 'synced' | 'pending-manifest' | 'pending-repository';
  syncOutcome: 'updated' | 'unchanged' | 'failed-preserved-baseline' | 'skipped-private';
  importedAssetsCount: number;
  importedDocsCount: number;
  releaseVersion: string | null;
  releaseVersionCode: number | null;
  validationErrors: string[];
  validationWarnings: string[];
  lastSyncedAt: string;
}

export interface HubSyncStatusReport {
  schemaVersion: string;
  lastAttemptedSyncAt: string;
  lastSuccessfulSyncAt: string | null;
  eventType: string;
  triggerRepository: string | null;
  triggerCommitSha: string | null;
  overallStatus: 'success' | 'partial' | 'failed';
  changedFiles: string[];
  totals: {
    totalProducts: number;
    syncedProducts: number;
    pendingMigration: number;
    failedProducts: number;
    importedAssets: number;
    importedDocs: number;
  };
  products: ProductSyncRecord[];
  errors: string[];
}

export interface GeneratedCatalogBundle {
  generatedAt: string;
  products: import('./hub').Product[];
  documentationByProduct: ProductDocumentation[];
  changelogEntries: ChangelogEntry[];
  updatePosts: UpdatePost[];
  syncStatus: HubSyncStatusReport;
}
