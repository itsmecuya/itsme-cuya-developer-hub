# ITSME CUYA Developer Hub — Ultimate Ecosystem Changelog

## Unreleased (Local Workspace — Phases 3–16 Complete)

### Added
- **API & Integration Center (`/integrations`):** Added `src/utils/integrationRegistry.ts` and `src/pages/IntegrationsPage.tsx` documenting all active GitHub REST endpoints, unconfigured serverless adapter contracts, `repository_dispatch` webhook architecture, cURL example, and live per-integration status matrix.
- **Developer Onboarding & Readiness (`/onboarding`):** Added `src/utils/onboardingChecklist.ts` and `src/pages/OnboardingPage.tsx` featuring a 5-step onboarding wizard, interactive `createProductRegistration()` snippet builder, and live 7-point compliance matrix across all registered products.
- **Support & Feedback Center (`/support`):** Added `src/pages/SupportPage.tsx` linking directly to official GitHub Issue trackers (`CUYARA-Core`, `CUYARA-Lite`, `itsme-cuya-developer-hub`) with a structured Bug/Feature Markdown generator and privacy notice.
- **Documentation Center Expansion:** Added `Developer Guide` (`developer-guide`), `Migration & Upgrade Guide` (`migration-guide`), `versionLabel`, and interactive cross-article `relatedArticleIds` links in `src/data/documentation.ts` and `src/pages/DocumentationPage.tsx`.
- **Advanced Product Lifecycle & Release Intelligence:** Extended `src/types/hub.ts`, `src/data/products.ts`, `src/utils/catalog.ts`, `src/utils/githubReleases.ts`, `src/lib/releases.tsx`, and `src/pages/ProductDetailPage.tsx` with 7 lifecycle stages, `supportStatus`, `ecosystemRole`, `relatedProductIds`, `detectMetadataReleaseConflicts()`, `inspectReleaseCompleteness()`, and `detectReleaseChanges()`.
- **Observability & Analytics Exports:** Added `FailureCategory` classification (`classifyHubFailure`), explicit freshness state indicators, release activity pagination, sanitized JSON diagnostic export in `/command-center`, and lifecycle/adoption + factual JSON/CSV exports in `/analytics`.
- **Resilience & Performance:** Added `ErrorBoundary.tsx`, `PageSkeleton.tsx`, `React.lazy` route code splitting in `src/App.tsx`, accessible `Skip to main content` link in `src/layouts/MainLayout.tsx`, pagination in `src/pages/ChangelogPage.tsx`, and `Permissions-Policy` security header in `vercel.json`.
- **Automated Tests:** Added `src/utils/ultimateUpgrade.test.ts`, expanded `src/utils/catalog.test.ts` and `src/utils/routes.test.ts`, and updated `.github/workflows/release-sync-deploy.yml` CI test runner (45/45 tests passing).

### Changed
- Preserved strict `in_development` locks (`downloadUrl: null`, `githubReleaseUrl: null`) across `CUYAX`, `CUYARA Pro`, `Dompet Detective`, `OURSPACE`, and `Other Android Projects`.
- Maintained honest `Not Connected` / `Not Configured` states for decoupled website analytics and Vercel Deployment API adapters.
