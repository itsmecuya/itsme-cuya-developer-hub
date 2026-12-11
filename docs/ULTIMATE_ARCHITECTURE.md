# ITSME CUYA OFFICIAL DEVELOPER HUB — ARCHITECTURE REFERENCE

**Repository:** `itsmecuya/itsme-cuya-developer-hub` (`main`)  
**Runtime Stack:** React 19 + TypeScript 7 + Vite 8 + Tailwind CSS v4 (Static SPA deployed on Vercel)

---

## 1. Architectural Principles
1. **Single Catalog Source of Truth (`src/data/products.ts`)**: All registered ITSME CUYA software tracks live in one typed catalog validated at runtime and test time via `validateProductCatalog()`.
2. **Strict Release Privacy Boundary**: Projects with `status: 'in_development'` (`CUYAX`, `CUYARA Pro`, `Dompet Detective`, `OURSPACE`, `Other Android Projects`) enforce `downloadUrl: null`, `githubReleaseUrl: null`, and `githubRepo: null`. Live GitHub sync NEVER promotes or unlocks unreleased products.
3. **External Integration Truthfulness**:
   - Client-side SPA communicates read-only with `https://api.github.com` (public Releases & Actions runs) and `https://raw.githubusercontent.com` (official Core/Lite brand/UI assets).
   - Server-only capabilities (Vercel Deployment API status, Website Traffic Analytics, Cross-Repo Dispatch) use explicit adapter interfaces (`getDeploymentAdapterStatus`, `AnalyticsProviderAdapter`, `IntegrationRegistryEntry`) reporting `Not Connected` / `Not Configured` until optional serverless proxies or GitHub secrets exist.
4. **Zero Client Secret Exposure**: No tokens, PATs, or private API keys appear in source code, `VITE_*` variables, `localStorage`, or client diagnostic logs (`redactSensitiveText()`).

---

## 2. Module Topology
- **Routing & SEO (`src/utils/routes.ts`, `src/lib/router.tsx`)**: Client-side History API routing with dynamic `<title>`, `<meta name="description">`, OpenGraph, canonical URL, Schema.org JSON-LD, and `ErrorBoundary` + `React.lazy` route chunks in `src/App.tsx`.
- **Release & Observability State (`src/utils/githubReleases.ts`, `src/lib/releases.tsx`)**:
  - 15-minute `localStorage` caches (`itsme-cuya-github-releases-v2`, `itsme-cuya-github-intelligence-v1`).
  - Bounded transient retries (max 2 on 5xx/network faults; zero retry on 403/429 rate limits).
  - Draft/prerelease strict exclusion + incomplete release inspection + idempotent change detection (`detectReleaseChanges`).
  - Sanitized deduplicated in-memory logger (`src/utils/logger.ts`) with failure classification.
- **Console Sub-Platform (`/command-center`, `/integrations`, `/onboarding`, `/analytics`, `/security`)**:
  - Shared `ConsoleSubNav` linking operational monitoring, integration contracts, developer onboarding self-service, factual analytics/export, and runtime security checks.
- **Public Portal (`/`, `/products`, `/products/:slug`, `/downloads`, `/changelog`, `/docs`, `/updates`, `/support`, `/about`)**:
  - Showcase, catalog filters, device previews, verified APK downloads (`DownloadConfirmationModal`), structured Developer Center docs, and GitHub Issue markdown support builder.
