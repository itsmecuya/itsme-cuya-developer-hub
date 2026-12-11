import type {
  ChangelogEntry,
  DocSection,
  DocSectionKey,
  Product,
  ProductDocumentation,
  UpdatePost,
} from '../types/hub';

const CORE_RAW_BASE = 'https://raw.githubusercontent.com/itsmecuya/CUYARA-Core/main';
const LITE_RAW_BASE = 'https://raw.githubusercontent.com/itsmecuya/CUYARA-Lite/main';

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

export const baselineProducts: Product[] = [
  {
    id: 'cuyara-core',
    name: 'CUYARA Core',
    slug: 'cuyara-core',
    tagline:
      'Flagship Android automation host, WhatsApp Multi-Device runtime, and Business Center suite.',
    description:
      'CUYARA Core is the primary released Android application in the CUYARA suite by Surya Alfarizky (@itsme.cuya). Designed around an integrated Node.js runtime on Android, it combines multi-account WhatsApp automation, visual rule workflows, plugin registry management, POS, inventory, and thermal printing in a single APK.',
    status: 'released',
    lifecycleStage: 'stable',
    visibility: 'public',
    sortOrder: 10,
    platform: 'Android',
    category: 'Core Application',
    featured: true,
    recentlyUpdated: true,
    showInLatestUpdates: true,
    githubRepo: 'itsmecuya/CUYARA-Core',
    developer: 'Surya Alfarizky',
    developerHandle: '@itsme.cuya',
    logo: {
      assetUrl: `${CORE_RAW_BASE}/assets/brand/cuyara-core-logo.svg`,
      monogram: 'CC',
      recommendedPath: 'public/assets/logos/cuyara-core.png',
      variant: 'wide',
    },
    banner: {
      src: `${CORE_RAW_BASE}/assets/banners/cuyara-core-hero.svg`,
      alt: 'CUYARA Core official hero banner',
      aspectRatio: '1200 / 380',
    },
    architectureDiagram: {
      src: `${CORE_RAW_BASE}/assets/banners/cuyara-core-architecture.svg`,
      alt: 'CUYARA Core runtime and system architecture diagram',
      caption:
        'CUYARA Core system architecture diagram showing Android host, integrated runtime, automation studio, and business modules.',
    },
    features: [
      'Real-time Android Dashboard with embedded Node.js runtime health and connection monitoring',
      'WhatsApp Multi-Device automation supporting QR Code and Pairing Code session linking',
      'Multi-account isolated session architecture with automatic reconnection and runtime recovery',
      'Visual Automation Studio with conditional workflows and anti-loop safeguards',
      'Plugin Registry and API integration controls with improved pairing timeout handling',
      'All-in-One Business Center covering catalog inventory, POS checkout, and thermal printer output',
    ],
    screenshots: [
      {
        id: 'core-mobile-dashboard',
        src: `${CORE_RAW_BASE}/assets/screenshots/mobile-dashboard.png`,
        alt: 'CUYARA Core mobile dashboard interface on Android viewport',
        caption: 'Mobile Dashboard — Live runtime status and quick control overview on Android.',
        aspectRatio: '9:16',
      },
      {
        id: 'core-dashboard-overview',
        src: `${CORE_RAW_BASE}/assets/screenshots/dashboard-overview.png`,
        alt: 'CUYARA Core primary dashboard overview',
        caption: 'Dashboard Overview — Runtime controls, session telemetry, and feature summary.',
        aspectRatio: '16:10',
      },
      {
        id: 'core-automation-studio',
        src: `${CORE_RAW_BASE}/assets/screenshots/automation-studio.png`,
        alt: 'CUYARA Core Automation Studio workflow builder',
        caption: 'Automation Studio — Conditional workflow rules and anti-loop automation workspace.',
        aspectRatio: '16:10',
      },
      {
        id: 'core-pairing-session',
        src: `${CORE_RAW_BASE}/assets/screenshots/pairing-session.png`,
        alt: 'CUYARA Core WhatsApp pairing and session management',
        caption: 'Pairing & Session — QR Code and Pairing Code linking for isolated multi-account sessions.',
        aspectRatio: '16:10',
      },
      {
        id: 'core-business-center',
        src: `${CORE_RAW_BASE}/assets/screenshots/business-center.png`,
        alt: 'CUYARA Core Business Center workspace',
        caption: 'Business Center — Integrated WhatsApp commerce and store management hub.',
        aspectRatio: '16:10',
      },
      {
        id: 'core-business-inventory',
        src: `${CORE_RAW_BASE}/assets/screenshots/business-inventory.png`,
        alt: 'CUYARA Core Business Inventory module',
        caption: 'Business Inventory — Product catalog, stock tracking, and pricing controls.',
        aspectRatio: '16:10',
      },
      {
        id: 'core-business-pos',
        src: `${CORE_RAW_BASE}/assets/screenshots/business-pos.png`,
        alt: 'CUYARA Core Point of Sale interface',
        caption: 'Business POS — Direct transaction and order processing interface.',
        aspectRatio: '16:10',
      },
      {
        id: 'core-business-printer',
        src: `${CORE_RAW_BASE}/assets/screenshots/business-printer.png`,
        alt: 'CUYARA Core thermal printer and A4 invoice setup',
        caption: 'Thermal Printer & Invoice — Receipt formatting and Bluetooth/ESC-POS output setup.',
        aspectRatio: '16:10',
      },
      {
        id: 'core-bot-features',
        src: `${CORE_RAW_BASE}/assets/screenshots/bot-features.png`,
        alt: 'CUYARA Core bot features and command toggles',
        caption: 'Bot Features — Modular feature toggles for group tools, media, and smart responses.',
        aspectRatio: '16:10',
      },
      {
        id: 'core-system-settings',
        src: `${CORE_RAW_BASE}/assets/screenshots/system-settings.png`,
        alt: 'CUYARA Core system settings and runtime recovery options',
        caption: 'System Settings — Runtime diagnostics, battery/service persistence, and security preferences.',
        aspectRatio: '16:10',
      },
    ],
    version: '1.0.0',
    versionCode: 1,
    apkSize: '159.0 MB',
    architecture: 'ARM64 (arm64-v8a)',
    architectures: ['ARM64 (arm64-v8a)'],
    minAndroidVersion: 'Android 8.0+ (API 26)',
    packageName: 'com.cuyara.core',
    sha256Checksum: '1ff0ab35c0bab62f3dee8804571e98d551ddbad6804bb6184f3f7c2baa002104',
    checksumUrl:
      'https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/CUYARA.Core.v1.0.0.1.apk.sha256',
    updatedAt: '2026-12-10',
    releaseDate: '2026-12-10',
    releaseNotes:
      'First public release of CUYARA Core featuring real-time Dashboard, QR/Pairing WhatsApp automation, multi-account sessions, integrated Node.js runtime, Plugin Registry, and Business Center foundation.',
    repositoryUrl: 'https://github.com/itsmecuya/CUYARA-Core',
    downloadUrl:
      'https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/CUYARA.Core.v1.0.0.1.apk',
    githubReleaseUrl: 'https://github.com/itsmecuya/CUYARA-Core/releases/tag/v1.0.0',
    documentationSlug: 'cuyara-core',
    supportStatus: 'active',
    ecosystemRole: 'Primary Android Automation & Business Host',
    relatedProductIds: ['cuyara-lite', 'cuyara-pro'],
    compatibilityNotes:
      'Android 8.0+ (API 26) on ARM64 (arm64-v8a) devices. Embedded Node.js runtime requires ~160 MB APK footprint plus local session storage.',
    roadmapNote:
      'Stable primary release track; incremental stability and Business Center refinements follow via GitHub Releases.',
    versionHistory: [
      {
        version: '1.0.0',
        versionCode: 1,
        releaseDate: '2026-12-10',
        summary:
          'First public Android release: integrated Node.js runtime, multi-account WhatsApp automation, Plugin Registry, and Business Center.',
        architecture: 'ARM64 (arm64-v8a)',
        apkSize: '159.0 MB',
        downloadUrl:
          'https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/CUYARA.Core.v1.0.0.1.apk',
        githubReleaseUrl: 'https://github.com/itsmecuya/CUYARA-Core/releases/tag/v1.0.0',
      },
    ],
    releaseSync: {
      source: 'baseline',
      syncedAt: null,
    },
  },
  {
    id: 'cuyara-lite',
    name: 'CUYARA Lite',
    slug: 'cuyara-lite',
    tagline:
      'Standalone on-device WhatsApp bot host built for streamlined Android control without VPS or Termux.',
    description:
      'CUYARA Lite is the streamlined released edition of the CUYARA Android family. It bundles an embedded runtime directly inside one Android APK to run Multi-Device automation, 34 group moderation and protection controls, multi-account isolation, and local personal productivity utilities without external servers.',
    status: 'released',
    lifecycleStage: 'stable',
    visibility: 'public',
    sortOrder: 20,
    platform: 'Android',
    category: 'Lightweight Edition',
    featured: true,
    recentlyUpdated: true,
    showInLatestUpdates: true,
    githubRepo: 'itsmecuya/CUYARA-Lite',
    developer: 'Surya Alfarizky',
    developerHandle: '@itsme.cuya',
    logo: {
      assetUrl: `${LITE_RAW_BASE}/assets/icons/cuyara-lite-logo.jpg`,
      monogram: 'CL',
      recommendedPath: 'public/assets/logos/cuyara-lite.png',
      variant: 'square',
    },
    banner: {
      src: `${LITE_RAW_BASE}/assets/banner/cuyara-lite-banner.jpg`,
      alt: 'CUYARA Lite official product banner',
      aspectRatio: '1376 / 768',
    },
    features: [
      'Standalone embedded runtime directly on Android without VPS, external hosting, or Termux',
      '34 centralized Group Automation controls with moderation, warning, and protection suites',
      'Group Intelligence tools for diagnostics, audit, connection recovery, and live status',
      'Multi-Account session isolation with independent auth directories and bot settings',
      'Personal productivity tools including Scheduler, Reminder, To-Do, Vault, and Forwarder',
      'Local static and dynamic QRIS generation utilities',
    ],
    screenshots: [
      {
        id: 'lite-dashboard',
        src: `${LITE_RAW_BASE}/assets/screenshots/dashboard.png`,
        alt: 'CUYARA Lite main dashboard interface',
        caption: 'Dashboard — Standalone host status, uptime overview, and bot runtime switches.',
        aspectRatio: '16:10',
      },
      {
        id: 'lite-connection',
        src: `${LITE_RAW_BASE}/assets/screenshots/connection.png`,
        alt: 'CUYARA Lite pairing and WhatsApp connection view',
        caption: 'Connection & Pairing — Device linking and session reconnection controls.',
        aspectRatio: '16:10',
      },
      {
        id: 'lite-features',
        src: `${LITE_RAW_BASE}/assets/screenshots/features.png`,
        alt: 'CUYARA Lite bot features and group automation toggles',
        caption: 'Features & Commands — Group protection, smart replies, and media automation switches.',
        aspectRatio: '16:10',
      },
      {
        id: 'lite-multibot',
        src: `${LITE_RAW_BASE}/assets/screenshots/multibot.png`,
        alt: 'CUYARA Lite multi-bot profile isolation screen',
        caption: 'Multi-Bot Isolation — Separate authentication directories and independent bot configs.',
        aspectRatio: '16:10',
      },
      {
        id: 'lite-tools',
        src: `${LITE_RAW_BASE}/assets/screenshots/tools.png`,
        alt: 'CUYARA Lite personal tools including scheduler and QRIS utilities',
        caption: 'Personal & QRIS Tools — Scheduler, Vault, To-Do, Forwarder, and local QRIS tools.',
        aspectRatio: '3:2',
      },
    ],
    version: '1.1.0',
    versionCode: 7,
    apkSize: '159.2 MB',
    architecture: 'ARM64 (arm64-v8a)',
    architectures: ['ARM64 (arm64-v8a)'],
    minAndroidVersion: 'Android 8.0+ (minSdk 26, targetSdk 36)',
    packageName: 'com.cuyara.lite',
    sha256Checksum: 'd269f8380201a6e6e4583741744e700676f8e37cd346fb1d102e000b5a2f36fa',
    checksumUrl:
      'https://github.com/itsmecuya/CUYARA-Lite/releases/download/v1.1.0/CUYARA.Lite.v1.1.0.7.apk.sha256',
    updatedAt: '2026-12-09',
    releaseDate: '2026-12-09',
    releaseNotes:
      'CUYARA Lite v1.1.0 (Build 7) stable release expanding WhatsApp group protection, 34 automation features, Group Intelligence diagnostics, runtime recovery, multi-account isolation, personal tools, and QRIS utilities.',
    repositoryUrl: 'https://github.com/itsmecuya/CUYARA-Lite',
    downloadUrl:
      'https://github.com/itsmecuya/CUYARA-Lite/releases/download/v1.1.0/CUYARA.Lite.v1.1.0.7.apk',
    githubReleaseUrl: 'https://github.com/itsmecuya/CUYARA-Lite/releases/tag/v1.1.0',
    documentationSlug: 'cuyara-lite',
    supportStatus: 'active',
    ecosystemRole: 'Lightweight Standalone Bot Host Edition',
    relatedProductIds: ['cuyara-core', 'cuyara-pro'],
    compatibilityNotes:
      'Android 8.0+ (minSdk 26, targetSdk 36) on ARM64 (arm64-v8a). Direct upgrade preserves local state from v1.0.0 Build 5 and v1.1.0-rc.1 Build 6.',
    roadmapNote:
      'Stable streamlined edition track; continues expanding Group Intelligence, automation controls, and personal utilities.',
    versionHistory: [
      {
        version: '1.1.0',
        versionCode: 7,
        releaseDate: '2026-12-09',
        summary:
          'Stable release adding expanded group protection, 34 automation controls, Group Intelligence diagnostics, multi-account isolation, and personal/QRIS tools.',
        architecture: 'ARM64 (arm64-v8a)',
        apkSize: '159.2 MB',
        downloadUrl:
          'https://github.com/itsmecuya/CUYARA-Lite/releases/download/v1.1.0/CUYARA.Lite.v1.1.0.7.apk',
        githubReleaseUrl: 'https://github.com/itsmecuya/CUYARA-Lite/releases/tag/v1.1.0',
      },
    ],
    releaseSync: {
      source: 'baseline',
      syncedAt: null,
    },
  },
  {
    id: 'cuyax',
    name: 'CUYAX',
    slug: 'cuyax',
    tagline: 'Android media capture and download manager with multi-platform support.',
    description:
      'CUYAX is an Android media capture and download manager with Direct Capture across 18 supported platforms, a persistent concurrent download queue, Privacy Lock, Diagnostics Center, SHA-256 integrity checks, and certificate-pinned update validation. Experimental tools are identified separately and may change.',
    status: 'released',
    lifecycleStage: 'stable',
    visibility: 'public',
    sortOrder: 30,
    platform: 'Android',
    category: 'Android Utility',
    featured: true,
    recentlyUpdated: true,
    showInLatestUpdates: true,
    githubRepo: 'itsmecuya/CUYAX',
    developer: 'Surya Alfarizky',
    developerHandle: '@itsme.cuya',
    license: 'GPL-3.0-or-later',
    signingCertificateFingerprint: '3DA5A6ED49D76FB251CE45871458202FC7A8C468A8735F260FF2C749B7597856',
    logo: {
      assetUrl: null,
      monogram: 'CX',
      recommendedPath: 'public/assets/logos/cuyax.png',
    },
    features: [
      'Direct Capture across 18 supported platforms with live URL detection and Share Sheet Quick Save',
      'Persistent concurrent download queue with pause, resume, retry, and priority controls',
      'Privacy Lock with PIN and biometric authentication support',
      'Diagnostics Center with 20 redacted diagnostic endpoints',
      'SHA-256 integrity verification and certificate-pinned update validation',
      'Experimental Image to PDF, TikTok User Finder, and Username Checker tools',
    ],
    screenshots: [],
    version: '1.0.0',
    versionCode: 35,
    apkSize: '3.4 MB',
    architecture: 'arm64-v8a, armeabi-v7a, x86_64',
    architectures: ['arm64-v8a', 'armeabi-v7a', 'x86_64'],
    minAndroidVersion: 'Android 7.0+ (API 24)',
    packageName: 'com.cuyax.app',
    sha256Checksum: '853e6b702e72557e73872f29c332bbef14c467cf7f6d8caf46771902b440c087',
    checksumUrl: 'https://github.com/itsmecuya/CUYAX/releases/download/v1.0.0/SHA256SUMS.txt',
    updatedAt: '2026-12-11',
    releaseDate: '2026-12-11',
    releaseNotes:
      'CUYAX v1.0.0 (Build 35): Direct Capture across 18 platforms, persistent concurrent download queue, Privacy Lock, Diagnostics Center, SHA-256 integrity verification, and certificate-pinned updates.',
    repositoryUrl: 'https://github.com/itsmecuya/CUYAX',
    downloadUrl: 'https://github.com/itsmecuya/CUYAX/releases/download/v1.0.0/CUYAX-v1.0.0.apk',
    githubReleaseUrl: 'https://github.com/itsmecuya/CUYAX/releases/tag/v1.0.0',
    documentationSlug: 'cuyax',
    supportStatus: 'active',
    ecosystemRole: 'Android Media Capture & Download Utility',
    relatedProductIds: [],
    compatibilityNotes:
      'Android 7.0+ (minSdk 24, targetSdk 35), package com.cuyax.app supporting arm64-v8a, armeabi-v7a, and x86_64.',
    roadmapNote: 'Stable public release track. Subsequent versions are synchronized from GitHub Releases.',
    versionHistory: [
      {
        version: '1.0.0',
        tagName: 'v1.0.0',
        versionCode: 35,
        releaseDate: '2026-12-11',
        summary:
          'First public release with 18-platform Direct Capture, persistent concurrent downloads, Privacy Lock, diagnostics, and secure update checks.',
        apkSize: '3.4 MB',
        apkSizeBytes: 3595337,
        sha256Checksum: '853e6b702e72557e73872f29c332bbef14c467cf7f6d8caf46771902b440c087',
        checksumUrl: 'https://github.com/itsmecuya/CUYAX/releases/download/v1.0.0/SHA256SUMS.txt',
        downloadUrl: 'https://github.com/itsmecuya/CUYAX/releases/download/v1.0.0/CUYAX-v1.0.0.apk',
        githubReleaseUrl: 'https://github.com/itsmecuya/CUYAX/releases/tag/v1.0.0',
        releaseChannel: 'stable',
      },
    ],
    releaseSync: {
      source: 'baseline',
      syncedAt: null,
    },
  },
  {
    id: 'cuyara-pro',
    name: 'CUYARA Pro',
    slug: 'cuyara-pro',
    tagline: 'Extended capability edition of the CUYARA line, currently in development.',
    description:
      'CUYARA Pro expands the CUYARA product family with an upcoming extended edition. Public distribution stays disabled while active development continues.',
    status: 'in_development',
    lifecycleStage: 'development',
    visibility: 'public',
    sortOrder: 40,
    platform: 'Android',
    category: 'Extended Edition',
    featured: false,
    recentlyUpdated: false,
    githubRepo: null,
    logo: {
      assetUrl: null,
      monogram: 'CP',
      recommendedPath: 'public/assets/logos/cuyara-pro.png',
    },
    features: [],
    screenshots: [],
    version: null,
    versionCode: null,
    apkSize: null,
    architecture: null,
    minAndroidVersion: null,
    packageName: null,
    sha256Checksum: null,
    updatedAt: null,
    releaseDate: null,
    releaseNotes: null,
    repositoryUrl: null,
    downloadUrl: null,
    githubReleaseUrl: null,
    documentationSlug: 'cuyara-pro',
    supportStatus: 'internal-only',
    ecosystemRole: 'Extended Capability CUYARA Family Tier',
    relatedProductIds: ['cuyara-core', 'cuyara-lite'],
    roadmapNote:
      'Extended CUYARA capability track under internal engineering; distribution locked until release readiness.',
    versionHistory: [],
  },
  {
    id: 'dompet-detective',
    name: 'Dompet Detective',
    slug: 'dompet-detective',
    tagline: 'Personal finance inspection & tracking project in active development.',
    description:
      'Dompet Detective is an Android personal finance utility under active engineering by Surya Alfarizky. Final capabilities, visual documentation, and builds will be published upon first release.',
    status: 'in_development',
    lifecycleStage: 'development',
    visibility: 'public',
    sortOrder: 50,
    platform: 'Android',
    category: 'Finance & Utility',
    featured: false,
    recentlyUpdated: false,
    githubRepo: null,
    logo: {
      assetUrl: null,
      monogram: 'DD',
      recommendedPath: 'public/assets/logos/dompet-detective.png',
    },
    features: [],
    screenshots: [],
    version: null,
    versionCode: null,
    apkSize: null,
    architecture: null,
    minAndroidVersion: null,
    packageName: null,
    sha256Checksum: null,
    updatedAt: null,
    releaseDate: null,
    releaseNotes: null,
    repositoryUrl: null,
    downloadUrl: null,
    githubReleaseUrl: null,
    documentationSlug: 'dompet-detective',
    supportStatus: 'internal-only',
    ecosystemRole: 'Personal Finance Inspection Track',
    relatedProductIds: ['other-android-projects'],
    roadmapNote:
      'Active personal finance inspection prototype; public builds remain locked until first stable milestone.',
    versionHistory: [],
  },
  {
    id: 'ourspace',
    name: 'OURSPACE',
    slug: 'ourspace',
    tagline: 'Dedicated Android digital space project currently in development.',
    description:
      'OURSPACE is an upcoming Android product under ITSME CUYA. Product architecture, documentation details, and binary builds remain internal while development progresses.',
    status: 'in_development',
    lifecycleStage: 'development',
    visibility: 'public',
    sortOrder: 60,
    platform: 'Android',
    category: 'Digital Space',
    featured: false,
    recentlyUpdated: false,
    githubRepo: null,
    logo: {
      assetUrl: null,
      monogram: 'OS',
      recommendedPath: 'public/assets/logos/ourspace.png',
    },
    features: [],
    screenshots: [],
    version: null,
    versionCode: null,
    apkSize: null,
    architecture: null,
    minAndroidVersion: null,
    packageName: null,
    sha256Checksum: null,
    updatedAt: null,
    releaseDate: null,
    releaseNotes: null,
    repositoryUrl: null,
    downloadUrl: null,
    githubReleaseUrl: null,
    documentationSlug: 'ourspace',
    supportStatus: 'internal-only',
    ecosystemRole: 'Collaborative Digital Space Application',
    relatedProductIds: ['other-android-projects'],
    roadmapNote:
      'Internal digital space track; specifications and builds stay private during active development.',
    versionHistory: [],
  },
  {
    id: 'other-android-projects',
    name: 'Other Android Projects',
    slug: 'other-android-projects',
    tagline: 'Experimental builds, utilities, and secondary Android initiatives.',
    description:
      'Umbrella track covering ongoing Android experiments, focused internal utilities, and early-stage prototypes by @itsme.cuya prior to standalone product release.',
    status: 'in_development',
    lifecycleStage: 'development',
    visibility: 'public',
    sortOrder: 70,
    platform: 'Android',
    category: 'Experimental & Utilities',
    featured: false,
    recentlyUpdated: false,
    githubRepo: null,
    logo: {
      assetUrl: null,
      monogram: 'OA',
      recommendedPath: 'public/assets/logos/other-android-projects.png',
    },
    features: [],
    screenshots: [],
    version: null,
    versionCode: null,
    apkSize: null,
    architecture: null,
    minAndroidVersion: null,
    packageName: null,
    sha256Checksum: null,
    updatedAt: null,
    releaseDate: null,
    releaseNotes: null,
    repositoryUrl: null,
    downloadUrl: null,
    githubReleaseUrl: null,
    documentationSlug: 'other-android-projects',
    supportStatus: 'internal-only',
    ecosystemRole: 'Experimental Android Incubator Track',
    relatedProductIds: ['dompet-detective', 'ourspace'],
    roadmapNote:
      'Incubator umbrella for focused Android utilities and pre-release experiments prior to standalone graduation.',
    versionHistory: [],
  },
];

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
  cuyax: {
    'getting-started': {
      summary: 'Overview and platform support for CUYAX Android Media Downloader.',
      content: [
        'CUYAX (com.cuyax.app) is a local-first Android media capture and download manager built for Android 7.0+ (API 24, targetSdk 35) across arm64-v8a, armeabi-v7a, and x86_64.',
        'Save videos, audio tracks, photos, carousels, and PDFs across 18 platforms with zero user accounts, zero ads, and SHA-256 + certificate-pinned update verification.',
      ],
      isPendingProductDetails: false,
    },
    installation: {
      summary: 'Official APK verification and installation for CUYAX.',
      content: [
        '1. Download CUYAX-v1.0.0.apk from the ITSME CUYA Download Center or github.com/itsmecuya/CUYAX/releases/tag/v1.0.0.',
        '2. Verify SHA-256 digest 853e6b702e72557e73872f29c332bbef14c467cf7f6d8caf46771902b440c087 against SHA256SUMS.txt.',
        '3. Confirm APK signing certificate SHA-256 matches 3DA5A6ED49D76FB251CE45871458202FC7A8C468A8735F260FF2C749B7597856.',
      ],
      isPendingProductDetails: false,
    },
    'setup-guide': {
      summary: 'Permissions, Share Sheet Quick Save, and Privacy Lock setup.',
      content: [
        'Grant storage/media access if prompted so CUYAX can index saved files in the Download/CUYAX Gallery scanner.',
        'Optionally enable Privacy Lock under Settings using PIN + BiometricPrompt CryptoObject protection.',
      ],
      isPendingProductDetails: false,
    },
    'user-guide': {
      summary: 'Direct Capture, Batch URLs, Download Queue, and offline viewers.',
      content: [
        'Paste a link in Direct Capture or trigger Android Share Sheet Quick Save from supported social apps to queue downloads immediately.',
        'Manage 1-5 concurrent downloads with priority promotion, pause/resume/retry, built-in media player, and PDF exporter.',
      ],
      isPendingProductDetails: false,
    },
    features: {
      summary: 'Core and experimental features in CUYAX.',
      content: [
        'Live URL detection across 18 platforms (TikTok, Instagram, Twitter/X, Facebook, Threads, Spotify, Apple Music, Bandcamp, Bilibili, Douyin, RedNote, Pinterest, Pixiv, Reddit, TeraBox, Weibo, YouTube, SoundCloud).',
        'Persistent concurrent download queue, Local History vault, Privacy Lock, System Diagnostics, and Experimental Tools.',
      ],
      isPendingProductDetails: false,
    },
    faq: {
      summary: 'Answers on supported platforms, integrity checks, and privacy.',
      content: [
        'Q: Does CUYAX require an account or send analytics? A: No. CUYAX runs locally without user accounts, ads, or analytics tracking.',
        'Q: Why are YouTube or SoundCloud marked maintenance/partial? A: Upstream platform APIs and HLS streams evolve periodically and are tracked transparently in platform status notes.',
      ],
      isPendingProductDetails: false,
    },
    troubleshooting: {
      summary: 'Diagnostics Center and platform capture recovery steps.',
      content: [
        'Open System Diagnostics inside CUYAX Settings to probe 20 endpoints with automatic credential/token redaction.',
        'For YouTube or HLS streams, verify you are running the latest signed CUYAX release matching latest.json.',
      ],
      isPendingProductDetails: false,
    },
    'release-notes': {
      summary: 'Release history for CUYAX.',
      content: [
        'Latest stable release: v1.0.0 (Build 35, 2026-12-11, 3.4 MB) from github.com/itsmecuya/CUYAX/releases.',
      ],
      isPendingProductDetails: false,
    },
  },
};

export function buildDefaultDocSections(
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
      isPendingProductDetails: !isReleased,
    },
    {
      key: 'user-guide',
      title: 'User Guide',
      summary: `Core workflows and daily usage instructions for ${productName}.`,
      content: [
        `Detailed workflow documentation for ${productName} is maintained alongside its source repository.`,
      ],
      isPendingProductDetails: !isReleased,
    },
    {
      key: 'features',
      title: 'Features',
      summary: `Verified capabilities and functional overview for ${productName}.`,
      content: [
        `Verified feature documentation for ${productName} will appear here once finalized specifications are published by the developer.`,
      ],
      isPendingProductDetails: !isReleased,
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

export const baselineDocumentationByProduct: ProductDocumentation[] = baselineProducts.map(
  (product) => ({
    productId: product.id,
    productName: product.name,
    lastReviewed: product.updatedAt,
    sections: buildDefaultDocSections(product.id, product.name, product.status === 'released'),
  })
);

export const baselineChangelogEntries: ChangelogEntry[] = [
  {
    id: 'cuyax-1.0.0',
    productId: 'cuyax',
    version: '1.0.0',
    date: '2026-12-11',
    releaseTag: 'v1.0.0',
    summary:
      'CUYAX v1.0.0 (Build 35) — First public Android release featuring 18-platform Direct Capture, persistent concurrent download queue, Privacy Lock, System Diagnostics, and certificate-pinned update verification.',
    changes: {
      Added: [
        'Direct Capture engine supporting 18 platforms with single-URL, Batch multi-URL mode, and Android Share Sheet Quick Save.',
        'Persistent concurrent download queue (1-5 slots) with priority promotion, pause/resume/retry, and foreground notification.',
        'Local History vault, Download/CUYAX Gallery scanner, built-in gesture media player, and offline PDF viewer.',
        'System Diagnostics probing 20 endpoints with automatic credential/token redaction.',
      ],
      Security: [
        'Privacy Lock with PIN and Android BiometricPrompt CryptoObject hardening, Incognito mode, and allowBackup="false".',
        'Verified update validation with HTTPS host allowlist, SHA-256 verification, and signing certificate pinning.',
      ],
    },
  },
  {
    id: 'cuyara-core-1.0.0',
    productId: 'cuyara-core',
    version: '1.0.0',
    date: '2026-12-10',
    releaseTag: 'v1.0.0',
    summary:
      'CUYARA Core v1.0.0 — First public release featuring Android Dashboard, QR/Pairing WhatsApp automation, multi-account runtime, Plugin Registry, and Business Center foundation.',
    changes: {
      Added: [
        'Modern Android interface with real-time Dashboard.',
        'WhatsApp automation with QR Code and Pairing Code authentication.',
        'Multi-account isolated session architecture.',
        'Integrated Node.js runtime on Android (ARM64).',
        'Plugin Registry and API integration foundation.',
        'All-in-One Business Center foundation with inventory, POS, and printer setup.',
      ],
      Changed: ['More accurate Dashboard and live connection status telemetry.'],
      Fixed: [
        'Improved runtime stability and automatic background reconnection recovery.',
        'Fixed first-pairing Plugin Registry timeout handling.',
        'Improved request cancellation, retry, and deduplication behavior.',
        'Improved session persistence and Stop Bot handling.',
      ],
    },
  },
  {
    id: 'cuyara-lite-1.1.0',
    productId: 'cuyara-lite',
    version: '1.1.0',
    date: '2026-12-09',
    releaseTag: 'v1.1.0',
    summary:
      'CUYARA Lite v1.1.0 (Build 7) — Stable standalone release expanding WhatsApp group protection, 34 automation controls, Group Intelligence diagnostics, multi-account isolation, and personal/QRIS tools.',
    changes: {
      Added: [
        'Group Protection: expanded group moderation and safeguard controls.',
        'Group Automation: 34 centralized features unified in one configuration workspace.',
        'Group Intelligence: diagnostics, audit, recovery, and expanded status dashboard.',
        'Multi-Account: per-account session and configuration isolation.',
        'Personal Tools: Scheduler, Reminder, To-Do, Vault, and Forwarder utilities.',
        'QRIS Tools: local static and dynamic QRIS generation support.',
      ],
      Changed: [
        'Runtime Recovery: stronger automatic runtime and connection recovery.',
        'Direct upgrade path from v1.0.0 Build 5 or v1.1.0-rc.1 Build 6 preserving local data.',
      ],
    },
  },
];

export const baselineUpdatePosts: UpdatePost[] = [
  {
    id: 'hub-architecture-baseline',
    title: 'ITSME CUYA Developer Hub — Multi-Product Sync & Distribution Directory',
    category: 'Important Information',
    publishedAt: null,
    summary:
      'Automated multi-product directory for ITSME CUYA Android software, release verification, documentation, and changelog synchronization.',
    body: [
      'The ITSME CUYA Developer Hub serves as the central home for software products developed by Surya Alfarizky (@itsme.cuya).',
      'Released applications (CUYARA Core, CUYARA Lite, CUYAX) synchronize directly from their source repositories and GitHub Releases, while internal projects (CUYARA Pro, Dompet Detective, OURSPACE, Other Android Projects) remain locked until public release.',
      'Direct APK links, GitHub Release URLs, screenshots, and release notes are validated through the canonical catalog schema and SHA-256 verification gates.',
    ],
    isBaselineNotice: true,
  },
];
