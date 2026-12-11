# ITSME CUYA Developer Hub — GitHub & Vercel Handoff Checkpoint

## 1. Implementation Status

The **ITSME CUYA — Official Developer Hub** web application is a standalone React 19 + TypeScript + Vite 8 SPA synchronized automatically with public GitHub Releases and raw assets from:

- **CUYARA Core**: `https://github.com/itsmecuya/CUYARA-Core`
- **CUYARA Lite**: `https://github.com/itsmecuya/CUYARA-Lite`
- **CUYAX**: `https://github.com/itsmecuya/CUYAX`

Implemented modules:
- **Pages**: Home (`/`), Product Catalog (`/products`), Product Detail (`/products/:slug`), Download Center (`/downloads`, `/downloads/:slug`, `/downloads?product=...`), Changelog (`/changelog`), Documentation Center (`/docs`, `/docs/:productId`), News & Updates (`/updates`), About Developer (`/about`), and 404 fallback.
- **Release Sync Engine (`src/utils/githubReleases.ts`, `src/lib/releases.tsx`)**: Fetches `/releases/latest` from public GitHub APIs with 15-minute `localStorage` caching, timeout handling, stale-cache/baseline fallback on rate limits, strict `draft`/`prerelease` exclusion, safe `.apk` asset matching with support for per-APK and aggregate SHA-256 manifests, and Markdown/HTML release-note sanitization.
- **Safety & Invariants (`src/utils/catalog.ts`)**: Strict separation of `released` (`CUYARA Core`, `CUYARA Lite`, `CUYAX`) and `in_development` (`CUYARA Pro`, `Dompet Detective`, `OURSPACE`, `Other Android Projects`), `isValidHttpsUrl` protocol validation, authoritative `resolveDownloadRequest` guard, and SHA-256 pre-download confirmation modal.
- **Automation Workflow (`.github/workflows/release-sync-deploy.yml`)**: Verifies `npm ci`, `npm run lint`, unit tests, `npm run build`, and triggers `VERCEL_DEPLOY_HOOK_URL` when dispatched or scheduled.

---

## 2. Target Repository & Branch

- **Repository Name**: `itsme-cuya-developer-hub`
- **Owner / Organization**: `itsmecuya`
- **Primary Branch**: `main`
- **Production URL**: `https://itsme-cuya-hub.vercel.app/`
- **Scope Boundary**: Dedicated web hub repository only; Android app repositories (`CUYARA-Core`, `CUYARA-Lite`, `CUYAX`) are untouched by the Hub source patch.

---

## 3. GitHub Actions & Vercel Automated Redeploy Setup

The workflow file `.github/workflows/release-sync-deploy.yml` is preconfigured without hardcoded secrets. Complete these one-time owner settings on GitHub & Vercel to activate automatic redeploys:

1. **Create a Vercel Deploy Hook**:
   - In Vercel Dashboard -> Project (`itsme-cuya-developer-hub`) -> **Settings** -> **Git** -> **Deploy Hooks**.
   - Create a hook targeting branch `main` (e.g., `github-release-sync`) and copy the generated URL.
2. **Add Hub Repository Secret**:
   - In GitHub `itsmecuya/itsme-cuya-developer-hub` -> **Settings** -> **Secrets and variables** -> **Actions**.
   - Add a New repository secret named **`VERCEL_DEPLOY_HOOK_URL`** with the Vercel Deploy Hook URL.
3. **Optional — Auto-Trigger From `CUYARA-Core` & `CUYARA-Lite` Releases (CUYAX workflow already exists)**:
   - Create a fine-grained GitHub Personal Access Token (`DEVELOPER_HUB_DISPATCH_TOKEN`) scoped to `itsmecuya/itsme-cuya-developer-hub` (`Contents: Read and write` or repository dispatch permission) and save it as a secret in `CUYARA-Core` and `CUYARA-Lite`.
   - Add a `release: types: [published]` workflow step from `templates/github-workflows/notify-developer-hub.yml` in each Android repo posting `{"event_type":"product-release-published"}` to `https://api.github.com/repos/itsmecuya/itsme-cuya-developer-hub/dispatches`.
   - Note: CUYAX has a release-published dispatch workflow. Client browsers also sync live GitHub Releases automatically on provider initialization, using a 15-minute cache window, and the hub workflow also runs a daily `schedule` + `workflow_dispatch` trigger.

---

## 4. Build & Vercel Deployment Configuration

- **Framework Preset**: `Vite`
- **Install Command**: `npm ci`
- **Build Command**: `npm run build` (`vite build`)
- **Type Check Command**: `npm run lint` (`tsc --noEmit`)
- **Output Directory**: `dist`
- **SPA Routing (`vercel.json`)**: Rewrites all non-file routes to `/index.html` with security headers (`nosniff`, `SAMEORIGIN`, strict referrer policy).

---

## 5. GitHub Synchronization Steps

1. Open the GitHub integration / Sync panel in AI Studio.
2. Select target repository **`itsmecuya/itsme-cuya-developer-hub`** on branch **`main`**.
3. Confirm `.env*` secrets, `node_modules/`, `.playwright-cli/`, and `dist/` remain excluded by `.gitignore`.
4. Push changes and verify `https://itsme-cuya-hub.vercel.app/` builds cleanly.
