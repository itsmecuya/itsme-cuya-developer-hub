# ITSME CUYA Developer Hub — GitHub & Vercel Handoff Checkpoint

## 1. Implementation Status

The **ITSME CUYA — Official Developer Hub** web application is engineered as a standalone static React 19 + TypeScript + Vite 8 SPA separated from all Android application repositories.

Implemented modules:
- **Pages**: Home (`/`), Product Catalog (`/products`), Product Detail (`/products/:slug`), Download Center (`/downloads`, `/downloads/:slug`, `/downloads?product=...`), Changelog (`/changelog`), Documentation Center (`/docs`, `/docs/:productId`), News & Updates (`/updates`), About Developer (`/about`), and 404 fallback.
- **Centralized Data (`src/data/`)**: `products.ts`, `developer.ts`, `changelog.ts`, `documentation.ts`, `updates.ts`.
- **Safety & Invariants (`src/utils/catalog.ts`)**: Strict separation of `released` (`CUYARA Core`, `CUYARA Lite`) and `in_development` (`CUYAX`, `CUYARA Pro`, `Dompet Detective`, `OURSPACE`, `Other Android Projects`), `isValidHttpsUrl` protocol validation, authoritative `resolveDownloadRequest` guard across direct URLs and query strings, and pre-download confirmation modal.
- **SEO & Routing (`src/lib/router.tsx`, `public/`)**: Per-route `<title>`, `<meta name="description">`, `<link rel="canonical">`, OpenGraph/Twitter tags, dynamic Schema.org JSON-LD, `public/robots.txt`, and `public/sitemap.xml`.

---

## 2. Target Repository & Branch

- **Repository Name**: `itsme-cuya-developer-hub`
- **Owner / Organization**: `itsmecuya`
- **Primary Branch**: `main`
- **Production URL**: `https://itsme-cuya-hub.vercel.app/`
- **Scope Boundary**: Dedicated web hub repository only; Android app repositories are untouched.
- **GitHub Sync Note**: This runtime workspace does not maintain local `.git` credentials; synchronize changes via **AI Studio GitHub Sync / Push Changes** or manual Git push after export.

---

## 3. Key Files & Exclusion Guardrails

### Tracked Application Files
- `index.html` — Root HTML shell, fonts, OpenGraph/Twitter defaults, and base JSON-LD
- `metadata.json` — Studio application metadata
- `package.json` & `package-lock.json` — Synchronized scripts (`dev`, `build`, `lint`, `preview`) and locked Vite 8 / `esbuild ^0.28.0` tree
- `tsconfig.json` & `vite.config.ts` — TypeScript config + Rolldown vendor chunk splitting
- `vercel.json` — Vercel SPA fallback rewrite (`/(.*) -> /index.html`) and security headers (`nosniff`, `SAMEORIGIN`, strict referrer policy)
- `.gitignore` — Excludes `node_modules/`, `dist/`, `build/`, `.env*` (except `.env.example`), `.playwright-cli/`, `.aistudio/`, `.vercel/`, and `*.log`
- `.env.example` — Non-secret environment template
- `public/` — `robots.txt`, `sitemap.xml`, and `assets/{branding,icons,illustrations,logos,screenshots}`
- `src/` — Pages, components, layouts, centralized data, types, utilities, and unit tests
- `docs/` — `ASSET_GUIDE.md`, `PROJECT_STATUS.md`, `GITHUB_VERCEL_HANDOFF.md`, `EXECUTION_CHECKPOINT.md`

### Excluded from Git
- `node_modules/`
- `dist/` and `build/`
- `.env*` (all local secret files)
- `.playwright-cli/`, `.aistudio/`, `.vercel/`, and `*.log`

---

## 4. Build & Vercel Deployment Configuration

- **Framework Preset**: `Vite`
- **Install Command**: `npm ci` (verified with 0 vulnerabilities)
- **Build Command**: `npm run build` (`vite build`)
- **Type Check Command**: `npm run lint` (`tsc --noEmit`)
- **Output Directory**: `dist`
- **SPA Routing (`vercel.json`)**: All non-file routes rewrite to `/index.html` so direct visits to `/products`, `/products/cuyara-core`, `/downloads/cuyax`, `/changelog`, `/docs`, `/updates`, and `/about` resolve cleanly on Vercel Hobby.

---

## 5. GitHub Synchronization Steps

### Option A — Using AI Studio GitHub Sync / Push Changes
1. Open the GitHub integration / Sync panel in AI Studio.
2. Select target repository **`itsmecuya/itsme-cuya-developer-hub`** on branch **`main`**.
3. Confirm `.env*` secrets, `node_modules/`, `.playwright-cli/`, and `dist/` remain excluded.
4. Click **Push Changes** / **Sync to GitHub**.

### Option B — Manual Git CLI Sync (after downloading/exporting locally)
```bash
git status
git add .
git commit -m "chore: finalize production build, SEO, download guard, and docs"
git push origin main
```

### Vercel Hobby Verification After Push
1. Open [Vercel Dashboard](https://vercel.com) for `itsme-cuya-developer-hub`.
2. Confirm the new `main` commit builds cleanly (`npm run build` → `dist`).
3. Verify `https://itsme-cuya-hub.vercel.app/` serves `/`, `/products/cuyara-core`, `/downloads/cuyax`, `/robots.txt`, and `/sitemap.xml` properly.

---

## 6. Checkpoint Summary (DONE / PENDING / NEXT)

### DONE
- Full studio visual redesign preserved and verified across desktop (`1440×900`, `1280×800`) and mobile (`390×844`, `360×740`).
- Removed all visitor-facing raw file paths (`src/data/`, `public/assets/`, `screenshots/`) and placeholder strings.
- Hardened download guard (`resolveDownloadRequest`, `isValidHttpsUrl`) across `/products/:slug`, `/downloads`, `/downloads/:slug`, and `/downloads?product=...`.
- Added `public/robots.txt`, `public/sitemap.xml`, per-route canonical links, OpenGraph/Twitter sync, and route-aware Schema.org JSON-LD.
- Added Vite Rolldown vendor chunk splitting (`vendor-react`, `vendor-motion`, `vendor-icons`), resolving chunk-size and `__dirname` build warnings.
- Verified `npm ci` (0 vulnerabilities), `tsc --noEmit`, 14/14 unit tests, `vite build`, and 18/18 Chromium routes.

### PENDING (External Owner Input / Sync)
- Synchronizing this workspace to `itsmecuya/itsme-cuya-developer-hub` (`main`) via AI Studio GitHub Sync and verifying live Vercel build.
- Uploading official brand logo, product icons, real screenshots, APK distribution URLs, SHA-256 hashes, and verified social URLs per `docs/ASSET_GUIDE.md`.

### NEXT
1. Trigger **GitHub Sync / Push Changes** to `itsmecuya/itsme-cuya-developer-hub` (`main`).
2. Confirm live deployment at `https://itsme-cuya-hub.vercel.app/`.
3. Drop verified studio logos, screenshots, and release links when available.
