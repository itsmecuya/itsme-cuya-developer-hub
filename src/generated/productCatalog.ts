/* eslint-disable */
// AUTO-GENERATED FILE by scripts/sync-hub.ts — DO NOT EDIT MANUALLY.
// Canonical synchronized catalog generated from registry/products.json, upstream product manifests, docs, assets, and GitHub Releases.

import type {
  ChangelogEntry,
  Product,
  ProductDocumentation,
  UpdatePost,
} from '../types/hub';
import type { HubSyncStatusReport } from '../types/manifest';

export const generatedAt: string = "2026-12-12T12:03:17.373Z";

export const generatedProducts: Product[] = [
  {
    "id": "cuyara-core",
    "name": "CUYARA Core",
    "slug": "cuyara-core",
    "tagline": "Flagship Android automation host, WhatsApp Multi-Device runtime, and Business Center suite.",
    "description": "CUYARA Core is the primary released Android application in the CUYARA suite by Surya Alfarizky (@itsme.cuya). Designed around an integrated Node.js runtime on Android, it combines multi-account WhatsApp automation, visual rule workflows, plugin registry management, POS, inventory, and thermal printing in a single APK.",
    "status": "released",
    "lifecycleStage": "stable",
    "visibility": "public",
    "sortOrder": 10,
    "platform": "Android",
    "category": "Core Application",
    "featured": true,
    "recentlyUpdated": true,
    "showInLatestUpdates": true,
    "githubRepo": "itsmecuya/CUYARA-Core",
    "developer": "Surya Alfarizky",
    "developerHandle": "@itsme.cuya",
    "logo": {
      "assetUrl": "/assets/products/cuyara-core/logo.svg",
      "monogram": "CC",
      "recommendedPath": "public/assets/logos/cuyara-core.png",
      "variant": "wide"
    },
    "banner": {
      "src": "/assets/products/cuyara-core/banner.svg",
      "alt": "CUYARA Core official hero banner",
      "aspectRatio": "1200 / 380"
    },
    "architectureDiagram": {
      "src": "/assets/products/cuyara-core/architecture-diagram.svg",
      "alt": "CUYARA Core runtime and system architecture diagram",
      "caption": "CUYARA Core system architecture diagram showing Android host, integrated runtime, automation studio, and business modules."
    },
    "features": [
      "Real-time Android Dashboard with embedded Node.js runtime health and connection monitoring",
      "WhatsApp Multi-Device automation supporting QR Code and Pairing Code session linking",
      "Multi-account isolated session architecture with automatic reconnection and runtime recovery",
      "Visual Automation Studio with conditional workflows and anti-loop safeguards",
      "Plugin Registry and API integration controls with improved pairing timeout handling",
      "All-in-One Business Center covering catalog inventory, POS checkout, and thermal printer output"
    ],
    "screenshots": [
      {
        "id": "core-mobile-dashboard",
        "src": "/assets/products/cuyara-core/screenshot-1-core-mobile-dashboard.png",
        "alt": "CUYARA Core mobile dashboard interface on Android viewport",
        "caption": "Mobile Dashboard — Live runtime status and quick control overview on Android.",
        "aspectRatio": "9:16"
      },
      {
        "id": "core-dashboard-overview",
        "src": "/assets/products/cuyara-core/screenshot-2-core-dashboard-overview.png",
        "alt": "CUYARA Core primary dashboard overview",
        "caption": "Dashboard Overview — Runtime controls, session telemetry, and feature summary.",
        "aspectRatio": "16:10"
      },
      {
        "id": "core-automation-studio",
        "src": "/assets/products/cuyara-core/screenshot-3-core-automation-studio.png",
        "alt": "CUYARA Core Automation Studio workflow builder",
        "caption": "Automation Studio — Conditional workflow rules and anti-loop automation workspace.",
        "aspectRatio": "16:10"
      },
      {
        "id": "core-pairing-session",
        "src": "/assets/products/cuyara-core/screenshot-4-core-pairing-session.png",
        "alt": "CUYARA Core WhatsApp pairing and session management",
        "caption": "Pairing & Session — QR Code and Pairing Code linking for isolated multi-account sessions.",
        "aspectRatio": "16:10"
      },
      {
        "id": "core-business-center",
        "src": "/assets/products/cuyara-core/screenshot-5-core-business-center.png",
        "alt": "CUYARA Core Business Center workspace",
        "caption": "Business Center — Integrated WhatsApp commerce and store management hub.",
        "aspectRatio": "16:10"
      },
      {
        "id": "core-business-inventory",
        "src": "/assets/products/cuyara-core/screenshot-6-core-business-inventory.png",
        "alt": "CUYARA Core Business Inventory module",
        "caption": "Business Inventory — Product catalog, stock tracking, and pricing controls.",
        "aspectRatio": "16:10"
      },
      {
        "id": "core-business-pos",
        "src": "/assets/products/cuyara-core/screenshot-7-core-business-pos.png",
        "alt": "CUYARA Core Point of Sale interface",
        "caption": "Business POS — Direct transaction and order processing interface.",
        "aspectRatio": "16:10"
      },
      {
        "id": "core-business-printer",
        "src": "/assets/products/cuyara-core/screenshot-8-core-business-printer.png",
        "alt": "CUYARA Core thermal printer and A4 invoice setup",
        "caption": "Thermal Printer & Invoice — Receipt formatting and Bluetooth/ESC-POS output setup.",
        "aspectRatio": "16:10"
      },
      {
        "id": "core-bot-features",
        "src": "/assets/products/cuyara-core/screenshot-9-core-bot-features.png",
        "alt": "CUYARA Core bot features and command toggles",
        "caption": "Bot Features — Modular feature toggles for group tools, media, and smart responses.",
        "aspectRatio": "16:10"
      },
      {
        "id": "core-system-settings",
        "src": "/assets/products/cuyara-core/screenshot-10-core-system-settings.png",
        "alt": "CUYARA Core system settings and runtime recovery options",
        "caption": "System Settings — Runtime diagnostics, battery/service persistence, and security preferences.",
        "aspectRatio": "16:10"
      }
    ],
    "version": "1.0.0",
    "versionCode": 1,
    "apkSize": "159.0 MB",
    "architecture": "ARM64 (arm64-v8a)",
    "architectures": [
      "ARM64 (arm64-v8a)"
    ],
    "minAndroidVersion": "Android 8.0+ (API 26)",
    "packageName": "com.cuyara.core",
    "sha256Checksum": "1ff0ab35c0bab62f3dee8804571e98d551ddbad6804bb6184f3f7c2baa002104",
    "checksumUrl": "https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/CUYARA.Core.v1.0.0.1.apk.sha256",
    "updatedAt": "2026-12-10",
    "releaseDate": "2026-12-10",
    "releaseNotes": "Modern Android interface with real-time Dashboard; WhatsApp automation with QR Code & Pairing Code; Improved runtime stability and background recovery.",
    "repositoryUrl": "https://github.com/itsmecuya/CUYARA-Core",
    "downloadUrl": "https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/CUYARA.Core.v1.0.0.1.apk",
    "githubReleaseUrl": "https://github.com/itsmecuya/CUYARA-Core/releases/tag/v1.0.0",
    "documentationSlug": "cuyara-core",
    "supportStatus": "active",
    "ecosystemRole": "Primary Android Automation & Business Host",
    "relatedProductIds": [
      "cuyara-lite",
      "cuyara-pro"
    ],
    "compatibilityNotes": "Android 8.0+ (API 26) on ARM64 (arm64-v8a) devices. Embedded Node.js runtime requires ~160 MB APK footprint plus local session storage.",
    "roadmapNote": "Stable primary release track; incremental stability and Business Center refinements follow via GitHub Releases.",
    "versionHistory": [
      {
        "version": "1.0.0",
        "tagName": "v1.0.0",
        "versionCode": 1,
        "releaseDate": "2026-12-10",
        "publishedAt": "2026-12-10T19:14:13Z",
        "summary": "Modern Android interface with real-time Dashboard; WhatsApp automation with QR Code & Pairing Code; Improved runtime stability and background recovery.",
        "architecture": "ARM64 (arm64-v8a)",
        "apkSize": "159.0 MB",
        "apkSizeBytes": 166748827,
        "sha256Checksum": "1ff0ab35c0bab62f3dee8804571e98d551ddbad6804bb6184f3f7c2baa002104",
        "checksumUrl": "https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/CUYARA.Core.v1.0.0.1.apk.sha256",
        "downloadCount": 8,
        "downloadUrl": "https://github.com/itsmecuya/CUYARA-Core/releases/download/v1.0.0/CUYARA.Core.v1.0.0.1.apk",
        "githubReleaseUrl": "https://github.com/itsmecuya/CUYARA-Core/releases/tag/v1.0.0",
        "releaseChannel": "stable"
      }
    ],
    "releaseSync": {
      "source": "github-live",
      "syncedAt": "2026-12-12T12:03:18.380Z",
      "stale": false,
      "rateLimited": false,
      "errorMessage": null,
      "lastHttpStatus": null
    },
    "website": null,
    "license": null,
    "accentColor": null,
    "signingCertificateFingerprint": null,
    "releasePublishedAt": "2026-12-10T19:14:13Z",
    "syncMetadata": {
      "manifestSource": "repo-derived",
      "manifestPath": null,
      "sourceCommitSha": "efe1adad41073c1abb2a84a0956e487175b3429e",
      "syncedAt": "2026-12-12T12:03:17.373Z",
      "migrationStatus": "pending-manifest",
      "importedAssetsCount": 13,
      "importedDocsCount": 2
    }
  },
  {
    "id": "cuyara-lite",
    "name": "CUYARA Lite",
    "slug": "cuyara-lite",
    "tagline": "Standalone on-device WhatsApp bot host built for streamlined Android control without VPS or Termux.",
    "description": "CUYARA Lite is the streamlined released edition of the CUYARA Android family. It bundles an embedded runtime directly inside one Android APK to run Multi-Device automation, 34 group moderation and protection controls, multi-account isolation, and local personal productivity utilities without external servers.",
    "status": "released",
    "lifecycleStage": "stable",
    "visibility": "public",
    "sortOrder": 20,
    "platform": "Android",
    "category": "Lightweight Edition",
    "featured": true,
    "recentlyUpdated": true,
    "showInLatestUpdates": true,
    "githubRepo": "itsmecuya/CUYARA-Lite",
    "developer": "Surya Alfarizky",
    "developerHandle": "@itsme.cuya",
    "logo": {
      "assetUrl": "/assets/products/cuyara-lite/logo.jpg",
      "monogram": "CL",
      "recommendedPath": "public/assets/logos/cuyara-lite.png",
      "variant": "square"
    },
    "banner": {
      "src": "/assets/products/cuyara-lite/banner.jpg",
      "alt": "CUYARA Lite official product banner",
      "aspectRatio": "1376 / 768"
    },
    "features": [
      "Improved WhatsApp connection stability and automatic recovery.",
      "Enhanced handler & dispatcher initialization.",
      "Improved Start, Stop, and Reconnect behavior.",
      "Better network recovery and background runtime handling.",
      "Refined dashboard, system status, and notifications.",
      "Redesigned interface for a cleaner, more professional experience.",
      "More reliable session persistence.",
      "Improved socket health monitoring.",
      "Better runtime diagnostics and status reporting.",
      "Updated Android runtime assets and internal components.",
      "Existing installation and signing identity preserved."
    ],
    "screenshots": [
      {
        "id": "lite-dashboard",
        "src": "/assets/products/cuyara-lite/screenshot-1-lite-dashboard.png",
        "alt": "CUYARA Lite main dashboard interface",
        "caption": "Dashboard — Standalone host status, uptime overview, and bot runtime switches.",
        "aspectRatio": "16:10"
      },
      {
        "id": "lite-connection",
        "src": "/assets/products/cuyara-lite/screenshot-2-lite-connection.png",
        "alt": "CUYARA Lite pairing and WhatsApp connection view",
        "caption": "Connection & Pairing — Device linking and session reconnection controls.",
        "aspectRatio": "16:10"
      },
      {
        "id": "lite-features",
        "src": "/assets/products/cuyara-lite/screenshot-3-lite-features.png",
        "alt": "CUYARA Lite bot features and group automation toggles",
        "caption": "Features & Commands — Group protection, smart replies, and media automation switches.",
        "aspectRatio": "16:10"
      },
      {
        "id": "lite-multibot",
        "src": "/assets/products/cuyara-lite/screenshot-4-lite-multibot.png",
        "alt": "CUYARA Lite multi-bot profile isolation screen",
        "caption": "Multi-Bot Isolation — Separate authentication directories and independent bot configs.",
        "aspectRatio": "16:10"
      },
      {
        "id": "lite-tools",
        "src": "/assets/products/cuyara-lite/screenshot-5-lite-tools.png",
        "alt": "CUYARA Lite personal tools including scheduler and QRIS utilities",
        "caption": "Personal & QRIS Tools — Scheduler, Vault, To-Do, Forwarder, and local QRIS tools.",
        "aspectRatio": "3:2"
      }
    ],
    "version": "1.1.1",
    "versionCode": 8,
    "apkSize": "159.3 MB",
    "architecture": "ARM64 (arm64-v8a)",
    "architectures": [
      "ARM64 (arm64-v8a)"
    ],
    "minAndroidVersion": "Android 8.0+ (minSdk 26, targetSdk 36)",
    "packageName": "com.cuyara.lite",
    "sha256Checksum": "315fec5a006750a5dc1cd5c9eb288c1d0255d82fbc04bf7a47a5ec7bfe7c6183",
    "checksumUrl": "https://github.com/itsmecuya/CUYARA-Lite/releases/download/v1.1.1/CUYARA.Lite.v1.1.1.8.apk.sha256",
    "updatedAt": "2026-12-11",
    "releaseDate": "2026-12-11",
    "releaseNotes": "Improved WhatsApp connection stability and automatic recovery; Enhanced handler & dispatcher initialization.",
    "repositoryUrl": "https://github.com/itsmecuya/CUYARA-Lite",
    "downloadUrl": "https://github.com/itsmecuya/CUYARA-Lite/releases/download/v1.1.1/CUYARA.Lite.v1.1.1.8.apk",
    "githubReleaseUrl": "https://github.com/itsmecuya/CUYARA-Lite/releases/tag/v1.1.1",
    "documentationSlug": "cuyara-lite",
    "supportStatus": "active",
    "ecosystemRole": "Lightweight Standalone Bot Host Edition",
    "relatedProductIds": [
      "cuyara-core",
      "cuyara-pro"
    ],
    "compatibilityNotes": "Android 8.0+ (minSdk 26, targetSdk 36) on ARM64 (arm64-v8a). Direct upgrade preserves local state from v1.0.0 Build 5 and v1.1.0-rc.1 Build 6.",
    "roadmapNote": "Stable streamlined edition track; continues expanding Group Intelligence, automation controls, and personal utilities.",
    "versionHistory": [
      {
        "version": "1.1.1",
        "tagName": "v1.1.1",
        "versionCode": 8,
        "releaseDate": "2026-12-11",
        "publishedAt": "2026-12-11T02:57:11Z",
        "summary": "Improved WhatsApp connection stability and automatic recovery; Enhanced handler & dispatcher initialization.",
        "architecture": "ARM64 (arm64-v8a)",
        "apkSize": "159.3 MB",
        "apkSizeBytes": 167030353,
        "sha256Checksum": "315fec5a006750a5dc1cd5c9eb288c1d0255d82fbc04bf7a47a5ec7bfe7c6183",
        "checksumUrl": "https://github.com/itsmecuya/CUYARA-Lite/releases/download/v1.1.1/CUYARA.Lite.v1.1.1.8.apk.sha256",
        "downloadCount": 3,
        "downloadUrl": "https://github.com/itsmecuya/CUYARA-Lite/releases/download/v1.1.1/CUYARA.Lite.v1.1.1.8.apk",
        "githubReleaseUrl": "https://github.com/itsmecuya/CUYARA-Lite/releases/tag/v1.1.1",
        "releaseChannel": "stable"
      },
      {
        "version": "1.1.0",
        "tagName": "v1.1.0",
        "versionCode": 7,
        "releaseDate": "2026-12-09",
        "publishedAt": "2026-12-09T16:14:46Z",
        "summary": "CUYARA Lite v1.1.0 merupakan pembaruan besar yang memperluas kemampuan otomasi WhatsApp langsung dari perangkat Android. Rilis ini membawa peningkatan signifikan pada manajemen grup, moderasi otomatis, multi-account, pemulihan koneksi, serta berbagai fitur produktivitas pribadi. Bukan sekadar pembaruan tampilan. Ini ad",
        "architecture": "ARM64 (arm64-v8a)",
        "apkSize": "159.2 MB",
        "apkSizeBytes": 166919341,
        "sha256Checksum": "d269f8380201a6e6e4583741744e700676f8e37cd346fb1d102e000b5a2f36fa",
        "checksumUrl": "https://github.com/itsmecuya/CUYARA-Lite/releases/download/v1.1.0/CUYARA.Lite.v1.1.0.7.apk.sha256",
        "downloadCount": 8,
        "downloadUrl": "https://github.com/itsmecuya/CUYARA-Lite/releases/download/v1.1.0/CUYARA.Lite.v1.1.0.7.apk",
        "githubReleaseUrl": "https://github.com/itsmecuya/CUYARA-Lite/releases/tag/v1.1.0",
        "releaseChannel": "stable"
      }
    ],
    "releaseSync": {
      "source": "github-live",
      "syncedAt": "2026-12-12T12:03:19.342Z",
      "stale": false,
      "rateLimited": false,
      "errorMessage": null,
      "lastHttpStatus": null
    },
    "website": null,
    "license": null,
    "accentColor": null,
    "architectureDiagram": null,
    "signingCertificateFingerprint": null,
    "releasePublishedAt": "2026-12-11T02:57:11Z",
    "syncMetadata": {
      "manifestSource": "repo-derived",
      "manifestPath": null,
      "sourceCommitSha": "6414ba1b2eeb2cf77888c9a30f02391c5f3b9e72",
      "syncedAt": "2026-12-12T12:03:17.373Z",
      "migrationStatus": "pending-manifest",
      "importedAssetsCount": 7,
      "importedDocsCount": 2
    }
  },
  {
    "id": "cuyax",
    "name": "CUYAX",
    "slug": "cuyax",
    "tagline": "Local-first Android media downloader across 18 platforms with queue scheduling, biometric vault, and verified updates.",
    "description": "CUYAX (com.cuyax.app) is a GPL-3.0-or-later Android media downloader developed by Surya Alfarizky (@itsme.cuya) with an Obsidian-Black & Electric Pink identity. It saves videos, audio, photos, carousels, and PDFs across 18 supported platforms directly on-device without accounts, ads, or analytics tracking, backed by a persistent concurrent download queue, Android Share Sheet Quick Save, Privacy Lock (PIN + CryptoObject BiometricPrompt), and SHA-256 + certificate-pinned update verification.",
    "status": "released",
    "lifecycleStage": "stable",
    "visibility": "public",
    "sortOrder": 30,
    "platform": "Android",
    "category": "Media Utility / Android Downloader",
    "featured": true,
    "recentlyUpdated": true,
    "showInLatestUpdates": true,
    "githubRepo": "itsmecuya/CUYAX",
    "developer": "SURYA ALFARIZKY",
    "developerHandle": "@ITSME.CUYA",
    "license": "GPL-3.0-or-later",
    "signingCertificateFingerprint": "3DA5A6ED49D76FB251CE45871458202FC7A8C468A8735F260FF2C749B7597856",
    "logo": {
      "assetUrl": "/assets/products/cuyax/logo.svg",
      "monogram": "CX",
      "recommendedPath": "public/assets/logos/cuyax.png",
      "variant": "square"
    },
    "features": [
      "Live URL detection across 18 platforms with single capture, Batch multi-URL mode, and Android Share Sheet Quick Save",
      "Persistent concurrent download queue (1-5 slots) with priority promotion, pause/resume/retry, duplicate URL prevention, and foreground Cancel notification",
      "Local History vault, Download/CUYAX Gallery scanner, built-in gesture media player, and offline PDF viewer/exporter",
      "Privacy Lock with local PIN and Android BiometricPrompt CryptoObject hardening, Incognito mode, and allowBackup=\"false\"",
      "System Diagnostics probing 20 endpoints with automatic credential/token redaction and adaptive Obsidian Dark / Daylight Light themes across 11 languages",
      "Verified Android auto-updater reading itsmecuya/CUYAX/main/latest.json with HTTPS host allowlist, SHA-256 verification, and signing certificate pinning"
    ],
    "screenshots": [
      {
        "id": "cuyax-splash-theme",
        "src": "/assets/products/cuyax/screenshot-1-cuyax-splash-theme.png",
        "alt": "CUYAX splash screen and adaptive Obsidian-Black & Electric Pink theme",
        "caption": "Splash & Adaptive Theme — Obsidian-Black & Electric Pink identity with system theme support.",
        "aspectRatio": "9:16"
      },
      {
        "id": "cuyax-home-capture",
        "src": "/assets/products/cuyax/screenshot-2-cuyax-home-capture.png",
        "alt": "CUYAX home direct capture deck with live 18-platform URL detection",
        "caption": "Direct Capture — Live 18-platform URL detection, Paste/Analyze controls, and Batch mode.",
        "aspectRatio": "9:16"
      },
      {
        "id": "cuyax-download-queue",
        "src": "/assets/products/cuyax/screenshot-3-cuyax-download-queue.png",
        "alt": "CUYAX floating download bubble showing concurrent queue and ETA telemetry",
        "caption": "Download Queue — Persistent concurrent slots, priority promotion, pause/resume, and speed/ETA telemetry.",
        "aspectRatio": "9:16"
      },
      {
        "id": "cuyax-settings-diagnostics",
        "src": "/assets/products/cuyax/screenshot-4-cuyax-settings-diagnostics.png",
        "alt": "CUYAX System Diagnostics view inside Settings",
        "caption": "System Diagnostics — 20-endpoint connectivity check with automatic token and credential redaction.",
        "aspectRatio": "9:16"
      },
      {
        "id": "cuyax-about-developer",
        "src": "/assets/products/cuyax/screenshot-5-cuyax-about-developer.png",
        "alt": "CUYAX About Developer profile for Surya Alfarizky and QRIS donation card",
        "caption": "About Developer — Surya Alfarizky (@ITSME.CUYA) official channels and QRIS support card.",
        "aspectRatio": "9:16"
      }
    ],
    "version": "1.0.0",
    "versionCode": 35,
    "apkSize": "3.4 MB",
    "architecture": "arm64-v8a, armeabi-v7a, x86_64",
    "architectures": [
      "arm64-v8a",
      "armeabi-v7a",
      "x86_64"
    ],
    "minAndroidVersion": "Android 7.0+ (minSdk 24, targetSdk 35)",
    "packageName": "com.cuyax.app",
    "sha256Checksum": "853e6b702e72557e73872f29c332bbef14c467cf7f6d8caf46771902b440c087",
    "checksumUrl": "https://github.com/itsmecuya/CUYAX/releases/download/v1.0.0/SHA256SUMS.txt",
    "updatedAt": "2026-12-11",
    "releaseDate": "2026-12-11",
    "releaseNotes": "CUYAX menghadirkan platform downloader Android dengan sistem pengambilan media multi-platform, manajemen unduhan terintegrasi, dan kontrol privasi yang lebih baik. Fitur eksperimental masih dapat mengalami perubahan dan belum dijamin stabil.",
    "repositoryUrl": "https://github.com/itsmecuya/CUYAX",
    "downloadUrl": "https://github.com/itsmecuya/CUYAX/releases/download/v1.0.0/CUYAX-v1.0.0.apk",
    "githubReleaseUrl": "https://github.com/itsmecuya/CUYAX/releases/tag/v1.0.0",
    "documentationSlug": "cuyax",
    "supportStatus": "active",
    "ecosystemRole": "Local-First Multi-Platform Media Downloader",
    "relatedProductIds": [],
    "compatibilityNotes": "Android 7.0+ (minSdk 24, targetSdk 35) supporting arm64-v8a, armeabi-v7a, and x86_64. iOS release is not yet published.",
    "roadmapNote": "Pre-release public distribution package ready; awaiting physical Android QA, real screenshot capture, signed release APK, and GPL-3.0 corresponding-source archive.",
    "versionHistory": [
      {
        "version": "1.0.0",
        "tagName": "v1.0.0",
        "versionCode": 35,
        "releaseDate": "2026-12-11",
        "publishedAt": "2026-12-11T09:18:23Z",
        "summary": "CUYAX menghadirkan platform downloader Android dengan sistem pengambilan media multi-platform, manajemen unduhan terintegrasi, dan kontrol privasi yang lebih baik. Fitur eksperimental masih dapat mengalami perubahan dan belum dijamin stabil.",
        "architecture": "arm64-v8a, armeabi-v7a, x86_64",
        "apkSize": "3.4 MB",
        "apkSizeBytes": 3595337,
        "sha256Checksum": "853e6b702e72557e73872f29c332bbef14c467cf7f6d8caf46771902b440c087",
        "checksumUrl": "https://github.com/itsmecuya/CUYAX/releases/download/v1.0.0/SHA256SUMS.txt",
        "downloadCount": 5,
        "downloadUrl": "https://github.com/itsmecuya/CUYAX/releases/download/v1.0.0/CUYAX-v1.0.0.apk",
        "githubReleaseUrl": "https://github.com/itsmecuya/CUYAX/releases/tag/v1.0.0",
        "releaseChannel": "stable"
      }
    ],
    "releaseSync": {
      "source": "github-live",
      "syncedAt": "2026-12-12T12:03:20.229Z",
      "stale": false,
      "rateLimited": false,
      "errorMessage": null,
      "lastHttpStatus": null
    },
    "website": null,
    "accentColor": "#FF4FA3",
    "banner": null,
    "architectureDiagram": null,
    "supportedPlatforms": [
      "TikTok",
      "Instagram",
      "Twitter / X",
      "Facebook",
      "Threads",
      "Spotify",
      "Apple Music",
      "Bandcamp",
      "Bilibili",
      "Douyin",
      "RedNote",
      "Pinterest",
      "Pixiv",
      "Reddit",
      "TeraBox",
      "Weibo",
      "YouTube",
      "SoundCloud"
    ],
    "integrations": [
      {
        "name": "YouTube",
        "status": "maintenance",
        "note": "Affected by third-party HTTP 403 / key rotation; scheduled for next signed scraper update."
      },
      {
        "name": "SoundCloud",
        "status": "partial",
        "note": "Public track metadata resolves; many tracks stream HLS (.m3u8) without progressive MP3."
      }
    ],
    "releasePublishedAt": "2026-12-11T09:18:23Z",
    "syncMetadata": {
      "manifestSource": "remote-manifest",
      "manifestPath": "developer-hub/cuyax.product.json",
      "sourceCommitSha": "d4bcc358d602328759e60a752bfeedee56f17940",
      "syncedAt": "2026-12-12T12:03:17.373Z",
      "migrationStatus": "synced",
      "importedAssetsCount": 6,
      "importedDocsCount": 8
    }
  },
  {
    "id": "cuyara-pro",
    "name": "CUYARA Pro",
    "slug": "cuyara-pro",
    "tagline": "Extended capability edition of the CUYARA line, currently in development.",
    "description": "CUYARA Pro expands the CUYARA product family with an upcoming extended edition. Public distribution stays disabled while active development continues.",
    "status": "in_development",
    "lifecycleStage": "development",
    "visibility": "public",
    "sortOrder": 40,
    "platform": "Android",
    "category": "Extended Edition",
    "featured": false,
    "recentlyUpdated": false,
    "githubRepo": null,
    "logo": {
      "assetUrl": null,
      "monogram": "CP",
      "recommendedPath": "public/assets/logos/cuyara-pro.png"
    },
    "features": [],
    "screenshots": [],
    "version": null,
    "versionCode": null,
    "apkSize": null,
    "architecture": null,
    "minAndroidVersion": null,
    "packageName": null,
    "sha256Checksum": null,
    "updatedAt": null,
    "releaseDate": null,
    "releaseNotes": null,
    "repositoryUrl": null,
    "downloadUrl": null,
    "githubReleaseUrl": null,
    "documentationSlug": "cuyara-pro",
    "supportStatus": "internal-only",
    "ecosystemRole": "Extended Capability CUYARA Family Tier",
    "relatedProductIds": [
      "cuyara-core",
      "cuyara-lite"
    ],
    "roadmapNote": "Extended CUYARA capability track under internal engineering; distribution locked until release readiness.",
    "versionHistory": [],
    "syncMetadata": {
      "manifestSource": "baseline-manual",
      "migrationStatus": "pending-repository",
      "syncedAt": null
    }
  },
  {
    "id": "dompet-detective",
    "name": "Dompet Detective",
    "slug": "dompet-detective",
    "tagline": "Personal finance inspection & tracking project in active development.",
    "description": "Dompet Detective is an Android personal finance utility under active engineering by Surya Alfarizky. Final capabilities, visual documentation, and builds will be published upon first release.",
    "status": "in_development",
    "lifecycleStage": "development",
    "visibility": "public",
    "sortOrder": 50,
    "platform": "Android",
    "category": "Finance & Utility",
    "featured": false,
    "recentlyUpdated": false,
    "githubRepo": null,
    "logo": {
      "assetUrl": null,
      "monogram": "DD",
      "recommendedPath": "public/assets/logos/dompet-detective.png"
    },
    "features": [],
    "screenshots": [],
    "version": null,
    "versionCode": null,
    "apkSize": null,
    "architecture": null,
    "minAndroidVersion": null,
    "packageName": null,
    "sha256Checksum": null,
    "updatedAt": null,
    "releaseDate": null,
    "releaseNotes": null,
    "repositoryUrl": null,
    "downloadUrl": null,
    "githubReleaseUrl": null,
    "documentationSlug": "dompet-detective",
    "supportStatus": "internal-only",
    "ecosystemRole": "Personal Finance Inspection Track",
    "relatedProductIds": [
      "other-android-projects"
    ],
    "roadmapNote": "Active personal finance inspection prototype; public builds remain locked until first stable milestone.",
    "versionHistory": [],
    "syncMetadata": {
      "manifestSource": "baseline-manual",
      "migrationStatus": "pending-repository",
      "syncedAt": null
    }
  },
  {
    "id": "ourspace",
    "name": "OURSPACE",
    "slug": "ourspace",
    "tagline": "Dedicated Android digital space project currently in development.",
    "description": "OURSPACE is an upcoming Android product under ITSME CUYA. Product architecture, documentation details, and binary builds remain internal while development progresses.",
    "status": "in_development",
    "lifecycleStage": "development",
    "visibility": "public",
    "sortOrder": 60,
    "platform": "Android",
    "category": "Digital Space",
    "featured": false,
    "recentlyUpdated": false,
    "githubRepo": null,
    "logo": {
      "assetUrl": null,
      "monogram": "OS",
      "recommendedPath": "public/assets/logos/ourspace.png"
    },
    "features": [],
    "screenshots": [],
    "version": null,
    "versionCode": null,
    "apkSize": null,
    "architecture": null,
    "minAndroidVersion": null,
    "packageName": null,
    "sha256Checksum": null,
    "updatedAt": null,
    "releaseDate": null,
    "releaseNotes": null,
    "repositoryUrl": null,
    "downloadUrl": null,
    "githubReleaseUrl": null,
    "documentationSlug": "ourspace",
    "supportStatus": "internal-only",
    "ecosystemRole": "Collaborative Digital Space Application",
    "relatedProductIds": [
      "other-android-projects"
    ],
    "roadmapNote": "Internal digital space track; specifications and builds stay private during active development.",
    "versionHistory": [],
    "syncMetadata": {
      "manifestSource": "baseline-manual",
      "migrationStatus": "pending-repository",
      "syncedAt": null
    }
  },
  {
    "id": "other-android-projects",
    "name": "Other Android Projects",
    "slug": "other-android-projects",
    "tagline": "Experimental builds, utilities, and secondary Android initiatives.",
    "description": "Umbrella track covering ongoing Android experiments, focused internal utilities, and early-stage prototypes by @itsme.cuya prior to standalone product release.",
    "status": "in_development",
    "lifecycleStage": "development",
    "visibility": "public",
    "sortOrder": 70,
    "platform": "Android",
    "category": "Experimental & Utilities",
    "featured": false,
    "recentlyUpdated": false,
    "githubRepo": null,
    "logo": {
      "assetUrl": null,
      "monogram": "OA",
      "recommendedPath": "public/assets/logos/other-android-projects.png"
    },
    "features": [],
    "screenshots": [],
    "version": null,
    "versionCode": null,
    "apkSize": null,
    "architecture": null,
    "minAndroidVersion": null,
    "packageName": null,
    "sha256Checksum": null,
    "updatedAt": null,
    "releaseDate": null,
    "releaseNotes": null,
    "repositoryUrl": null,
    "downloadUrl": null,
    "githubReleaseUrl": null,
    "documentationSlug": "other-android-projects",
    "supportStatus": "internal-only",
    "ecosystemRole": "Experimental Android Incubator Track",
    "relatedProductIds": [
      "dompet-detective",
      "ourspace"
    ],
    "roadmapNote": "Incubator umbrella for focused Android utilities and pre-release experiments prior to standalone graduation.",
    "versionHistory": [],
    "syncMetadata": {
      "manifestSource": "baseline-manual",
      "migrationStatus": "pending-repository",
      "syncedAt": null
    }
  }
];

export const generatedDocumentationByProduct: ProductDocumentation[] = [
  {
    "productId": "cuyara-core",
    "productName": "CUYARA Core",
    "lastReviewed": "2026-12-10",
    "sourceCommitSha": "efe1adad41073c1abb2a84a0956e487175b3429e",
    "sections": [
      {
        "key": "getting-started",
        "title": "Getting Started",
        "summary": "!CUYARA Core Hero Banner",
        "content": [
          "!CUYARA Core Hero Banner",
          "![Package ID](https://github.com/itsmecuya/CUYARA-Core/releases/latest) ![Platform](https://github.com/itsmecuya/CUYARA-Core) ![Theme](https://github.com/itsmecuya/CUYARA-Core) ![Developer](https://trakteer.com/itsme.cuya)",
          "Tentang Aplikasi · Fitur Utama · Persyaratan · Cara Instalasi · Panduan Pairing · Business Center · Printer Thermal · Troubleshooting · Download · Dukung Developer",
          "Klik untuk buka/tutup navigasi panduan lengkap",
          "CUYARA Core (com.cuyara.core) adalah aplikasi Android mandiri yang menggabungkan Bot Otomasi WhatsApp, Studio Alur Kerja Visual, Pusat Bisnis Terpadu (POS Kasir, Stok, Toko WhatsApp, Laporan Laba Rugi), dan Cetak Struk Printer Thermal langsung dari smartphone Anda — tanpa perlu menginstal Termux dan tanpa wajib menyewa server VPS bulanan.",
          "!Cara Kerja CUYARA Core",
          "Pemisahan Penuh dengan CUYARA Lite (com.cuyara.lite): CUYARA Core adalah aplikasi yang terpisah sepenuhnya dari CUYARA Lite. Keduanya memiliki identitas aplikasi, penyimpanan data, dan sesi WhatsApp sendiri sehingga bisa dipasang bersamaan tanpa saling menimpa. Anda cukup menautkan akun WhatsApp baru melalui QR Code atau Pairing Code di dalam CUYARA Core.",
          "Sebagai komitmen keterbukaan kepada pengguna, berikut status aktual setiap bagian aplikasi pada versi saat ini:",
          "!Fitur WhatsApp Automation",
          "Otomasi Status, Media &amp; Perlindungan Chat Auto-Read Story, Auto-Like dengan emoji pilihan, unduh media status &amp; foto/video sekali lihat ( View Once ), tangkap pesan yang dihapus ( Anti-Delete ) atau diubah ( Anti-Edit ), tolak panggilan tak diinginkan, serta publikasi story langsung dari aplikasi.",
          "Visual Automation Studio, Smart Grup &amp; Personal Tools Susun aturan otomatis IF / ELSE-IF / ELSE , aktifkan balas kata kunci, mode AFK ( #afk ), jam operasional toko, jadwalkan pengiriman pesan berulang ( #jadwal ), pengingat ( #ingat / #todo ), catatan lokal ( #vault ), serta 34 fitur moderasi grup WhatsApp.",
          "!Fitur Business Center"
        ],
        "bullets": [
          "Apa Itu CUYARA Core? (#-apa-itu-cuyara-core)",
          "Tujuan & Manfaat Aplikasi (#-tujuan--manfaat-aplikasi)",
          "Siapa yang Cocok Menggunakan? (#-siapa-yang-cocok-menggunakan)",
          "Status Fitur Jujur (Verified vs Testing vs Planned) (#-status-fitur-jujur)",
          "Fitur yang Tersedia (#-fitur-yang-tersedia)",
          "Galeri Tampilan Aplikasi (Screenshot Nyata) (#-galeri-tampilan-aplikasi)",
          "Kelebihan & Kekurangan (#-kelebihan--kekurangan)",
          "Persyaratan Perangkat & Android (#-persyaratan-perangkat--android)",
          "Cara Instalasi (#-cara-instalasi)",
          "Cara Pairing WhatsApp (QR & Pairing Code) (#-cara-pairing-whatsapp)",
          "Cara Menjalankan & Menghentikan Bot (#-cara-menjalankan--menghentikan-bot)",
          "Panduan Dashboard (#-panduan-dashboard)",
          "Panduan Konfigurasi & Pengaturan (#-panduan-konfigurasi--pengaturan)",
          "Panduan Fitur Automation (#-panduan-fitur-automation)",
          "Panduan Business Center, POS & Inventori (#-panduan-business-center-pos--inventori)",
          "Panduan Printer Thermal & Invoice A4 (#-panduan-printer-thermal--invoice-a4)",
          "Panduan Koneksi & Pemulihan Otomatis (#-panduan-koneksi--pemulihan-otomatis)",
          "Pengelolaan Sesi & Keamanan Akun (#-pengelolaan-sesi--keamanan-akun)"
        ],
        "tables": [
          {
            "headers": [
              "Profil Pengguna",
              "Kegunaan Utama di CUYARA Core"
            ],
            "rows": [
              [
                "Pemilik Toko / UMKM / Online Shop",
                "Membuka kasir POS, mencatat modal & HPP, menerima pesanan otomatis via chat WhatsApp (#katalog / #checkout), memantau omzet & laba rugi, serta mencetak struk belanja."
              ],
              [
                "Admin Grup & Komunitas WhatsApp",
                "Menjalankan 34 fitur moderasi pintar (anti-link, anti-toxic, sambutan anggota baru, peringatan otomatis, anti-tag story grup)."
              ],
              [
                "Pengguna Produktivitas Pribadi",
                "Auto-Read & Auto-Like Story, simpan media status & foto sekali lihat (View Once), arsip pesan yang dihapus/diedit pengirim, pengingat #ingat, dan jadwal pesan #jadwal."
              ],
              [
                "Tim Usaha Multi-Cabang",
                "Mengelola lebih dari satu toko/cabang, memisahkan hak akses staf (Kasir, Gudang, Admin, Owner), dan menggunakan antrean kasir saat internet toko sedang lambat."
              ]
            ]
          },
          {
            "headers": [
              "Status",
              "Modul & Penjelasan Jujur"
            ],
            "rows": [
              [
                "✅ TERSEDIA & TERVERIFIKASI (Antarmuka & Mesin Lokal)",
                "Antarmuka Obsidian Emerald Core (Mode Pemula & Teknis), Pairing QR & Pairing Code 8-digit, Auto-Read/Auto-Like Story, Download Media & View Once, Anti-Delete & Anti-Edit, Blacklist/Whitelist, Post Story, Personal Vault, Scheduler & Reminder, Visual Automation Studio (IF/ELSE-IF/ELSE), 34 Fitur Grup, Plugin Store lokal, Business Center (Multi-Toko, Kasir POS + Antrean Offline, Katalog HPP + Impor CSV, Order & Refund tanpa stok ganda, Toko Chat WhatsApp, CRM, Reseller, Laporan Laba Rugi, Kontrol Peran Staf, Backup/Restore JSON), Generator Struk 58mm/80mm/Custom & Invoice PDF A4, serta Integrasi AI Gemini (opsional dengan API Key Anda sendiri)."
              ],
              [
                "🧪 TERIMPLEMENTASI — SEDANG UJI PERANGKAT",
                "Pemulihan koneksi otomatis saat internet putus-nyambung maupun setelah HP restart, notifikasi status bot kembali online, serta pencetakan langsung ke printer Bluetooth dan WiFi/LAN dari perangkat Android. Logika dan uji otomatis server sudah lulus, namun verifikasi fisik langsung pada HP Android & printer asli masih berstatus pengujian (TESTING) dan belum diklaim lulus penuh sampai rilis APK resmi diuji di perangkat nyata."
              ],
              [
                "🗓️ DIRENCANAKAN (Roadmap Berikutnya)",
                "Kompilasi & verifikasi uji perangkat fisik Android lintas merek (Redmi/Xiaomi, Samsung, OPPO, Vivo), dukungan cetak logo gambar raster tambahan pada struk thermal, serta sinkronisasi multi-kasir jarak jauh antar cabang."
              ]
            ]
          },
          {
            "headers": [
              "Dashboard Utama (Desktop / Tablet)",
              "Tampilan Mobile Responsif"
            ],
            "rows": [
              [
                "![Dashboard CUYARA Core](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/screenshots/dashboard-overview.png)",
                ""
              ]
            ]
          },
          {
            "headers": [
              "Pairing QR &amp; Pairing Code",
              "Fitur &amp; Perintah AI / Status"
            ],
            "rows": [
              [
                "![Pairing WhatsApp](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/screenshots/pairing-session.png)",
                "![Fitur dan Perintah](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/screenshots/bot-features.png)"
              ]
            ]
          }
        ],
        "sourceFile": "itsmecuya/CUYARA-Core/README.md",
        "markdownContent": "![CUYARA Core Hero Banner](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/banners/cuyara-core-hero.svg)\n\n \n\n \n\n  \n\n[![Package ID](https://img.shields.io/badge/Android%20Package-com.cuyara.core-10B981?style=for-the-badge&logo=android&logoColor=white)](https://github.com/itsmecuya/CUYARA-Core/releases/latest)\n[![Platform](https://img.shields.io/badge/Android-8.0%2B%20%7C%20arm64--v8a-06B6D4?style=for-the-badge)](https://github.com/itsmecuya/CUYARA-Core)\n[![Theme](https://img.shields.io/badge/Design-Obsidian%20Emerald%20Core-131D2E?style=for-the-badge&labelColor=070B12)](https://github.com/itsmecuya/CUYARA-Core)\n[![Developer](https://img.shields.io/badge/Developer-%40ITSME.CUYA-10B981?style=for-the-badge)](https://trakteer.com/itsme.cuya)\n\n \n\n[Tentang Aplikasi](#-apa-itu-cuyara-core) ·\n[Fitur Utama](#-fitur-yang-tersedia) ·\n[Persyaratan](#-persyaratan-perangkat--android) ·\n[Cara Instalasi](#-cara-instalasi) ·\n[Panduan Pairing](#-cara-pairing-whatsapp) ·\n[Business Center](#-panduan-business-center-pos--inventori) ·\n[Printer Thermal](#-panduan-printer-thermal--invoice-a4) ·\n[Troubleshooting](#-troubleshooting) ·\n[Download](#-download--update-aplikasi) ·\n[Dukung Developer](#-dukungan-pengembang)\n\n \n\n---\n\n## 📋 Daftar Isi\n\n \n  Klik untuk buka/tutup navigasi panduan lengkap  \n\n1. [Apa Itu CUYARA Core?](#-apa-itu-cuyara-core)\n2. [Tujuan & Manfaat Aplikasi](#-tujuan--manfaat-aplikasi)\n3. [Siapa yang Cocok Menggunakan?](#-siapa-yang-cocok-menggunakan)\n4. [Status Fitur Jujur (Verified vs Testing vs Planned)](#-status-fitur-jujur)\n5. [Fitur yang Tersedia](#-fitur-yang-tersedia)\n6. [Galeri Tampilan Aplikasi (Screenshot Nyata)](#-galeri-tampilan-aplikasi)\n7. [Kelebihan & Kekurangan](#-kelebihan--kekurangan)\n8. [Persyaratan Perangkat & Android](#-persyaratan-perangkat--android)\n9. [Cara Instalasi](#-cara-instalasi)\n10. [Cara Pairing WhatsApp (QR & Pairing Code)](#-cara-pairing-whatsapp)\n11. [Cara Menjalankan & Menghentikan Bot](#-cara-menjalankan--menghentikan-bot)\n12. [Panduan Dashboard](#-panduan-dashboard)\n13. [Panduan Konfigurasi & Pengaturan](#-panduan-konfigurasi--pengaturan)\n14. [Panduan Fitur Automation](#-panduan-fitur-automation)\n15. [Panduan Business Center, POS & Inventori](#-panduan-business-center-pos--inventori)\n16. [Panduan Printer Thermal & Invoice A4](#-panduan-printer-thermal--invoice-a4)\n17. [Panduan Koneksi & Pemulihan Otomatis](#-panduan-koneksi--pemulihan-otomatis)\n18. [Pengelolaan Sesi & Keamanan Akun](#-pengelolaan-sesi--keamanan-akun)\n19. [Privasi & Pengelolaan Data](#-privasi--pengelolaan-data)\n20. [Troubleshooting](#-troubleshooting)\n21. [FAQ (Pertanyaan Umum)](#-faq)\n22. [Ringkasan Changelog](#-ringkasan-changelog)\n23. [Download & Update Aplikasi](#-download--update-aplikasi)\n24. [Informasi Pengembang & Dukungan](#-dukungan-pengembang)\n\n \n\n---\n\n## 🚀 Apa Itu CUYARA Core?\n\n**CUYARA Core** (`com.cuyara.core`) adalah aplikasi Android mandiri yang menggabungkan **Bot Otomasi WhatsApp**, **Studio Alur Kerja Visual**, **Pusat Bisnis Terpadu (POS Kasir, Stok, Toko WhatsApp, Laporan Laba Rugi)**, dan **Cetak Struk Printer Thermal** langsung dari smartphone Anda — tanpa perlu menginstal Termux dan tanpa wajib menyewa server VPS bulanan.\n\n \n\n![Cara Kerja CUYARA Core](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/banners/cuyara-core-architecture.svg)\n\n \n\n> **Pemisahan Penuh dengan CUYARA Lite (`com.cuyara.lite`):**  \n> **CUYARA Core** adalah aplikasi yang **terpisah sepenuhnya** dari CUYARA Lite. Keduanya memiliki identitas aplikasi, penyimpanan data, dan sesi WhatsApp sendiri sehingga bisa dipasang bersamaan tanpa saling menimpa. Anda cukup menautkan akun WhatsApp baru melalui QR Code atau Pairing Code di dalam CUYARA Core.\n\n---\n\n## 🎯 Tujuan & Manfaat Aplikasi\n\n- **Satu Aplikasi untuk Otomasi & Usaha:** Kelola pesan otomatis, moderasi grup, catatan pribadi, hingga kasir toko dalam satu konsol **Obsidian Emerald Core** yang bersih dan ramah pemula.\n- **Hemat Biaya Operasional:** Mesin bot berjalan langsung di HP Android Anda sendiri tanpa biaya sewa server cloud bulanan.\n- **Data Tetap di Tangan Anda:** Riwayat pesanan, daftar produk, data pelanggan, hingga sesi akun disimpan lokal di perangkat Anda.\n- **Siap untuk Pemula Maupun Pengguna Lanjut:** Dilengkapi tombol **Mode Pemula** yang sederhana dan **Mode Teknis / Inspector** bagi pengguna yang ingin melihat detail lebih dalam.\n\n---\n\n## 👥 Siapa yang Cocok Menggunakan?\n\n| Profil Pengguna | Kegunaan Utama di CUYARA Core |\n| :--- | :--- |\n| **Pemilik Toko / UMKM / Online Shop** | Membuka kasir POS, mencatat modal & HPP, menerima pesanan otomatis via chat WhatsApp (`#katalog` / `#checkout`), memantau omzet & laba rugi, serta mencetak struk belanja. |\n| **Admin Grup & Komunitas WhatsApp** | Menjalankan 34 fitur moderasi pintar (anti-link, anti-toxic, sambutan anggota baru, peringatan otomatis, anti-tag story grup). |\n| **Pengguna Produktivitas Pribadi** | Auto-Read & Auto-Like Story, simpan media status & foto sekali lihat (*View Once*), arsip pesan yang dihapus/diedit pengirim, pengingat `#ingat`, dan jadwal pesan `#jadwal`. |\n| **Tim Usaha Multi-Cabang** | Mengelola lebih dari satu toko/cabang, memisahkan hak akses staf (Kasir, Gudang, Admin, Owner), dan menggunakan antrean kasir saat internet toko sedang lambat. |\n\n---\n\n## 📊 Status Fitur Jujur\n\nSebagai komitmen keterbukaan kepada pengguna, berikut status aktual setiap bagian aplikasi pada versi saat ini:\n\n| Status | Modul & Penjelasan Jujur |\n| :--- | :--- |\n| ✅ **TERSEDIA & TERVERIFIKASI** *(Antarmuka & Mesin Lokal)* | Antarmuka Obsidian Emerald Core (Mode Pemula & Teknis), Pairing QR & Pairing Code 8-digit, Auto-Read/Auto-Like Story, Download Media & View Once, Anti-Delete & Anti-Edit, Blacklist/Whitelist, Post Story, Personal Vault, Scheduler & Reminder, Visual Automation Studio (`IF`/`ELSE-IF`/`ELSE`), 34 Fitur Grup, Plugin Store lokal, **Business Center** (Multi-Toko, Kasir POS + Antrean Offline, Katalog HPP + Impor CSV, Order & Refund tanpa stok ganda, Toko Chat WhatsApp, CRM, Reseller, Laporan Laba Rugi, Kontrol Peran Staf, Backup/Restore JSON), Generator Struk 58mm/80mm/Custom & Invoice PDF A4, serta Integrasi AI Gemini (opsional dengan API Key Anda sendiri). |\n| 🧪 **TERIMPLEMENTASI — SEDANG UJI PERANGKAT** | Pemulihan koneksi otomatis saat internet putus-nyambung maupun setelah HP restart, notifikasi status bot kembali online, serta pencetakan langsung ke printer **Bluetooth** dan **WiFi/LAN** dari perangkat Android. Logika dan uji otomatis server sudah lulus, namun **verifikasi fisik langsung pada HP Android & printer asli masih berstatus pengujian (`TESTING`)** dan belum diklaim lulus penuh sampai rilis APK resmi diuji di perangkat nyata. |\n| 🗓️ **DIRENCANAKAN** *(Roadmap Berikutnya)* | Kompilasi & verifikasi uji perangkat fisik Android lintas merek (Redmi/Xiaomi, Samsung, OPPO, Vivo), dukungan cetak logo gambar raster tambahan pada struk thermal, serta sinkronisasi multi-kasir jarak jauh antar cabang. |\n\n---\n\n## ✨ Fitur yang Tersedia\n\n \n\n![Fitur WhatsApp Automation](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/features/feature-showcase-whatsapp.svg)\n\n \n\n \n   \n       \n     \n       Otomasi Status, Media &amp; Perlindungan Chat  \n      Auto-Read Story, Auto-Like dengan emoji pilihan, unduh media status &amp; foto/video sekali lihat ( View Once ), tangkap pesan yang dihapus ( Anti-Delete ) atau diubah ( Anti-Edit ), tolak panggilan tak diinginkan, serta publikasi story langsung dari aplikasi.\n     \n   \n   \n       \n     \n       Visual Automation Studio, Smart Grup &amp; Personal Tools  \n      Susun aturan otomatis  IF  /  ELSE-IF  /  ELSE , aktifkan balas kata kunci, mode AFK ( #afk ), jam operasional toko, jadwalkan pengiriman pesan berulang ( #jadwal ), pengingat ( #ingat  /  #todo ), catatan lokal ( #vault ), serta 34 fitur moderasi grup WhatsApp.\n     \n   \n \n\n \n\n![Fitur Business Center](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/features/feature-showcase-business.svg)\n\n \n\n \n   \n       \n     \n       All-in-One Business Center &amp; WhatsApp Commerce  \n      Kelola banyak cabang toko, kasir POS lengkap dengan diskon &amp; pembayaran campuran (Tunai/QRIS/Transfer/E-Wallet/Kredit), antrean kasir saat offline, modal/HPP, impor katalog massal CSV, pencatatan supplier, pelanggan memesan langsung lewat chat WhatsApp, laporan Laba Rugi, serta ekspor/impor backup data JSON.\n     \n   \n \n\n \n\n![Fitur Printer Thermal](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/features/feature-showcase-printer.svg)\n\n \n\n \n   \n       \n     \n       Printer Thermal 58/80mm &amp; Invoice A4 PDF  \n      Cetak struk belanja dengan pratinjau langsung, kode QR pesanan, kertas  58mm ,  80mm , atau ukuran custom, dukungan potong kertas otomatis, pembuka laci kasir, tanda cetak ulang  [REPRINT] , serta ekspor Invoice ukuran A4 siap simpan atau cetak ke PDF.\n     \n   \n   \n       \n     \n       Keamanan Akses, Migrasi Terenkripsi &amp; AI Opsional  \n      Pembagian 7 peran staf toko (Owner hingga Auditor), kontrol jarak jauh dalam satu WiFi lokal dengan kode pairing sementara, cadangan pengaturan terenkripsi untuk pindah perangkat tanpa menyalin sesi WhatsApp, dan bantuan AI Gemini opsional menggunakan kunci pribadi Anda.\n     \n   \n \n\n---\n\n## 🖼️ Galeri Tampilan Aplikasi\n\n> Seluruh tangkapan layar di bawah diambil langsung dari tampilan nyata aplikasi **CUYARA Core** dalam tema **Obsidian Emerald Core** tanpa akun pribadi maupun data sensitif pengguna.\n\n \n\n| Dashboard Utama (Desktop / Tablet) | Tampilan Mobile Responsif |\n| :---: | :---: |\n| ![Dashboard CUYARA Core](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/screenshots/dashboard-overview.png) |   |\n\n \n\n \n  📸 Buka Galeri Lengkap: Pairing, Fitur Bot, Automation Studio, Business Center, POS, Stok, Printer &amp; Setelan  \n\n \n\n| Pairing QR &amp; Pairing Code | Fitur &amp; Perintah AI / Status |\n| :---: | :---: |\n| ![Pairing WhatsApp](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/screenshots/pairing-session.png) | ![Fitur dan Perintah](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/screenshots/bot-features.png) |\n\n| Automation Studio Visual | Ringkasan Business Center |\n| :---: | :---: |\n| ![Automation Studio](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/screenshots/automation-studio.png) | ![Business Center Dashboard](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/screenshots/business-center.png) |\n\n| Kasir POS &amp; Antrean Offline | Katalog Produk, HPP &amp; Impor CSV |\n| :---: | :---: |\n| ![POS Kasir](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/screenshots/business-pos.png) | ![Produk dan Stok](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/screenshots/business-inventory.png) |\n\n| Printer Thermal &amp; Invoice A4 | Setelan Operasional &amp; Notifikasi |\n| :---: | :---: |\n| ![Printer dan Invoice](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/screenshots/business-printer.png) | ![Setelan Sistem](https://github.com/itsmecuya/CUYARA-Core/blob/main/assets/screenshots/system-settings.png) |\n\n \n\n---\n\n## ⚖️ Kelebihan & Kekurangan\n\n| Kelebihan | Kekurangan &amp; Batasan Jujur |\n| :--- | :--- |\n| ✅ Berjalan langsung di HP Android tanpa Termux dan tanpa sewa VPS wajib. | ⚠️ Hanya mendukung perangkat Android 64-bit (`arm64-v8a`); HP Android 32-bit lama tidak kompatibel. |\n| ✅ Menggabungkan Bot WhatsApp + POS Kasir + Stok + Laporan Laba Rugi dalam satu aplikasi. | ⚠️ Penghematan baterai bawaan merek HP (Xiaomi MIUI/HyperOS, OPPO ColorOS, Vivo Funtouch, Realme) harus dimatikan manual agar bot tidak ditutup sistem saat layar mati. |\n| ✅ Semua sesi, kontak, produk, dan catatan keuangan tersimpan lokal di perangkat Anda. | ⚠️ Pemulihan otomatis pasca-HP restart &amp; cetak Bluetooth fisik saat ini masih dalam status uji perangkat nyata (`TESTING`). |\n| ✅ Terpisah sepenuhnya dari CUYARA Lite sehingga aman dipasang berdampingan. | ⚠️ Bot bekerja menggunakan fitur resmi *Perangkat Tertaut* WhatsApp; penggu",
        "isPendingProductDetails": false
      },
      {
        "key": "installation",
        "title": "Installation",
        "summary": "Official APK download and SHA-256 verification steps for CUYARA Core.",
        "content": [
          "1. Download CUYARA Core exclusively from the ITSME CUYA Download Center (/downloads) or its official GitHub Releases page (itsmecuya/CUYARA-Core).",
          "2. Compare the SHA-256 checksum published alongside the release (.apk.sha256) against your downloaded APK on device before installation.",
          "3. Enable \"Install unknown apps\" temporarily for your trusted browser or file manager, complete installation, and revoke the permission afterward."
        ],
        "isPendingProductDetails": false
      },
      {
        "key": "setup-guide",
        "title": "Setup Guide",
        "summary": "Initial WhatsApp Multi-Device pairing and Business Center setup.",
        "content": [
          "Launch CUYARA Core and confirm the embedded Node.js runtime initializes cleanly on the Dashboard.",
          "Link an isolated WhatsApp account session via QR Code or Pairing Code under Pairing & Session, then configure Automation Studio rules or Business Center modules (inventory, POS, thermal printer) as needed."
        ],
        "isPendingProductDetails": false
      },
      {
        "key": "user-guide",
        "title": "User Guide",
        "summary": "Primary operational workspaces in CUYARA Core.",
        "content": [
          "Dashboard Overview monitors runtime health and active isolated sessions.",
          "Automation Studio provides conditional workflows with anti-loop safeguards and Plugin Registry controls.",
          "Business Center unifies product catalog inventory, direct POS transactions, and ESC-POS/Bluetooth thermal receipt output."
        ],
        "isPendingProductDetails": false
      },
      {
        "key": "features",
        "title": "Features",
        "summary": "Verified capabilities and feature modules included in CUYARA Core.",
        "content": [
          "Real-time Android Dashboard with embedded Node.js runtime health and connection monitoring",
          "WhatsApp Multi-Device automation supporting QR Code and Pairing Code session linking",
          "Multi-account isolated session architecture with automatic reconnection and runtime recovery",
          "Visual Automation Studio with conditional workflows and anti-loop safeguards",
          "Plugin Registry and API integration controls with improved pairing timeout handling",
          "All-in-One Business Center covering catalog inventory, POS checkout, and thermal printer output"
        ],
        "bullets": [
          "Real-time Android Dashboard with embedded Node.js runtime health and connection monitoring",
          "WhatsApp Multi-Device automation supporting QR Code and Pairing Code session linking",
          "Multi-account isolated session architecture with automatic reconnection and runtime recovery",
          "Visual Automation Studio with conditional workflows and anti-loop safeguards",
          "Plugin Registry and API integration controls with improved pairing timeout handling",
          "All-in-One Business Center covering catalog inventory, POS checkout, and thermal printer output"
        ],
        "isPendingProductDetails": false
      },
      {
        "key": "faq",
        "title": "FAQ",
        "summary": "Frequently asked questions regarding CUYARA Core.",
        "content": [
          "Q: Where should I download official builds?",
          "A: Only download builds linked directly through the ITSME CUYA Download Center or its verified GitHub Releases source.",
          "Q: Are In-Development builds available for CUYARA Core?",
          "A: This product is marked Released; check the Download Center for official package availability."
        ],
        "isPendingProductDetails": false
      },
      {
        "key": "troubleshooting",
        "title": "Troubleshooting",
        "summary": "Runtime reconnection, pairing timeout, and Android APK installation recovery.",
        "content": [
          "Pairing Timeout: Ensure stable network connectivity and retry pairing under Pairing & Session; v1.0.0 includes improved first-pairing Plugin Registry timeout handling.",
          "Background Disconnections: Check Android battery optimization exclusions under System Settings so the embedded runtime persists reliably.",
          "Package Conflict: Remove incompatible unsigned/debug builds before installing the official signed ARM64 APK."
        ],
        "isPendingProductDetails": false
      },
      {
        "key": "release-notes",
        "title": "Release Notes",
        "summary": "Catatan pembaruan resmi CUYARA Core (com.cuyara.core) untuk pengguna.",
        "content": [
          "Catatan pembaruan resmi CUYARA Core (com.cuyara.core) untuk pengguna."
        ],
        "bullets": [
          "Menghadirkan antarmuka Obsidian Emerald Core yang responsif dengan pilihan Mode Pemula (panduan bertahap) dan Mode Teknis (ringkasan sistem lebih detail).",
          "Pemisahan penuh dari CUYARA Lite: dapat dipasang berdampingan dengan penyimpanan dan sesi WhatsApp sendiri.",
          "Penautan akun WhatsApp melalui QR Code maupun Pairing Code 8-digit.",
          "Dukungan Multi-Bot, Auto-Read & Auto-Like Story, Unduh Media & View-Once, Anti-Delete, Anti-Edit, Blacklist & Whitelist, dan Post Story.",
          "Visual Automation Studio (IF / ELSE-IF / ELSE), balasan kata kunci otomatis, mode AFK, jam operasional toko, Message Scheduler, Reminder & To-Do, Personal Vault, dan 34 Fitur Smart Grup.",
          "Ekspor dan impor aturan konfigurasi terenkripsi via menu Migrasi (tanpa menyalin sesi akun WhatsApp).",
          "Dukungan opsional AI Gemini menggunakan API Key pribadi pengguna.",
          "POS Kasir dengan shift kasir, scan barcode/SKU, harga grosir otomatis, diskon/promo, pembayaran campuran (Tunai, QRIS, Transfer, E-Wallet, Split, Kredit), serta Mode Antrean Offline.",
          "Produk, HPP & Multi-Toko: Manajemen banyak cabang toko, transfer stok antar toko, impor/ekspor katalog CSV, dan catatan pembelian supplier.",
          "WhatsApp Commerce: Pelanggan dapat menelusuri katalog dan membuat pesanan langsung lewat chat WhatsApp (#katalog, #keranjang, #checkout, #cekorder), disertai ringkasan cepat untuk Owner (#bisnis, #omzet, #laporanstok).",
          "Keuangan, CRM & Kontrol Peran: Laporan Laba Rugi (Omzet, HPP, Laba Kotor, Biaya Operasional, Laba Bersih) + ekspor CSV, CRM pelanggan, reseller, kontrol 7 peran staf, serta Backup & Restore data usaha format JSON.",
          "Printer Thermal & Invoice A4: Dukungan format struk 58mm, 80mm, dan custom, QR Order di struk, [REPRINT], serta Invoice PDF A4. (Dukungan langsung printer fisik Bluetooth/LAN Android dan pemulihan koneksi otomatis pasca-HP restart saat ini masih dalam tahap uji perangkat nyata.)"
        ],
        "sourceFile": "itsmecuya/CUYARA-Core/CHANGELOG.md",
        "markdownContent": "# Changelog — CUYARA Core (Rilis Resmi)\n\nCatatan pembaruan resmi **CUYARA Core** (`com.cuyara.core`) untuk pengguna.\n\n---\n\n## [v1.0.0] — Rilis Awal CUYARA Core\n\n### Pengalaman Pengguna & Tampilan\n- Menghadirkan antarmuka **Obsidian Emerald Core** yang responsif dengan pilihan **Mode Pemula** (panduan bertahap) dan **Mode Teknis** (ringkasan sistem lebih detail).\n- Pemisahan penuh dari **CUYARA Lite**: dapat dipasang berdampingan dengan penyimpanan dan sesi WhatsApp sendiri.\n\n### Otomasi WhatsApp & Produktivitas\n- Penautan akun WhatsApp melalui **QR Code** maupun **Pairing Code 8-digit**.\n- Dukungan **Multi-Bot**, **Auto-Read & Auto-Like Story**, **Unduh Media & View-Once**, **Anti-Delete**, **Anti-Edit**, **Blacklist & Whitelist**, dan **Post Story**.\n- **Visual Automation Studio** (`IF` / `ELSE-IF` / `ELSE`), balasan kata kunci otomatis, mode **AFK**, jam operasional toko, **Message Scheduler**, **Reminder & To-Do**, **Personal Vault**, dan **34 Fitur Smart Grup**.\n- Ekspor dan impor aturan konfigurasi terenkripsi via menu **Migrasi** (tanpa menyalin sesi akun WhatsApp).\n- Dukungan opsional **AI Gemini** menggunakan API Key pribadi pengguna.\n\n### All-in-One Business Center & Printer\n- **POS Kasir** dengan shift kasir, scan barcode/SKU, harga grosir otomatis, diskon/promo, pembayaran campuran (Tunai, QRIS, Transfer, E-Wallet, Split, Kredit), serta **Mode Antrean Offline**.\n- **Produk, HPP & Multi-Toko:** Manajemen banyak cabang toko, transfer stok antar toko, impor/ekspor katalog CSV, dan catatan pembelian supplier.\n- **WhatsApp Commerce:** Pelanggan dapat menelusuri katalog dan membuat pesanan langsung lewat chat WhatsApp (`#katalog`, `#keranjang`, `#checkout`, `#cekorder`), disertai ringkasan cepat untuk Owner (`#bisnis`, `#omzet`, `#laporanstok`).\n- **Keuangan, CRM & Kontrol Peran:** Laporan Laba Rugi (Omzet, HPP, Laba Kotor, Biaya Operasional, Laba Bersih) + ekspor CSV, CRM pelanggan, reseller, kontrol 7 peran staf, serta Backup & Restore data usaha format JSON.\n- **Printer Thermal & Invoice A4:** Dukungan format struk `58mm`, `80mm`, dan custom, QR Order di struk, `[REPRINT]`, serta Invoice PDF A4. *(Dukungan langsung printer fisik Bluetooth/LAN Android dan pemulihan koneksi otomatis pasca-HP restart saat ini masih dalam tahap uji perangkat nyata.)*",
        "isPendingProductDetails": false
      }
    ]
  },
  {
    "productId": "cuyara-lite",
    "productName": "CUYARA Lite",
    "lastReviewed": "2026-12-09",
    "sourceCommitSha": "6414ba1b2eeb2cf77888c9a30f02391c5f3b9e72",
    "sections": [
      {
        "key": "getting-started",
        "title": "Getting Started",
        "summary": "<!-- 🖼️ Official Hero Banner -->",
        "content": [
          "<!-- 🖼️ Official Hero Banner -->",
          "Satu APK · Berjalan Langsung di HP Android Anda · Tanpa VPS · Tanpa Hosting · Tanpa Termux",
          "&nbsp;&nbsp;",
          "&nbsp;&nbsp;",
          "CUYARA Lite (com.cuyara.lite) adalah aplikasi Standalone On-Device WhatsApp Bot Host untuk Android yang memungkinkan pengguna menjalankan bot WhatsApp Multi-Device langsung dari perangkat Android pribadi — dalam satu file APK.",
          "Di balik tampilan antarmuka gelap (Obsidian & Neon Magenta) yang ramah pengguna pemula maupun teknis, CUYARA Lite membundel mesin runtime Node.js tertanam (embedded via Javet ARM64), protokol WhatsApp Multi-Device (@whiskeysockets/baileys), pengolah media lokal, manajemen grup, alat produktivitas personal, serta panel web lokal berbasis Wi-Fi (#DASBOR).",
          "[!IMPORTANT] CUYARA Lite tidak membutuhkan sewa VPS, hosting, domain, panel berbayar, atau setup terminal/Termux. Seluruh proses bot, kredensial sesi, dan pengaturan disimpan secara lokal di ruang penyimpanan internal aplikasi pada HP Anda.",
          "CUYARA Lite dibangun untuk menjembatani kesenjangan antara kebutuhan otomasi WhatsApp sehari-hari dan kerumitan teknis pengelolaan server tradisional:",
          "Untuk menjaga transparansi kepada pengguna, daftar berikut membedakan secara jelas fitur yang sudah tersedia, memiliki kondisi/batasan tertentu, dan pembaruan lanjutan pada kode sumber.",
          "[!NOTE] Perbaikan lanjutan untuk ketahanan jalur file sementara media (ENOENT /tmp) serta penguatan persistensi sesi & koneksi ulang saat ini berada di repository sumber (itsmecuya/SC-CUYARA-Lite) dan masih menunggu rilis APK berikutnya serta pengujian langsung pada perangkat fisik sebelum dipromosikan ke versi baru.",
          "👉 https://github.com/itsmecuya/CUYARA-Lite/releases",
          "[!IMPORTANT] Karena CUYARA Lite didistribusikan langsung melalui GitHub Releases resmi (bukan melalui Google Play Store), Google Play Protect pada Android terkadang menampilkan dialog \"Aplikasi tidak dikenal\" atau \"Dipindai oleh Play Protect\". Selama Anda mengunduh langsung dari github.com/itsmecuya/CUYARA-Lite/releases dan hash SHA-256 cocok dengan file .sha256 resmi, pemasangan aman dilanjutkan dengan menekan Tetap Instal (Install anyway)."
        ],
        "bullets": [
          "Deskripsi Lengkap Aplikasi (#-1-deskripsi-lengkap-aplikasi)",
          "Tujuan & Manfaat Aplikasi (#-2-tujuan--manfaat-aplikasi)",
          "Keunggulan & Nilai Pembeda (#-3-keunggulan--nilai-pembeda)",
          "Daftar Fitur Lengkap & Status Implementasi (#-4-daftar-fitur-lengkap--status-implementasi)",
          "Persyaratan Perangkat & Sistem Operasi (#-5-persyaratan-perangkat--sistem-operasi)",
          "Panduan Instalasi APK (#-6-panduan-instalasi-apk)",
          "Panduan Pairing WhatsApp (QR & Pairing Code) (#-7-panduan-pairing-whatsapp-qr--pairing-code)",
          "Panduan Menjalankan, Menghentikan & Multi-Bot (#-8-panduan-menjalankan-menghentikan--multi-bot)",
          "Penjelasan Dashboard, Menu & Galeri Antarmuka (#-9-penjelasan-dashboard-menu--galeri-antarmuka)",
          "Panduan Penggunaan Fitur Utama & Perintah Cepat (#-10-panduan-penggunaan-fitur-utama--perintah-cepat)",
          "Sistem Koneksi Ulang & Pemulihan Sesi (Status Transparan) (#-11-sistem-koneksi-ulang--pemulihan-sesi-status-transparan)",
          "Keterbatasan Aplikasi & Kondisi Operasional Android (#-12-keterbatasan-aplikasi--kondisi-operasional-android)",
          "Troubleshooting Masalah Umum (#-13-troubleshooting-masalah-umum)",
          "Privasi & Keamanan Pengguna (#-14-privasi--keamanan-pengguna)",
          "Panduan Update Aplikasi (#-15-panduan-update-aplikasi)",
          "FAQ (Pertanyaan Umum) (#-16-faq-pertanyaan-umum)",
          "Informasi Developer & Dukungan (#-17-informasi-developer--dukungan)",
          "Tautan Resmi Repository (#-18-tautan-resmi-repository)"
        ],
        "tables": [
          {
            "headers": [
              "Sasaran Pengguna",
              "Manfaat Praktis CUYARA Lite"
            ],
            "rows": [
              [
                "Pengguna Harian & Kreator",
                "Membuat stiker gambar/video/audio (#s, #sa, #brat), menyimpan media status & sekali lihat sesuai izin Owner, membuat PDF cepat (#pdf), serta mencatat pengingat (#ingat, #todo) dan arsip pribadi (#save, #vault)."
              ],
              [
                "Admin Grup & Komunitas",
                "Mengelola moderasi 34 fitur grup secara terstruktur (AntiLink, AntiSpam, AntiToxic, Warning, Welcome, TagAll, HideTag, Poll, GroupLock, ChatBackup) dari satu panel visual."
              ],
              [
                "Pelaku UMKM & Toko Online",
                "Menampilkan katalog produk bisnis, mengirim balasan otomatis, serta membuat kode QRIS Statis & Dinamis Lokal (EMVCo) via #qris dengan konfirmasi manual oleh Owner."
              ],
              [
                "Pelajar & Mahasiswa",
                "Mengatur jadwal, catatan tugas, dan jadwal terotomasi langsung dari WhatsApp maupun workspace aplikasi."
              ],
              [
                "Pengguna Non-Teknis",
                "Menjalankan bot Multi-Device tanpa menyentuh baris perintah Linux, skrip bash, SSH, atau konfigurasi port server."
              ]
            ]
          },
          {
            "headers": [
              "Kriteria Perbandingan",
              "🌸 CUYARA Lite (Android)",
              "🖥️ Bot VPS / Panel Tradisional"
            ],
            "rows": [
              [
                "Biaya Server Bulanan",
                "Rp 0 (Gratis)",
                "Berbayar setiap bulan"
              ],
              [
                "VPS / Hosting / Domain",
                "Tidak Perlu",
                "Wajib sewa & konfigurasi"
              ],
              [
                "Termux / CLI / Terminal",
                "Tidak Perlu",
                "Wajib paham perintah terminal"
              ],
              [
                "Lokasi Sesi & Data",
                "100% Di HP Sendiri",
                "Tersimpan di server pihak ketiga"
              ],
              [
                "Dukungan Multi-Bot",
                "Tersedia Terisolasi",
                "Memerlukan panel/RAM tambahan"
              ],
              [
                "Kontrol Dari Laptop",
                "Wi-Fi Lokal (#DASBOR)",
                "Perlu buka port / IP publik"
              ],
              [
                "Deteksi Update Rilis",
                "Otomatis di Aplikasi",
                "Tarik update git / build manual"
              ]
            ]
          },
          {
            "headers": [
              "Fitur",
              "Keterangan & Fungsi",
              "Status Saat Ini"
            ],
            "rows": [
              [
                "Standalone Embedded Runtime",
                "Menjalankan bot WhatsApp Multi-Device langsung di HP Android tanpa server eksternal.",
                "🟢 Tersedia (v1.1.0)"
              ],
              [
                "Pairing Scan QR & Pairing Code 8 Digit",
                "Penautan perangkat fleksibel dengan QR Code atau kode 8 digit bernormalisasi nomor E.164 (628xxx).",
                "🟢 Tersedia (v1.1.0)"
              ],
              [
                "Multi-Bot Workspace",
                "Menambahkan dan menjalankan beberapa nomor bot dengan folder auth, konfigurasi, dan status terpisah.",
                "🟢 Tersedia (v1.1.0)"
              ],
              [
                "Trigger Perintah Fleksibel",
                "Mendukung awalan #, /, ., !, atau tanpa prefix (menu, #menu, /MENU) secara case-insensitive dengan filter anti salah deteksi kalimat normal.",
                "🟢 Tersedia (v1.1.0)"
              ],
              [
                "Privasi Resmi WhatsApp & Sensor Nomor",
                "Pengaturan Last Seen, Online, dan Read Receipts resmi serta penyamaran nomor pada UI dashboard.",
                "🟢 Tersedia (v1.1.0)"
              ],
              [
                "Local Web Dashboard (#DASBOR)",
                "Membuka panel kontrol lewat browser laptop/HP lain di jaringan Wi-Fi privat yang sama menggunakan token sementara.",
                "🟢 Tersedia (v1.1.0)"
              ]
            ]
          },
          {
            "headers": [
              "Fitur",
              "Keterangan & Fungsi",
              "Status Saat Ini"
            ],
            "rows": [
              [
                "Auto Read & Auto Like Status",
                "Membaca dan menyukai Status/Story kontak otomatis sesuai daftar filter/prioritas.",
                "🟢 Tersedia (v1.1.0)"
              ],
              [
                "Download Media Status & ViewOnce Saver",
                "Mengunduh media status dan menangani media sekali lihat sesuai izin Owner.",
                "🟡 Tersedia (Bergantung Sesi & Media WA)"
              ],
              [
                "Private Chat Forwarder",
                "Meneruskan chat pribadi 1-on-1 beserta media, format [ PENERUSAN CHAT PRIBADI ], timestamp Asia/Jakarta, pengecualian kontak, dan multi-tujuan.",
                "🟢 Tersedia (v1.1.0)"
              ],
              [
                "Anti-Call Protection",
                "Menolak panggilan masuk yang tidak diinginkan secara otomatis disertai pesan balasan khusus.",
                "🟢 Tersedia (v1.1.0)"
              ],
              [
                "Anti-Delete & Anti-Edit Pesan",
                "Mencatat pesan yang diedit atau dihapus pengirim selama runtime bot sedang aktif berjalan.",
                "🟡 Terbatas Sesi Aktif (tidak memulihkan pesan sebelum aplikasi dibuka)"
              ],
              [
                "Message Scheduler (#jadwal)",
                "Menjadwalkan pengiriman pesan otomatis sesuai waktu yang ditentukan tanpa API key AI.",
                "🟢 Tersedia (v1.1.0)"
              ],
              [
                "Personal Reminder & To-Do (#ingat, #todo)",
                "Membuat pengingat pribadi & daftar tugas lokal tanpa memerlukan API key Gemini.",
                "🟢 Tersedia (v1.1.0)"
              ],
              [
                "Personal Vault (#save, #vault)",
                "Menyimpan arsip pesan, kontak, tautan, atau media secara lokal di perangkat beserta pencarian & ekspor.",
                "🟢 Tersedia (v1.1.0)"
              ]
            ]
          }
        ],
        "sourceFile": "itsmecuya/CUYARA-Lite/README.md",
        "markdownContent": "<!-- 🖼️ Official Hero Banner -->\n \n\n  \n\n \n\n# CUYARA Lite\n\n### **Standalone On-Device WhatsApp Bot Host untuk Android**\n*Satu APK · Berjalan Langsung di HP Android Anda · Tanpa VPS · Tanpa Hosting · Tanpa Termux*\n\n \n   \n     \n   \n   \n     \n   \n   \n     \n   \n   \n     \n   \n   \n     \n   \n \n\n \n   \n   \n   \n   \n   \n   \n   \n \n\n \n\n \n   \n     \n   \n  &nbsp;&nbsp;\n   \n     \n   \n  &nbsp;&nbsp;\n   \n     \n   \n \n\n \n\n---\n\n## 📑 Daftar Isi\n\n1. [Deskripsi Lengkap Aplikasi](#-1-deskripsi-lengkap-aplikasi)\n2. [Tujuan & Manfaat Aplikasi](#-2-tujuan--manfaat-aplikasi)\n3. [Keunggulan & Nilai Pembeda](#-3-keunggulan--nilai-pembeda)\n4. [Daftar Fitur Lengkap & Status Implementasi](#-4-daftar-fitur-lengkap--status-implementasi)\n5. [Persyaratan Perangkat & Sistem Operasi](#-5-persyaratan-perangkat--sistem-operasi)\n6. [Panduan Instalasi APK](#-6-panduan-instalasi-apk)\n7. [Panduan Pairing WhatsApp (QR & Pairing Code)](#-7-panduan-pairing-whatsapp-qr--pairing-code)\n8. [Panduan Menjalankan, Menghentikan & Multi-Bot](#-8-panduan-menjalankan-menghentikan--multi-bot)\n9. [Penjelasan Dashboard, Menu & Galeri Antarmuka](#-9-penjelasan-dashboard-menu--galeri-antarmuka)\n10. [Panduan Penggunaan Fitur Utama & Perintah Cepat](#-10-panduan-penggunaan-fitur-utama--perintah-cepat)\n11. [Sistem Koneksi Ulang & Pemulihan Sesi (Status Transparan)](#-11-sistem-koneksi-ulang--pemulihan-sesi-status-transparan)\n12. [Keterbatasan Aplikasi & Kondisi Operasional Android](#-12-keterbatasan-aplikasi--kondisi-operasional-android)\n13. [Troubleshooting Masalah Umum](#-13-troubleshooting-masalah-umum)\n14. [Privasi & Keamanan Pengguna](#-14-privasi--keamanan-pengguna)\n15. [Panduan Update Aplikasi](#-15-panduan-update-aplikasi)\n16. [FAQ (Pertanyaan Umum)](#-16-faq-pertanyaan-umum)\n17. [Informasi Developer & Dukungan](#-17-informasi-developer--dukungan)\n18. [Tautan Resmi Repository](#-18-tautan-resmi-repository)\n19. [Riwayat Rilis & Changelog](#-19-riwayat-rilis--changelog)\n\n---\n\n## 📱 1. Deskripsi Lengkap Aplikasi\n\n**CUYARA Lite** (`com.cuyara.lite`) adalah aplikasi **Standalone On-Device WhatsApp Bot Host** untuk Android yang memungkinkan pengguna menjalankan bot WhatsApp Multi-Device langsung dari perangkat Android pribadi — **dalam satu file APK**.\n\nDi balik tampilan antarmuka gelap (*Obsidian & Neon Magenta*) yang ramah pengguna pemula maupun teknis, CUYARA Lite membundel mesin runtime Node.js tertanam (*embedded* via Javet ARM64), protokol WhatsApp Multi-Device (`@whiskeysockets/baileys`), pengolah media lokal, manajemen grup, alat produktivitas personal, serta panel web lokal berbasis Wi-Fi (`#DASBOR`).\n\n> [!IMPORTANT]\n> **CUYARA Lite tidak membutuhkan sewa VPS, hosting, domain, panel berbayar, atau setup terminal/Termux.** Seluruh proses bot, kredensial sesi, dan pengaturan disimpan secara lokal di ruang penyimpanan internal aplikasi pada HP Anda.\n\n---\n\n## 🎯 2. Tujuan & Manfaat Aplikasi\n\nCUYARA Lite dibangun untuk menjembatani kesenjangan antara kebutuhan otomasi WhatsApp sehari-hari dan kerumitan teknis pengelolaan server tradisional:\n\n| Sasaran Pengguna | Manfaat Praktis CUYARA Lite |\n| :--- | :--- |\n| **Pengguna Harian & Kreator** | Membuat stiker gambar/video/audio (`#s`, `#sa`, `#brat`), menyimpan media status & sekali lihat sesuai izin Owner, membuat PDF cepat (`#pdf`), serta mencatat pengingat (`#ingat`, `#todo`) dan arsip pribadi (`#save`, `#vault`). |\n| **Admin Grup & Komunitas** | Mengelola moderasi 34 fitur grup secara terstruktur (`AntiLink`, `AntiSpam`, `AntiToxic`, `Warning`, `Welcome`, `TagAll`, `HideTag`, `Poll`, `GroupLock`, `ChatBackup`) dari satu panel visual. |\n| **Pelaku UMKM & Toko Online** | Menampilkan katalog produk bisnis, mengirim balasan otomatis, serta membuat kode **QRIS Statis & Dinamis Lokal (EMVCo)** via `#qris` dengan konfirmasi manual oleh Owner. |\n| **Pelajar & Mahasiswa** | Mengatur jadwal, catatan tugas, dan jadwal terotomasi langsung dari WhatsApp maupun workspace aplikasi. |\n| **Pengguna Non-Teknis** | Menjalankan bot Multi-Device tanpa menyentuh baris perintah Linux, skrip bash, SSH, atau konfigurasi port server. |\n\n---\n\n## ⚡ 3. Keunggulan & Nilai Pembeda\n\n```mermaid\nflowchart LR\n    A[\"📱 HP Android Pengguna (Host Bot Mandiri)\"] -->|100% Lokal| B[\"⚡ Embedded Runtime CUYARA Lite\"]\n    B -->|Multi-Device| C[\"💬 WhatsApp Otomatisasi & Perintah\"]\n    B -->|Enkripsi AES-256| D[\"🔐 Android Keystore & PIN Owner\"]\n    B -.->|Wi-Fi / LAN Privat| E[\"💻 Laptop / Tablet (#DASBOR Web UI)\"]\n\n    style A fill:#141217,stroke:#E92E9A,stroke-width:2px,color:#F6F2F6\n    style B fill:#2A1023,stroke:#F44BAA,stroke-width:2px,color:#FFFFFF\n    style C fill:#0F291E,stroke:#25D366,stroke-width:2px,color:#FFFFFF\n    style D fill:#1E1B4B,stroke:#8B5CF6,stroke-width:2px,color:#FFFFFF\n    style E fill:#082F49,stroke:#06B6D4,stroke-width:2px,color:#FFFFFF\n```\n\n| Kriteria Perbandingan | 🌸 **CUYARA Lite (Android)** | 🖥️ **Bot VPS / Panel Tradisional** |\n| :--- | :---: | :---: |\n| **Biaya Server Bulanan** | **Rp 0 (Gratis)** | Berbayar setiap bulan |\n| **VPS / Hosting / Domain** | **Tidak Perlu** | Wajib sewa & konfigurasi |\n| **Termux / CLI / Terminal** | **Tidak Perlu** | Wajib paham perintah terminal |\n| **Lokasi Sesi & Data** | **100% Di HP Sendiri** | Tersimpan di server pihak ketiga |\n| **Dukungan Multi-Bot** | **Tersedia Terisolasi** | Memerlukan panel/RAM tambahan |\n| **Kontrol Dari Laptop** | **Wi-Fi Lokal (`#DASBOR`)** | Perlu buka port / IP publik |\n| **Deteksi Update Rilis** | **Otomatis di Aplikasi** | Tarik update git / build manual |\n\n---\n\n## 🧩 4. Daftar Fitur Lengkap & Status Implementasi\n\nUntuk menjaga transparansi kepada pengguna, daftar berikut membedakan secara jelas fitur yang **sudah tersedia**, **memiliki kondisi/batasan tertentu**, dan **pembaruan lanjutan pada kode sumber**.\n\n### A. Engine WhatsApp, Multi-Bot & Pairing\n\n| Fitur | Keterangan & Fungsi | Status Saat Ini |\n| :--- | :--- | :---: |\n| **Standalone Embedded Runtime** | Menjalankan bot WhatsApp Multi-Device langsung di HP Android tanpa server eksternal. | 🟢 **Tersedia** (`v1.1.0`) |\n| **Pairing Scan QR & Pairing Code 8 Digit** | Penautan perangkat fleksibel dengan QR Code atau kode 8 digit bernormalisasi nomor E.164 (`628xxx`). | 🟢 **Tersedia** (`v1.1.0`) |\n| **Multi-Bot Workspace** | Menambahkan dan menjalankan beberapa nomor bot dengan folder auth, konfigurasi, dan status terpisah. | 🟢 **Tersedia** (`v1.1.0`) |\n| **Trigger Perintah Fleksibel** | Mendukung awalan `#`, `/`, `.`, `!`, atau tanpa prefix (`menu`, `#menu`, `/MENU`) secara *case-insensitive* dengan filter anti salah deteksi kalimat normal. | 🟢 **Tersedia** (`v1.1.0`) |\n| **Privasi Resmi WhatsApp & Sensor Nomor** | Pengaturan *Last Seen*, *Online*, dan *Read Receipts* resmi serta penyamaran nomor pada UI dashboard. | 🟢 **Tersedia** (`v1.1.0`) |\n| **Local Web Dashboard (`#DASBOR`)** | Membuka panel kontrol lewat browser laptop/HP lain di jaringan Wi-Fi privat yang sama menggunakan token sementara. | 🟢 **Tersedia** (`v1.1.0`) |\n\n### B. Otomatisasi Status, Chat & Alat Personal\n\n| Fitur | Keterangan & Fungsi | Status Saat Ini |\n| :--- | :--- | :---: |\n| **Auto Read & Auto Like Status** | Membaca dan menyukai Status/Story kontak otomatis sesuai daftar filter/prioritas. | 🟢 **Tersedia** (`v1.1.0`) |\n| **Download Media Status & ViewOnce Saver** | Mengunduh media status dan menangani media sekali lihat sesuai izin Owner. | 🟡 **Tersedia (Bergantung Sesi & Media WA)** |\n| **Private Chat Forwarder** | Meneruskan chat pribadi 1-on-1 beserta media, format `[ PENERUSAN CHAT PRIBADI ]`, timestamp `Asia/Jakarta`, pengecualian kontak, dan multi-tujuan. | 🟢 **Tersedia** (`v1.1.0`) |\n| **Anti-Call Protection** | Menolak panggilan masuk yang tidak diinginkan secara otomatis disertai pesan balasan khusus. | 🟢 **Tersedia** (`v1.1.0`) |\n| **Anti-Delete & Anti-Edit Pesan** | Mencatat pesan yang diedit atau dihapus pengirim selama runtime bot sedang aktif berjalan. | 🟡 **Terbatas Sesi Aktif** *(tidak memulihkan pesan sebelum aplikasi dibuka)* |\n| **Message Scheduler (`#jadwal`)** | Menjadwalkan pengiriman pesan otomatis sesuai waktu yang ditentukan tanpa API key AI. | 🟢 **Tersedia** (`v1.1.0`) |\n| **Personal Reminder & To-Do (`#ingat`, `#todo`)** | Membuat pengingat pribadi & daftar tugas lokal tanpa memerlukan API key Gemini. | 🟢 **Tersedia** (`v1.1.0`) |\n| **Personal Vault (`#save`, `#vault`)** | Menyimpan arsip pesan, kontak, tautan, atau media secara lokal di perangkat beserta pencarian & ekspor. | 🟢 **Tersedia** (`v1.1.0`) |\n\n### C. Group Automation Suite (34 Fitur) & 6 Group Intelligence\n\n| Modul | Cakupan Fungsi | Status Saat Ini |\n| :--- | :--- | :---: |\n| **Group Management & Aksi Admin** | Hierarki pengaturan `Global < Account < Group < Feature`, `#tagall`, `#hidetag`, `#tagadmin`, `#groupinfo`, `#promote`, `#demote`, `#resetlink`, `#setname`, `#setdesc`, `#rules`, *Welcome/Goodbye*, native WhatsApp *Poll*, *Pin/Unpin*, dan *AutoDeleteCommand* selektif saat bot admin. | 🟢 **Tersedia** (`v1.1.0`) |\n| **Moderasi & Proteksi Grup** | `AntiLink` (whitelist/blacklist domain), `AntiSpam` (sliding window & flood), `AntiToxic` (berbasis daftar kata/aturan deterministik), sistem `Warning` dengan masa kedaluwarsa & auto-kick, `AntiFloodMention`, dan `GroupLock`/`Unlock`. | 🟢 **Tersedia** (`v1.1.0`) |\n| **Smart Moderation Intelligence** | Skor risiko aturan deterministik (`LOW`–`CRITICAL`), mode `OBSERVE_ONLY`/`WARN`/`DELETE`/`ESCALATE`, simulasi dry-run, dan guard izin admin bot. | 🟢 **Tersedia** (`v1.1.0`) |\n| **Visual Automation Builder** | 5 template workflow deklaratif terjadwal dengan kondisi terstruktur, anti-loop cooldown, dan pratinjau dry-run. | 🟢 **Tersedia** (`v1.1.0`) |\n| **Audit, Recovery & Capability Matrix** | Log audit teredaksi (`[REDACTED]`), hingga 25 snapshot konfigurasi dengan diff rollback, serta `Local ChatBackup` (TXT/JSON/terenkripsi AES-256-GCM). | 🟢 **Tersedia** (`v1.1.0`) |\n\n### D. Media, Stiker, QR/PDF, QRIS & AI Opsional\n\n| Fitur | Keterangan & Fungsi | Status & Catatan Penting |\n| :--- | :--- | :---: |\n| **Sticker Maker (`#s`, `#toimg`, `#brat`)** | Membuat stiker dari foto/video/teks serta mengubah stiker menjadi gambar kembali. | 🟡 **Tersedia (`v1.1.0`, Perbaikan Path Lanjutan di Source)** |\n| **Audio Sticker (`#sa`)** | Mengubah audio/VN menjadi kartu stiker video ringan di WhatsApp. | 🟡 **Tersedia dengan Batasan Media Perangkat** |\n| **QR & PDF Maker (`#qr`, `#qrmedia`, `#pdf`, `#topdf`)** | Membuat kode QR kustom dan mengonversi teks/gambar/dokumen ringan menjadi PDF. | 🟡 **Terbatas** *(dokumen `.docx`/`.xlsx` kompleks memakai ekstraksi teks lokal sehingga tata letak tidak identik dengan renderer desktop)* |\n| **Business Store & QRIS (`#qris`)** | Katalog produk toko serta pembuatan QRIS Statis & Dinamis Lokal (EMVCo Tag `01`/`54` + CRC-16) dengan konfirmasi pembayaran manual Owner. | 🟢 **Tersedia** (`v1.1.0`) |\n| **AI Assistant & Smart Auto-Reply (`#ai`)** | Asisten AI dan balasan otomatis cerdas berbasis Gemini API. | 🟠 **Opsional (Wajib API Key Sendiri)** *(tidak aktif bila pengguna belum mengisi API Key)* |\n\n> [!NOTE]\n> Perbaikan lanjutan untuk ketahanan jalur file sementara media (`ENOENT /tmp`) serta penguatan persistensi sesi & koneksi ulang saat ini berada di repository sumber (`itsmecuya/SC-CUYARA-Lite`) dan **masih menunggu rilis APK berikutnya serta pengujian langsung pada perangkat fisik** sebelum dipromosikan ke versi baru.\n\n---\n\n## 📋 5. Persyaratan Perangkat & Sistem Operasi\n\n| Komponen | Minimum | Rekomendasi |\n| :--- | :--- | :--- |\n| **Versi Aplikasi Resmi** | `v1.1.0` (`versionCode: 7`) | `com.cuyara.lite` · `CUYARA.Lite.v1.1.0.7.apk` |\n| **Sistem Operasi** | **Android 8.0 Oreo** (`minSdk 26`) | **Android 11 – Android 16** (`targetSdk 36`) |\n| **Arsitektur Prosesor** | **ARM64 (`arm64-v8a`, 64-bit)** | Octa-Core 64-bit *(mendukung 16 KB Page-Size Android 15+)* |\n| **RAM** | **4 GB** | **6 GB – 8 GB+** *(lebih stabil untuk multi-bot & proses media)* |\n| **Ruang Penyimpanan Kosong** | **~400 MB** | **1 GB+** *(untuk aset",
        "codeSnippet": {
          "label": "MERMAID Snippet",
          "code": "flowchart LR\n    A[\"📱 HP Android Pengguna (Host Bot Mandiri)\"] -->|100% Lokal| B[\"⚡ Embedded Runtime CUYARA Lite\"]\n    B -->|Multi-Device| C[\"💬 WhatsApp Otomatisasi & Perintah\"]\n    B -->|Enkripsi AES-256| D[\"🔐 Android Keystore & PIN Owner\"]\n    B -.->|Wi-Fi / LAN Privat| E[\"💻 Laptop / Tablet (#DASBOR Web UI)\"]\n\n    style A fill:#141217,stroke:#E92E9A,stroke-width:2px,color:#F6F2F6\n    style B fill:#2A1023,stroke:#F44BAA,stroke-width:2px,color:#FFFFFF\n    style C fill:#0F291E,stroke:#25D366,stroke-width:2px,color:#FFFFFF\n    style D fill:#1E1B4B,stroke:#8B5CF6,stroke-width:2px,color:#FFFFFF\n    style E fill:#082F49,stroke:#06B6D4,stroke-width:2px,color:#FFFFFF"
        },
        "isPendingProductDetails": false
      },
      {
        "key": "installation",
        "title": "Installation",
        "summary": "Official APK installation and direct upgrade path for CUYARA Lite.",
        "content": [
          "1. Obtain the signed APK from the ITSME CUYA Download Center (/downloads) or github.com/itsmecuya/CUYARA-Lite/releases.",
          "2. Verify the SHA-256 checksum (.apk.sha256) on your device prior to installation.",
          "3. Users upgrading from v1.0.0 Build 5 or v1.1.0-rc.1 Build 6 can upgrade directly while preserving local data."
        ],
        "isPendingProductDetails": false
      },
      {
        "key": "setup-guide",
        "title": "Setup Guide",
        "summary": "Profile isolation and WhatsApp device linking in CUYARA Lite.",
        "content": [
          "Create isolated Multi-Bot profiles with separate authentication directories under Multi-Bot Isolation.",
          "Link each profile via Connection & Pairing, then enable desired group automation and protection switches."
        ],
        "isPendingProductDetails": false
      },
      {
        "key": "user-guide",
        "title": "User Guide",
        "summary": "Group automation, intelligence diagnostics, and local utilities.",
        "content": [
          "Manage 34 centralized Group Automation controls, warning systems, and protection suites from Features & Commands.",
          "Use Group Intelligence for diagnostics, audits, and connection recovery, plus Personal Tools (Scheduler, Reminder, To-Do, Vault, Forwarder) and local static/dynamic QRIS generation."
        ],
        "isPendingProductDetails": false
      },
      {
        "key": "features",
        "title": "Features",
        "summary": "Verified capabilities and feature modules included in CUYARA Lite.",
        "content": [
          "Standalone embedded runtime directly on Android without VPS, external hosting, or Termux",
          "34 centralized Group Automation controls with moderation, warning, and protection suites",
          "Group Intelligence tools for diagnostics, audit, connection recovery, and live status",
          "Multi-Account session isolation with independent auth directories and bot settings",
          "Personal productivity tools including Scheduler, Reminder, To-Do, Vault, and Forwarder",
          "Local static and dynamic QRIS generation utilities"
        ],
        "bullets": [
          "Standalone embedded runtime directly on Android without VPS, external hosting, or Termux",
          "34 centralized Group Automation controls with moderation, warning, and protection suites",
          "Group Intelligence tools for diagnostics, audit, connection recovery, and live status",
          "Multi-Account session isolation with independent auth directories and bot settings",
          "Personal productivity tools including Scheduler, Reminder, To-Do, Vault, and Forwarder",
          "Local static and dynamic QRIS generation utilities"
        ],
        "isPendingProductDetails": false
      },
      {
        "key": "faq",
        "title": "FAQ",
        "summary": "Frequently asked questions regarding CUYARA Lite.",
        "content": [
          "Q: Where should I download official builds?",
          "A: Only download builds linked directly through the ITSME CUYA Download Center or its verified GitHub Releases source.",
          "Q: Are In-Development builds available for CUYARA Lite?",
          "A: This product is marked Released; check the Download Center for official package availability."
        ],
        "isPendingProductDetails": false
      },
      {
        "key": "troubleshooting",
        "title": "Troubleshooting",
        "summary": "Connection recovery and upgrade diagnostics for CUYARA Lite.",
        "content": [
          "QR / Session Reconnect Loop: Use Group Intelligence connection recovery or re-link the profile auth directory.",
          "Upgrade Data Preservation: Install directly over v1.0.0 Build 5+ with the same official release signature without uninstalling first."
        ],
        "isPendingProductDetails": false
      },
      {
        "key": "release-notes",
        "title": "Release Notes",
        "summary": "Semua perubahan rilis publik resmi CUYARA Lite (com.cuyara.lite) serta pembaruan aktif pada branch pengembangan (SC-CUYARA-Lite) dicatat di dokumen ini.",
        "content": [
          "Semua perubahan rilis publik resmi CUYARA Lite (com.cuyara.lite) serta pembaruan aktif pada branch pengembangan (SC-CUYARA-Lite) dicatat di dokumen ini.",
          "Catatan: Promosi stabil dari kandidat rilis 1.1.0-rc.1 (versionCode: 6) untuk pemasangan baru maupun pembaruan langsung (in-place update) di atas com.cuyara.lite (v1.0.0 Build 5 / 1.1.0-rc.1 Build 6) dengan sertifikat penandatanganan permanen CUYARA Lite yang sama. Pengujian perangkat Android fisik dan koneksi WhatsApp nyata telah dikonfirmasi selesai dan aman oleh pemilik proyek sebelum promosi stabil.",
          "CUYARA Lite v1.0.0 adalah rilis publik perdana aplikasi Standalone On-Device WhatsApp Bot Host untuk Android. Aplikasi ini memungkinkan Anda menjalankan bot WhatsApp Multi-Device secara penuh langsung di HP Android Anda sendiri — tanpa sewa VPS, tanpa panel berbayar, tanpa server eksternal, dan tanpa setup Termux.",
          "Demi transparansi kepada pengguna pada rilis publik v1.0.0, dua fitur berikut masih dalam tahap penyempurnaan:"
        ],
        "bullets": [
          "Group Automation Suite (34 Fitur Terpusat):",
          "Registri 34 fitur (CUYARAFEATUREREGISTRY) dengan pewarisan bertingkat Safe Defaults < Global < Account < Group < Feature serta tombol reset per grup.",
          "Manajemen & aksi grup (#tagall, #hidetag, Auto-Delete Command selektif saat bot admin, #tagadmin, #groupinfo, #promote, #demote, #resetlink, #setname, #setdesc, #rules, Welcome/TagNewMember, Poll native WhatsApp, Pin/Unpin).",
          "Moderasi & proteksi (AntiLink, AntiSpam, AntiToxic berbasis aturan deterministik, Warning TTL + Auto-Kick, AntiFloodMention, GroupLock/Unlock, serta AntiDelete grup berbasis sesi aktif).",
          "Otomasi & utilitas grup (AutoReply & AutoReact terisolasi per grup, AFK Group Mention, AutoRead/AutoTyping/AutoRecording, GroupStats & ActivityTimeline berbasis aktivitas nyata, Config Backup/Restore, serta Local ChatBackup terenkripsi AES-256-GCM / TXT / JSON).",
          "Enam Peningkatan Group Intelligence (CUYARA-ADVANCED-GROUP-INTELLIGENCE-01):",
          "Reliability & Capability Center: Diagnostik runtime/storage serta matriks status kapabilitas 34 fitur (SUPPORTED, AVAILABLE, CONFIGURED, PERMISSIONGRANTED, VERIFIED).",
          "Advanced Audit & Recovery: Log audit terstruktur dengan redaksi data sensitif ([REDACTED]), hingga 25 snapshot otomatis konfigurasi, dan pratinjau diff rollback (dengan pengingat bahwa pesan/kick WhatsApp yang sudah terkirim bersifat permanen).",
          "Multi-Account Automation Manager: Isolasi sesi, konfigurasi, jadwal, dan listener antar-akun WhatsApp tanpa pengiriman silang, lengkap dengan sinkronisasi effectivePolicy di dashboard.",
          "Smart Moderation Intelligence: Penilaian risiko berbasis aturan deterministik (LOW/MEDIUM/HIGH/CRITICAL) — tanpa klaim AI/ML palsu — lengkap dengan kebijakan OBSERVEONLY/WARN/DELETE/ESCALATE, allow/deny list anggota, simulasi dry-run, dan guard izin admin bot.",
          "Visual Automation Builder: 5 template workflow deklaratif berbasis aksi registri yang diawasi schema (bukan eksekusi JavaScript sembarang), kondisi terstruktur, cooldown & anti-loop, SCHEDULETICK persisten, sandbox dry-run, dan riwayat eksekusi.",
          "Advanced Group Dashboard: Telemetri observasi nyata, pencarian & filter grup (ALL, BOTADMIN, NOTADMIN, CUSTOMOVERRIDE), indikator kesegaran data (>45s), status loading/empty/error, dan polling hemat daya.",
          "Pemulihan Runtime Node.js, Pairing & Konektivitas (CUYARA-NODE-RUNTIME-RESTART-LOOP-FIX-01 & CUYARA-WA-PAIRING-CODE-FIX-01):",
          "Perbaikan watchdog anti-restart-loop (circuit breaker & exponential backoff), toleransi tunda loopback HTTP saat event-loop JS masih aktif, penundaan tugas berat pasca-connect, serta pemulihan jaringan via ConnectivityManager (/api/bots/network-recovered).",
          "Penautan Pairing Code 8 digit & Scan QR menunggu kesiapan penuh WebSocket + Noise handshake Baileys (HTTP 409 PAIRINGINPROGRESS anti-duplikasi), normalisasi nomor E.164 (00/0/620), serta sinkronisasi flush creds.json melintasi 515 restartRequired.",
          "Flexible Command Trigger & Privasi Resmi WhatsApp:",
          "Parser perintah case-insensitive mendukung #, /, ., !, atau tanpa prefix (menu, #menu, /MENU) dengan pelindung false positive kalimat natural, ditambah kontrol privasi resmi WhatsApp (Last Seen, Online, Read Receipts).",
          "Private Chat Forwarder & Personal Tools (100% Lokal Tanpa API Key Gemini):"
        ],
        "tables": [
          {
            "headers": [
              "Parameter",
              "Nilai Rilis"
            ],
            "rows": [
              [
                "Versi Publik",
                "v1.1.0 (Stabil)"
              ],
              [
                "Application ID",
                "com.cuyara.lite"
              ],
              [
                "Version Code",
                "7"
              ],
              [
                "Nama Artefak APK",
                "CUYARA.Lite.v1.1.0.7.apk"
              ],
              [
                "Minimum Android",
                "Android 8.0 Oreo (minSdk 26)"
              ],
              [
                "Target SDK",
                "Android 16 (targetSdk 36)"
              ],
              [
                "Arsitektur (ABI)",
                "arm64-v8a"
              ],
              [
                "Kompatibilitas Native",
                "16 KB ELF Page-Size Aligned (Android 15+)"
              ],
              [
                "Signing Scheme",
                "APK Signature Scheme v2 & v3 (Sertifikat permanen com.cuyara.lite)"
              ]
            ]
          },
          {
            "headers": [
              "Parameter",
              "Nilai Rilis"
            ],
            "rows": [
              [
                "Versi Publik",
                "v1.0.0"
              ],
              [
                "Application ID",
                "com.cuyara.lite"
              ],
              [
                "Version Code",
                "5"
              ],
              [
                "Minimum Android",
                "Android 8.0 Oreo (minSdk 26)"
              ],
              [
                "Target SDK",
                "Android 16 (targetSdk 36)"
              ],
              [
                "Arsitektur (ABI)",
                "arm64-v8a"
              ],
              [
                "Kompatibilitas Native",
                "16 KB ELF Page-Size Aligned (Android 15+)"
              ],
              [
                "Signing Scheme",
                "APK Signature Scheme v2 & v3"
              ]
            ]
          }
        ],
        "sourceFile": "itsmecuya/CUYARA-Lite/CHANGELOG.md",
        "markdownContent": "# Changelog — CUYARA Lite\n\nSemua perubahan rilis publik resmi **CUYARA Lite** (`com.cuyara.lite`) serta pembaruan aktif pada branch pengembangan (`SC-CUYARA-Lite`) dicatat di dokumen ini.\n\n---\n\n## [v1.1.0] — Rilis Publik Stabil (`versionCode: 7`, Tag `v1.1.0`, Artefak `CUYARA.Lite.v1.1.0.7.apk`)\n\n> Catatan: Promosi stabil dari kandidat rilis `1.1.0-rc.1` (`versionCode: 6`) untuk pemasangan baru maupun pembaruan langsung (*in-place update*) di atas `com.cuyara.lite` (`v1.0.0` Build 5 / `1.1.0-rc.1` Build 6) dengan sertifikat penandatanganan permanen CUYARA Lite yang sama. Pengujian perangkat Android fisik dan koneksi WhatsApp nyata telah dikonfirmasi selesai dan aman oleh pemilik proyek sebelum promosi stabil.\n\n### Fitur & Peningkatan Baru di v1.1.0\n- **Group Automation Suite (34 Fitur Terpusat):**\n  - Registri 34 fitur (`CUYARA_FEATURE_REGISTRY`) dengan pewarisan bertingkat `Safe Defaults < Global < Account < Group < Feature` serta tombol reset per grup.\n  - Manajemen & aksi grup (`#tagall`, `#hidetag`, Auto-Delete Command selektif saat bot admin, `#tagadmin`, `#groupinfo`, `#promote`, `#demote`, `#resetlink`, `#setname`, `#setdesc`, `#rules`, Welcome/TagNewMember, Poll native WhatsApp, Pin/Unpin).\n  - Moderasi & proteksi (`AntiLink`, `AntiSpam`, `AntiToxic` berbasis aturan deterministik, `Warning` TTL + Auto-Kick, `AntiFloodMention`, `GroupLock`/`Unlock`, serta `AntiDelete` grup berbasis sesi aktif).\n  - Otomasi & utilitas grup (`AutoReply` & `AutoReact` terisolasi per grup, `AFK Group Mention`, `AutoRead`/`AutoTyping`/`AutoRecording`, `GroupStats` & `ActivityTimeline` berbasis aktivitas nyata, `Config Backup/Restore`, serta `Local ChatBackup` terenkripsi AES-256-GCM / TXT / JSON).\n- **Enam Peningkatan Group Intelligence (`CUYARA-ADVANCED-GROUP-INTELLIGENCE-01`):**\n  1. **Reliability & Capability Center:** Diagnostik runtime/storage serta matriks status kapabilitas 34 fitur (`SUPPORTED`, `AVAILABLE`, `CONFIGURED`, `PERMISSION_GRANTED`, `VERIFIED`).\n  2. **Advanced Audit & Recovery:** Log audit terstruktur dengan redaksi data sensitif (`[REDACTED]`), hingga 25 snapshot otomatis konfigurasi, dan pratinjau diff rollback (dengan pengingat bahwa pesan/kick WhatsApp yang sudah terkirim bersifat permanen).\n  3. **Multi-Account Automation Manager:** Isolasi sesi, konfigurasi, jadwal, dan listener antar-akun WhatsApp tanpa pengiriman silang, lengkap dengan sinkronisasi `effectivePolicy` di dashboard.\n  4. **Smart Moderation Intelligence:** Penilaian risiko berbasis aturan deterministik (`LOW`/`MEDIUM`/`HIGH`/`CRITICAL`) — tanpa klaim AI/ML palsu — lengkap dengan kebijakan `OBSERVE_ONLY`/`WARN`/`DELETE`/`ESCALATE`, allow/deny list anggota, simulasi dry-run, dan guard izin admin bot.\n  5. **Visual Automation Builder:** 5 template workflow deklaratif berbasis aksi registri yang diawasi schema (bukan eksekusi JavaScript sembarang), kondisi terstruktur, cooldown & anti-loop, `SCHEDULE_TICK` persisten, sandbox dry-run, dan riwayat eksekusi.\n  6. **Advanced Group Dashboard:** Telemetri observasi nyata, pencarian & filter grup (`ALL`, `BOT_ADMIN`, `NOT_ADMIN`, `CUSTOM_OVERRIDE`), indikator kesegaran data (`>45s`), status loading/empty/error, dan polling hemat daya.\n- **Pemulihan Runtime Node.js, Pairing & Konektivitas (`CUYARA-NODE-RUNTIME-RESTART-LOOP-FIX-01` & `CUYARA-WA-PAIRING-CODE-FIX-01`):**\n  - Perbaikan watchdog anti-restart-loop (circuit breaker & exponential backoff), toleransi tunda loopback HTTP saat event-loop JS masih aktif, penundaan tugas berat pasca-connect, serta pemulihan jaringan via `ConnectivityManager` (`/api/bots/network-recovered`).\n  - Penautan Pairing Code 8 digit & Scan QR menunggu kesiapan penuh WebSocket + Noise handshake Baileys (`HTTP 409 PAIRING_IN_PROGRESS` anti-duplikasi), normalisasi nomor E.164 (`00`/`0`/`620`), serta sinkronisasi flush `creds.json` melintasi `515 restartRequired`.\n- **Flexible Command Trigger & Privasi Resmi WhatsApp:**\n  - Parser perintah *case-insensitive* mendukung `#`, `/`, `.`, `!`, atau tanpa prefix (`menu`, `#menu`, `/MENU`) dengan pelindung *false positive* kalimat natural, ditambah kontrol privasi resmi WhatsApp (`Last Seen`, `Online`, `Read Receipts`).\n- **Private Chat Forwarder & Personal Tools (100% Lokal Tanpa API Key Gemini):**\n  - **Private Chat Forwarder:** Penerusan chat pribadi 1-on-1 beserta media asli, timestamp `Asia/Jakarta`, format `[ PENERUSAN CHAT PRIBADI ]`, multi-tujuan (`OWNER`/`NUMBER`/`GROUP`), pengecualian kontak, dan mode Edit/Uji Koneksi.\n  - **Message Scheduler (`#jadwal`)**, **Personal Reminder & To-Do (`#ingat`, `#todo`)**, serta **Personal Vault (`#save`, `#vault`)** untuk arsip pesan/media lokal.\n- **Media, QRIS & Sinkronisasi Versi Tunggal:**\n  - Perbaikan **Audio Sticker (`#sa`)** dan **PDF Maker (`#pdf`/`#topdf`)** termasuk konversi teks/dokumen ringan lokal, dukungan **Static QRIS & Dynamic Local EMVCo QRIS (`#qris`)**, serta sumber versi tunggal `1.1.0 (Build 7)` di `AboutView`, `BotDashboardView`, `GitHubPage`, `WelcomePopupModal`, `UpdateAvailableModal`, dan `AppUpdateManager.kt` (tanpa label RC/beta).\n\n### Keterbatasan yang Diketahui (`Known Issues`)\n- Pembatasan latar belakang agresif oleh pabrikan HP (MIUI/HyperOS, ColorOS, FuntouchOS, XOS/HiOS) tetap memerlukan izin **Auto-Start** dan baterai **Tanpa Pembatasan** di pengatur Android perangkat pengguna.\n- Konversi dokumen `.docx`/`.xlsx` kompleks lewat `#pdf` menggunakan ekstraksi teks lokal sehingga tata letak visual rumit tidak identik dengan renderer desktop.\n- Fitur `AntiDelete` grup menangkap pesan selama sesi runtime berjalan aktif (tidak memulihkan pesan yang dihapus sebelum aplikasi dibuka).\n\n### Spesifikasi Teknis Rilis v1.1.0\n| Parameter | Nilai Rilis |\n| :--- | :--- |\n| **Versi Publik** | `v1.1.0` (Stabil) |\n| **Application ID** | `com.cuyara.lite` |\n| **Version Code** | `7` |\n| **Nama Artefak APK** | `CUYARA.Lite.v1.1.0.7.apk` |\n| **Minimum Android** | Android 8.0 Oreo (`minSdk 26`) |\n| **Target SDK** | Android 16 (`targetSdk 36`) |\n| **Arsitektur (ABI)** | `arm64-v8a` |\n| **Kompatibilitas Native** | 16 KB ELF Page-Size Aligned (Android 15+) |\n| **Signing Scheme** | APK Signature Scheme v2 & v3 (Sertifikat permanen `com.cuyara.lite`) |\n\n### Panduan Update In-Place (`v1.0.0` Build 5 / `1.1.0-rc.1` Build 6 → `v1.1.0` Build 7)\n1. **Jangan uninstall** aplikasi `com.cuyara.lite` sebelumnya agar sesi WhatsApp, PIN Owner, Vault, Reminder, dan konfigurasi grup tetap tersimpan.\n2. Pasang `CUYARA.Lite.v1.1.0.7.apk` langsung di atas versi terpasang (baik melalui pembaruan in-app maupun pemasangan APK manual dari GitHub Releases resmi).\n3. Verifikasi aplikasi terbuka pada versi `v1.1.0 (Build 7)` dan jalankan kembali bot dengan sesi yang sudah tertaut.\n\n---\n\n## [v1.0.0] — Rilis Publik Pertama (`versionCode: 5`)\n\n**CUYARA Lite v1.0.0** adalah rilis publik perdana aplikasi **Standalone On-Device WhatsApp Bot Host** untuk Android. Aplikasi ini memungkinkan Anda menjalankan bot WhatsApp Multi-Device secara penuh langsung di HP Android Anda sendiri — **tanpa sewa VPS, tanpa panel berbayar, tanpa server eksternal, dan tanpa setup Termux**.\n\n---\n\n### Keunggulan Utama On-Device Android\n\n- **100% Lokal & Mandiri:** Runtime Node.js (Javet), engine WhatsApp Baileys, media processor FFmpegKit, dan penyimpanan sesi berjalan langsung di perangkat Android Anda.\n- **Tanpa Biaya Server Bulanan:** Tidak memerlukan VPS, hosting, domain, atau tunnel pihak ketiga.\n- **Privasi Terkendali:** Kredensial sesi WhatsApp, konfigurasi bot, dan media tersimpan di ruang internal terisolasi aplikasi (`filesDir`), bukan di server pihak ketiga.\n- **Akses Panel Web Lokal (`#DASBOR`):** Kendalikan dashboard bot dari laptop atau perangkat lain dalam satu jaringan Wi-Fi lokal menggunakan token akses sementara.\n\n---\n\n### Fitur Utama yang Tersedia\n\n- **Dashboard & Monitoring 3-Lapis:**\n  - Pemantauan terpisah dan real-time untuk **Runtime Engine** (Node.js/Baileys), **Background Service** (Android Foreground Service & status izin sistem), serta **Daya & Termal** (mode baterai & suhu perangkat).\n- **Pairing & Pemulihan Sesi Persisten:**\n  - Mendukung penautan **Pairing Code (8 karakter)** dan **Scan QR**.\n  - Mendukung pemulihan sesi otomatis saat runtime restart maupun pembaruan APK tanpa menghapus data sesi pengguna.\n- **Arsitektur Multi-Bot Terisolasi:**\n  - Kelola beberapa akun WhatsApp dalam ruang data dan sesi yang saling terpisah.\n- **Command Handling & Moderasi Grup:**\n  - Dukungan perintah interaktif (`#menu`, `#tujuan`, `#pengumuman`, `#DASBOR`, `#pinreset`, dll.), Group Guard, Anti-Link, dan Welcome/Goodbye.\n- **Story Tools:**\n  - **Auto Read & Auto Like Status** dengan penjadwalan adaptif dan filter cerdas.\n  - **Download Media Status**, **ViewOnce Saver**, serta pencatatan **Anti-Delete & Anti-Edit Pesan**.\n- **Sticker & Media Tools:**\n  - Pembuatan stiker gambar dan video ringan langsung di perangkat menggunakan engine FFmpegKit native Android.\n- **Message Forwarding & Destination Manager:**\n  - Penerusan pesan otomatis yang terstruktur dengan hierarki prioritas rute **`CONTACT > PLUGIN > CATEGORY > DEFAULT`**.\n  - Mendukung edit tujuan, toggle aktif/nonaktif cepat, serta dialog konfirmasi penghapusan.\n- **Manajemen Daya, Scheduler & Termal:**\n  - **Adaptive Non-Overlapping Scheduler** untuk mencegah penumpukan tugas latar belakang.\n  - **3 Mode Daya (`BatteryMode`):** `BATTERY_SAVER`, `BALANCED`, dan `PERFORMANCE` dengan pengendalian konkurensi antrean dinamis.\n  - **ThermalGovernor & Telemetri PowerManager Android** dengan mekanisme histeresis untuk melindungi perangkat dari panas berlebih.\n- **Keamanan Owner Lokal:**\n  - Kunci PIN/Password Owner lokal, 6 kode pemulihan darurat (`CYR-XXXX-XXXX`), serta reset PIN aman via OTP WhatsApp (`#pinreset`).\n\n---\n\n### Perbaikan Stabilitas & Penguatan Rilis\n\n- **Abstraksi Identitas Grup Terpusat:**\n  - Pemisahan identitas grup internal kanonik dari format transport JID WhatsApp (`@g.us`) yang kini diisolasi khusus pada lapisan adaptor Baileys.\n  - Deduplikasi entri grup serta migrasi otomatis konfigurasi, aturan forwarding, jadwal, dan izin grup lama tanpa kehilangan data.\n- **Pencegahan Kebocoran Memori & Keamanan Proses:**\n  - Bounded cache pada pemantauan pesan/story serta pembersihan jadwal non-esensial saat mode hemat daya atau suhu tinggi.\n- **Penguatan Konfigurasi Signing Rilis:**\n  - Konfigurasi tanda tangan APK Release v2 & v3 dengan sertifikat permanen `com.cuyara.lite` dan validasi otomatis pada pipeline build.\n\n---\n\n### Fitur yang Masih Dalam Perbaikan (Diketahui)\n\nDemi transparansi kepada pengguna pada rilis publik **v1.0.0**, dua fitur berikut masih dalam tahap penyempurnaan:\n\n1. **Audio Sticker (`#sa`):** Masih dalam tahap perbaikan dan **belum dijamin berfungsi normal** pada seluruh perangkat maupun skenario chat WhatsApp.\n2. **PDF Maker (Dokumen ke PDF):** Masih dalam tahap perbaikan dan **hasil konversinya belum dijamin** akurat untuk seluruh format tata letak dokumen.\n\n---\n\n### Spesifikasi Teknis Android\n\n| Parameter | Nilai Rilis |\n| :--- | :--- |\n| **Versi Publik** | `v1.0.0` |\n| **Application ID** | `com.cuyara.lite` |\n| **Version Code** | `5` |\n| **Minimum Android** | Android 8.0 Oreo (`minSdk 26`) |\n| **Target SDK** | Android 16 (`targetSdk 36`) |\n| **Arsitektur (ABI)** | `arm64-v8a` |\n| **Kompatibilitas Native** | 16 KB ELF Page-Size Aligned (Android 15+) |\n| **Signing Scheme** | APK Signature Scheme v2 & v3 |\n\n---\n\n### Panduan Instalasi & Pembaruan\n\n#### 1. Pengguna Baru (Instalasi Perdana)\n1. Unduh file **`app-release.apk`** (`arm64-v8a`) dari halaman **Releases** resmi CUYARA Lite.\n2. Izinkan pemasangan dari sumber tidak dikenal jika diminta sistem Android.\n3. Buka aplikasi, aktifkan izin **Notifikasi** agar Foreground Service berjalan stabil, serta atur baterai CUYARA Lite ke **Tanpa Pembatasan (*Unrestricted*)**.\n4. Buat **PIN Owner** lokal dan simpan **6 Kode Pemulihan (`CYR-XXXX-XXXX`)** di tempat aman.\n5. Lakukan **Pairing WhatsApp** melalui QR Code atau Pairing Code 8 digit.\n\n#### 2. Pe",
        "isPendingProductDetails": false
      }
    ]
  },
  {
    "productId": "cuyax",
    "productName": "CUYAX",
    "lastReviewed": "2026-12-11",
    "sourceCommitSha": "d4bcc358d602328759e60a752bfeedee56f17940",
    "sections": [
      {
        "key": "getting-started",
        "title": "Getting Started",
        "summary": "CUYAX Android Scraper Downloader — Product Summary",
        "content": [
          "Synchronized from itsmecuya/CUYAX/docs/PRODUCT_SUMMARY.md."
        ],
        "bullets": [
          "Application ID: com.cuyax.app",
          "Version: 1.0.0 (versionCode: 35)",
          "Author: SURYA ALFARIZKY (@ITSME.CUYA, Bandar Lampung, Indonesia)",
          "License: GPL-3.0-or-later (upstream scraper provenance: coflyn/Mori 1b98fa4364ae8f169c07e6f4f95f1398e45259e1)",
          "Supported Platforms (18): TikTok, Instagram, YouTube, Twitter / X, Spotify, Bilibili, Douyin, RedNote, Threads, Pinterest, Apple Music, Facebook, Bandcamp, Pixiv, Reddit, TeraBox, SoundCloud, Weibo.",
          "Signing Certificate SHA-256: 3DA5A6ED49D76FB251CE45871458202FC7A8C468A8735F260FF2C749B7597856",
          "Official Channels:",
          "Source Code: https://github.com/itsmecuya/cuyax-android",
          "Public Distribution, Releases & Update Feed: https://github.com/itsmecuya/CUYAX (latest.json: https://raw.githubusercontent.com/itsmecuya/CUYAX/main/latest.json — itsmecuya/CUYAX and itsmecuya/cuyax refer to the same repository)",
          "Developer Hub: https://itsme-cuya-hub.vercel.app (https://github.com/itsmecuya/itsme-cuya-developer-hub)",
          "WhatsApp Channel: https://whatsapp.com/channel/0029Vb9lh6PC6Zvq7Mq3H40d",
          "WhatsApp Community: https://chat.whatsapp.com/JPFnTYtMgWk3ZTT5zk7q7d?s=cl&p=a&iam=2"
        ],
        "sourceFile": "itsmecuya/CUYAX/docs/PRODUCT_SUMMARY.md",
        "markdownContent": "# CUYAX Android Scraper Downloader — Product Summary\n\n- **Application ID**: `com.cuyax.app`\n- **Version**: `1.0.0` (`versionCode: 35`)\n- **Author**: SURYA ALFARIZKY (`@ITSME.CUYA`, Bandar Lampung, Indonesia)\n- **License**: `GPL-3.0-or-later` (upstream scraper provenance: `coflyn/Mori` `1b98fa4364ae8f169c07e6f4f95f1398e45259e1`)\n- **Supported Platforms (18)**: TikTok, Instagram, YouTube, Twitter / X, Spotify, Bilibili, Douyin, RedNote, Threads, Pinterest, Apple Music, Facebook, Bandcamp, Pixiv, Reddit, TeraBox, SoundCloud, Weibo.\n- **Signing Certificate SHA-256**: `3DA5A6ED49D76FB251CE45871458202FC7A8C468A8735F260FF2C749B7597856`\n- **Official Channels**:\n  - Source Code: `https://github.com/itsmecuya/cuyax-android`\n  - Public Distribution, Releases & Update Feed: `https://github.com/itsmecuya/CUYAX` (`latest.json`: `https://raw.githubusercontent.com/itsmecuya/CUYAX/main/latest.json` — `itsmecuya/CUYAX` and `itsmecuya/cuyax` refer to the same repository)\n  - Developer Hub: `https://itsme-cuya-hub.vercel.app` (`https://github.com/itsmecuya/itsme-cuya-developer-hub`)\n  - WhatsApp Channel: `https://whatsapp.com/channel/0029Vb9lh6PC6Zvq7Mq3H40d`\n  - WhatsApp Community: `https://chat.whatsapp.com/JPFnTYtMgWk3ZTT5zk7q7d?s=cl&p=a&iam=2`",
        "isPendingProductDetails": false
      },
      {
        "key": "installation",
        "title": "Installation",
        "summary": "Status Rilis Saat Ini: Pre-Release. APK rilis bertanda tangan resmi belum dipublikasikan ke GitHub Releases. Hanya pasang berkas APK yang terbit di repositori resmi itsmecuya/CUYAX setelah lolos verifikasi checksum dan s",
        "content": [
          "Status Rilis Saat Ini: Pre-Release. APK rilis bertanda tangan resmi belum dipublikasikan ke GitHub Releases. Hanya pasang berkas APK yang terbit di repositori resmi itsmecuya/CUYAX setelah lolos verifikasi checksum dan sertifikat.",
          "Atau di Android / Windows / macOS, bandingkan hash SHA-256 berkas APK dengan nilai 64 karakter hex pada SHA256SUMS.txt dan latest.json.",
          "Untuk pengembang atau kontributor yang ingin menjalankan pratinjau web lokal atau membangun APK debug dari source code resmi (itsmecuya/cuyax-android):",
          "Untuk build APK Android debug (membutuhkan Node.js 22, JDK 21, dan Android SDK):"
        ],
        "bullets": [
          "Sistem Operasi: Android 7.0 (Nougat / API 24) atau lebih tinggi (targetSdk 35).",
          "Arsitektur CPU (ABI): arm64-v8a, armeabi-v7a, atau x8664.",
          "Ruang Penyimpanan: Minimal ~60 MB ruang kosong untuk pemasangan aplikasi + ruang bebas untuk media unduhan di Download/CUYAX.",
          "Platform Lain: Rilis publik perdana difokuskan pada Android. Paket iOS belum dirilis untuk publik.",
          "Buka halaman resmi https://github.com/itsmecuya/CUYAX/releases (https://github.com/itsmecuya/CUYAX/releases) dan pastikan tag rilis berstatus Latest / Published (bukan draft dari sumber tidak dikenal).",
          "Unduh berkas APK resmi (CUYAX v<versi>.apk) beserta berkas SHA256SUMS.txt dari halaman rilis yang sama.",
          "Verifikasi Checksum SHA-256 sebelum memasang:",
          "(Opsional untuk verifikasi lanjutan) Pastikan sidik jari sertifikat penandatangan APK cocok dengan pin sertifikat resmi CUYAX:",
          "Ketuk berkas APK di pengelola berkas Android. Jika diminta oleh sistem, aktifkan izin Pasang aplikasi yang tidak dikenal (Install unknown apps) hanya untuk aplikasi pengelola berkas yang Anda gunakan, lalu selesaikan pemasangan.",
          "Notifikasi (POSTNOTIFICATIONS, Android 13+): Untuk menampilkan progres unduhan aktif pada notifikasi foreground beserta tombol Cancel.",
          "Pasang Pembaruan (REQUESTINSTALLPACKAGES): Hanya diminta jika Anda menekan Install Update di dalam aplikasi setelah APK pembaruan lolos verifikasi SHA-256 dan sertifikat resmi."
        ],
        "sourceFile": "itsmecuya/CUYAX/docs/INSTALLATION.md",
        "markdownContent": "# Panduan Instalasi — CUYAX\n\n> **Status Rilis Saat Ini:** Pre-Release. APK rilis bertanda tangan resmi belum dipublikasikan ke [GitHub Releases](https://github.com/itsmecuya/CUYAX/releases). Hanya pasang berkas APK yang terbit di repositori resmi `itsmecuya/CUYAX` setelah lolos verifikasi checksum dan sertifikat.\n\n---\n\n## 1. Prasyarat Perangkat\n\n- **Sistem Operasi**: Android **7.0 (Nougat / API 24)** atau lebih tinggi (`targetSdk 35`).\n- **Arsitektur CPU (ABI)**: `arm64-v8a`, `armeabi-v7a`, atau `x86_64`.\n- **Ruang Penyimpanan**: Minimal ~60 MB ruang kosong untuk pemasangan aplikasi + ruang bebas untuk media unduhan di `Download/CUYAX`.\n- **Platform Lain**: Rilis publik perdana difokuskan pada **Android**. Paket iOS belum dirilis untuk publik.\n\n---\n\n## 2. Langkah Instalasi APK Resmi (Saat Rilis Tersedia)\n\n1. Buka halaman resmi [`https://github.com/itsmecuya/CUYAX/releases`](https://github.com/itsmecuya/CUYAX/releases) dan pastikan tag rilis berstatus **Latest / Published** (bukan *draft* dari sumber tidak dikenal).\n2. Unduh berkas APK resmi (`CUYAX v<versi>.apk`) beserta berkas `SHA256SUMS.txt` dari halaman rilis yang sama.\n3. **Verifikasi Checksum SHA-256** sebelum memasang:\n   ```bash\n   sha256sum -c SHA256SUMS.txt\n   ```\n   Atau di Android / Windows / macOS, bandingkan hash SHA-256 berkas APK dengan nilai 64 karakter hex pada `SHA256SUMS.txt` dan [`latest.json`](https://raw.githubusercontent.com/itsmecuya/CUYAX/main/latest.json).\n4. *(Opsional untuk verifikasi lanjutan)* Pastikan sidik jari sertifikat penandatangan APK cocok dengan pin sertifikat resmi CUYAX:\n   ```text\n   3DA5A6ED49D76FB251CE45871458202FC7A8C468A8735F260FF2C749B7597856\n   ```\n   ```bash\n   apksigner verify --print-certs \"CUYAX v<versi>.apk\"\n   ```\n5. Ketuk berkas APK di pengelola berkas Android. Jika diminta oleh sistem, aktifkan izin **Pasang aplikasi yang tidak dikenal (*Install unknown apps*)** hanya untuk aplikasi pengelola berkas yang Anda gunakan, lalu selesaikan pemasangan.\n\n---\n\n## 3. Izin Opsional Setelah Pemasangan\n\n- **Notifikasi (`POST_NOTIFICATIONS`, Android 13+)**: Untuk menampilkan progres unduhan aktif pada notifikasi *foreground* beserta tombol **Cancel**.\n- **Pasang Pembaruan (`REQUEST_INSTALL_PACKAGES`)**: Hanya diminta jika Anda menekan **Install Update** di dalam aplikasi setelah APK pembaruan lolos verifikasi SHA-256 dan sertifikat resmi.\n\n---\n\n## 4. Menjalankan Pratinjau Web / Build dari Source\n\nUntuk pengembang atau kontributor yang ingin menjalankan pratinjau web lokal atau membangun APK debug dari source code resmi (`itsmecuya/cuyax-android`):\n\n```bash\ngit clone https://github.com/itsmecuya/cuyax-android.git\ncd cuyax-android\nnpm ci\nnpm run lint\nnpm test\nnpm run check:scrapers\nnpm start\n```\n\nUntuk build APK Android debug (membutuhkan Node.js 22, JDK 21, dan Android SDK):\n\n```bash\nnpx cap sync android\ncd android\n./gradlew :app:testDebugUnitTest :app:lintDebug :app:assembleDebug\n```",
        "codeSnippet": {
          "label": "BASH Snippet",
          "code": "sha256sum -c SHA256SUMS.txt"
        },
        "isPendingProductDetails": false
      },
      {
        "key": "setup-guide",
        "title": "Setup Guide",
        "summary": "Dokumen ini mencantumkan kompatibilitas perangkat lunak dan status operasional aktual dari 18 platform yang memiliki modul scraper di dalam kode sumber CUYAX (src-scrapers/).",
        "content": [
          "Dokumen ini mencantumkan kompatibilitas perangkat lunak dan status operasional aktual dari 18 platform yang memiliki modul scraper di dalam kode sumber CUYAX (src-scrapers/).",
          "Catatan: Layanan pihak ketiga dapat mengubah struktur halaman, token API, atau kebijakan pembatasan laju (rate limit) sewaktu-waktu. Tabel ini hanya mencantumkan status berdasarkan modul yang ada di repositori saat ini tanpa klaim berlebihan."
        ],
        "tables": [
          {
            "headers": [
              "Komponen",
              "Spesifikasi Aktual"
            ],
            "rows": [
              [
                "Android Minimum",
                "Android 7.0 (API 24 / minSdkVersion 24)"
              ],
              [
                "Android Target",
                "Android 15 (API 35 / targetSdkVersion 35)"
              ],
              [
                "ABI yang Didukung",
                "arm64-v8a, armeabi-v7a, x8664"
              ],
              [
                "Application ID",
                "com.cuyax.app"
              ],
              [
                "Versi Saat Ini",
                "1.0.0 (versionCode: 35)"
              ],
              [
                "iOS",
                "Belum dirilis — fokus rilis publik perdana adalah Android"
              ],
              [
                "Web Preview (Pengembang)",
                "Node.js 22 + Express (npm start di http://0.0.0.0:3000)"
              ]
            ]
          },
          {
            "headers": [
              "#",
              "Platform",
              "Jenis Media yang Didukung",
              "Status Saat Ini",
              "Catatan Teknis"
            ],
            "rows": [
              [
                "1",
                "TikTok",
                "Video (HD / Watermark), Audio MP3, Slideshow Foto",
                "Aktif",
                "Mendukung URL standar maupun tautan pendek tt.site / vt.tiktok.com / vm.tiktok.com."
              ],
              [
                "2",
                "Instagram",
                "Reels, Postingan Video, Carousel Foto, Stories publik",
                "Aktif",
                "Konten akun privat memerlukan dukungan akses publik sesuai batas scraper."
              ],
              [
                "3",
                "Twitter / X",
                "Video multi-resolusi, GIF, Foto",
                "Aktif",
                "Mendukung twitter.com dan x.com."
              ],
              [
                "4",
                "Facebook",
                "Video publik, Reels, Watch",
                "Aktif",
                "Mendukung tautan fb.watch dan facebook.com."
              ],
              [
                "5",
                "Threads",
                "Video & Foto postingan publik",
                "Aktif",
                "Mendukung tautan threads.net, threads.com, dan path pendek /t/."
              ],
              [
                "6",
                "Spotify",
                "Track, Album, Playlist (ekstraksi MP3 pihak ketiga)",
                "Aktif",
                "Bergantung pada resolver konversi pihak ketiga yang tersedia."
              ],
              [
                "7",
                "Apple Music",
                "Track, Album, Playlist",
                "Aktif",
                "Mengambil metadata lagu dan tautan unduhan melalui resolver."
              ],
              [
                "8",
                "Bandcamp",
                "Track & Album (MP3)",
                "Aktif",
                "Mendukung halaman track dan album publik Bandcamp."
              ],
              [
                "9",
                "Bilibili",
                "Video, multi-part ?p=, b23.tv / bili.im",
                "Aktif",
                "Mendukung tautan pendek dan pemilihan part video."
              ],
              [
                "10",
                "Douyin",
                "Video & Slideshow foto",
                "Aktif",
                "Menyertakan resolver tautan pendek v.douyin.com dan konversi /share/slides/."
              ],
              [
                "11",
                "RedNote (Xiaohongshu)",
                "Video & Carousel Foto",
                "Aktif",
                "Mendukung xiaohongshu.com dan tautan pendek xhslink.com."
              ],
              [
                "12",
                "Pinterest",
                "Video, Pin Gambar, pin.it",
                "Aktif",
                "Mendukung resolusi tautan pendek pin.it."
              ],
              [
                "13",
                "Pixiv",
                "Ilustrasi multi-halaman & Ugoira (MP4/GIF/ZIP)",
                "Aktif",
                "Mendukung ekspor animasi Ugoira dan galeri ilustrasi."
              ],
              [
                "14",
                "Reddit",
                "Video dengan audio, Gambar, redd.it",
                "Aktif",
                "Mendukung tautan pendek redd.it dan postingan media Reddit."
              ],
              [
                "15",
                "TeraBox",
                "Berkas & Folder publik",
                "Aktif",
                "Bergantung pada ketersediaan resolver tautan berbagi TeraBox publik."
              ],
              [
                "16",
                "Weibo",
                "Video & Gambar postingan publik",
                "Aktif",
                "Mendukung weibo.com dan weibo.cn."
              ],
              [
                "17",
                "YouTube",
                "Video, Shorts, Playlist",
                "Perlu Perawatan",
                "Saat ini terdampak respons HTTP 403 akibat rotasi kunci/proteksi endpoint pihak ketiga; perbaikan dijadwalkan pada pembaruan scraper bertanda tangan berikutnya."
              ],
              [
                "18",
                "SoundCloud",
                "Track publik & metadata api-v2",
                "Parsial / Perlu Perawatan",
                "Resolusi metadata track publik berjalan, namun banyak track modern hanya menyediakan stream HLS (.m3u8) tanpa berkas MP3 progresif langsung."
              ]
            ]
          }
        ],
        "sourceFile": "itsmecuya/CUYAX/docs/COMPATIBILITY.md",
        "markdownContent": "# Matriks Kompatibilitas — CUYAX\n\nDokumen ini mencantumkan kompatibilitas perangkat lunak dan status operasional aktual dari **18 platform** yang memiliki modul scraper di dalam kode sumber CUYAX (`src-scrapers/`).\n\n---\n\n## 1. Kompatibilitas Sistem & Perangkat\n\n| Komponen | Spesifikasi Aktual |\n|---|---|\n| **Android Minimum** | Android 7.0 (API 24 / `minSdkVersion 24`) |\n| **Android Target** | Android 15 (API 35 / `targetSdkVersion 35`) |\n| **ABI yang Didukung** | `arm64-v8a`, `armeabi-v7a`, `x86_64` |\n| **Application ID** | `com.cuyax.app` |\n| **Versi Saat Ini** | `1.0.0` (`versionCode: 35`) |\n| **iOS** | Belum dirilis — fokus rilis publik perdana adalah Android |\n| **Web Preview (Pengembang)** | Node.js 22 + Express (`npm start` di `http://0.0.0.0:3000`) |\n\n---\n\n## 2. Status Aktual 18 Platform Media\n\n> Catatan: Layanan pihak ketiga dapat mengubah struktur halaman, token API, atau kebijakan pembatasan laju (*rate limit*) sewaktu-waktu. Tabel ini hanya mencantumkan status berdasarkan modul yang ada di repositori saat ini tanpa klaim berlebihan.\n\n| # | Platform | Jenis Media yang Didukung | Status Saat Ini | Catatan Teknis |\n|---|---|---|---|---|\n| 1 | **TikTok** | Video (HD / Watermark), Audio MP3, Slideshow Foto | **Aktif** | Mendukung URL standar maupun tautan pendek `tt.site` / `vt.tiktok.com` / `vm.tiktok.com`. |\n| 2 | **Instagram** | Reels, Postingan Video, Carousel Foto, Stories publik | **Aktif** | Konten akun privat memerlukan dukungan akses publik sesuai batas scraper. |\n| 3 | **Twitter / X** | Video multi-resolusi, GIF, Foto | **Aktif** | Mendukung `twitter.com` dan `x.com`. |\n| 4 | **Facebook** | Video publik, Reels, Watch | **Aktif** | Mendukung tautan `fb.watch` dan `facebook.com`. |\n| 5 | **Threads** | Video & Foto postingan publik | **Aktif** | Mendukung tautan `threads.net`, `threads.com`, dan path pendek `/t/`. |\n| 6 | **Spotify** | Track, Album, Playlist (ekstraksi MP3 pihak ketiga) | **Aktif** | Bergantung pada resolver konversi pihak ketiga yang tersedia. |\n| 7 | **Apple Music** | Track, Album, Playlist | **Aktif** | Mengambil metadata lagu dan tautan unduhan melalui resolver. |\n| 8 | **Bandcamp** | Track & Album (MP3) | **Aktif** | Mendukung halaman track dan album publik Bandcamp. |\n| 9 | **Bilibili** | Video, multi-part `?p=`, `b23.tv` / `bili.im` | **Aktif** | Mendukung tautan pendek dan pemilihan part video. |\n| 10 | **Douyin** | Video & Slideshow foto | **Aktif** | Menyertakan resolver tautan pendek `v.douyin.com` dan konversi `/share/slides/`. |\n| 11 | **RedNote (Xiaohongshu)** | Video & Carousel Foto | **Aktif** | Mendukung `xiaohongshu.com` dan tautan pendek `xhslink.com`. |\n| 12 | **Pinterest** | Video, Pin Gambar, `pin.it` | **Aktif** | Mendukung resolusi tautan pendek `pin.it`. |\n| 13 | **Pixiv** | Ilustrasi multi-halaman & Ugoira (MP4/GIF/ZIP) | **Aktif** | Mendukung ekspor animasi Ugoira dan galeri ilustrasi. |\n| 14 | **Reddit** | Video dengan audio, Gambar, `redd.it` | **Aktif** | Mendukung tautan pendek `redd.it` dan postingan media Reddit. |\n| 15 | **TeraBox** | Berkas & Folder publik | **Aktif** | Bergantung pada ketersediaan resolver tautan berbagi TeraBox publik. |\n| 16 | **Weibo** | Video & Gambar postingan publik | **Aktif** | Mendukung `weibo.com` dan `weibo.cn`. |\n| 17 | **YouTube** | Video, Shorts, Playlist | **Perlu Perawatan** | Saat ini terdampak respons **HTTP 403** akibat rotasi kunci/proteksi endpoint pihak ketiga; perbaikan dijadwalkan pada pembaruan scraper bertanda tangan berikutnya. |\n| 18 | **SoundCloud** | Track publik & metadata `api-v2` | **Parsial / Perlu Perawatan** | Resolusi metadata track publik berjalan, namun banyak track modern hanya menyediakan stream HLS (`.m3u8`) tanpa berkas MP3 progresif langsung. |",
        "isPendingProductDetails": false
      },
      {
        "key": "user-guide",
        "title": "User Guide",
        "summary": "Panduan langkah demi langkah untuk mengunduh media, mengelola antrean, menggunakan Share Sheet Android, serta mengatur privasi dan antarmuka di CUYAX (com.cuyax.app).",
        "content": [
          "Panduan langkah demi langkah untuk mengunduh media, mengelola antrean, menggunakan Share Sheet Android, serta mengatur privasi dan antarmuka di CUYAX (com.cuyax.app).",
          "Ketuk chip Queue di header kanan atas atau tombol Download Bubble mengambang di pojok kiri bawah untuk membuka panel antrean:"
        ],
        "bullets": [
          "Salin tautan media dari salah satu dari 18 platform yang didukung.",
          "Buka CUYAX. Jika opsi Auto Paste aktif, aplikasi akan menawarkan penempelan tautan setelah splash & dialog pembuka selesai; atau ketuk tombol Paste pada bilah aksi utama.",
          "Perhatikan indikator deteksi platform (#detectedPlatformHint) yang muncul otomatis di bawah tajuk Direct Capture.",
          "Ketuk Analyze. Setelah pratinjau muncul:",
          "Anda dapat mengganti judul/nama berkas terlebih dahulu pada kartu hasil.",
          "Pilih kualitas video, audio MP3, gambar, atau ketuk Download All / Export PDF jika media berupa galeri multi-foto.",
          "Ketuk tombol Batch di kanan atas kartu Direct Capture.",
          "Tempel beberapa URL (satu URL per baris) ke area input batch.",
          "Ketuk Analyze batch untuk memindai seluruh tautan dan memilih item yang ingin dimasukkan ke antrean unduhan.",
          "Saat melihat video, foto, atau lagu di aplikasi pihak ketiga, ketuk tombol Share.",
          "Pilih CUYAX (ShareActivity) dari daftar aplikasi berbagi Android.",
          "Overlay Quick Save akan menganalisis URL secara langsung tanpa perlu menyalin manual, dan memvalidasi tautan dengan kebijakan keamanan URL HTTP(S).",
          "Konkurensi Nyata (1–5 Slot): Atur jumlah unduhan bersamaan di Settings → Behavior.",
          "Prioritas Item (↑): Naikkan tugas yang sedang Queued agar diproses terlebih dahulu pada slot berikutnya.",
          "Pause / Resume / Retry / Cancel: Hentikan sementara tugas aktif, lanjutkan dari status terjeda, ulangi tugas gagal, atau batalkan seketika (termasuk melalui tombol Cancel pada notifikasi foreground Android).",
          "Pemulihan Tugas Terputus: Jika aplikasi tertutup saat mengunduh, tugas aktif otomatis dipulihkan sebagai paused saat CUYAX dibuka kembali agar tidak hilang.",
          "Anti-Duplikat URL: Mencegah URL yang sama ditambahkan berulang kali ke antrean atau riwayat bila opsi aktif.",
          "History: Menyimpan riwayat tautan dan media lokal Anda. Mendukung filter kategori, penanda favorit, mode pilih banyak (multi-select), dan pembersihan otomatis sesuai rentang waktu pilihan."
        ],
        "sourceFile": "itsmecuya/CUYAX/docs/USER_GUIDE.md",
        "markdownContent": "# Panduan Pengguna — CUYAX\n\nPanduan langkah demi langkah untuk mengunduh media, mengelola antrean, menggunakan Share Sheet Android, serta mengatur privasi dan antarmuka di **CUYAX** (`com.cuyax.app`).\n\n---\n\n## 1. Mengunduh Media Tunggal (Direct Capture)\n\n1. Salin tautan media dari salah satu dari **18 platform yang didukung**.\n2. Buka **CUYAX**. Jika opsi *Auto Paste* aktif, aplikasi akan menawarkan penempelan tautan setelah splash & dialog pembuka selesai; atau ketuk tombol **Paste** pada bilah aksi utama.\n3. Perhatikan indikator deteksi platform (`#detectedPlatformHint`) yang muncul otomatis di bawah tajuk *Direct Capture*.\n4. Ketuk **Analyze**. Setelah pratinjau muncul:\n   - Anda dapat mengganti judul/nama berkas terlebih dahulu pada kartu hasil.\n   - Pilih kualitas video, audio MP3, gambar, atau ketuk **Download All / Export PDF** jika media berupa galeri multi-foto.\n\n---\n\n## 2. Mode Batch (Multi-URL)\n\n1. Ketuk tombol **Batch** di kanan atas kartu *Direct Capture*.\n2. Tempel beberapa URL (satu URL per baris) ke area input batch.\n3. Ketuk **Analyze batch** untuk memindai seluruh tautan dan memilih item yang ingin dimasukkan ke antrean unduhan.\n\n---\n\n## 3. Quick Save Langsung dari Aplikasi Lain (Android Share Sheet)\n\n1. Saat melihat video, foto, atau lagu di aplikasi pihak ketiga, ketuk tombol **Share**.\n2. Pilih **CUYAX** (`ShareActivity`) dari daftar aplikasi berbagi Android.\n3. Overlay *Quick Save* akan menganalisis URL secara langsung tanpa perlu menyalin manual, dan memvalidasi tautan dengan kebijakan keamanan URL HTTP(S).\n\n---\n\n## 4. Download Bubble & Scheduler Antrean\n\nKetuk chip **Queue** di header kanan atas atau tombol **Download Bubble** mengambang di pojok kiri bawah untuk membuka panel antrean:\n\n- **Konkurensi Nyata (`1–5` Slot)**: Atur jumlah unduhan bersamaan di **Settings → Behavior**.\n- **Prioritas Item (`↑`)**: Naikkan tugas yang sedang `Queued` agar diproses terlebih dahulu pada slot berikutnya.\n- **Pause / Resume / Retry / Cancel**: Hentikan sementara tugas aktif, lanjutkan dari status terjeda, ulangi tugas gagal, atau batalkan seketika (termasuk melalui tombol **Cancel** pada notifikasi *foreground* Android).\n- **Pemulihan Tugas Terputus**: Jika aplikasi tertutup saat mengunduh, tugas aktif otomatis dipulihkan sebagai `paused` saat CUYAX dibuka kembali agar tidak hilang.\n- **Anti-Duplikat URL**: Mencegah URL yang sama ditambahkan berulang kali ke antrean atau riwayat bila opsi aktif.\n\n---\n\n## 5. History, Gallery & Pemutar Bawaan\n\n- **History**: Menyimpan riwayat tautan dan media lokal Anda. Mendukung filter kategori, penanda favorit, mode pilih banyak (*multi-select*), dan pembersihan otomatis sesuai rentang waktu pilihan.\n- **Gallery**: Memindai folder penyimpanan `Download/CUYAX` untuk Video, Audio, Gambar, dan PDF, lengkap dengan pemutar video/audio internal dan penampil PDF offline.\n- **Template Nama File**: Di **Settings → Storage**, atur pola penamaan menggunakan placeholder seperti `{platform}`, `{title}`, `{num}`, dan `{date}`.\n\n---\n\n## 6. Privasi, Privacy Lock & Tampilan\n\n- **Mode Samaran (Incognito)**: Menonaktifkan pencatatan unduhan baru ke History lokal.\n- **Privacy Lock**: Kunci tab **Gallery**, **History**, atau **Settings** menggunakan **PIN** lokal dan/atau **Biometrik Android** (`BiometricPrompt` dengan pengamanan `CryptoObject`).\n- **Tema & Bahasa**: Pilih mode tampilan **System**, **Obsidian Dark**, atau **Daylight Light**, atur 8 aksen warna, aktifkan **Reduce Motion** (termasuk untuk animasi maskot **CUYA**), serta pilih salah satu dari **11 bahasa** (`en`, `id`, `zh`, `ja`, `ko`, `ar` RTL, `ckb` RTL, `ru`, `tl`, `hi`, `es`).",
        "isPendingProductDetails": false
      },
      {
        "key": "features",
        "title": "Features",
        "summary": "Dokumen ini merangkum fitur aktual yang tersedia pada CUYAX Android Scraper Downloader (com.cuyax.app, versi 1.0.0 / Build 35).",
        "content": [
          "Dokumen ini merangkum fitur aktual yang tersedia pada CUYAX Android Scraper Downloader (com.cuyax.app, versi 1.0.0 / Build 35).",
          "Menu Tools menyediakan utilitas pengolahan lokal maupun resolver web:"
        ],
        "bullets": [
          "Android Native Shell (com.cuyax.app / namespace com.mori.downloader)",
          "MainActivity.java: Bridge HTTP berbasis OkHttp dengan validasi TLS penuh, PublicInternetDns (pemblokiran IP privat/lokal anti-SSRF), MemoryCookieJar, manajemen izin penyimpanan terkonfinasi (DownloadPathPolicy, SharedStoragePathPolicy), serta verifikasi pembaruan APK (installVerifiedApkUpdate).",
          "ShareActivity.java: Overlay cepat (Quick Save) yang menerima intent berbagi ACTIONSEND dari sistem Android dengan validasi URL (ShareUrlPolicy) dan kebijakan navigasi WebView ketat (ShareWebViewNavigationPolicy).",
          "DownloadForegroundService.java: Layanan latar depan dengan notifikasi progres langsung dan aksi Cancel.",
          "Capacitor / Web UI Layer (public/)",
          "Antarmuka single-page responsif beridentitas Obsidian-Black & Electric Pink (#0B090D / #FF4FA3 / #E02C84 AA light contrast / #F4EDF2) dengan dukungan 11 bahasa (termasuk ar dan ckb RTL).",
          "Asisten chibi interaktif CUYA (companion.js) yang bereaksi terhadap status analisis, unduhan, dan pengaturan Reduce Motion.",
          "Signed Scraper Engine (bundle.js + bundle.js.sig)",
          "18 modul ekstraktor di src-scrapers/ yang dikompilasi deterministik (scripts/compile-scrapers.mjs) dan diverifikasi tanda tangan Ed25519 (cli/bundle-signing-key.pub.pem) di CI.",
          "Deteksi Tautan 18 Platform: Indikator otomatis di layar Home (SUPPORTEDPLATFORMRULES / detectSupportedPlatform).",
          "Mode Batch Multi-URL: Ekstraksi beberapa URL sekaligus dengan pemilihan hasil terstruktur.",
          "Persistent Download Queue (cuyaxdlqueuev1):",
          "Slot unduhan paralel yang dapat diatur (1–5 slot).",
          "Tombol prioritas (↑), jeda (pause), lanjut (resume), ulangi (retry), dan batal (cancel).",
          "Telemetri kecepatan dan estimasi waktu selesai (ETA) langsung di Download Bubble.",
          "Pemulihan otomatis tugas aktif yang terhenti menjadi status paused saat aplikasi dimulai ulang.",
          "Pemeriksaan duplikat URL otomatis.",
          "History: Daftar riwayat lokal dengan pencarian, filter kategori, favorit, multi-pilih, dan auto-clear terjadwal."
        ],
        "sourceFile": "itsmecuya/CUYAX/docs/FEATURES.md",
        "markdownContent": "# Daftar Fitur & Arsitektur Teknis — CUYAX\n\nDokumen ini merangkum fitur aktual yang tersedia pada **CUYAX Android Scraper Downloader** (`com.cuyax.app`, versi `1.0.0` / Build `35`).\n\n---\n\n## 1. Arsitektur 3 Lapisan\n\n1. **Android Native Shell (`com.cuyax.app` / namespace `com.mori.downloader`)**\n   - `MainActivity.java`: Bridge HTTP berbasis OkHttp dengan validasi TLS penuh, `PublicInternetDns` (pemblokiran IP privat/lokal anti-SSRF), `MemoryCookieJar`, manajemen izin penyimpanan terkonfinasi (`DownloadPathPolicy`, `SharedStoragePathPolicy`), serta verifikasi pembaruan APK (`installVerifiedApkUpdate`).\n   - `ShareActivity.java`: Overlay cepat (*Quick Save*) yang menerima intent berbagi `ACTION_SEND` dari sistem Android dengan validasi URL (`ShareUrlPolicy`) dan kebijakan navigasi WebView ketat (`ShareWebViewNavigationPolicy`).\n   - `DownloadForegroundService.java`: Layanan latar depan dengan notifikasi progres langsung dan aksi **Cancel**.\n2. **Capacitor / Web UI Layer (`public/`)**\n   - Antarmuka *single-page* responsif beridentitas **Obsidian-Black & Electric Pink** (`#0B090D` / `#FF4FA3` / `#E02C84` AA light contrast / `#F4EDF2`) dengan dukungan **11 bahasa** (termasuk `ar` dan `ckb` RTL).\n   - Asisten chibi interaktif **CUYA** (`companion.js`) yang bereaksi terhadap status analisis, unduhan, dan pengaturan *Reduce Motion*.\n3. **Signed Scraper Engine (`bundle.js` + `bundle.js.sig`)**\n   - 18 modul ekstraktor di `src-scrapers/` yang dikompilasi deterministik (`scripts/compile-scrapers.mjs`) dan diverifikasi tanda tangan Ed25519 (`cli/bundle-signing-key.pub.pem`) di CI.\n\n---\n\n## 2. Pengunduhan & Scheduler Antrean\n\n- **Deteksi Tautan 18 Platform**: Indikator otomatis di layar Home (`SUPPORTED_PLATFORM_RULES` / `detectSupportedPlatform`).\n- **Mode Batch Multi-URL**: Ekstraksi beberapa URL sekaligus dengan pemilihan hasil terstruktur.\n- **Persistent Download Queue (`cuyax_dl_queue_v1`)**:\n  - Slot unduhan paralel yang dapat diatur (`1–5` slot).\n  - Tombol prioritas (`↑`), jeda (*pause*), lanjut (*resume*), ulangi (*retry*), dan batal (*cancel*).\n  - Telemetri kecepatan dan estimasi waktu selesai (ETA) langsung di **Download Bubble**.\n  - Pemulihan otomatis tugas aktif yang terhenti menjadi status `paused` saat aplikasi dimulai ulang.\n  - Pemeriksaan duplikat URL otomatis.\n\n---\n\n## 3. Brankas Media, Galeri & Pemutar\n\n- **History**: Daftar riwayat lokal dengan pencarian, filter kategori, favorit, multi-pilih, dan auto-clear terjadwal.\n- **Gallery**: Pemindai folder `Download/CUYAX` (atau folder kustom pilihan pengguna) yang mengelompokkan Video, Audio, Gambar, dan PDF.\n- **Pemutar & Penampil Internal**: Pemutar video/audio dengan *gesture seek* dan *fullscreen*, serta penampil/kompresor/ekspor PDF offline berbasis `pdf.js` dan `pdf-lib`.\n\n---\n\n## 4. Utilitas Tools\n\nMenu **Tools** menyediakan utilitas pengolahan lokal maupun resolver web:\n- **Stabil / Aktif**:\n  - Offline Video-to-Audio Extractor\n  - Image Converter (JPG / PNG / WebP)\n  - PDF Compressor & PDF to Image\n  - Offline Video Compressor & Video FPS Converter\n  - Shortlink Resolver (`linkResolver.js`)\n  - Live Browser Media Sniffer (`sniffer.js`, berjalan pada WebView terisolasi tanpa akses bridge JavaScript utama)\n  - Anime Reverse Search (`animeSearch.js`)\n- **Tahap Awal / Eksperimental** *(memerlukan validasi perangkat lanjutan)*:\n  - Image to PDF (`imageToPdf.js`)\n  - TikTok User Finder (`tiktokFinder.js`)\n  - Multi-Platform Username Checker (`usernameChecker.js`)\n\n---\n\n## 5. Pengaturan, Privasi & Diagnostics\n\n- **5 Grup Pengaturan, 11 Sub-halaman**: Appearance, Behavior, Storage, Language, Network, Diagnostics, Privacy Lock, Advanced, About, Developer (`@ITSME.CUYA` + modal QRIS), dan Changelog/Update.\n- **Privacy Lock**: PIN lokal dan autentikasi `BiometricPrompt` Android yang diperkuat dengan `CryptoObject` (`@capgo/capacitor-native-biometric` + backport `AuthActivity.java`).\n- **System Diagnostics**: Uji konektivitas langsung untuk **20 endpoint** (feed update resmi, GitHub Releases, dan 18 penyedia platform) lengkap dengan klasifikasi status, waktu uji terakhir, dan fungsi `redactSensitiveText` untuk membersihkan token/cookie sebelum log disalin.",
        "isPendingProductDetails": false
      },
      {
        "key": "faq",
        "title": "FAQ",
        "summary": "Ya. CUYAX adalah proyek sumber terbuka berlisensi GPL-3.0-or-later tanpa iklan, tanpa akun berbayar, tanpa paywall, dan tanpa SDK pelacakan analitik. Dukungan sukarela melalui Trakteer, Saweria, atau QRIS bersifat opsion",
        "content": [
          "Ya. CUYAX adalah proyek sumber terbuka berlisensi GPL-3.0-or-later tanpa iklan, tanpa akun berbayar, tanpa paywall, dan tanpa SDK pelacakan analitik. Dukungan sukarela melalui Trakteer, Saweria, atau QRIS bersifat opsional sepenuhnya.",
          "Saat ini paket distribusi sedang berada pada tahap Pre-Release (BELUM SIAP RILIS PUBLIK) hingga seluruh verifikasi CI, penandatanganan APK rilis resmi dengan sertifikat pengembang, arsip corresponding source GPL-3.0, dan uji perangkat fisik selesai. Jangan mempercayai APK yang beredar di luar https://github.com/itsmecuya/CUYAX/releases.",
          "CUYAX mengutamakan transparansi status daripada klaim palsu. Saat ini modul YouTube terdampak error HTTP 403 akibat perubahan/rotasi endpoint pihak ketiga, sedangkan SoundCloud mendukung metadata track publik namun banyak track modern hanya menyediakan stream HLS (.m3u8) tanpa MP3 progresif langsung. Keduanya dicatat jujur pada COMPATIBILITY.md.",
          "Belum. Rilis publik pertama difokuskan untuk Android 7.0+ (minSdk 24). Belum ada paket rilis iOS yang dipublikasikan.",
          "Secara bawaan berkas disimpan ke folder sistem Download/CUYAX di penyimpanan bersama Android, dengan nama berkas yang mengikuti template pilihan Anda di Settings → Storage. Anda dapat memilih folder tujuan kustom melalui pemilih folder Android.",
          "Kode sumber aplikasi berada di https://github.com/itsmecuya/cuyax-android, dan setiap rilis biner publik di itsmecuya/CUYAX disertai arsip corresponding source pada commit yang sama sesuai lisensi GPL-3.0-or-later.",
          "Jika Anda mewakili pemilik platform atau situs web yang tercantum dan ingin mengajukan penyesuaian atau penghapusan modul scraper terkait, silakan buka Issue pada repositori itsmecuya/CUYAX atau hubungi pengembang melalui kontak resmi."
        ],
        "bullets": [
          "Unduh hanya dari https://github.com/itsmecuya/CUYAX/releases.",
          "Periksa hash SHA-256 berkas terhadap SHA256SUMS.txt atau latest.json (https://raw.githubusercontent.com/itsmecuya/CUYAX/main/latest.json) resmi di itsmecuya/CUYAX.",
          "Pastikan sidik jari sertifikat APK cocok dengan 3DA5A6ED49D76FB251CE45871458202FC7A8C468A8735F260FF2C749B7597856."
        ],
        "sourceFile": "itsmecuya/CUYAX/docs/FAQ.md",
        "markdownContent": "# Pertanyaan yang Sering Diajukan (FAQ) — CUYAX\n\n---\n\n### Apakah CUYAX benar-benar gratis dan bebas iklan?\nYa. CUYAX adalah proyek sumber terbuka berlisensi **GPL-3.0-or-later** tanpa iklan, tanpa akun berbayar, tanpa *paywall*, dan tanpa SDK pelacakan analitik. Dukungan sukarela melalui Trakteer, Saweria, atau QRIS bersifat opsional sepenuhnya.\n\n---\n\n### Mengapa APK rilis belum tersedia sekarang?\nSaat ini paket distribusi sedang berada pada tahap **Pre-Release (`BELUM SIAP RILIS PUBLIK`)** hingga seluruh verifikasi CI, penandatanganan APK rilis resmi dengan sertifikat pengembang, arsip *corresponding source* GPL-3.0, dan uji perangkat fisik selesai. Jangan mempercayai APK yang beredar di luar [`https://github.com/itsmecuya/CUYAX/releases`](https://github.com/itsmecuya/CUYAX/releases).\n\n---\n\n### Mengapa ada catatan khusus untuk YouTube dan SoundCloud?\nCUYAX mengutamakan transparansi status daripada klaim palsu. Saat ini modul **YouTube** terdampak error HTTP 403 akibat perubahan/rotasi endpoint pihak ketiga, sedangkan **SoundCloud** mendukung metadata track publik namun banyak track modern hanya menyediakan stream HLS (`.m3u8`) tanpa MP3 progresif langsung. Keduanya dicatat jujur pada [COMPATIBILITY.md](https://github.com/itsmecuya/CUYAX/blob/main/COMPATIBILITY.md).\n\n---\n\n### Apakah CUYAX tersedia untuk iOS?\nBelum. Rilis publik pertama difokuskan untuk **Android 7.0+ (`minSdk 24`)**. Belum ada paket rilis iOS yang dipublikasikan.\n\n---\n\n### Di mana berkas unduhan saya disimpan?\nSecara bawaan berkas disimpan ke folder sistem `Download/CUYAX` di penyimpanan bersama Android, dengan nama berkas yang mengikuti template pilihan Anda di **Settings → Storage**. Anda dapat memilih folder tujuan kustom melalui pemilih folder Android.\n\n---\n\n### Bagaimana cara memastikan APK CUYAX asli dan aman?\n1. Unduh hanya dari `https://github.com/itsmecuya/CUYAX/releases`.\n2. Periksa hash SHA-256 berkas terhadap `SHA256SUMS.txt` atau [`latest.json`](https://raw.githubusercontent.com/itsmecuya/CUYAX/main/latest.json) resmi di `itsmecuya/CUYAX`.\n3. Pastikan sidik jari sertifikat APK cocok dengan `3DA5A6ED49D76FB251CE45871458202FC7A8C468A8735F260FF2C749B7597856`.\n\n---\n\n### Di mana source code CUYAX tersedia?\nKode sumber aplikasi berada di [`https://github.com/itsmecuya/cuyax-android`](https://github.com/itsmecuya/cuyax-android), dan setiap rilis biner publik di `itsmecuya/CUYAX` disertai arsip *corresponding source* pada commit yang sama sesuai lisensi **GPL-3.0-or-later**.\n\n---\n\n### Bagaimana jika pemilik platform ingin layanan mereka dihapus atau disesuaikan?\nJika Anda mewakili pemilik platform atau situs web yang tercantum dan ingin mengajukan penyesuaian atau penghapusan modul scraper terkait, silakan buka Issue pada repositori [`itsmecuya/CUYAX`](https://github.com/itsmecuya/CUYAX/issues) atau hubungi pengembang melalui kontak resmi.",
        "isPendingProductDetails": false
      },
      {
        "key": "troubleshooting",
        "title": "Troubleshooting",
        "summary": "Gunakan panduan ini untuk mengatasi kendala jaringan, ekstraksi platform, penyimpanan Android, atau pemasangan pembaruan.",
        "content": [
          "Gunakan panduan ini untuk mengatasi kendala jaringan, ekstraksi platform, penyimpanan Android, atau pemasangan pembaruan."
        ],
        "bullets": [
          "Penyebab Umum: Tautan CDN sementara sudah kedaluwarsa (410), server sumber menolak User-Agent atau mewajibkan header Referer tertentu (403), atau pembatasan laju (rate limit 429) dari penyedia media.",
          "Langkah Perbaikan:",
          "Jalankan ulang analisis pada URL asli (jangan gunakan tautan CDN lama yang kedaluwarsa).",
          "Pastikan Header Spoofing aktif di Settings → Network.",
          "Untuk kasus YouTube HTTP 403, saat ini modul YouTube berstatus Perlu Perawatan akibat rotasi kunci/proteksi endpoint eksternal dan sedang dijadwalkan untuk pembaruan scraper berikutnya.",
          "Untuk SoundCloud, beberapa track modern hanya menyediakan stream HLS (.m3u8) dan tidak menyediakan berkas MP3 progresif langsung.",
          "Pastikan izin Notifikasi diaktifkan pada Android 13+ agar Foreground Service dapat berjalan stabil tanpa dihentikan agresif oleh penghemat baterai sistem.",
          "Periksa jumlah slot konkurensi di Settings → Behavior (turunkan ke 1 atau 2 jika jaringan tidak stabil).",
          "Jika unduhan sempat terhenti saat aplikasi ditutup, buka kembali Download Bubble dan ketuk Resume / Retry pada tugas yang dipulihkan sebagai paused.",
          "Secara bawaan CUYAX menyimpan media ke folder bersama Download/CUYAX (atau sub-folder kategori sesuai pengaturan).",
          "Jika Anda memilih folder kustom atau SD Card dan gagal menulis file, pilih ulang folder melalui Settings → Storage → Download Folder agar izin Android SAF (Storage Access Framework) diperbarui.",
          "Gunakan Settings → Gallery → Rescan Folder jika file sudah ada di penyimpanan namun belum tampil di tab Gallery.",
          "Periksa apakah izin Install unknown apps untuk CUYAX sudah diizinkan di pengaturan Android (aplikasi akan mengarahkan ke halaman izin tersebut melalui openUnknownSourcesSettings() bila belum aktif).",
          "Jika muncul error ketidakcocokan SHA-256 atau sertifikat penandatangan, batalkan pemasangan dan unduh ulang APK langsung dari https://github.com/itsmecuya/CUYAX/releases (https://github.com/itsmecuya/CUYAX/releases).",
          "Buka Settings → System Diagnostics.",
          "Ketuk Run health check untuk menguji konektivitas 20 endpoint (feed update, GitHub Releases, dan 18 platform).",
          "Ketuk Copy Diagnostics Report. Laporan otomatis melewati fungsi redactSensitiveText untuk menyamarkan token, cookie, header otorisasi, dan path direktori lokal sebelum Anda menempelkannya ke GitHub Issues atau kontak pengembang."
        ],
        "sourceFile": "itsmecuya/CUYAX/docs/TROUBLESHOOTING.md",
        "markdownContent": "# Pemecahan Masalah (Troubleshooting) — CUYAX\n\nGunakan panduan ini untuk mengatasi kendala jaringan, ekstraksi platform, penyimpanan Android, atau pemasangan pembaruan.\n\n---\n\n## 1. Error HTTP 403 / 410 / 429 Saat Mengunduh\n\n- **Penyebab Umum**: Tautan CDN sementara sudah kedaluwarsa (`410`), server sumber menolak *User-Agent* atau mewajibkan header `Referer` tertentu (`403`), atau pembatasan laju (*rate limit* `429`) dari penyedia media.\n- **Langkah Perbaikan**:\n  1. Jalankan ulang analisis pada URL asli (jangan gunakan tautan CDN lama yang kedaluwarsa).\n  2. Pastikan **Header Spoofing** aktif di **Settings → Network**.\n  3. Untuk kasus **YouTube HTTP 403**, saat ini modul YouTube berstatus *Perlu Perawatan* akibat rotasi kunci/proteksi endpoint eksternal dan sedang dijadwalkan untuk pembaruan scraper berikutnya.\n  4. Untuk **SoundCloud**, beberapa track modern hanya menyediakan stream HLS (`.m3u8`) dan tidak menyediakan berkas MP3 progresif langsung.\n\n---\n\n## 2. Unduhan Gagal atau Terhenti di Latar Belakang\n\n- Pastikan izin **Notifikasi** diaktifkan pada Android 13+ agar *Foreground Service* dapat berjalan stabil tanpa dihentikan agresif oleh penghemat baterai sistem.\n- Periksa jumlah slot konkurensi di **Settings → Behavior** (turunkan ke `1` atau `2` jika jaringan tidak stabil).\n- Jika unduhan sempat terhenti saat aplikasi ditutup, buka kembali **Download Bubble** dan ketuk **Resume / Retry** pada tugas yang dipulihkan sebagai `paused`.\n\n---\n\n## 3. Berkas Tidak Muncul di Galeri atau Gagal Menulis ke Storage\n\n- Secara bawaan CUYAX menyimpan media ke folder bersama `Download/CUYAX` (atau sub-folder kategori sesuai pengaturan).\n- Jika Anda memilih folder kustom atau SD Card dan gagal menulis file, pilih ulang folder melalui **Settings → Storage → Download Folder** agar izin Android SAF (*Storage Access Framework*) diperbarui.\n- Gunakan **Settings → Gallery → Rescan Folder** jika file sudah ada di penyimpanan namun belum tampil di tab Gallery.\n\n---\n\n## 4. Pembaruan Dalam Aplikasi Tidak Bisa Memasang APK\n\n- Periksa apakah izin **Install unknown apps** untuk CUYAX sudah diizinkan di pengaturan Android (aplikasi akan mengarahkan ke halaman izin tersebut melalui `openUnknownSourcesSettings()` bila belum aktif).\n- Jika muncul error ketidakcocokan SHA-256 atau sertifikat penandatangan, batalkan pemasangan dan unduh ulang APK langsung dari [`https://github.com/itsmecuya/CUYAX/releases`](https://github.com/itsmecuya/CUYAX/releases).\n\n---\n\n## 5. Cara Mengirim Laporan Diagnostics yang Aman\n\n1. Buka **Settings → System Diagnostics**.\n2. Ketuk **Run health check** untuk menguji konektivitas 20 endpoint (feed update, GitHub Releases, dan 18 platform).\n3. Ketuk **Copy Diagnostics Report**. Laporan otomatis melewati fungsi `redactSensitiveText` untuk menyamarkan token, cookie, header otorisasi, dan path direktori lokal sebelum Anda menempelkannya ke GitHub Issues atau kontak pengembang.",
        "isPendingProductDetails": false
      },
      {
        "key": "release-notes",
        "title": "Release Notes",
        "summary": "Semua catatan rilis publik CUYAX (com.cuyax.app) dicatat secara kronologis di berkas ini berdasarkan implementasi aktual pada repositori sumber itsmecuya/cuyax-android.",
        "content": [
          "Semua catatan rilis publik CUYAX (com.cuyax.app) dicatat secara kronologis di berkas ini berdasarkan implementasi aktual pada repositori sumber itsmecuya/cuyax-android.",
          "Format mengikuti Keep a Changelog dan Semantic Versioning."
        ],
        "bullets": [
          "Penetapan identitas resmi Android: com.cuyax.app (versionName: \"1.0.0\", versionCode: 35, minSdk: 24, Java namespace com.mori.downloader).",
          "Identitas visual Obsidian-Black & Electric Pink (#0B090D, #FF4FA3, #E02C84 AA light contrast, #F4EDF2) beserta logo resmi cuyax-mark.svg dan asisten chibi CUYA.",
          "Sinkronisasi mesin scraper dari baseline upstream coflyn/Mori v4.8.0 (1b98fa4364ae8f169c07e6f4f95f1398e45259e1) dengan penandatanganan Ed25519 terverifikasi CI (bundle.js + bundle.js.sig).",
          "18 Platform Media: TikTok, Instagram, Twitter/X, Facebook, Threads, Spotify, Apple Music, Bandcamp, Bilibili, Douyin, RedNote, Pinterest, Pixiv, Reddit, TeraBox, Weibo, serta YouTube & SoundCloud (lihat catatan kompatibilitas di bawah).",
          "Direct Capture & Deteksi Link Otomatis: Indikator deteksi platform langsung pada kolom URL, clipboard prompt berpenjaga, mode Batch multi-URL, serta Share Overlay (ShareActivity) dari menu Share sistem Android.",
          "Scheduler Antrean & Download Bubble: Antrean persisten (cuyaxdlqueuev1), pembatas konkurensi nyata (1–5 slot), tombol prioritas (↑), jeda/lanjut/ulangi/batal, pemulihan tugas terputus saat aplikasi dibuka kembali, dan notifikasi progres foreground Android (DownloadForegroundService).",
          "History, Gallery & Privacy Lock: Pencarian, kategori, favorit, pratinjau offline, pemindai folder Download/CUYAX, ekspor PDF galeri, serta penguncian PIN + Android BiometricPrompt (CryptoObject).",
          "Pengaturan & Diagnostics: Menu 5 grup, 11 sub-halaman terstruktur, 11 bahasa (termasuk ar dan ckb RTL), profil pengembang (@ITSME.CUYA) dengan modal QRIS zoom, pemeriksaan konektivitas 20 endpoint non-opaque dengan klasifikasi status & waktu cek terakhir, serta redaksi kredensial otomatis (redactSensitiveText).",
          "Sistem Auto-Update Terverifikasi: Mengonsumsi latest.json (https://raw.githubusercontent.com/itsmecuya/CUYAX/main/latest.json) dan APK resmi dari satu repositori publik itsmecuya/CUYAX dengan cooldown 12 jam, snooze per versionCode, verifikasi SHA-256, pemeriksaan downgrade, dan pin sertifikat resmi (3DA5A6ED49D76FB251CE45871458202FC7A8C468A8735F260FF2C749B7597856).",
          "Penegakan validasi TLS tanpa opsi bypass SSL (moribypassssl otomatis dibersihkan di startup).",
          "Filter DNS SSRF (PublicInternetDns) untuk memblokir alamat loopback, link-local, dan rentang privat RFC1918/IPv6.",
          "Validasi path penyimpanan (DownloadPathPolicy, SharedStoragePathPolicy) terhadap directory traversal dan konfigurasi android:allowBackup=\"false\".",
          "YouTube: Mengalami error HTTP 403 akibat rotasi kunci/proteksi endpoint pihak ketiga; perbaikan dijadwalkan pada siklus pembaruan scraper bertanda tangan berikutnya.",
          "SoundCloud: Resolusi metadata track publik berjalan, sedangkan track tanpa stream MP3 progresif bergantung pada fallback HLS (.m3u8).",
          "Utilitas Tools Eksperimental: Fitur Image to PDF, TikTok User Finder, dan Username Checker berstatus tahap awal dan masih memerlukan pengujian perangkat lanjutan.",
          "Rilis Biner Resmi: Dipublikasikan di itsmecuya/CUYAX/releases/tag/v1.0.0 (https://github.com/itsmecuya/CUYAX/releases/tag/v1.0.0) (Commit bc550e74fb3e6c13efaba94ae55ce12caa9bd8e8, APK SHA-256: 853e6b702e72557e73872f29c332bbef14c467cf7f6d8caf46771902b440c087)."
        ],
        "sourceFile": "itsmecuya/CUYAX/CHANGELOG.md",
        "markdownContent": "# Changelog — CUYAX Android Scraper Downloader\n\nSemua catatan rilis publik **CUYAX** (`com.cuyax.app`) dicatat secara kronologis di berkas ini berdasarkan implementasi aktual pada repositori sumber `itsmecuya/cuyax-android`.\n\nFormat mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) dan [Semantic Versioning](https://semver.org/spec/v2.0.0.html).\n\n---\n\n## [1.0.0] (Build 35) — 2026-12-11\n\n### Identitas & Arsitektur Produk\n- Penetapan identitas resmi Android: **`com.cuyax.app`** (`versionName: \"1.0.0\"`, `versionCode: 35`, `minSdk: 24`, Java namespace `com.mori.downloader`).\n- Identitas visual **Obsidian-Black & Electric Pink** (`#0B090D`, `#FF4FA3`, `#E02C84` AA light contrast, `#F4EDF2`) beserta logo resmi `cuyax-mark.svg` dan asisten chibi **CUYA**.\n- Sinkronisasi mesin scraper dari baseline upstream `coflyn/Mori` v4.8.0 (`1b98fa4364ae8f169c07e6f4f95f1398e45259e1`) dengan penandatanganan Ed25519 terverifikasi CI (`bundle.js` + `bundle.js.sig`).\n\n### Fitur Utama Aplikasi\n- **18 Platform Media**: TikTok, Instagram, Twitter/X, Facebook, Threads, Spotify, Apple Music, Bandcamp, Bilibili, Douyin, RedNote, Pinterest, Pixiv, Reddit, TeraBox, Weibo, serta YouTube & SoundCloud (lihat catatan kompatibilitas di bawah).\n- **Direct Capture & Deteksi Link Otomatis**: Indikator deteksi platform langsung pada kolom URL, clipboard prompt berpenjaga, mode **Batch** multi-URL, serta **Share Overlay (`ShareActivity`)** dari menu Share sistem Android.\n- **Scheduler Antrean & Download Bubble**: Antrean persisten (`cuyax_dl_queue_v1`), pembatas konkurensi nyata (`1–5` slot), tombol prioritas (`↑`), jeda/lanjut/ulangi/batal, pemulihan tugas terputus saat aplikasi dibuka kembali, dan notifikasi progres *foreground* Android (`DownloadForegroundService`).\n- **History, Gallery & Privacy Lock**: Pencarian, kategori, favorit, pratinjau offline, pemindai folder `Download/CUYAX`, ekspor PDF galeri, serta penguncian PIN + Android `BiometricPrompt` (`CryptoObject`).\n- **Pengaturan & Diagnostics**: Menu 5 grup, 11 sub-halaman terstruktur, 11 bahasa (termasuk `ar` dan `ckb` RTL), profil pengembang (`@ITSME.CUYA`) dengan modal QRIS zoom, pemeriksaan konektivitas 20 endpoint non-opaque dengan klasifikasi status & waktu cek terakhir, serta redaksi kredensial otomatis (`redactSensitiveText`).\n- **Sistem Auto-Update Terverifikasi**: Mengonsumsi [`latest.json`](https://raw.githubusercontent.com/itsmecuya/CUYAX/main/latest.json) dan APK resmi dari satu repositori publik `itsmecuya/CUYAX` dengan cooldown 12 jam, snooze per `versionCode`, verifikasi SHA-256, pemeriksaan downgrade, dan pin sertifikat resmi (`3DA5A6ED49D76FB251CE45871458202FC7A8C468A8735F260FF2C749B7597856`).\n\n### Keamanan & Privasi\n- Penegakan validasi TLS tanpa opsi bypass SSL (`mori_bypass_ssl` otomatis dibersihkan di startup).\n- Filter DNS SSRF (`PublicInternetDns`) untuk memblokir alamat loopback, link-local, dan rentang privat RFC1918/IPv6.\n- Validasi path penyimpanan (`DownloadPathPolicy`, `SharedStoragePathPolicy`) terhadap *directory traversal* dan konfigurasi `android:allowBackup=\"false\"`.\n\n### Catatan Jujur & Keterbatasan Saat Ini\n- **YouTube**: Mengalami error HTTP 403 akibat rotasi kunci/proteksi endpoint pihak ketiga; perbaikan dijadwalkan pada siklus pembaruan scraper bertanda tangan berikutnya.\n- **SoundCloud**: Resolusi metadata track publik berjalan, sedangkan track tanpa stream MP3 progresif bergantung pada fallback HLS (`.m3u8`).\n- **Utilitas Tools Eksperimental**: Fitur Image to PDF, TikTok User Finder, dan Username Checker berstatus tahap awal dan masih memerlukan pengujian perangkat lanjutan.\n- **Rilis Biner Resmi**: Dipublikasikan di [`itsmecuya/CUYAX/releases/tag/v1.0.0`](https://github.com/itsmecuya/CUYAX/releases/tag/v1.0.0) (Commit `bc550e74fb3e6c13efaba94ae55ce12caa9bd8e8`, APK SHA-256: `853e6b702e72557e73872f29c332bbef14c467cf7f6d8caf46771902b440c087`).",
        "isPendingProductDetails": false
      }
    ]
  },
  {
    "productId": "cuyara-pro",
    "productName": "CUYARA Pro",
    "lastReviewed": null,
    "sections": [
      {
        "key": "getting-started",
        "title": "Getting Started",
        "summary": "Orientation and official release status for CUYARA Pro.",
        "content": [
          "CUYARA Pro is currently in active development.",
          "No public APK build or end-user quickstart is available yet. Official onboarding documentation will be published here prior to release."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "installation",
        "title": "Installation",
        "summary": "Standard Android APK installation and package source verification procedure.",
        "content": [
          "CUYARA Pro does not have an installable public release package yet.",
          "Installation instructions specific to this application will be published alongside its first official release."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "setup-guide",
        "title": "Setup Guide",
        "summary": "Initial configuration and permissions guidance for CUYARA Pro.",
        "content": [
          "Product-specific onboarding and configuration instructions for CUYARA Pro will be published here once release setup details are finalized."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "user-guide",
        "title": "User Guide",
        "summary": "Core workflows and daily usage instructions for CUYARA Pro.",
        "content": [
          "Detailed workflow documentation for CUYARA Pro is maintained alongside its source repository."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "features",
        "title": "Features",
        "summary": "Verified capabilities and functional overview for CUYARA Pro.",
        "content": [
          "Verified feature documentation for CUYARA Pro will appear here once finalized specifications are published by the developer."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "faq",
        "title": "FAQ",
        "summary": "Frequently asked questions regarding CUYARA Pro.",
        "content": [
          "Q: Where should I download official builds?",
          "A: Only download builds linked directly through the ITSME CUYA Download Center or its verified GitHub Releases source.",
          "Q: Are In-Development builds available for CUYARA Pro?",
          "A: No. Products marked In Development do not distribute public APK packages until officially released."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "troubleshooting",
        "title": "Troubleshooting",
        "summary": "Common Android package installation diagnostics and recovery steps.",
        "content": [
          "App Not Installed / Package Conflicts: Uninstall any older incompatible debug or mismatched-signature build before installing an official signed APK.",
          "Insufficient Storage: Ensure adequate free internal storage is available on the target Android device.",
          "Additional diagnostics tailored to CUYARA Pro will be added as official builds roll out."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "release-notes",
        "title": "Release Notes",
        "summary": "Official versions and change summaries for CUYARA Pro.",
        "content": [
          "Release notes for CUYARA Pro synchronize directly with the Download Center and Changelog once release builds are published."
        ],
        "isPendingProductDetails": true
      }
    ]
  },
  {
    "productId": "dompet-detective",
    "productName": "Dompet Detective",
    "lastReviewed": null,
    "sections": [
      {
        "key": "getting-started",
        "title": "Getting Started",
        "summary": "Orientation and official release status for Dompet Detective.",
        "content": [
          "Dompet Detective is currently in active development.",
          "No public APK build or end-user quickstart is available yet. Official onboarding documentation will be published here prior to release."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "installation",
        "title": "Installation",
        "summary": "Standard Android APK installation and package source verification procedure.",
        "content": [
          "Dompet Detective does not have an installable public release package yet.",
          "Installation instructions specific to this application will be published alongside its first official release."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "setup-guide",
        "title": "Setup Guide",
        "summary": "Initial configuration and permissions guidance for Dompet Detective.",
        "content": [
          "Product-specific onboarding and configuration instructions for Dompet Detective will be published here once release setup details are finalized."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "user-guide",
        "title": "User Guide",
        "summary": "Core workflows and daily usage instructions for Dompet Detective.",
        "content": [
          "Detailed workflow documentation for Dompet Detective is maintained alongside its source repository."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "features",
        "title": "Features",
        "summary": "Verified capabilities and functional overview for Dompet Detective.",
        "content": [
          "Verified feature documentation for Dompet Detective will appear here once finalized specifications are published by the developer."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "faq",
        "title": "FAQ",
        "summary": "Frequently asked questions regarding Dompet Detective.",
        "content": [
          "Q: Where should I download official builds?",
          "A: Only download builds linked directly through the ITSME CUYA Download Center or its verified GitHub Releases source.",
          "Q: Are In-Development builds available for Dompet Detective?",
          "A: No. Products marked In Development do not distribute public APK packages until officially released."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "troubleshooting",
        "title": "Troubleshooting",
        "summary": "Common Android package installation diagnostics and recovery steps.",
        "content": [
          "App Not Installed / Package Conflicts: Uninstall any older incompatible debug or mismatched-signature build before installing an official signed APK.",
          "Insufficient Storage: Ensure adequate free internal storage is available on the target Android device.",
          "Additional diagnostics tailored to Dompet Detective will be added as official builds roll out."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "release-notes",
        "title": "Release Notes",
        "summary": "Official versions and change summaries for Dompet Detective.",
        "content": [
          "Release notes for Dompet Detective synchronize directly with the Download Center and Changelog once release builds are published."
        ],
        "isPendingProductDetails": true
      }
    ]
  },
  {
    "productId": "ourspace",
    "productName": "OURSPACE",
    "lastReviewed": null,
    "sections": [
      {
        "key": "getting-started",
        "title": "Getting Started",
        "summary": "Orientation and official release status for OURSPACE.",
        "content": [
          "OURSPACE is currently in active development.",
          "No public APK build or end-user quickstart is available yet. Official onboarding documentation will be published here prior to release."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "installation",
        "title": "Installation",
        "summary": "Standard Android APK installation and package source verification procedure.",
        "content": [
          "OURSPACE does not have an installable public release package yet.",
          "Installation instructions specific to this application will be published alongside its first official release."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "setup-guide",
        "title": "Setup Guide",
        "summary": "Initial configuration and permissions guidance for OURSPACE.",
        "content": [
          "Product-specific onboarding and configuration instructions for OURSPACE will be published here once release setup details are finalized."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "user-guide",
        "title": "User Guide",
        "summary": "Core workflows and daily usage instructions for OURSPACE.",
        "content": [
          "Detailed workflow documentation for OURSPACE is maintained alongside its source repository."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "features",
        "title": "Features",
        "summary": "Verified capabilities and functional overview for OURSPACE.",
        "content": [
          "Verified feature documentation for OURSPACE will appear here once finalized specifications are published by the developer."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "faq",
        "title": "FAQ",
        "summary": "Frequently asked questions regarding OURSPACE.",
        "content": [
          "Q: Where should I download official builds?",
          "A: Only download builds linked directly through the ITSME CUYA Download Center or its verified GitHub Releases source.",
          "Q: Are In-Development builds available for OURSPACE?",
          "A: No. Products marked In Development do not distribute public APK packages until officially released."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "troubleshooting",
        "title": "Troubleshooting",
        "summary": "Common Android package installation diagnostics and recovery steps.",
        "content": [
          "App Not Installed / Package Conflicts: Uninstall any older incompatible debug or mismatched-signature build before installing an official signed APK.",
          "Insufficient Storage: Ensure adequate free internal storage is available on the target Android device.",
          "Additional diagnostics tailored to OURSPACE will be added as official builds roll out."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "release-notes",
        "title": "Release Notes",
        "summary": "Official versions and change summaries for OURSPACE.",
        "content": [
          "Release notes for OURSPACE synchronize directly with the Download Center and Changelog once release builds are published."
        ],
        "isPendingProductDetails": true
      }
    ]
  },
  {
    "productId": "other-android-projects",
    "productName": "Other Android Projects",
    "lastReviewed": null,
    "sections": [
      {
        "key": "getting-started",
        "title": "Getting Started",
        "summary": "Orientation and official release status for Other Android Projects.",
        "content": [
          "Other Android Projects is currently in active development.",
          "No public APK build or end-user quickstart is available yet. Official onboarding documentation will be published here prior to release."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "installation",
        "title": "Installation",
        "summary": "Standard Android APK installation and package source verification procedure.",
        "content": [
          "Other Android Projects does not have an installable public release package yet.",
          "Installation instructions specific to this application will be published alongside its first official release."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "setup-guide",
        "title": "Setup Guide",
        "summary": "Initial configuration and permissions guidance for Other Android Projects.",
        "content": [
          "Product-specific onboarding and configuration instructions for Other Android Projects will be published here once release setup details are finalized."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "user-guide",
        "title": "User Guide",
        "summary": "Core workflows and daily usage instructions for Other Android Projects.",
        "content": [
          "Detailed workflow documentation for Other Android Projects is maintained alongside its source repository."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "features",
        "title": "Features",
        "summary": "Verified capabilities and functional overview for Other Android Projects.",
        "content": [
          "Verified feature documentation for Other Android Projects will appear here once finalized specifications are published by the developer."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "faq",
        "title": "FAQ",
        "summary": "Frequently asked questions regarding Other Android Projects.",
        "content": [
          "Q: Where should I download official builds?",
          "A: Only download builds linked directly through the ITSME CUYA Download Center or its verified GitHub Releases source.",
          "Q: Are In-Development builds available for Other Android Projects?",
          "A: No. Products marked In Development do not distribute public APK packages until officially released."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "troubleshooting",
        "title": "Troubleshooting",
        "summary": "Common Android package installation diagnostics and recovery steps.",
        "content": [
          "App Not Installed / Package Conflicts: Uninstall any older incompatible debug or mismatched-signature build before installing an official signed APK.",
          "Insufficient Storage: Ensure adequate free internal storage is available on the target Android device.",
          "Additional diagnostics tailored to Other Android Projects will be added as official builds roll out."
        ],
        "isPendingProductDetails": true
      },
      {
        "key": "release-notes",
        "title": "Release Notes",
        "summary": "Official versions and change summaries for Other Android Projects.",
        "content": [
          "Release notes for Other Android Projects synchronize directly with the Download Center and Changelog once release builds are published."
        ],
        "isPendingProductDetails": true
      }
    ]
  }
];

export const generatedChangelogEntries: ChangelogEntry[] = [
  {
    "id": "cuyara-lite-1.1.1",
    "productId": "cuyara-lite",
    "version": "1.1.1",
    "date": "2026-12-11",
    "summary": "Improved WhatsApp connection stability and automatic recovery; Enhanced handler & dispatcher initialization.",
    "releaseTag": "v1.1.1",
    "releaseCommit": "6414ba1b2eeb2cf77888c9a30f02391c5f3b9e72",
    "changes": {
      "Added": [
        "Improved WhatsApp connection stability and automatic recovery.",
        "Enhanced handler & dispatcher initialization.",
        "Improved Start, Stop, and Reconnect behavior.",
        "Better network recovery and background runtime handling.",
        "Refined dashboard, system status, and notifications.",
        "Redesigned interface for a cleaner, more professional experience.",
        "More reliable session persistence.",
        "Improved socket health monitoring.",
        "Better runtime diagnostics and status reporting.",
        "Updated Android runtime assets and internal components.",
        "Existing installation and signing identity preserved."
      ]
    }
  },
  {
    "id": "cuyax-1.0.0",
    "productId": "cuyax",
    "version": "1.0.0",
    "date": "2026-12-11",
    "summary": "CUYAX v1.0.0 (Build 35) — First public Android release featuring 18-platform Direct Capture, persistent concurrent download queue, Privacy Lock, System Diagnostics, and certificate-pinned update verification.",
    "releaseTag": "v1.0.0",
    "releaseCommit": "d4bcc358d602328759e60a752bfeedee56f17940",
    "changes": {
      "Added": [
        "Penetapan identitas resmi Android: com.cuyax.app (versionName: \"1.0.0\", versionCode: 35, minSdk: 24, Java namespace com.mori.downloader).",
        "Identitas visual Obsidian-Black & Electric Pink (#0B090D, #FF4FA3, #E02C84 AA light contrast, #F4EDF2) beserta logo resmi cuyax-mark.svg dan asisten chibi CUYA.",
        "Sinkronisasi mesin scraper dari baseline upstream coflyn/Mori v4.8.0 (1b98fa4364ae8f169c07e6f4f95f1398e45259e1) dengan penandatanganan Ed25519 terverifikasi CI (bundle.js + bundle.js.sig).",
        "18 Platform Media: TikTok, Instagram, Twitter/X, Facebook, Threads, Spotify, Apple Music, Bandcamp, Bilibili, Douyin, RedNote, Pinterest, Pixiv, Reddit, TeraBox, Weibo, serta YouTube & SoundCloud (lihat catatan kompatibilitas di bawah).",
        "Direct Capture & Deteksi Link Otomatis: Indikator deteksi platform langsung pada kolom URL, clipboard prompt berpenjaga, mode Batch multi-URL, serta Share Overlay (ShareActivity) dari menu Share sistem Android.",
        "Scheduler Antrean & Download Bubble: Antrean persisten (cuyaxdlqueuev1), pembatas konkurensi nyata (1–5 slot), tombol prioritas (↑), jeda/lanjut/ulangi/batal, pemulihan tugas terputus saat aplikasi dibuka kembali, dan notifikasi progres foreground Android (DownloadForegroundService).",
        "History, Gallery & Privacy Lock: Pencarian, kategori, favorit, pratinjau offline, pemindai folder Download/CUYAX, ekspor PDF galeri, serta penguncian PIN + Android BiometricPrompt (CryptoObject).",
        "Pengaturan & Diagnostics: Menu 5 grup, 11 sub-halaman terstruktur, 11 bahasa (termasuk ar dan ckb RTL), profil pengembang (@ITSME.CUYA) dengan modal QRIS zoom, pemeriksaan konektivitas 20 endpoint non-opaque dengan klasifikasi status & waktu cek terakhir, serta redaksi kredensial otomatis (redactSensitiveText).",
        "Sistem Auto-Update Terverifikasi: Mengonsumsi [latest.json](https://raw.githubusercontent.com/itsmecuya/CUYAX/main/latest.json) dan APK resmi dari satu repositori publik itsmecuya/CUYAX dengan cooldown 12 jam, snooze per versionCode, verifikasi SHA-256, pemeriksaan downgrade, dan pin sertifikat resmi (3DA5A6ED49D76FB251CE45871458202FC7A8C468A8735F260FF2C749B7597856).",
        "YouTube: Mengalami error HTTP 403 akibat rotasi kunci/proteksi endpoint pihak ketiga; perbaikan dijadwalkan pada siklus pembaruan scraper bertanda tangan berikutnya.",
        "SoundCloud: Resolusi metadata track publik berjalan, sedangkan track tanpa stream MP3 progresif bergantung pada fallback HLS (.m3u8).",
        "Utilitas Tools Eksperimental: Fitur Image to PDF, TikTok User Finder, dan Username Checker berstatus tahap awal dan masih memerlukan pengujian perangkat lanjutan."
      ],
      "Security": [
        "Penegakan validasi TLS tanpa opsi bypass SSL (moribypassssl otomatis dibersihkan di startup).",
        "Filter DNS SSRF (PublicInternetDns) untuk memblokir alamat loopback, link-local, dan rentang privat RFC1918/IPv6.",
        "Validasi path penyimpanan (DownloadPathPolicy, SharedStoragePathPolicy) terhadap directory traversal dan konfigurasi android:allowBackup=\"false\"."
      ]
    }
  },
  {
    "id": "cuyara-core-1.0.0",
    "productId": "cuyara-core",
    "version": "1.0.0",
    "date": "2026-12-10",
    "summary": "CUYARA Core v1.0.0 — First public release featuring Android Dashboard, QR/Pairing WhatsApp automation, multi-account runtime, Plugin Registry, and Business Center foundation.",
    "releaseTag": "v1.0.0",
    "releaseCommit": "efe1adad41073c1abb2a84a0956e487175b3429e",
    "changes": {
      "Added": [
        "Modern Android interface with real-time Dashboard.",
        "WhatsApp automation with QR Code & Pairing Code.",
        "Multi-account session architecture.",
        "Integrated Node.js runtime.",
        "Automatic reconnection and runtime recovery.",
        "Plugin Registry and API integrations.",
        "All-in-One Business Center foundation."
      ],
      "Fixed": [
        "Improved runtime stability and background recovery.",
        "Fixed first-pairing Plugin Registry timeout handling.",
        "Improved request cancellation, retry, and deduplication.",
        "More accurate Dashboard and connection status.",
        "Improved session persistence and Stop Bot handling."
      ]
    }
  },
  {
    "id": "cuyara-lite-1.1.0",
    "productId": "cuyara-lite",
    "version": "1.1.0",
    "date": "2026-12-09",
    "summary": "CUYARA Lite v1.1.0 (Build 7) — Stable standalone release expanding WhatsApp group protection, 34 automation controls, Group Intelligence diagnostics, multi-account isolation, and personal/QRIS tools.",
    "releaseTag": "v1.1.0",
    "releaseCommit": "6414ba1b2eeb2cf77888c9a30f02391c5f3b9e72",
    "changes": {
      "Changed": [
        "Group Automation Suite (34 Fitur Terpusat):",
        "Registri 34 fitur (CUYARAFEATUREREGISTRY) dengan pewarisan bertingkat Safe Defaults < Global < Account < Group < Feature serta tombol reset per grup.",
        "Manajemen & aksi grup (#tagall, #hidetag, Auto-Delete Command selektif saat bot admin, #tagadmin, #groupinfo, #promote, #demote, #resetlink, #setname, #setdesc, #rules, Welcome/TagNewMember, Poll native WhatsApp, Pin/Unpin).",
        "Moderasi & proteksi (AntiLink, AntiSpam, AntiToxic berbasis aturan deterministik, Warning TTL + Auto-Kick, AntiFloodMention, GroupLock/Unlock, serta AntiDelete grup berbasis sesi aktif).",
        "Otomasi & utilitas grup (AutoReply & AutoReact terisolasi per grup, AFK Group Mention, AutoRead/AutoTyping/AutoRecording, GroupStats & ActivityTimeline berbasis aktivitas nyata, Config Backup/Restore, serta Local ChatBackup terenkripsi AES-256-GCM / TXT / JSON).",
        "Enam Peningkatan Group Intelligence (CUYARA-ADVANCED-GROUP-INTELLIGENCE-01):",
        "Reliability & Capability Center: Diagnostik runtime/storage serta matriks status kapabilitas 34 fitur (SUPPORTED, AVAILABLE, CONFIGURED, PERMISSIONGRANTED, VERIFIED).",
        "Advanced Audit & Recovery: Log audit terstruktur dengan redaksi data sensitif ([REDACTED]), hingga 25 snapshot otomatis konfigurasi, dan pratinjau diff rollback (dengan pengingat bahwa pesan/kick WhatsApp yang sudah terkirim bersifat permanen).",
        "Multi-Account Automation Manager: Isolasi sesi, konfigurasi, jadwal, dan listener antar-akun WhatsApp tanpa pengiriman silang, lengkap dengan sinkronisasi effectivePolicy di dashboard.",
        "Smart Moderation Intelligence: Penilaian risiko berbasis aturan deterministik (LOW/MEDIUM/HIGH/CRITICAL) — tanpa klaim AI/ML palsu — lengkap dengan kebijakan OBSERVEONLY/WARN/DELETE/ESCALATE, allow/deny list anggota, simulasi dry-run, dan guard izin admin bot.",
        "Visual Automation Builder: 5 template workflow deklaratif berbasis aksi registri yang diawasi schema (bukan eksekusi JavaScript sembarang), kondisi terstruktur, cooldown & anti-loop, SCHEDULETICK persisten, sandbox dry-run, dan riwayat eksekusi.",
        "Advanced Group Dashboard: Telemetri observasi nyata, pencarian & filter grup (ALL, BOTADMIN, NOTADMIN, CUSTOMOVERRIDE), indikator kesegaran data (>45s), status loading/empty/error, dan polling hemat daya."
      ],
      "Added": [
        "Pembatasan latar belakang agresif oleh pabrikan HP (MIUI/HyperOS, ColorOS, FuntouchOS, XOS/HiOS) tetap memerlukan izin Auto-Start dan baterai Tanpa Pembatasan di pengatur Android perangkat pengguna.",
        "Konversi dokumen .docx/.xlsx kompleks lewat #pdf menggunakan ekstraksi teks lokal sehingga tata letak visual rumit tidak identik dengan renderer desktop.",
        "Fitur AntiDelete grup menangkap pesan selama sesi runtime berjalan aktif (tidak memulihkan pesan yang dihapus sebelum aplikasi dibuka).",
        "Jangan uninstall aplikasi com.cuyara.lite sebelumnya agar sesi WhatsApp, PIN Owner, Vault, Reminder, dan konfigurasi grup tetap tersimpan.",
        "Pasang CUYARA.Lite.v1.1.0.7.apk langsung di atas versi terpasang (baik melalui pembaruan in-app maupun pemasangan APK manual dari GitHub Releases resmi).",
        "Verifikasi aplikasi terbuka pada versi v1.1.0 (Build 7) dan jalankan kembali bot dengan sesi yang sudah tertaut."
      ]
    }
  },
  {
    "id": "cuyara-lite-1.0.0",
    "productId": "cuyara-lite",
    "version": "1.0.0",
    "date": "",
    "summary": "CUYARA Lite v1.0.0 adalah rilis publik perdana aplikasi Standalone On-Device WhatsApp Bot Host untuk Android. Aplikasi ini memungkinkan Anda menjalankan bot WhatsApp Multi-Device secara penuh langsung di HP Android Anda sendiri — tanpa sewa VPS, tanpa panel berbayar, tanpa server",
    "releaseTag": "v1.0.0",
    "releaseCommit": "6414ba1b2eeb2cf77888c9a30f02391c5f3b9e72",
    "changes": {
      "Added": [
        "100% Lokal & Mandiri: Runtime Node.js (Javet), engine WhatsApp Baileys, media processor FFmpegKit, dan penyimpanan sesi berjalan langsung di perangkat Android Anda.",
        "Tanpa Biaya Server Bulanan: Tidak memerlukan VPS, hosting, domain, atau tunnel pihak ketiga.",
        "Privasi Terkendali: Kredensial sesi WhatsApp, konfigurasi bot, dan media tersimpan di ruang internal terisolasi aplikasi (filesDir), bukan di server pihak ketiga.",
        "Akses Panel Web Lokal (#DASBOR): Kendalikan dashboard bot dari laptop atau perangkat lain dalam satu jaringan Wi-Fi lokal menggunakan token akses sementara.",
        "Dashboard & Monitoring 3-Lapis:",
        "Pemantauan terpisah dan real-time untuk Runtime Engine (Node.js/Baileys), Background Service (Android Foreground Service & status izin sistem), serta Daya & Termal (mode baterai & suhu perangkat).",
        "Pairing & Pemulihan Sesi Persisten:",
        "Mendukung penautan Pairing Code (8 karakter) dan Scan QR.",
        "Mendukung pemulihan sesi otomatis saat runtime restart maupun pembaruan APK tanpa menghapus data sesi pengguna.",
        "Arsitektur Multi-Bot Terisolasi:",
        "Kelola beberapa akun WhatsApp dalam ruang data dan sesi yang saling terpisah.",
        "Command Handling & Moderasi Grup:"
      ],
      "Fixed": [
        "Abstraksi Identitas Grup Terpusat:",
        "Pemisahan identitas grup internal kanonik dari format transport JID WhatsApp (@g.us) yang kini diisolasi khusus pada lapisan adaptor Baileys.",
        "Deduplikasi entri grup serta migrasi otomatis konfigurasi, aturan forwarding, jadwal, dan izin grup lama tanpa kehilangan data.",
        "Pencegahan Kebocoran Memori & Keamanan Proses:",
        "Bounded cache pada pemantauan pesan/story serta pembersihan jadwal non-esensial saat mode hemat daya atau suhu tinggi.",
        "Penguatan Konfigurasi Signing Rilis:",
        "Konfigurasi tanda tangan APK Release v2 & v3 dengan sertifikat permanen com.cuyara.lite dan validasi otomatis pada pipeline build.",
        "Audio Sticker (#sa): Masih dalam tahap perbaikan dan belum dijamin berfungsi normal pada seluruh perangkat maupun skenario chat WhatsApp.",
        "PDF Maker (Dokumen ke PDF): Masih dalam tahap perbaikan dan hasil konversinya belum dijamin akurat untuk seluruh format tata letak dokumen."
      ]
    }
  }
];

export const generatedUpdatePosts: UpdatePost[] = [
  {
    "id": "release-cuyax-1.0.0",
    "title": "CUYAX v1.0.0 (Build 35) — Public Release Synchronized",
    "category": "New Releases",
    "publishedAt": "2026-12-11",
    "summary": "CUYAX menghadirkan platform downloader Android dengan sistem pengambilan media multi-platform, manajemen unduhan terintegrasi, dan kontrol privasi yang lebih baik. Fitur eksperimental masih dapat mengalami perubahan dan belum dijamin stabil.",
    "body": [
      "CUYAX (com.cuyax.app) is available under stable distribution.",
      "CUYAX menghadirkan platform downloader Android dengan sistem pengambilan media multi-platform, manajemen unduhan terintegrasi, dan kontrol privasi yang lebih baik. Fitur eksperimental masih dapat mengalami perubahan dan belum dijamin stabil.",
      "Published APK SHA-256: 853e6b702e72557e73872f29c332bbef14c467cf7f6d8caf46771902b440c087"
    ],
    "relatedProductId": "cuyax",
    "isBaselineNotice": false
  },
  {
    "id": "release-cuyara-lite-1.1.1",
    "title": "CUYARA Lite v1.1.1 (Build 8) — Public Release Synchronized",
    "category": "New Releases",
    "publishedAt": "2026-12-11",
    "summary": "Improved WhatsApp connection stability and automatic recovery; Enhanced handler & dispatcher initialization.",
    "body": [
      "CUYARA Lite (com.cuyara.lite) is available under stable distribution.",
      "Improved WhatsApp connection stability and automatic recovery; Enhanced handler & dispatcher initialization.",
      "Published APK SHA-256: 315fec5a006750a5dc1cd5c9eb288c1d0255d82fbc04bf7a47a5ec7bfe7c6183"
    ],
    "relatedProductId": "cuyara-lite",
    "isBaselineNotice": false
  },
  {
    "id": "release-cuyara-core-1.0.0",
    "title": "CUYARA Core v1.0.0 (Build 1) — Public Release Synchronized",
    "category": "New Releases",
    "publishedAt": "2026-12-10",
    "summary": "Modern Android interface with real-time Dashboard; WhatsApp automation with QR Code & Pairing Code; Improved runtime stability and background recovery.",
    "body": [
      "CUYARA Core (com.cuyara.core) is available under stable distribution.",
      "Modern Android interface with real-time Dashboard; WhatsApp automation with QR Code & Pairing Code; Improved runtime stability and background recovery.",
      "Published APK SHA-256: 1ff0ab35c0bab62f3dee8804571e98d551ddbad6804bb6184f3f7c2baa002104"
    ],
    "relatedProductId": "cuyara-core",
    "isBaselineNotice": false
  },
  {
    "id": "hub-architecture-baseline",
    "title": "ITSME CUYA Developer Hub — Multi-Product Sync & Distribution Directory",
    "category": "Important Information",
    "publishedAt": null,
    "summary": "Automated multi-product directory for ITSME CUYA Android software, release verification, documentation, and changelog synchronization.",
    "body": [
      "The ITSME CUYA Developer Hub serves as the central home for software products developed by Surya Alfarizky (@itsme.cuya).",
      "Released applications (CUYARA Core, CUYARA Lite, CUYAX) synchronize directly from their source repositories and GitHub Releases, while internal projects (CUYARA Pro, Dompet Detective, OURSPACE, Other Android Projects) remain locked until public release.",
      "Direct APK links, GitHub Release URLs, screenshots, and release notes are validated through the canonical catalog schema and SHA-256 verification gates."
    ],
    "isBaselineNotice": true
  }
];

export const generatedSyncStatus: HubSyncStatusReport = {
  "schemaVersion": "1.0.0",
  "lastAttemptedSyncAt": "2026-12-12T12:03:17.373Z",
  "lastSuccessfulSyncAt": "2026-12-12T12:03:17.373Z",
  "eventType": "workflow_dispatch:run",
  "triggerRepository": null,
  "triggerCommitSha": null,
  "overallStatus": "success",
  "changedFiles": [
    "src/generated/productCatalog.ts",
    "src/generated/syncStatus.json"
  ],
  "totals": {
    "totalProducts": 7,
    "syncedProducts": 1,
    "pendingMigration": 6,
    "failedProducts": 0,
    "importedAssets": 26,
    "importedDocs": 12
  },
  "products": [
    {
      "productId": "cuyara-core",
      "productName": "CUYARA Core",
      "sourceRepository": "itsmecuya/CUYARA-Core",
      "sourceCommitSha": "efe1adad41073c1abb2a84a0956e487175b3429e",
      "manifestSource": "repo-derived",
      "migrationStatus": "pending-manifest",
      "syncOutcome": "updated",
      "importedAssetsCount": 13,
      "importedDocsCount": 2,
      "releaseVersion": "1.0.0",
      "releaseVersionCode": 1,
      "validationErrors": [],
      "validationWarnings": [
        "itsmecuya/CUYARA-Core: No developer-hub/product.json found yet; using repo-derived assets, docs, changelog, and GitHub Releases."
      ],
      "lastSyncedAt": "2026-12-12T12:03:17.373Z"
    },
    {
      "productId": "cuyara-lite",
      "productName": "CUYARA Lite",
      "sourceRepository": "itsmecuya/CUYARA-Lite",
      "sourceCommitSha": "6414ba1b2eeb2cf77888c9a30f02391c5f3b9e72",
      "manifestSource": "repo-derived",
      "migrationStatus": "pending-manifest",
      "syncOutcome": "updated",
      "importedAssetsCount": 7,
      "importedDocsCount": 2,
      "releaseVersion": "1.1.1",
      "releaseVersionCode": 8,
      "validationErrors": [],
      "validationWarnings": [
        "itsmecuya/CUYARA-Lite: No developer-hub/product.json found yet; using repo-derived assets, docs, changelog, and GitHub Releases."
      ],
      "lastSyncedAt": "2026-12-12T12:03:17.373Z"
    },
    {
      "productId": "cuyax",
      "productName": "CUYAX",
      "sourceRepository": "itsmecuya/CUYAX",
      "sourceCommitSha": "d4bcc358d602328759e60a752bfeedee56f17940",
      "manifestSource": "remote-manifest",
      "migrationStatus": "synced",
      "syncOutcome": "updated",
      "importedAssetsCount": 6,
      "importedDocsCount": 8,
      "releaseVersion": "1.0.0",
      "releaseVersionCode": 35,
      "validationErrors": [],
      "validationWarnings": [],
      "lastSyncedAt": "2026-12-12T12:03:17.373Z"
    },
    {
      "productId": "cuyara-pro",
      "productName": "CUYARA Pro",
      "sourceRepository": null,
      "sourceCommitSha": null,
      "manifestSource": "baseline-manual",
      "migrationStatus": "pending-repository",
      "syncOutcome": "skipped-private",
      "importedAssetsCount": 0,
      "importedDocsCount": 0,
      "releaseVersion": null,
      "releaseVersionCode": null,
      "validationErrors": [],
      "validationWarnings": [],
      "lastSyncedAt": "2026-12-12T12:03:17.373Z"
    },
    {
      "productId": "dompet-detective",
      "productName": "Dompet Detective",
      "sourceRepository": null,
      "sourceCommitSha": null,
      "manifestSource": "baseline-manual",
      "migrationStatus": "pending-repository",
      "syncOutcome": "skipped-private",
      "importedAssetsCount": 0,
      "importedDocsCount": 0,
      "releaseVersion": null,
      "releaseVersionCode": null,
      "validationErrors": [],
      "validationWarnings": [],
      "lastSyncedAt": "2026-12-12T12:03:17.373Z"
    },
    {
      "productId": "ourspace",
      "productName": "OURSPACE",
      "sourceRepository": null,
      "sourceCommitSha": null,
      "manifestSource": "baseline-manual",
      "migrationStatus": "pending-repository",
      "syncOutcome": "skipped-private",
      "importedAssetsCount": 0,
      "importedDocsCount": 0,
      "releaseVersion": null,
      "releaseVersionCode": null,
      "validationErrors": [],
      "validationWarnings": [],
      "lastSyncedAt": "2026-12-12T12:03:17.373Z"
    },
    {
      "productId": "other-android-projects",
      "productName": "Other Android Projects",
      "sourceRepository": null,
      "sourceCommitSha": null,
      "manifestSource": "baseline-manual",
      "migrationStatus": "pending-repository",
      "syncOutcome": "skipped-private",
      "importedAssetsCount": 0,
      "importedDocsCount": 0,
      "releaseVersion": null,
      "releaseVersionCode": null,
      "validationErrors": [],
      "validationWarnings": [],
      "lastSyncedAt": "2026-12-12T12:03:17.373Z"
    }
  ],
  "errors": []
};
