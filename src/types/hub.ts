export type ProductStatus = 'released' | 'in_development';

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

export interface ProductReleaseSyncState {
  source: 'baseline' | 'github-live' | 'github-cache';
  syncedAt: string | null;
  stale?: boolean;
  rateLimited?: boolean;
  errorMessage?: string | null;
}

export interface ProductVersionHistoryItem {
  version: string;
  versionCode?: number;
  releaseDate: string;
  summary: string;
  architecture?: string;
  apkSize?: string;
  downloadUrl?: string | null;
  githubReleaseUrl?: string | null;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  platform: string;
  category: string;
  featured?: boolean;
  recentlyUpdated?: boolean;
  /** Public GitHub repository slug (`owner/repo`) used for live Release API sync on released products. */
  githubRepo?: string | null;
  logo: ProductLogoSlot;
  banner?: ProductBannerAsset | null;
  architectureDiagram?: ProductArchitectureAsset | null;
  features: string[];
  screenshots: ProductScreenshot[];
  /** Latest version string (e.g. "1.0.0"). Keep null until an official release tag exists. */
  version: string | null;
  versionCode: number | null;
  apkSize: string | null;
  architecture: string | null;
  minAndroidVersion: string | null;
  packageName: string | null;
  sha256Checksum: string | null;
  checksumUrl?: string | null;
  updatedAt: string | null;
  releaseDate: string | null;
  releaseNotes: string | null;
  repositoryUrl: string | null;
  /** Official direct APK download URL (HTTPS). Must remain null while status is 'in_development'. */
  downloadUrl: string | null;
  githubReleaseUrl: string | null;
  documentationSlug: string;
  versionHistory: ProductVersionHistoryItem[];
  releaseSync?: ProductReleaseSyncState;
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

export interface DocSection {
  key: DocSectionKey;
  title: string;
  summary: string;
  content: string[];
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
  sections: DocSection[];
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
