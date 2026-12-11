export type ProductStatus = 'released' | 'in_development';

export type ProductLifecycleStage =
  | 'planning'
  | 'development'
  | 'testing'
  | 'beta'
  | 'stable'
  | 'deprecated'
  | 'archived';

export type ProductSupportStatus =
  | 'active'
  | 'maintenance'
  | 'limited'
  | 'internal-only'
  | 'end-of-support';

export interface ProductLogoSlot {
  /** Official logo URL (relative /assets/... or verified https://raw.githubusercontent.com/...). Null displays an editorial monogram slot. */
  assetUrl: string | null;
  /** Short 2-3 character fallback monogram rendered inside the asset slot frame. */
  monogram: string;
  /** Expected file path hint shown in docs for content maintainers. */
  recommendedPath: string;
  /** Aspect proportion hint: 'square' fits icon marks (1:1); 'wide' fits horizontal wordmark SVGs. */
  variant?: 'square' | 'wide';
}

export interface ProductScreenshot {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  aspectRatio?: '16:10' | '16:9' | '9:16' | '4:3' | '3:2';
}

export interface ProductBannerAsset {
  src: string;
  alt: string;
  aspectRatio?: string;
}

export interface ProductArchitectureAsset {
  src: string;
  alt: string;
  caption?: string;
}

export interface WorkflowRunSummary {
  repo: string;
  workflowName: string;
  status: string;
  conclusion: string | null;
  htmlUrl: string;
  updatedAt: string;
  branch: string | null;
}

export interface ProductReleaseSyncState {
  source: 'baseline' | 'github-live' | 'github-cache';
  syncedAt: string | null;
  stale?: boolean;
  rateLimited?: boolean;
  errorMessage?: string | null;
  attempts?: number;
  lastHttpStatus?: number | null;
}

export interface ProductVersionHistoryItem {
  version: string;
  tagName?: string;
  versionCode?: number;
  releaseDate: string;
  /** Verified ISO 8601 release publication timestamp from GitHub Releases (never manifest edit time). */
  publishedAt?: string | null;
  summary: string;
  architecture?: string;
  apkSize?: string;
  apkSizeBytes?: number;
  sha256Checksum?: string | null;
  checksumUrl?: string | null;
  downloadCount?: number | null;
  downloadUrl?: string | null;
  githubReleaseUrl?: string | null;
  releaseChannel?: 'stable' | 'prerelease' | 'draft';
}

export interface ExcludedReleaseTagInfo {
  repo: string;
  tagName: string;
  kind: 'draft' | 'prerelease';
  publishedAt: string | null;
  htmlUrl: string | null;
}

export interface ReleaseComparison {
  latestVersion: string;
  previousVersion: string;
  latestDate: string | null;
  previousDate: string | null;
  latestApkSizeBytes: number | null;
  previousApkSizeBytes: number | null;
  sizeDeltaBytes: number | null;
  versionCodeDelta: number | null;
}

export interface ReleaseChangeEvent {
  repo: string;
  productId: string;
  productName: string;
  previousTag: string | null;
  newTag: string;
  detectedAt: string;
}

export interface IncompleteReleaseNotice {
  productId: string;
  productName: string;
  version: string | null;
  missingFields: string[];
}

export interface ProductFeatureGroup {
  title: string;
  description?: string;
  items: string[];
}

export interface ProductPromotionalMedia {
  id: string;
  type: 'image' | 'banner' | 'diagram';
  src: string;
  alt: string;
  caption?: string;
}

export interface ProductFaqItem {
  question: string;
  answer: string;
}

export interface ProductTroubleshootingItem {
  issue: string;
  cause?: string;
  resolution: string[];
}

export interface ProductIntegrationSpec {
  name: string;
  role?: string;
  status?: 'active' | 'partial' | 'maintenance' | 'planned';
  note?: string;
}

export interface ProductSyncMetadata {
  manifestSource: 'remote-manifest' | 'repo-derived' | 'baseline-manual';
  manifestPath?: string | null;
  sourceCommitSha?: string | null;
  syncedAt?: string | null;
  migrationStatus: 'synced' | 'pending-manifest' | 'pending-repository';
  importedAssetsCount?: number;
  importedDocsCount?: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  lifecycleStage?: ProductLifecycleStage;
  visibility?: 'public' | 'unlisted' | 'internal';
  sortOrder?: number;
  badges?: string[];
  showInLatestUpdates?: boolean;
  platform: string;
  category: string;
  featured?: boolean;
  recentlyUpdated?: boolean;
  /** Public GitHub repository slug (`owner/repo`) used for live Release API sync on released products. */
  githubRepo?: string | null;
  website?: string | null;
  developer?: string | null;
  developerHandle?: string | null;
  license?: string | null;
  accentColor?: string | null;
  logo: ProductLogoSlot;
  banner?: ProductBannerAsset | null;
  architectureDiagram?: ProductArchitectureAsset | null;
  promotionalMedia?: ProductPromotionalMedia[];
  features: string[];
  featureGroups?: ProductFeatureGroup[];
  highlights?: string[];
  useCases?: string[];
  screenshots: ProductScreenshot[];
  /** Latest version string (e.g. "1.0.0"). Keep null until an official release tag exists. */
  version: string | null;
  versionCode: number | null;
  apkSize: string | null;
  architecture: string | null;
  architectures?: string[];
  minAndroidVersion: string | null;
  targetAndroidVersion?: string | null;
  packageName: string | null;
  sha256Checksum: string | null;
  checksumUrl?: string | null;
  signingCertificateFingerprint?: string | null;
  supportedPlatforms?: string[];
  requirements?: string[];
  permissions?: string[];
  technologies?: string[];
  integrations?: ProductIntegrationSpec[];
  faq?: ProductFaqItem[];
  troubleshooting?: ProductTroubleshootingItem[];
  updatedAt: string | null;
  releaseDate: string | null;
  /** Verified ISO 8601 release publication timestamp from GitHub Releases (never manifest edit time). */
  releasePublishedAt?: string | null;
  releaseNotes: string | null;
  repositoryUrl: string | null;
  /** Official direct APK download URL (HTTPS). Must remain null while status is 'in_development'. */
  downloadUrl: string | null;
  githubReleaseUrl: string | null;
  documentationSlug: string;
  supportStatus?: ProductSupportStatus;
  ecosystemRole?: string | null;
  relatedProductIds?: string[];
  roadmapNote?: string | null;
  compatibilityNotes?: string | null;
  keywords?: string[];
  versionHistory: ProductVersionHistoryItem[];
  releaseSync?: ProductReleaseSyncState;
  syncMetadata?: ProductSyncMetadata;
}

export type ChangelogCategory = 'Added' | 'Changed' | 'Fixed' | 'Removed' | 'Security';

export interface ChangelogChanges {
  Added?: string[];
  Changed?: string[];
  Fixed?: string[];
  Removed?: string[];
  Security?: string[];
}

export interface ChangelogEntry {
  id: string;
  productId: string;
  version: string;
  date: string;
  summary?: string;
  releaseTag?: string;
  releaseCommit?: string;
  changes: ChangelogChanges;
}

export type DocSectionKey =
  | 'getting-started'
  | 'installation'
  | 'setup-guide'
  | 'user-guide'
  | 'features'
  | 'faq'
  | 'troubleshooting'
  | 'release-notes';

export interface DocTableBlock {
  headers: string[];
  rows: string[][];
}

export interface DocSection {
  key: DocSectionKey;
  title: string;
  summary: string;
  content: string[];
  bullets?: string[];
  tables?: DocTableBlock[];
  sourceFile?: string;
  markdownContent?: string;
  isPendingProductDetails?: boolean;
  codeSnippet?: {
    label: string;
    code: string;
  };
}

export interface ProductDocumentation {
  productId: string;
  productName: string;
  lastReviewed: string | null;
  sourceCommitSha?: string | null;
  sections: DocSection[];
}

export type HubGuideCategoryKey =
  | 'getting-started'
  | 'installation-config'
  | 'developer-guide'
  | 'api-integration'
  | 'github-integration'
  | 'release-management'
  | 'migration-guide'
  | 'troubleshooting'
  | 'faq'
  | 'security-practices'
  | 'contribution-guide';

export interface HubGuideArticle {
  id: string;
  categoryKey: HubGuideCategoryKey;
  categoryLabel: string;
  title: string;
  summary: string;
  sourceDoc: string;
  versionLabel?: string;
  relatedArticleIds?: HubGuideCategoryKey[];
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    codeSnippet?: {
      label: string;
      code: string;
    };
  }[];
  relatedRoutes?: { label: string; to: string }[];
}

export type UpdateCategory =
  | 'Product Announcements'
  | 'Development Updates'
  | 'New Releases'
  | 'Maintenance Notices'
  | 'Important Information';

export interface UpdatePost {
  id: string;
  title: string;
  category: UpdateCategory;
  publishedAt: string | null;
  summary: string;
  body: string[];
  relatedProductId?: string;
  isBaselineNotice?: boolean;
}

export interface SocialLink {
  id: string;
  label: string;
  handleOrDisplay: string;
  url: string | null;
}

export interface DeveloperProfile {
  brandName: string;
  hubSubtitle: string;
  name: string;
  username: string;
  role: string;
  location: string | null;
  bio: string;
  interests: string[];
  techStack: {
    group: string;
    items: string[];
  }[];
  philosophy: {
    title: string;
    detail: string;
  }[];
  brandLogoSlot: {
    assetUrl: string | null;
    recommendedPath: string;
  };
  contactEmail: string | null;
  socialLinks: SocialLink[];
}
