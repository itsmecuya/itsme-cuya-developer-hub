# ITSME CUYA Developer Hub — GitHub & Vercel Handoff Checkpoint

## 1. Implementation Status

The **ITSME CUYA — Official Developer Hub** web application is complete as a standalone static React + TypeScript + Vite SPA separated from all Android application repositories.

Implemented modules:
- **Pages**: Home (`/`), Product Catalog (`/products`), Product Detail (`/products/:slug`), Download Center (`/downloads`), Changelog (`/changelog`), Documentation Center (`/docs`, `/docs/:productId`), News & Updates (`/updates`), About Developer (`/about`), and 404 fallback.
- **Centralized Data (`src/data/`)**: `products.ts`, `developer.ts`, `changelog.ts`, `documentation.ts`, `updates.ts`.
- **Safety & Invariants (`src/utils/catalog.ts`)**: Strict separation of `released` (`CUYARA Core`, `CUYARA Lite`) and `in_development` (`CUYAX`, `CUYARA Pro`, `Dompet Detective`, `OURSPACE`, `Other Android Projects`) with download blocking for unreleased apps and pre-download confirmation modal for verified HTTPS release URLs.
- **SEO & Routing**: Per-route `<title>` and `<meta name="description">`, OpenGraph/Twitter tags, Schema.org JSON-LD, and History API routing (`src/lib/router.tsx`).

---

## 2. Target Repository & Branch

- **Repository Name**: `itsme-cuya-developer-hub`
- **Primary Branch**: `main`
- **Scope Boundary**: Dedicated web hub repository only; Android app repositories are untouched.
- **GitHub Push Status**: Local environment does not have GitHub CLI (`gh`) authentication or remote credentials configured; sync/push must be completed via **AI Studio GitHub Sync / Push Changes** or manual `git push` from your local machine.

---

## 3. Key Files & Exclusion Guardrails

### Tracked Application Files
- `index.html` — Root HTML, fonts, OpenGraph, and JSON-LD structured data
- `metadata.json` — App metadata
- `package.json` — Scripts (`dev`, `build`, `lint`, `preview`) and dependencies
- `package-lock.json` — Locked npm dependency tree (`vite@8.4.2`, `esbuild@0.28.2`, `tsx@4.23.15`)
- `tsconfig.json` — TypeScript configuration
- `vite.config.ts` — Vite + Tailwind v4 configuration
- `vercel.json` — Vercel SPA fallback rewrite (`/(.*) -> /index.html`) and security headers
- `.gitignore` — Excludes `node_modules/`, `dist/`, `build/`, `.env*` (except `.env.example`), `.playwright-cli/`, `.aistudio/`, `.vercel/`, and logs
- `.env.example` — Non-secret environment template
- `README.md` — Development, deployment, and content management guide
- `src/` — Pages, components, layouts, data, types, utilities, and unit tests
- `public/assets/` — Asset drop directories (`branding/`, `logos/`, `screenshots/`)

### Excluded from Git
- `node_modules/`
- `dist/` and `build/`
- `.env*` (all local secret files)
- `.playwright-cli/`, `.aistudio/`, `.vercel/`, and `*.log`

---

## 4. Build & Vercel Deployment Configuration

- **Framework Preset**: `Vite`
- **Install Command**: `npm install` (or `npm ci` with committed `package-lock.json`)
- **Build Command**: `npm run build` (`vite build`)
- **Type Check Command**: `npm run lint` (`tsc --noEmit`)
- **Output Directory**: `dist`
- **SPA Routing (`vercel.json`)**: All non-file routes rewrite to `/index.html` so direct visits to `/products`, `/products/cuyara-core`, `/downloads`, `/changelog`, `/docs`, `/updates`, and `/about` resolve cleanly on Vercel Hobby.
- **Auto Deploy**: Every push/merge into `main` triggers an automatic production build on Vercel Hobby (`*.vercel.app`).

### Dependency Resolution Fix (Commit `adc0d30` Follow-Up)
- **Root Cause**: `vite@8.4.2` requires optional peer `esbuild ^0.27.0 || ^0.28.0`, while `package.json` previously pinned `esbuild ^0.25.0` without a `package-lock.json`, causing `npm install` on Vercel to fail with `npm ERR! ERESOLVE`.
- **Fix Applied**: Updated `devDependencies.esbuild` from `^0.25.0` to `^0.28.0` and generated `package-lock.json` cleanly via `npm install`, deduping `esbuild@0.28.2` across root, `vite@8.4.2`, and `tsx@4.23.15` without `--force` or `--legacy-peer-deps`.

---

## 5. GitHub Synchronization Steps

### Option A — Using AI Studio GitHub Sync / Push Changes
1. Open the GitHub integration / Sync panel in AI Studio.
2. Select the target repository **`itsmecuya/itsme-cuya-developer-hub`** on branch **`main`**.
3. Confirm `package.json` and `package-lock.json` are included and `.env*` secrets, `node_modules/`, and `dist/` remain excluded.
4. Click **Push Changes** / **Sync to GitHub**.

### Option B — Manual Git CLI Sync (after exporting or in a local clone)
```bash
git add package.json package-lock.json docs/GITHUB_VERCEL_HANDOFF.md
git status
git commit -m "fix: align esbuild ^0.28.0 with vite 8 and add package-lock.json"
git push origin main
```

### Importing to Vercel Hobby
1. Open [Vercel Dashboard](https://vercel.com) → **Add New → Project**.
2. Import `itsmecuya/itsme-cuya-developer-hub`.
3. Keep default settings detected from `vercel.json` (`Framework: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.

---

## 6. Checkpoint Summary (DONE / PENDING / NEXT)

### DONE
- Full Developer Hub implementation verified (`Home`, `Products`, `Product Detail`, `Downloads`, `Changelog`, `Documentation`, `Updates`, `About`, `404`).
- Resolved Vercel `npm ERR! ERESOLVE` by upgrading `esbuild` (`^0.25.0` → `^0.28.0`) and generating a synchronized `package-lock.json`.
- Verified `npm ci`, TypeScript (`tsc --noEmit`), all 13 unit tests, and `npm run build` cleanly with 0 vulnerabilities.

### PENDING
- Pushing the updated `package.json`, `package-lock.json`, and `docs/GITHUB_VERCEL_HANDOFF.md` to `itsmecuya/itsme-cuya-developer-hub` (`main`) via AI Studio GitHub Sync.
- Triggering the new Vercel Hobby deployment from `main`.
- Populating official brand/product assets in `public/assets/` and real release URLs/metadata in `src/data/products.ts` and `src/data/developer.ts`.

### NEXT
1. Trigger **GitHub Sync / Push Changes** in AI Studio targeting `itsmecuya/itsme-cuya-developer-hub` (`main`).
2. Confirm Vercel automatically builds the new commit cleanly and inspect the live `*.vercel.app` deployment.
3. Add official APK release links, logos, screenshots, and developer social URLs when ready.

