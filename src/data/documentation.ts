import type {
  DocSection,
  DocSectionKey,
  HubGuideArticle,
  ProductDocumentation,
} from '../types/hub';
import { products } from './products';

export const DOC_SECTION_ORDER: { key: DocSectionKey; label: string }[] = [
  { key: 'getting-started', label: 'Getting Started' },
  { key: 'installation', label: 'Installation' },
  { key: 'setup-guide', label: 'Setup Guide' },
  { key: 'user-guide', label: 'User Guide' },
  { key: 'features', label: 'Features' },
  { key: 'faq', label: 'FAQ' },
  { key: 'troubleshooting', label: 'Troubleshooting' },
  { key: 'release-notes', label: 'Release Notes' },
];

export const hubGuideArticles: HubGuideArticle[] = [
  {
    id: 'getting-started',
    categoryKey: 'getting-started',
    categoryLabel: 'Getting Started',
    title: 'Developer Hub Architecture & Orientation',
    summary:
      'Overview of the ITSME CUYA Developer Hub, product status boundaries, and how releases sync from GitHub.',
    sourceDoc: 'README.md',
    versionLabel: 'Hub Evolution v2',
    relatedArticleIds: ['developer-guide', 'installation-config', 'contribution-guide'],
    sections: [
      {
        id: 'hub-overview',
        heading: 'Hub Purpose & Scope',
        paragraphs: [
          'ITSME CUYA Official Developer Hub (maintained by Surya Alfarizky, @itsme.cuya) centralizes Android product showcases, GitHub Releases APK distribution, changelogs, technical guides, and operational monitoring.',
          'All products are strictly governed by a central catalog (src/data/products.ts) and invariant guard (src/utils/catalog.ts). Released applications (CUYARA Core, CUYARA Lite) sync live with their public GitHub repositories, while in-development projects remain locked.',
        ],
      },
      {
        id: 'key-surfaces',
        heading: 'Core Hub Surfaces',
        paragraphs: [
          'Use the Console routes (/command-center, /analytics, /security) to inspect repository sync states, release timelines, and security checks, and use /products, /downloads, /changelog, and /docs for end-user and contributor workflows.',
        ],
        bullets: [
          'Command Center (/command-center): Operational product matrix, GitHub Actions runs, and error ledger.',
          'Release Intelligence (/downloads & /products/:slug): APK links, SHA-256 checksums, and release history.',
          'Product Analytics (/analytics): Factual release timeline and transparent provider status.',
          'Security & Reliability (/security): Live invariant audit, URL allowlist, and dispatch schema validator.',
        ],
      },
    ],
    relatedRoutes: [
      { label: 'Developer Command Center', to: '/command-center' },
      { label: 'Product Catalog', to: '/products' },
    ],
  },
  {
    id: 'installation-config',
    categoryKey: 'installation-config',
    categoryLabel: 'Installation & Configuration',
    title: 'Local Development & Vercel Configuration',
    summary:
      'Commands, Vite/TypeScript settings, environment variable boundaries, and Vercel Hobby SPA setup.',
    sourceDoc: 'README.md & vercel.json',
    versionLabel: 'Hub Evolution v2',
    relatedArticleIds: ['getting-started', 'developer-guide', 'migration-guide'],
    sections: [
      {
        id: 'local-commands',
        heading: 'Local Setup & Verification Commands',
        paragraphs: [
          'The hub runs on Node.js 22+, React 19, TypeScript, Vite 8, and Tailwind CSS v4. Always run lint, unit tests, and production build checks before pushing.',
        ],
        codeSnippet: {
          label: 'Terminal Commands',
          code: `npm ci\nnpm run dev\nnpm run lint\nnpx --yes tsx --test src/utils/catalog.test.ts src/utils/routes.test.ts src/utils/githubReleases.test.ts src/utils/ultimateUpgrade.test.ts\nnpm run build`,
        },
      },
      {
        id: 'env-variables',
        heading: 'Environment Variables & Vercel SPA Routing',
        paragraphs: [
          'vercel.json rewrites all client routes to /index.html and enforces X-Content-Type-Options: nosniff, X-Frame-Options: DENY, Referrer-Policy, and Permissions-Policy.',
          'Never store private tokens in VITE_* client variables. Optional analytics or Vercel deployment proxies must run server-side.',
        ],
      },
    ],
    relatedRoutes: [
      { label: 'Security & Reliability', to: '/security' },
      { label: 'Product Analytics', to: '/analytics' },
    ],
  },
  {
    id: 'developer-guide',
    categoryKey: 'developer-guide',
    categoryLabel: 'Developer Guide',
    title: 'Ecosystem Architecture & Engineering Contracts',
    summary:
      'Deep-dive into catalog invariants, lifecycle stages, support status, and client/server separation in the ITSME CUYA ecosystem.',
    sourceDoc: 'docs/ULTIMATE_ARCHITECTURE.md',
    versionLabel: 'Hub Evolution v2',
    relatedArticleIds: ['api-integration', 'contribution-guide', 'security-practices'],
    sections: [
      {
        id: 'single-source-catalog',
        heading: 'Single Source Catalog & Lifecycle Model',
        paragraphs: [
          'Every product card, download guard, documentation page, and Command Center row derives strictly from src/data/products.ts combined with live GitHub Releases synchronization.',
          'Products carry a binary public distribution status (released vs in_development), a granular lifecycleStage (planning, development, testing, beta, stable, deprecated, archived), and a clear supportStatus.',
        ],
        bullets: [
          'In-development items force downloadUrl: null and githubReleaseUrl: null at both type/factory and runtime validation layers.',
          'Released items sync against public api.github.com endpoints while falling back deterministically to 15-minute localStorage cache or verified baseline snapshots.',
        ],
      },
      {
        id: 'observability-contracts',
        heading: 'Failure Classification & Sanitized Telemetry',
        paragraphs: [
          'Transient network faults, API rate limits (HTTP 403/429), timeout aborts, and invalid payloads map to explicit FailureCategory outcomes with retry guidance rather than generic error strings.',
        ],
      },
    ],
    relatedRoutes: [
      { label: 'API & Integration Center', to: '/integrations' },
      { label: 'Developer Onboarding', to: '/onboarding' },
    ],
  },
  {
    id: 'api-integration',
    categoryKey: 'api-integration',
    categoryLabel: 'API & Integration',
    title: 'GitHub REST API & Optional Telemetry Adapters',
    summary:
      'How the hub queries api.github.com safely with timeouts, bounded retry, and 15-minute caching.',
    sourceDoc: 'src/utils/githubReleases.ts & src/utils/analyticsAdapter.ts',
    sections: [
      {
        id: 'github-api',
        heading: 'Public GitHub Releases Endpoints',
        paragraphs: [
          'Released products fetch /repos/itsmecuya/<repo>/releases/latest and /releases?per_page=15 without embedding any private token in the browser bundle.',
          'Requests enforce a 6-second AbortController timeout, bounded retry (max 2 attempts with exponential backoff) on transient 5xx/network errors only, and immediate rate-limit fallback (HTTP 403/429) to cached snapshots.',
        ],
      },
      {
        id: 'optional-adapters',
        heading: 'Optional Analytics & Deployment Status Adapters',
        paragraphs: [
          'Website traffic analytics and Vercel Deployment API status are intentionally decoupled from GitHub Release sync and default to unconfigured empty states until a server-side proxy is provisioned.',
        ],
        codeSnippet: {
          label: 'Optional Server-Side Environment Variables',
          code: `ANALYTICS_PROVIDER=vercel\nANALYTICS_API_TOKEN=\nANALYTICS_ENDPOINT_URL=\nVERCEL_API_TOKEN=\nVERCEL_PROJECT_ID=`,
        },
      },
    ],
    relatedRoutes: [
      { label: 'Product Analytics', to: '/analytics' },
      { label: 'Command Center', to: '/command-center' },
    ],
  },
  {
    id: 'github-integration',
    categoryKey: 'github-integration',
    categoryLabel: 'GitHub Integration',
    title: 'Actions Workflows & Cross-Repo Repository Dispatch',
    summary:
      'Automated CI verification, repository_dispatch receiver, and Vercel Deploy Hook integration.',
    sourceDoc: '.github/workflows/release-sync-deploy.yml & templates/github-workflows/notify-developer-hub.yml',
    sections: [
      {
        id: 'hub-workflow',
        heading: 'Hub Receiver Workflow (release-sync-deploy.yml)',
        paragraphs: [
          'Listens on repository_dispatch (type: product-release-published), workflow_dispatch, and daily schedule (02:00 UTC). Runs npm ci, TypeScript lint, unit tests, vite build, verifies CUYARA-Core & CUYARA-Lite releases, and calls secrets.VERCEL_DEPLOY_HOOK_URL.',
        ],
      },
      {
        id: 'sender-template',
        heading: 'App Sender Template (notify-developer-hub.yml)',
        paragraphs: [
          'Copy templates/github-workflows/notify-developer-hub.yml into each Android app repository, replace PRODUCT_NAME, and add secret DEVELOPER_HUB_DISPATCH_TOKEN (Fine-Grained PAT scoped to itsmecuya/itsme-cuya-developer-hub with Contents: Read and write).',
        ],
      },
    ],
    relatedRoutes: [
      { label: 'Test Dispatch Payload', to: '/security' },
      { label: 'Command Center', to: '/command-center' },
    ],
  },
  {
    id: 'release-management',
    categoryKey: 'release-management',
    categoryLabel: 'Release Management',
    title: 'Release Channels, APK Selection & Checksum Rules',
    summary:
      'Strict rules separating stable public APK distributions from draft and prerelease tags.',
    sourceDoc: 'docs/ASSET_GUIDE.md & src/utils/githubReleases.ts',
    versionLabel: 'Hub Evolution v2',
    relatedArticleIds: ['migration-guide', 'github-integration', 'security-practices'],
    sections: [
      {
        id: 'stable-only',
        heading: 'Draft & Prerelease Exclusion',
        paragraphs: [
          'validateAndParseGitHubRelease() strictly rejects draft === true and prerelease === true payloads from public APK downloads. Detected draft/prerelease tags are surfaced only as diagnostic notices in Command Center and Product Detail.',
        ],
      },
      {
        id: 'asset-matching',
        heading: 'APK & SHA-256 Asset Rules',
        paragraphs: [
          'APK assets are matched by .apk extension, valid HTTPS GitHub host, positive byte size, and allowed Android/octet-stream content types—never by array index.',
          'Matching .apk.sha256 files and 64-char SHA-256 digests are extracted for user verification. Remember: format validity (64 hex chars) confirms metadata structure, while binary integrity must be verified against the downloaded APK file on device.',
        ],
      },
    ],
    relatedRoutes: [
      { label: 'Download Center', to: '/downloads' },
      { label: 'Centralized Changelog', to: '/changelog' },
    ],
  },
  {
    id: 'migration-guide',
    categoryKey: 'migration-guide',
    categoryLabel: 'Migration & Upgrade Guide',
    title: 'Upgrading CUYARA Builds & Migrating Hub Integrations',
    summary:
      'Safe Android APK upgrade procedures, signature continuity rules, and graduating in_development products to released.',
    sourceDoc: 'docs/NEW_APP_INTEGRATION_GUIDE.md & src/data/changelog.ts',
    versionLabel: 'Hub Evolution v2',
    relatedArticleIds: ['release-management', 'contribution-guide', 'troubleshooting'],
    sections: [
      {
        id: 'android-apk-upgrades',
        heading: 'In-Place Android APK Upgrade Rules',
        paragraphs: [
          'Signed releases sharing the official release keystore (for example, CUYARA Lite v1.0.0 Build 5+ upgrading to v1.1.0 Build 7) support direct in-place installation while keeping local session directories intact.',
          'Never install a debug build or third-party unsigned package over an official release; Android will reject signature mismatches or risk corrupting isolated workspace directories.',
        ],
      },
      {
        id: 'graduating-products',
        heading: 'Graduating an In-Development App to Released',
        paragraphs: [
          'Before flipping status from in_development to released in src/data/products.ts, verify all four prerequisites are live.',
        ],
        bullets: [
          'Public repository exists under owner itsmecuya with at least one stable release (draft: false, prerelease: false).',
          'Signed ARM64 .apk and .apk.sha256 assets are attached to the GitHub Release.',
          'notify-developer-hub.yml and DEVELOPER_HUB_DISPATCH_TOKEN are configured in the app repository.',
          'Lifecycle stage moves to stable, supportStatus to active, and per-product documentation is populated.',
        ],
      },
    ],
    relatedRoutes: [
      { label: 'Developer Onboarding', to: '/onboarding' },
      { label: 'Support Center', to: '/support' },
    ],
  },
  {
    id: 'troubleshooting',
    categoryKey: 'troubleshooting',
    categoryLabel: 'Troubleshooting',
    title: 'Dispatch, Release Sync & Deployment Diagnostics',
    summary:
      'Actionable fixes for HTTP 401/403/404 dispatch errors, GitHub rate limits, and locked product downloads.',
    sourceDoc: 'docs/NEW_APP_INTEGRATION_GUIDE.md',
    sections: [
      {
        id: 'dispatch-errors',
        heading: 'Common Workflow & Sync Issues',
        paragraphs: [
          'Most onboarding or sync issues come from placeholder names, missing Fine-Grained PAT permissions, draft/prerelease flags, or unconfigured Vercel deploy hooks.',
        ],
        bullets: [
          'PRODUCT_NAME placeholder error: Replace "REPLACE_WITH_PRODUCT_NAME" in notify-developer-hub.yml.',
          'HTTP 401 / 403 on dispatch: Regenerate DEVELOPER_HUB_DISPATCH_TOKEN with Contents: Read and write on itsmecuya/itsme-cuya-developer-hub.',
          'GitHub API 403 / 429 in browser: Hub automatically retains cached or baseline snapshots; wait for 15-min TTL or rate-limit reset.',
          'Download button locked: Product status in src/data/products.ts is still in_development or APK URL is not HTTPS.',
        ],
      },
    ],
    relatedRoutes: [
      { label: 'Security & Reliability', to: '/security' },
      { label: 'Command Center', to: '/command-center' },
    ],
  },
  {
    id: 'faq',
    categoryKey: 'faq',
    categoryLabel: 'FAQ',
    title: 'Frequently Asked Questions',
    summary:
      'Answers about official APK sourcing, in-development projects, analytics status, and deployment.',
    sourceDoc: 'docs/PROJECT_STATUS.md',
    sections: [
      {
        id: 'general-faq',
        heading: 'Hub & Distribution FAQ',
        paragraphs: [
          'Q: Why are website visit counts shown as unavailable? A: No external website analytics provider is connected yet, and this hub never invents synthetic visitor or download metrics.',
          'Q: Why are CUYAX, CUYARA Pro, Dompet Detective, and OURSPACE non-downloadable? A: They are actively in development; resolveDownloadRequest() blocks all public downloads until graduation to Released status.',
          'Q: Does a green Release status mean Vercel redeployed? A: No. GitHub Release status and Vercel Deployment status are tracked independently.',
        ],
      },
    ],
    relatedRoutes: [
      { label: 'Download Center', to: '/downloads' },
      { label: 'Product Analytics', to: '/analytics' },
    ],
  },
  {
    id: 'security-practices',
    categoryKey: 'security-practices',
    categoryLabel: 'Security Practices',
    title: 'Security Model, Secret Hygiene & Sanitization',
    summary:
      'How the hub prevents secret leaks, XSS in release notes, unsafe URLs, and log exposure.',
    sourceDoc: 'src/utils/securityAudit.ts & src/utils/logger.ts',
    sections: [
      {
        id: 'security-controls',
        heading: 'Implemented Controls',
        paragraphs: [
          'Release notes from GitHub Markdown/HTML are stripped of <script>, <style>, raw HTML tags, and rendered purely as React text nodes—never via dangerouslySetInnerHTML.',
          'Diagnostic logs pass through redactSensitiveText() to strip GitHub PATs, API keys, Bearer tokens, and query secrets, with 30-second event deduplication.',
        ],
        bullets: [
          'Strict HTTPS + GitHub host allowlist on APK and checksum URLs.',
          'No tokens or secrets stored in frontend code or VITE_* env vars.',
          'Explicit distinction between SHA-256 format validity and local binary verification.',
        ],
      },
    ],
    relatedRoutes: [{ label: 'Security & Reliability', to: '/security' }],
  },
  {
    id: 'contribution-guide',
    categoryKey: 'contribution-guide',
    categoryLabel: 'Developer Contribution Guide',
    title: 'Onboarding a New Application (7-Step Workflow)',
    summary:
      'Standardized workflow to connect a new ITSME CUYA repository using notify-developer-hub.yml and catalog registration.',
    sourceDoc: 'docs/NEW_APP_INTEGRATION_GUIDE.md',
    sections: [
      {
        id: 'seven-step-onboarding',
        heading: '7-Step Onboarding Flow',
        paragraphs: [
          'Publishing a release in a new repository alone does NOT automatically register a new app in the hub—explicit metadata registration in src/data/products.ts is still required to preserve catalog invariants.',
        ],
        bullets: [
          '1. Create public repository under owner itsmecuya (e.g., itsmecuya/CUYAX).',
          '2. Add .github/workflows/notify-developer-hub.yml copied from templates/github-workflows/notify-developer-hub.yml and set PRODUCT_NAME.',
          '3. Configure secret DEVELOPER_HUB_DISPATCH_TOKEN in the app repository Settings -> Secrets -> Actions.',
          '4. Register product metadata in src/data/products.ts using createProductRegistration() (plus docs, changelog, and sitemap.xml).',
          '5. Publish a stable GitHub Release (draft: false, prerelease: false) with .apk and optional .apk.sha256 assets.',
          '6. Verify repository_dispatch (HTTP 204) in app Actions and Release Sync & Vercel Deploy in hub Actions.',
          '7. Verify the product renders cleanly on /products, /downloads, /changelog, and /command-center.',
        ],
      },
    ],
    relatedRoutes: [
      { label: 'Product Catalog', to: '/products' },
      { label: 'Security Dispatch Validator', to: '/security' },
    ],
  },
];

/**
 * Product-specific documentation overrides grounded strictly in verified repository & catalog facts.
 */
const productSpecificDocs: Record<string, Partial<Record<DocSectionKey, Partial<DocSection>>>> = {
  'cuyara-core': {
    'getting-started': {
      summary: 'Orientation, system requirements, and architecture for CUYARA Core.',
      content: [
        'CUYARA Core (com.cuyara.core) is the flagship Released Android automation host in the ITSME CUYA suite, combining an embedded Node.js runtime on Android with WhatsApp Multi-Device automation and a built-in Business Center.',
        'Target device requirements: Android 8.0+ (API 26) on ARM64 (arm64-v8a) hardware with ~160 MB APK space plus local session storage.',
      ],
      isPendingProductDetails: false,
    },
    installation: {
      summary: 'Official APK download and SHA-256 verification steps for CUYARA Core.',
      content: [
        '1. Download CUYARA Core exclusively from the ITSME CUYA Download Center (/downloads) or its official GitHub Releases page (itsmecuya/CUYARA-Core).',
        '2. Compare the SHA-256 checksum published alongside the release (.apk.sha256) against your downloaded APK on device before installation.',
        '3. Enable "Install unknown apps" temporarily for your trusted browser or file manager, complete installation, and revoke the permission afterward.',
      ],
      isPendingProductDetails: false,
    },
    'setup-guide': {
      summary: 'Initial WhatsApp Multi-Device pairing and Business Center setup.',
      content: [
        'Launch CUYARA Core and confirm the embedded Node.js runtime initializes cleanly on the Dashboard.',
        'Link an isolated WhatsApp account session via QR Code or Pairing Code under Pairing & Session, then configure Automation Studio rules or Business Center modules (inventory, POS, thermal printer) as needed.',
      ],
      isPendingProductDetails: false,
    },
    'user-guide': {
      summary: 'Primary operational workspaces in CUYARA Core.',
      content: [
        'Dashboard Overview monitors runtime health and active isolated sessions.',
        'Automation Studio provides conditional workflows with anti-loop safeguards and Plugin Registry controls.',
        'Business Center unifies product catalog inventory, direct POS transactions, and ESC-POS/Bluetooth thermal receipt output.',
      ],
      isPendingProductDetails: false,
    },
    features: {
      summary: 'Verified feature capabilities published for CUYARA Core.',
      content: [
        'Real-time Android Dashboard with embedded Node.js runtime health and connection monitoring.',
        'WhatsApp Multi-Device automation supporting QR Code and Pairing Code session linking.',
        'Multi-account isolated session architecture with automatic reconnection and runtime recovery.',
        'Visual Automation Studio with conditional workflows, anti-loop safeguards, and Plugin Registry.',
        'All-in-One Business Center covering catalog inventory, POS checkout, and thermal printer output.',
      ],
      isPendingProductDetails: false,
    },
    troubleshooting: {
      summary: 'Runtime reconnection, pairing timeout, and Android APK installation recovery.',
      content: [
        'Pairing Timeout: Ensure stable network connectivity and retry pairing under Pairing & Session; v1.0.0 includes improved first-pairing Plugin Registry timeout handling.',
        'Background Disconnections: Check Android battery optimization exclusions under System Settings so the embedded runtime persists reliably.',
        'Package Conflict: Remove incompatible unsigned/debug builds before installing the official signed ARM64 APK.',
      ],
      isPendingProductDetails: false,
    },
    'release-notes': {
      summary: 'Synchronized GitHub Release history for CUYARA Core.',
      content: [
        'Latest baseline: v1.0.0 (Build 1, 2026-12-10, 159.0 MB ARM64). Live updates synchronize automatically from github.com/itsmecuya/CUYARA-Core/releases.',
      ],
      isPendingProductDetails: false,
    },
  },
  'cuyara-lite': {
    'getting-started': {
      summary: 'Orientation and standalone architecture for CUYARA Lite.',
      content: [
        'CUYARA Lite (com.cuyara.lite) is the streamlined Released edition of the CUYARA Android family, running an embedded runtime directly on-device without VPS hosting or Termux.',
        'Target device requirements: Android 8.0+ (minSdk 26, targetSdk 36) on ARM64 (arm64-v8a).',
      ],
      isPendingProductDetails: false,
    },
    installation: {
      summary: 'Official APK installation and direct upgrade path for CUYARA Lite.',
      content: [
        '1. Obtain the signed APK from the ITSME CUYA Download Center (/downloads) or github.com/itsmecuya/CUYARA-Lite/releases.',
        '2. Verify the SHA-256 checksum (.apk.sha256) on your device prior to installation.',
        '3. Users upgrading from v1.0.0 Build 5 or v1.1.0-rc.1 Build 6 can upgrade directly while preserving local data.',
      ],
      isPendingProductDetails: false,
    },
    'setup-guide': {
      summary: 'Profile isolation and WhatsApp device linking in CUYARA Lite.',
      content: [
        'Create isolated Multi-Bot profiles with separate authentication directories under Multi-Bot Isolation.',
        'Link each profile via Connection & Pairing, then enable desired group automation and protection switches.',
      ],
      isPendingProductDetails: false,
    },
    'user-guide': {
      summary: 'Group automation, intelligence diagnostics, and local utilities.',
      content: [
        'Manage 34 centralized Group Automation controls, warning systems, and protection suites from Features & Commands.',
        'Use Group Intelligence for diagnostics, audits, and connection recovery, plus Personal Tools (Scheduler, Reminder, To-Do, Vault, Forwarder) and local static/dynamic QRIS generation.',
      ],
      isPendingProductDetails: false,
    },
    features: {
      summary: 'Verified feature capabilities published for CUYARA Lite.',
      content: [
        'Standalone embedded runtime directly on Android without VPS, external hosting, or Termux.',
        '34 centralized Group Automation controls with moderation, warning, and protection suites.',
        'Group Intelligence diagnostics, audit, connection recovery, and live status.',
        'Multi-Account session isolation with independent auth directories and bot settings.',
        'Personal productivity suite (Scheduler, Reminder, To-Do, Vault, Forwarder) and local QRIS tools.',
      ],
      isPendingProductDetails: false,
    },
    troubleshooting: {
      summary: 'Connection recovery and upgrade diagnostics for CUYARA Lite.',
      content: [
        'QR / Session Reconnect Loop: Use Group Intelligence connection recovery or re-link the profile auth directory.',
        'Upgrade Data Preservation: Install directly over v1.0.0 Build 5+ with the same official release signature without uninstalling first.',
      ],
      isPendingProductDetails: false,
    },
    'release-notes': {
      summary: 'Synchronized GitHub Release history for CUYARA Lite.',
      content: [
        'Latest baseline: v1.1.0 (Build 7, 2026-12-09, 159.2 MB ARM64). Live updates synchronize automatically from github.com/itsmecuya/CUYARA-Lite/releases.',
      ],
      isPendingProductDetails: false,
    },
  },
};

function buildDefaultSections(
  productId: string,
  productName: string,
  isReleased: boolean
): DocSection[] {
  const overrides = productSpecificDocs[productId] ?? {};

  const defaults: DocSection[] = [
    {
      key: 'getting-started',
      title: 'Getting Started',
      summary: `Orientation and official release status for ${productName}.`,
      content: isReleased
        ? [
            `${productName} is an official Released Android application in the ITSME CUYA Developer Hub.`,
            'Before installing, confirm your Android device meets the minimum OS and architecture requirements published in the Download Center.',
          ]
        : [
            `${productName} is currently in active development.`,
            'No public APK build or end-user quickstart is available yet. Official onboarding documentation will be published here prior to release.',
          ],
      isPendingProductDetails: !isReleased,
    },
    {
      key: 'installation',
      title: 'Installation',
      summary: 'Standard Android APK installation and package source verification procedure.',
      content: isReleased
        ? [
            '1. Obtain the official APK exclusively from the ITSME CUYA Download Center or the linked official GitHub Releases source.',
            '2. Verify the version tag, version code, and SHA-256 checksum before proceeding.',
            '3. On Android, allow "Install unknown apps" temporarily for your trusted browser or file manager, then revoke it afterward.',
          ]
        : [
            `${productName} does not have an installable public release package yet.`,
            'Installation instructions specific to this application will be published alongside its first official release.',
          ],
      isPendingProductDetails: !isReleased,
    },
    {
      key: 'setup-guide',
      title: 'Setup Guide',
      summary: `Initial configuration and permissions guidance for ${productName}.`,
      content: [
        `Product-specific onboarding and configuration instructions for ${productName} will be published here once release setup details are finalized.`,
      ],
      isPendingProductDetails: true,
    },
    {
      key: 'user-guide',
      title: 'User Guide',
      summary: `Core workflows and daily usage instructions for ${productName}.`,
      content: [
        `Detailed workflow documentation for ${productName} is being prepared and will be added here without speculative feature descriptions.`,
      ],
      isPendingProductDetails: true,
    },
    {
      key: 'features',
      title: 'Features',
      summary: `Verified capabilities and functional overview for ${productName}.`,
      content: [
        `Verified feature documentation for ${productName} will appear here once finalized specifications are published by the developer.`,
      ],
      isPendingProductDetails: true,
    },
    {
      key: 'faq',
      title: 'FAQ',
      summary: `Frequently asked questions regarding ${productName}.`,
      content: [
        'Q: Where should I download official builds?',
        'A: Only download builds linked directly through the ITSME CUYA Download Center or its verified GitHub Releases source.',
        `Q: Are In-Development builds available for ${productName}?`,
        isReleased
          ? 'A: This product is marked Released; check the Download Center for official package availability.'
          : 'A: No. Products marked In Development do not distribute public APK packages until officially released.',
      ],
      isPendingProductDetails: !isReleased,
    },
    {
      key: 'troubleshooting',
      title: 'Troubleshooting',
      summary: 'Common Android package installation diagnostics and recovery steps.',
      content: [
        'App Not Installed / Package Conflicts: Uninstall any older incompatible debug or mismatched-signature build before installing an official signed APK.',
        'Insufficient Storage: Ensure adequate free internal storage is available on the target Android device.',
        `Additional diagnostics tailored to ${productName} will be added as official builds roll out.`,
      ],
      isPendingProductDetails: !isReleased,
    },
    {
      key: 'release-notes',
      title: 'Release Notes',
      summary: `Official versions and change summaries for ${productName}.`,
      content: [
        `Release notes for ${productName} synchronize directly with the Download Center and Changelog once release builds are published.`,
      ],
      isPendingProductDetails: !isReleased,
    },
  ];

  return defaults.map((section) => {
    const custom = overrides[section.key];
    return custom ? { ...section, ...custom } : section;
  });
}

export const documentationByProduct: ProductDocumentation[] = products.map((product) => ({
  productId: product.id,
  productName: product.name,
  lastReviewed: product.updatedAt,
  sections: buildDefaultSections(product.id, product.name, product.status === 'released'),
}));
