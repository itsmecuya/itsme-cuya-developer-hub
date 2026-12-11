import type {
  ChangelogEntry,
  ProductFeatureGroup,
  ProductIntegrationSpec,
  ProductLifecycleStage,
  ProductStatus,
  ProductSupportStatus,
} from '../types/hub';
import type {
  ManifestAssetReference,
  ManifestLifecycleStage,
  ManifestValidationResult,
  NormalizedProductManifest,
  ProductRegistryConfig,
  RegisteredProductSource,
} from '../types/manifest';
import {
  isAllowedReleaseHostUrl,
  isValidGitHubRepoSlug,
  isValidHttpsUrl,
  isValidSha256Hex,
} from './catalog';

const SUPPORTED_SCHEMA_MAJOR = 1;
const VALID_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VALID_HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;
const ALLOWED_IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg', '.avif']);

const VALID_LIFECYCLE_STAGES = new Set<ManifestLifecycleStage>([
  'development',
  'alpha',
  'beta',
  'stable',
  'deprecated',
  'discontinued',
]);

const VALID_SUPPORT_STATUSES = new Set<ProductSupportStatus>([
  'active',
  'maintenance',
  'limited',
  'internal-only',
  'end-of-support',
]);

const PRIVATE_OR_LOCAL_HOST_REGEX =
  /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|0\.0\.0\.0|\[::1?\])/i;

const ALLOWED_ASSET_EXTERNAL_HOSTS = new Set([
  'raw.githubusercontent.com',
  'github.com',
  'objects.githubusercontent.com',
  'release-assets.githubusercontent.com',
  'itsme-cuya-hub.vercel.app',
]);

export function isSafeRelativeRepoPath(rawPath: string | null | undefined): boolean {
  if (!rawPath || typeof rawPath !== 'string') return false;
  const trimmed = rawPath.trim();
  if (!trimmed || trimmed.length > 260) return false;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) return false;
  if (trimmed.startsWith('/') || trimmed.startsWith('\\')) return false;
  if (trimmed.includes('\\') || trimmed.includes('\0')) return false;
  let decoded = trimmed;
  try {
    decoded = decodeURIComponent(trimmed);
  } catch {
    return false;
  }
  const segments = decoded.split('/');
  if (segments.some((seg) => !seg || seg === '.' || seg === '..' || seg.includes('..'))) {
    return false;
  }
  return true;
}

export function isAllowedPublicHttpsUrl(rawUrl: string | null | undefined): boolean {
  if (!isValidHttpsUrl(rawUrl)) return false;
  try {
    const parsed = new URL(rawUrl!.trim());
    if (PRIVATE_OR_LOCAL_HOST_REGEX.test(parsed.hostname)) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function isValidAssetReference(
  ref: string | null | undefined
): { valid: boolean; reason?: string } {
  if (!ref || typeof ref !== 'string' || !ref.trim()) {
    return { valid: false, reason: 'Asset reference must be a non-empty string.' };
  }
  const trimmed = ref.trim();

  if (trimmed.startsWith('/assets/')) {
    if (!isSafeRelativeRepoPath(trimmed.slice(1))) {
      return { valid: false, reason: `Unsafe local asset path "${trimmed}".` };
    }
    const lowerLocal = trimmed.split('?')[0].toLowerCase();
    const hasAllowedExt = Array.from(ALLOWED_IMAGE_EXTENSIONS).some((ext) =>
      lowerLocal.endsWith(ext)
    );
    return hasAllowedExt
      ? { valid: true }
      : { valid: false, reason: `Unsupported image extension in "${trimmed}".` };
  }

  if (/^https?:\/\//i.test(trimmed)) {
    if (!isAllowedPublicHttpsUrl(trimmed)) {
      return { valid: false, reason: `Asset URL "${trimmed}" must use public HTTPS.` };
    }
    try {
      const parsed = new URL(trimmed);
      if (!ALLOWED_ASSET_EXTERNAL_HOSTS.has(parsed.hostname.toLowerCase())) {
        return {
          valid: false,
          reason: `External asset host "${parsed.hostname}" is not in the approved GitHub/Hub asset allowlist.`,
        };
      }
      const lowerPath = parsed.pathname.toLowerCase();
      const hasAllowedExt = Array.from(ALLOWED_IMAGE_EXTENSIONS).some((ext) =>
        lowerPath.endsWith(ext)
      );
      return hasAllowedExt
        ? { valid: true }
        : { valid: false, reason: `Unsupported image extension in URL "${trimmed}".` };
    } catch {
      return { valid: false, reason: `Malformed URL "${trimmed}".` };
    }
  }

  if (!isSafeRelativeRepoPath(trimmed)) {
    return { valid: false, reason: `Unsafe relative asset path "${trimmed}".` };
  }
  const lower = trimmed.toLowerCase();
  const hasAllowedExt = Array.from(ALLOWED_IMAGE_EXTENSIONS).some((ext) => lower.endsWith(ext));
  return hasAllowedExt
    ? { valid: true }
    : { valid: false, reason: `Unsupported image extension in "${trimmed}".` };
}

export function validateRegisteredRepository(
  repository: string | null | undefined,
  registry: ProductRegistryConfig
): { allowed: boolean; entry?: RegisteredProductSource; reason?: string } {
  if (!repository || !isValidGitHubRepoSlug(repository)) {
    return { allowed: false, reason: `Invalid repository slug "${String(repository ?? '')}".` };
  }
  const normalized = repository.trim().toLowerCase();
  const [owner] = normalized.split('/');
  const allowedOwners = new Set(registry.allowedOwners.map((o) => o.toLowerCase()));
  if (!allowedOwners.has(owner)) {
    return {
      allowed: false,
      reason: `Repository owner "${owner}" is not in allowedOwners (${registry.allowedOwners.join(', ')}).`,
    };
  }
  const matched = registry.products.find(
    (p) => p.repository && p.repository.trim().toLowerCase() === normalized
  );
  if (!matched) {
    return {
      allowed: false,
      reason: `Repository "${repository}" is not registered in registry/products.json.`,
    };
  }
  return { allowed: true, entry: matched };
}

function mapManifestLifecycleToProductLifecycle(stage: ManifestLifecycleStage): ProductLifecycleStage {
  switch (stage) {
    case 'discontinued':
      return 'archived';
    case 'alpha':
      return 'testing';
    default:
      return stage;
  }
}

function normalizeStringArray(val: unknown, maxItems = 50): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    .map((item) => item.trim())
    .slice(0, maxItems);
}

function extractAssetSource(
  input: unknown
): { source: string | null; alt?: string; caption?: string; variant?: 'square' | 'wide'; monogram?: string; aspectRatio?: '16:10' | '16:9' | '9:16' | '4:3' | '3:2'; id?: string } {
  if (!input) return { source: null };
  if (typeof input === 'string') {
    return { source: input.trim() || null };
  }
  if (typeof input === 'object') {
    const obj = input as ManifestAssetReference & { assetUrl?: string | null; src?: string | null };
    const source =
      (typeof obj.path === 'string' && obj.path.trim()) ||
      (typeof obj.url === 'string' && obj.url.trim()) ||
      (typeof obj.assetUrl === 'string' && obj.assetUrl.trim()) ||
      (typeof obj.src === 'string' && obj.src.trim()) ||
      null;
    return {
      source,
      alt: typeof obj.alt === 'string' ? obj.alt.trim() : undefined,
      caption: typeof obj.caption === 'string' ? obj.caption.trim() : undefined,
      variant: obj.variant === 'wide' ? 'wide' : obj.variant === 'square' ? 'square' : undefined,
      monogram: typeof obj.monogram === 'string' ? obj.monogram.trim() : undefined,
      aspectRatio: obj.aspectRatio,
      id: typeof obj.id === 'string' ? obj.id.trim() : undefined,
    };
  }
  return { source: null };
}

function buildMonogram(name: string, explicit?: string): string {
  if (explicit && explicit.trim()) {
    return explicit.trim().toUpperCase().slice(0, 3);
  }
  const words = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase() || 'PR';
}

export function validateAndNormalizeManifest(
  raw: unknown,
  options?: {
    expectedRepo?: string | null;
    allowLegacyFormat?: boolean;
  }
): ManifestValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const allowLegacy = options?.allowLegacyFormat ?? true;

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      valid: false,
      errors: ['Manifest must be a valid JSON object.'],
      warnings: [],
      normalized: null,
    };
  }

  const m = raw as Record<string, unknown>;
  const isLegacyCuyaxStyle =
    allowLegacy && typeof m.schemaVersion !== 'string' && typeof m.id === 'string';

  const schemaVersion =
    typeof m.schemaVersion === 'string' && m.schemaVersion.trim()
      ? m.schemaVersion.trim()
      : isLegacyCuyaxStyle
        ? '1.0.0'
        : '';

  if (!schemaVersion) {
    errors.push('Missing required field: schemaVersion (expected e.g. "1.0.0").');
  } else {
    const verMatch = schemaVersion.match(/^(\d+)\.(\d+)\.(\d+)$/);
    if (!verMatch) {
      errors.push(`Invalid schemaVersion "${schemaVersion}": expected semantic version "1.x.y".`);
    } else if (Number.parseInt(verMatch[1], 10) !== SUPPORTED_SCHEMA_MAJOR) {
      errors.push(
        `Unsupported schemaVersion "${schemaVersion}": only major version ${SUPPORTED_SCHEMA_MAJOR}.x is supported.`
      );
    }
  }

  const rawProductId =
    typeof m.productId === 'string'
      ? m.productId
      : isLegacyCuyaxStyle && typeof m.id === 'string'
        ? m.id
        : '';
  const productId = rawProductId.trim().toLowerCase();
  if (!productId || !VALID_SLUG_REGEX.test(productId)) {
    errors.push(
      `Invalid or missing productId "${rawProductId}": must be lowercase alphanumeric kebab-case.`
    );
  }

  const rawName =
    typeof m.shortName === 'string' && isLegacyCuyaxStyle && m.shortName.trim()
      ? m.shortName
      : typeof m.name === 'string'
        ? m.name
        : '';
  const name = rawName.trim();
  if (!name || name.length < 2) {
    errors.push('Missing or invalid required field: name.');
  }

  const rawSlug = typeof m.slug === 'string' ? m.slug : productId;
  const slug = rawSlug.trim().toLowerCase();
  if (!slug || !VALID_SLUG_REGEX.test(slug)) {
    errors.push(`Invalid or missing slug "${rawSlug}": must be lowercase kebab-case.`);
  }

  const tagline = typeof m.tagline === 'string' ? m.tagline.trim() : '';
  if (!tagline || tagline.length < 8) {
    errors.push('Missing or invalid required field: tagline (min 8 characters).');
  }

  const description = typeof m.description === 'string' ? m.description.trim() : '';
  if (!description || description.length < 20) {
    errors.push('Missing or invalid required field: description (min 20 characters).');
  }

  const category = typeof m.category === 'string' ? m.category.trim() : '';
  if (!category) {
    errors.push('Missing required field: category.');
  }

  const platform = typeof m.platform === 'string' ? m.platform.trim() : '';
  if (!platform) {
    errors.push('Missing required field: platform.');
  }

  const legacyLinks = (m.links && typeof m.links === 'object' ? m.links : {}) as Record<
    string,
    unknown
  >;
  const legacyReleaseCandidate = (
    m.releaseCandidate && typeof m.releaseCandidate === 'object' ? m.releaseCandidate : {}
  ) as Record<string, unknown>;
  const legacyAuthor = (m.author && typeof m.author === 'object' ? m.author : {}) as Record<
    string,
    unknown
  >;

  const repositoryRaw =
    typeof m.repository === 'string'
      ? m.repository.trim()
      : typeof m.githubRepo === 'string'
        ? m.githubRepo.trim()
        : typeof legacyReleaseCandidate.githubRepo === 'string'
          ? legacyReleaseCandidate.githubRepo.trim()
          : options?.expectedRepo ?? null;

  if (repositoryRaw !== null) {
    if (!isValidGitHubRepoSlug(repositoryRaw)) {
      errors.push(`Invalid repository slug "${repositoryRaw}": expected "owner/repo".`);
    } else if (
      options?.expectedRepo &&
      repositoryRaw.toLowerCase() !== options.expectedRepo.trim().toLowerCase()
    ) {
      errors.push(
        `Manifest repository "${repositoryRaw}" does not match registered repository "${options.expectedRepo}".`
      );
    }
  }

  const releaseRepositoryRaw =
    typeof m.releaseRepository === 'string' && m.releaseRepository.trim()
      ? m.releaseRepository.trim()
      : repositoryRaw;
  if (releaseRepositoryRaw !== null && !isValidGitHubRepoSlug(releaseRepositoryRaw)) {
    errors.push(`Invalid releaseRepository "${releaseRepositoryRaw}".`);
  }

  const developer =
    (typeof m.developer === 'string' && m.developer.trim()) ||
    (typeof legacyAuthor.name === 'string' && legacyAuthor.name.trim()) ||
    'Surya Alfarizky';
  const developerHandle =
    (typeof m.developerHandle === 'string' && m.developerHandle.trim()) ||
    (typeof legacyAuthor.handle === 'string' && legacyAuthor.handle.trim()) ||
    '@itsme.cuya';

  const websiteRaw =
    typeof m.website === 'string' && m.website.trim() ? m.website.trim() : null;
  if (websiteRaw && !isAllowedPublicHttpsUrl(websiteRaw)) {
    errors.push(`Invalid website URL "${websiteRaw}": must be a public HTTPS URL.`);
  }

  const rawStageInput =
    typeof m.lifecycleStage === 'string' ? m.lifecycleStage.trim().toLowerCase() : '';
  if (!rawStageInput || !VALID_LIFECYCLE_STAGES.has(rawStageInput as ManifestLifecycleStage)) {
    errors.push(
      `Invalid or missing lifecycleStage "${String(m.lifecycleStage ?? '')}". Allowed: ${Array.from(VALID_LIFECYCLE_STAGES).join(', ')}.`
    );
  }
  const rawLifecycleStage = (
    VALID_LIFECYCLE_STAGES.has(rawStageInput as ManifestLifecycleStage)
      ? rawStageInput
      : 'development'
  ) as ManifestLifecycleStage;
  const lifecycleStage = mapManifestLifecycleToProductLifecycle(rawLifecycleStage);

  let status: ProductStatus;
  if (m.status === 'released' || m.status === 'in_development') {
    status = m.status;
  } else if (
    rawLifecycleStage === 'stable' ||
    rawLifecycleStage === 'deprecated' ||
    rawLifecycleStage === 'discontinued'
  ) {
    status = 'released';
  } else {
    status = 'in_development';
  }

  if (rawLifecycleStage === 'development' && status === 'released') {
    warnings.push(
      'lifecycleStage is "development" while status is "released"; lifecycle stage and release availability should stay consistent.'
    );
  }

  const supportStatus: ProductSupportStatus =
    typeof m.supportStatus === 'string' &&
    VALID_SUPPORT_STATUSES.has(m.supportStatus as ProductSupportStatus)
      ? (m.supportStatus as ProductSupportStatus)
      : status === 'released'
        ? rawLifecycleStage === 'deprecated' || rawLifecycleStage === 'discontinued'
          ? 'maintenance'
          : 'active'
        : 'internal-only';

  const visibility =
    m.visibility === 'unlisted' || m.visibility === 'internal' || m.visibility === 'public'
      ? m.visibility
      : 'public';

  const featured = typeof m.featured === 'boolean' ? m.featured : false;
  const sortOrder =
    typeof m.sortOrder === 'number' && Number.isFinite(m.sortOrder)
      ? Math.max(0, Math.min(10000, Math.round(m.sortOrder)))
      : 100;
  const recentlyUpdated =
    typeof m.recentlyUpdated === 'boolean' ? m.recentlyUpdated : status === 'released';
  const releaseChannel =
    m.releaseChannel === 'beta' ||
    m.releaseChannel === 'alpha' ||
    m.releaseChannel === 'canary' ||
    m.releaseChannel === 'internal' ||
    m.releaseChannel === 'stable'
      ? m.releaseChannel
      : status === 'released'
        ? 'stable'
        : 'internal';
  const showInLatestUpdates =
    typeof m.showInLatestUpdates === 'boolean' ? m.showInLatestUpdates : true;

  const legacyBrand = (m.brand && typeof m.brand === 'object' ? m.brand : {}) as Record<
    string,
    unknown
  >;
  const logoInput = m.logo ?? legacyBrand.logo ?? null;
  const logoExtracted = extractAssetSource(logoInput);
  if (logoExtracted.source) {
    const check = isValidAssetReference(logoExtracted.source);
    if (!check.valid) {
      errors.push(`Invalid logo asset: ${check.reason}`);
    }
  }

  const bannerExtracted = extractAssetSource(m.banner);
  if (bannerExtracted.source) {
    const check = isValidAssetReference(bannerExtracted.source);
    if (!check.valid) {
      errors.push(`Invalid banner asset: ${check.reason}`);
    }
  }

  const archDiagramExtracted = extractAssetSource(m.architectureDiagram);
  if (archDiagramExtracted.source) {
    const check = isValidAssetReference(archDiagramExtracted.source);
    if (!check.valid) {
      errors.push(`Invalid architectureDiagram asset: ${check.reason}`);
    }
  }

  const accentColorRaw =
    typeof m.accentColor === 'string' && m.accentColor.trim()
      ? m.accentColor.trim()
      : Array.isArray(legacyBrand.palette) && typeof legacyBrand.palette[2] === 'string'
        ? legacyBrand.palette[2].trim()
        : null;
  if (accentColorRaw && !VALID_HEX_COLOR_REGEX.test(accentColorRaw)) {
    errors.push(`Invalid accentColor "${accentColorRaw}": expected 6-digit hex color like #8B5CF6.`);
  }

  const rawShots = Array.isArray(m.screenshots)
    ? m.screenshots
    : Array.isArray(m.gallery)
      ? m.gallery
      : [];
  const screenshots: NormalizedProductManifest['screenshots'] = [];
  rawShots.slice(0, 20).forEach((shot, idx) => {
    const parsedShot = extractAssetSource(shot);
    if (!parsedShot.source) {
      errors.push(`Screenshot at index ${idx} is missing a valid path or url.`);
      return;
    }
    const check = isValidAssetReference(parsedShot.source);
    if (!check.valid) {
      errors.push(`Screenshot "${parsedShot.id ?? idx}": ${check.reason}`);
      return;
    }
    screenshots.push({
      id: parsedShot.id || `${slug}-shot-${idx + 1}`,
      sourceUrlOrPath: parsedShot.source,
      alt: parsedShot.alt || `${name} screenshot ${idx + 1}`,
      caption: parsedShot.caption,
      aspectRatio: parsedShot.aspectRatio,
    });
  });

  const features = normalizeStringArray(m.features, 40);
  const featureGroups: ProductFeatureGroup[] = [];
  if (Array.isArray(m.featureGroups)) {
    for (const grp of m.featureGroups) {
      if (!grp || typeof grp !== 'object') continue;
      const g = grp as Record<string, unknown>;
      if (typeof g.title === 'string' && g.title.trim()) {
        const items = normalizeStringArray(g.items, 30);
        if (items.length > 0) {
          featureGroups.push({
            title: g.title.trim(),
            description: typeof g.description === 'string' ? g.description.trim() : undefined,
            items,
          });
        }
      }
    }
  }

  const mergedFeatures =
    features.length > 0
      ? features
      : featureGroups.flatMap((g) => g.items).slice(0, 20);

  const architectures = normalizeStringArray(m.architectures, 12);
  if (
    architectures.length === 0 &&
    typeof m.architecture === 'string' &&
    m.architecture.trim()
  ) {
    architectures.push(
      ...m.architecture
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    );
  }

  const supportedPlatforms = normalizeStringArray(m.supportedPlatforms, 40);
  if (supportedPlatforms.length === 0 && Array.isArray(m.platforms)) {
    supportedPlatforms.push(...normalizeStringArray(m.platforms, 40));
  }

  const integrations: ProductIntegrationSpec[] = [];
  if (Array.isArray(m.integrations)) {
    for (const item of m.integrations) {
      if (typeof item === 'string' && item.trim()) {
        integrations.push({ name: item.trim(), status: 'active' });
      } else if (item && typeof item === 'object') {
        const obj = item as Record<string, unknown>;
        if (typeof obj.name === 'string' && obj.name.trim()) {
          integrations.push({
            name: obj.name.trim(),
            role: typeof obj.role === 'string' ? obj.role.trim() : undefined,
            status:
              obj.status === 'active' ||
              obj.status === 'partial' ||
              obj.status === 'maintenance' ||
              obj.status === 'planned'
                ? obj.status
                : 'active',
            note: typeof obj.note === 'string' ? obj.note.trim() : undefined,
          });
        }
      }
    }
  } else if (
    m.platformNotes &&
    typeof m.platformNotes === 'object' &&
    Array.isArray((m.platformNotes as Record<string, unknown>).maintenance)
  ) {
    const maint = (m.platformNotes as Record<string, unknown>).maintenance as Array<
      Record<string, unknown>
    >;
    for (const entry of maint) {
      if (typeof entry.platform === 'string') {
        integrations.push({
          name: entry.platform,
          status: entry.status === 'partial' ? 'partial' : 'maintenance',
          note: typeof entry.note === 'string' ? entry.note : undefined,
        });
      }
    }
  }

  const version =
    typeof m.version === 'string' && m.version.trim()
      ? m.version.trim().replace(/^v/i, '')
      : null;

  let versionCode: number | null = null;
  if (m.versionCode !== undefined && m.versionCode !== null) {
    if (
      typeof m.versionCode !== 'number' ||
      !Number.isSafeInteger(m.versionCode) ||
      m.versionCode <= 0
    ) {
      errors.push('versionCode must be a positive integer when specified.');
    } else {
      versionCode = m.versionCode;
    }
  }

  const downloadAssets = Array.isArray(m.downloadAssets)
    ? (m.downloadAssets as Array<Record<string, unknown>>)
    : [];
  const primaryDownloadAsset = downloadAssets[0];

  const rawDownloadUrl =
    (primaryDownloadAsset && typeof primaryDownloadAsset.url === 'string'
      ? primaryDownloadAsset.url.trim()
      : null) ||
    (typeof m.downloadUrl === 'string' && m.downloadUrl.trim() ? m.downloadUrl.trim() : null) ||
    (typeof legacyReleaseCandidate.downloadUrl === 'string' &&
    legacyReleaseCandidate.downloadUrl.trim()
      ? legacyReleaseCandidate.downloadUrl.trim()
      : null);

  if (status === 'in_development' && rawDownloadUrl) {
    errors.push(
      'In-development product cannot publish downloadUrl / downloadAssets. Keep status "in_development" free of download links.'
    );
  } else if (rawDownloadUrl && !isAllowedReleaseHostUrl(rawDownloadUrl)) {
    errors.push(
      `Invalid download URL "${rawDownloadUrl}": must use HTTPS on official GitHub release hosts.`
    );
  }

  const rawReleaseUrl =
    (typeof m.latestReleaseUrl === 'string' && m.latestReleaseUrl.trim()
      ? m.latestReleaseUrl.trim()
      : null) ||
    (typeof m.githubReleaseUrl === 'string' && m.githubReleaseUrl.trim()
      ? m.githubReleaseUrl.trim()
      : null) ||
    (typeof legacyLinks.releases === 'string' && legacyLinks.releases.trim()
      ? legacyLinks.releases.trim()
      : null);

  if (status === 'in_development' && rawReleaseUrl) {
    errors.push('In-development product cannot publish latestReleaseUrl / githubReleaseUrl.');
  } else if (rawReleaseUrl && !isValidHttpsUrl(rawReleaseUrl)) {
    errors.push(`Invalid latestReleaseUrl "${rawReleaseUrl}": must be HTTPS.`);
  }

  const rawSha =
    (primaryDownloadAsset && typeof primaryDownloadAsset.sha256 === 'string'
      ? primaryDownloadAsset.sha256.trim()
      : null) ||
    (typeof m.sha256 === 'string' && m.sha256.trim() ? m.sha256.trim() : null) ||
    (typeof m.sha256Checksum === 'string' && m.sha256Checksum.trim()
      ? m.sha256Checksum.trim()
      : null) ||
    (typeof legacyReleaseCandidate.sha256Checksum === 'string' &&
    legacyReleaseCandidate.sha256Checksum.trim()
      ? legacyReleaseCandidate.sha256Checksum.trim()
      : null);

  if (rawSha && !isValidSha256Hex(rawSha)) {
    errors.push(`Invalid sha256 "${rawSha}": expected 64-character hex digest.`);
  }

  const rawChecksumUrl =
    (primaryDownloadAsset && typeof primaryDownloadAsset.checksumUrl === 'string'
      ? primaryDownloadAsset.checksumUrl.trim()
      : null) ||
    (typeof m.checksumUrl === 'string' && m.checksumUrl.trim() ? m.checksumUrl.trim() : null) ||
    (typeof legacyReleaseCandidate.checksumUrl === 'string' &&
    legacyReleaseCandidate.checksumUrl.trim()
      ? legacyReleaseCandidate.checksumUrl.trim()
      : null);

  if (rawChecksumUrl && !isAllowedReleaseHostUrl(rawChecksumUrl)) {
    errors.push(`Invalid checksumUrl "${rawChecksumUrl}": must use official GitHub HTTPS host.`);
  }

  const rawCert =
    (typeof m.signingCertificateFingerprint === 'string' && m.signingCertificateFingerprint.trim()
      ? m.signingCertificateFingerprint.trim()
      : null) ||
    (typeof m.signingCertSha256 === 'string' && m.signingCertSha256.trim()
      ? m.signingCertSha256.trim()
      : null);

  if (rawCert && !isValidSha256Hex(rawCert.replace(/:/g, ''))) {
    errors.push(`Invalid signingCertificateFingerprint "${rawCert}": expected 64 hex characters.`);
  }

  const documentationPaths: Record<string, string> = {};
  if (m.documentation && typeof m.documentation === 'object' && !Array.isArray(m.documentation)) {
    for (const [key, val] of Object.entries(m.documentation as Record<string, unknown>)) {
      if (typeof val !== 'string' || !val.trim()) continue;
      if (!isSafeRelativeRepoPath(val.trim())) {
        errors.push(`Unsafe documentation path for "${key}": "${val}".`);
        continue;
      }
      if (!val.trim().toLowerCase().endsWith('.md')) {
        warnings.push(`Documentation path for "${key}" ("${val}") does not end with .md.`);
      }
      documentationPaths[key] = val.trim();
    }
  }

  const changelog: ChangelogEntry[] = [];
  if (Array.isArray(m.changelog)) {
    for (const item of m.changelog) {
      if (!item || typeof item !== 'object') continue;
      const c = item as Record<string, unknown>;
      if (typeof c.version === 'string' && c.version.trim()) {
        const ver = c.version.trim().replace(/^v/i, '');
        const changesObj = (c.changes && typeof c.changes === 'object' ? c.changes : {}) as Record<
          string,
          unknown
        >;
        changelog.push({
          id:
            typeof c.id === 'string' && c.id.trim()
              ? c.id.trim()
              : `${productId}-${ver}`,
          productId,
          version: ver,
          date: typeof c.date === 'string' ? c.date.trim() : '',
          summary: typeof c.summary === 'string' ? c.summary.trim() : undefined,
          releaseTag: typeof c.releaseTag === 'string' ? c.releaseTag.trim() : undefined,
          releaseCommit: typeof c.releaseCommit === 'string' ? c.releaseCommit.trim() : undefined,
          changes: {
            Added: normalizeStringArray(changesObj.Added, 20),
            Changed: normalizeStringArray(changesObj.Changed, 20),
            Fixed: normalizeStringArray(changesObj.Fixed, 20),
            Removed: normalizeStringArray(changesObj.Removed, 20),
            Security: normalizeStringArray(changesObj.Security, 20),
          },
        });
      }
    }
  }

  if (errors.length > 0) {
    return {
      valid: false,
      errors,
      warnings,
      normalized: null,
    };
  }

  const repositoryUrl = repositoryRaw ? `https://github.com/${repositoryRaw}` : null;
  const packageName =
    (typeof m.packageName === 'string' && m.packageName.trim()) ||
    (typeof m.appId === 'string' && m.appId.trim()) ||
    null;

  const normalized: NormalizedProductManifest = {
    schemaVersion,
    manifestVersion:
      typeof m.manifestVersion === 'string' && m.manifestVersion.trim()
        ? m.manifestVersion.trim()
        : schemaVersion,
    productId,
    name,
    slug,
    tagline,
    description,
    developer,
    developerHandle,
    repository: repositoryRaw,
    repositoryUrl,
    website: websiteRaw,
    category,
    platform,
    license: typeof m.license === 'string' && m.license.trim() ? m.license.trim() : null,

    status,
    lifecycleStage,
    rawLifecycleStage,
    supportStatus,
    visibility,
    featured,
    sortOrder,
    recentlyUpdated,
    releaseChannel,
    showInLatestUpdates,
    badges: normalizeStringArray(m.badges, 8),

    logo: {
      sourceUrlOrPath: logoExtracted.source,
      monogram: buildMonogram(name, logoExtracted.monogram),
      variant: logoExtracted.variant ?? 'square',
    },
    banner: bannerExtracted.source
      ? {
          sourceUrlOrPath: bannerExtracted.source,
          alt: bannerExtracted.alt || `${name} official banner`,
        }
      : null,
    architectureDiagram: archDiagramExtracted.source
      ? {
          sourceUrlOrPath: archDiagramExtracted.source,
          alt: archDiagramExtracted.alt || `${name} architecture diagram`,
          caption: archDiagramExtracted.caption,
        }
      : null,
    accentColor: accentColorRaw,
    screenshots,
    promotionalMedia: [],

    features: mergedFeatures,
    featureGroups,
    highlights: normalizeStringArray(m.highlights, 20),
    useCases: normalizeStringArray(m.useCases, 20),

    packageName,
    version: status === 'released' ? version : null,
    versionCode: status === 'released' ? versionCode : null,
    minAndroidVersion:
      typeof m.minAndroidVersion === 'string' && m.minAndroidVersion.trim()
        ? m.minAndroidVersion.trim()
        : null,
    targetAndroidVersion:
      typeof m.targetAndroidVersion === 'string' && m.targetAndroidVersion.trim()
        ? m.targetAndroidVersion.trim()
        : null,
    architectures,
    supportedPlatforms,
    requirements: normalizeStringArray(m.requirements, 20),
    permissions: normalizeStringArray(m.permissions, 30),
    technologies: normalizeStringArray(m.technologies, 25),
    integrations,

    releaseRepository: releaseRepositoryRaw,
    latestReleaseTag:
      status === 'released'
        ? (typeof m.latestReleaseTag === 'string' && m.latestReleaseTag.trim()) ||
          (version ? `v${version}` : null)
        : null,
    latestReleaseUrl: status === 'released' ? rawReleaseUrl : null,
    releaseDate:
      status === 'released'
        ? (typeof m.releaseDate === 'string' && m.releaseDate.trim()) ||
          (typeof legacyReleaseCandidate.releaseDate === 'string' &&
          legacyReleaseCandidate.releaseDate.trim()) ||
          null
        : null,
    releaseNotes:
      status === 'released' && typeof m.releaseNotes === 'string' && m.releaseNotes.trim()
        ? m.releaseNotes.trim()
        : null,
    downloadUrl: status === 'released' ? rawDownloadUrl : null,
    apkSize:
      status === 'released'
        ? (typeof m.apkSize === 'string' && m.apkSize.trim()) ||
          (typeof legacyReleaseCandidate.apkSize === 'string' &&
          legacyReleaseCandidate.apkSize.trim()) ||
          null
        : null,
    sha256: status === 'released' && rawSha ? rawSha.toLowerCase() : null,
    checksumUrl: status === 'released' ? rawChecksumUrl : null,
    signingCertificateFingerprint: rawCert ? rawCert.replace(/:/g, '').toUpperCase() : null,

    documentationPaths,
    faq: Array.isArray(m.faq)
      ? m.faq
          .filter(
            (item): item is { question: string; answer: string } =>
              Boolean(item && typeof item === 'object' && typeof item.question === 'string' && typeof item.answer === 'string')
          )
          .map((item) => ({ question: item.question.trim(), answer: item.answer.trim() }))
      : [],
    troubleshooting: Array.isArray(m.troubleshooting)
      ? m.troubleshooting
          .filter(
            (item): item is { issue: string; cause?: string; resolution: string[] } =>
              Boolean(item && typeof item === 'object' && typeof item.issue === 'string' && Array.isArray(item.resolution))
          )
          .map((item) => ({
            issue: item.issue.trim(),
            cause: typeof item.cause === 'string' ? item.cause.trim() : undefined,
            resolution: normalizeStringArray(item.resolution, 10),
          }))
      : [],
    changelog,

    ecosystemRole:
      typeof m.ecosystemRole === 'string' && m.ecosystemRole.trim()
        ? m.ecosystemRole.trim()
        : null,
    relatedProductIds: normalizeStringArray(m.relatedProductIds, 10),
    roadmapNote:
      typeof m.roadmapNote === 'string' && m.roadmapNote.trim() ? m.roadmapNote.trim() : null,
    compatibilityNotes:
      typeof m.compatibilityNotes === 'string' && m.compatibilityNotes.trim()
        ? m.compatibilityNotes.trim()
        : null,

    lastUpdated:
      typeof m.lastUpdated === 'string' && m.lastUpdated.trim()
        ? m.lastUpdated.trim()
        : typeof m.updatedAt === 'string' && m.updatedAt.trim()
          ? m.updatedAt.trim()
          : null,
    maintainers: normalizeStringArray(m.maintainers, 10),
    keywords: normalizeStringArray(m.keywords, 25),
  };

  return {
    valid: true,
    errors: [],
    warnings,
    normalized,
  };
}

export function validateManifestCollection(manifests: NormalizedProductManifest[]): string[] {
  const issues: string[] = [];
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const seenRepos = new Set<string>();

  for (const manifest of manifests) {
    if (seenIds.has(manifest.productId)) {
      issues.push(`Duplicate productId across manifests: "${manifest.productId}".`);
    }
    seenIds.add(manifest.productId);

    if (seenSlugs.has(manifest.slug)) {
      issues.push(`Duplicate slug across manifests: "${manifest.slug}".`);
    }
    seenSlugs.add(manifest.slug);

    if (manifest.repository) {
      const key = manifest.repository.toLowerCase();
      if (seenRepos.has(key)) {
        issues.push(`Duplicate repository across manifests: "${manifest.repository}".`);
      }
      seenRepos.add(key);
    }
  }

  return issues;
}
