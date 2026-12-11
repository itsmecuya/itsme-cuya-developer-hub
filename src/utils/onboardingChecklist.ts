import type { ChangelogEntry, Product, ProductDocumentation, ProductStatus } from '../types/hub';
import {
  isAllowedReleaseHostUrl,
  isValidGitHubRepoSlug,
  isValidHttpsUrl,
  isValidSha256Hex,
} from './catalog';

export interface OnboardingCheckResult {
  key: string;
  label: string;
  passed: boolean;
  detail: string;
  severity: 'required' | 'recommended';
}

export interface ProductOnboardingReport {
  productId: string;
  productName: string;
  status: ProductStatus;
  passedCount: number;
  totalCount: number;
  scorePercent: number;
  readyForPublicRelease: boolean;
  checks: OnboardingCheckResult[];
}

export interface OnboardingWizardStep {
  step: number;
  title: string;
  summary: string;
  verificationTarget: string;
}

export const ONBOARDING_WIZARD_STEPS: OnboardingWizardStep[] = [
  {
    step: 1,
    title: 'Create Public Repository under itsmecuya',
    summary:
      'Initialize the Android/software repository under GitHub owner itsmecuya with a clean README and signed APK release build pipeline.',
    verificationTarget: 'https://github.com/itsmecuya',
  },
  {
    step: 2,
    title: 'Copy Cross-Repo Workflow Template',
    summary:
      'Copy templates/github-workflows/notify-developer-hub.yml into .github/workflows/notify-developer-hub.yml and set PRODUCT_NAME.',
    verificationTarget: 'templates/github-workflows/notify-developer-hub.yml',
  },
  {
    step: 3,
    title: 'Provision Repository Secret',
    summary:
      'Add Fine-Grained PAT as secret DEVELOPER_HUB_DISPATCH_TOKEN (scoped to itsmecuya/itsme-cuya-developer-hub, Contents: Read & write). Never expose tokens in frontend code.',
    verificationTarget: 'App Repository Settings -> Secrets -> Actions',
  },
  {
    step: 4,
    title: 'Register Metadata in Hub Catalog',
    summary:
      'Add the entry in src/data/products.ts using createProductRegistration(), plus documentation overrides in src/data/documentation.ts and sitemap.xml.',
    verificationTarget: 'src/data/products.ts',
  },
  {
    step: 5,
    title: 'Publish Stable GitHub Release',
    summary:
      'Publish a non-draft, non-prerelease GitHub Release attaching both the signed .apk asset and .apk.sha256 digest file.',
    verificationTarget: 'GitHub Releases + Release Sync & Vercel Deploy CI',
  },
];

export function evaluateProductOnboarding(
  product: Product,
  docs: ProductDocumentation[],
  changelog: ChangelogEntry[]
): ProductOnboardingReport {
  const isReleased = product.status === 'released';
  const hasCoreMeta = Boolean(
    product.id.trim() &&
      product.slug.trim() &&
      product.name.trim() &&
      product.tagline.trim() &&
      product.description.trim() &&
      product.category.trim()
  );

  const lockSafe = isReleased
    ? Boolean(
        isAllowedReleaseHostUrl(product.downloadUrl) &&
          isValidHttpsUrl(product.githubReleaseUrl) &&
          isValidHttpsUrl(product.repositoryUrl)
      )
    : product.downloadUrl === null && product.githubReleaseUrl === null;

  const repoLinked = isReleased
    ? isValidGitHubRepoSlug(product.githubRepo) &&
      (product.githubRepo?.toLowerCase().startsWith('itsmecuya/') ?? false)
    : true;

  const integrityReady = isReleased
    ? Boolean(isValidSha256Hex(product.sha256Checksum) && product.versionCode && product.versionCode > 0)
    : true;

  const logoReady = Boolean(product.logo.monogram.trim());
  const docsExist = docs.some((d) => d.productId === product.id);
  const changelogReady = isReleased ? changelog.some((c) => c.productId === product.id) : true;

  const checks: OnboardingCheckResult[] = [
    {
      key: 'core-metadata',
      label: 'Core Catalog Metadata',
      passed: hasCoreMeta,
      detail: hasCoreMeta
        ? 'ID, slug, tagline, description, and category present.'
        : 'Missing required catalog identity fields.',
      severity: 'required',
    },
    {
      key: 'distribution-boundary',
      label: isReleased ? 'Verified HTTPS Release & APK URLs' : 'Strict In-Development Download Lock',
      passed: lockSafe,
      detail: lockSafe
        ? isReleased
          ? 'APK downloadUrl, githubReleaseUrl, and repositoryUrl verified.'
          : 'Downloads strictly locked (null) while in_development.'
        : 'Distribution URL boundary violation detected.',
      severity: 'required',
    },
    {
      key: 'github-repo',
      label: 'Official Owner (itsmecuya) Repository',
      passed: repoLinked,
      detail: isReleased
        ? repoLinked
          ? `Linked to ${product.githubRepo}`
          : 'Missing or non-itsmecuya repository slug.'
        : 'Deferred until public release graduation.',
      severity: 'required',
    },
    {
      key: 'integrity',
      label: 'SHA-256 Checksum & Build Code',
      passed: integrityReady,
      detail: isReleased
        ? integrityReady
          ? `64-char SHA-256 & Build ${product.versionCode} verified.`
          : 'Missing valid 64-char SHA-256 or positive versionCode.'
        : 'Deferred until signed APK build is published.',
      severity: 'required',
    },
    {
      key: 'brand-slot',
      label: 'Logo / Monogram Slot',
      passed: logoReady,
      detail: product.logo.assetUrl
        ? `Published logo asset: ${product.logo.assetUrl}`
        : `Editorial monogram (${product.logo.monogram}) active; expected file: ${product.logo.recommendedPath}`,
      severity: 'recommended',
    },
    {
      key: 'docs-coverage',
      label: 'Documentation Center Entry',
      passed: docsExist,
      detail: docsExist
        ? 'Per-product documentation sections generated.'
        : 'Missing entry in documentationByProduct.',
      severity: 'required',
    },
    {
      key: 'changelog-coverage',
      label: 'Changelog Tracking',
      passed: changelogReady,
      detail: isReleased
        ? changelogReady
          ? 'Version changelog record available.'
          : 'No changelog record published yet.'
        : 'Pending first public release.',
      severity: 'recommended',
    },
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const totalCount = checks.length;
  const requiredPassed = checks.filter((c) => c.severity === 'required').every((c) => c.passed);

  return {
    productId: product.id,
    productName: product.name,
    status: product.status,
    passedCount,
    totalCount,
    scorePercent: Math.round((passedCount / totalCount) * 100),
    readyForPublicRelease: requiredPassed,
    checks,
  };
}

export function evaluateAllProductsOnboarding(
  products: Product[],
  docs: ProductDocumentation[],
  changelog: ChangelogEntry[]
): ProductOnboardingReport[] {
  return products.map((product) => evaluateProductOnboarding(product, docs, changelog));
}

export function buildOnboardingConfigSnippet(input: {
  productName: string;
  repoName: string;
  slug: string;
  category: string;
  packageName?: string;
  status?: ProductStatus;
}): { catalogSnippet: string; workflowEnvLine: string } {
  const safeName = input.productName.trim() || 'CUYAX';
  const safeSlug = (input.slug.trim() || safeName).toLowerCase().replace(/[^a-z0-9-]+/g, '-');
  const safeRepoName = (input.repoName.trim() || safeName.replace(/\s+/g, '-')).replace(/[^A-Za-z0-9_.-]+/g, '');
  const safeCategory = input.category.trim() || 'Automation';
  const safePackage = input.packageName?.trim() || `com.cuyara.${safeSlug.replace(/-/g, '')}`;
  const status: ProductStatus = input.status === 'released' ? 'released' : 'in_development';
  const monogram = safeName.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase() || 'CX';

  const catalogSnippet = `createProductRegistration({
  id: '${safeSlug}',
  name: '${safeName}',
  slug: '${safeSlug}',
  tagline: 'Concise factual tagline for ${safeName}.',
  description: 'Verified product summary for ${safeName} by ITSME CUYA.',
  status: '${status}',
  category: '${safeCategory}',
  githubRepo: ${status === 'released' ? `'itsmecuya/${safeRepoName}'` : 'null'},
  packageName: ${status === 'released' ? `'${safePackage}'` : 'null'},
  monogram: '${monogram}',
})`;

  const workflowEnvLine = `env:\n  PRODUCT_NAME: "${safeName}"\n  HUB_REPOSITORY: "itsmecuya/itsme-cuya-developer-hub"`;

  return { catalogSnippet, workflowEnvLine };
}
