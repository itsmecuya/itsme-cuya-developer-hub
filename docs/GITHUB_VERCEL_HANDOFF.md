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
- **Install Command**: `npm install`
- **Build Command**: `npm run build` (`vite build`)
- **Type Check Command**: `npm run lint` (`tsc --noEmit`)
- **Output Directory**: `dist`
- **SPA Routing (`vercel.json`)**: All non-file routes rewrite to `/index.html` so direct visits to `/products`, `/products/cuyara-core`, `/downloads`, `/changelog`, `/docs`, `/updates`, and `/about` resolve cleanly on Vercel Hobby.
- **Auto Deploy**: Every push/merge into `main` triggers an automatic production build on Vercel Hobby (`*.vercel.app`).

---

## 5. GitHub Synchronization Steps

### Option A — Using AI Studio GitHub Sync / Push Changes
1. Open the GitHub integration / Sync panel in AI Studio.
2. Select or create the dedicated target repository **`itsme-cuya-developer-hub`** on branch **`main`**.
3. Review the file list to confirm `.env*` secrets, `node_modules/`, and `dist/` are excluded.
4. Click **Push Changes** / **Sync to GitHub**.

### Option B — Manual Git CLI Sync (after exporting or in a local clone)
```bash
git init -b main
git add .
git status
git commit -m "feat: initialize ITSME CUYA Official Developer Hub"
git remote add origin https://github.com/<your-github-username>/itsme-cuya-developer-hub.git
git push -u origin main
```

### Importing to Vercel Hobby
1. Open [Vercel Dashboard](https://vercel.com) → **Add New → Project**.
2. Import `itsme-cuya-developer-hub`.
3. Keep default settings detected from `vercel.json` (`Framework: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.

---

## 6. Checkpoint Summary (DONE / PENDING / NEXT)

### DONE
- Full Developer Hub implementation verified (`Home`, `Products`, `Product Detail`, `Downloads`, `Changelog`, `Documentation`, `Updates`, `About`, `404`).
- `.gitignore`, `package.json`, `vercel.json`, `vite.config.ts`, `README.md`, and `docs/GITHUB_VERCEL_HANDOFF.md` prepared for `itsme-cuya-developer-hub` on branch `main`.
- TypeScript check, production build, and Git status verified clean with no secrets committed.

### PENDING
- Pushing to the remote GitHub repository `itsme-cuya-developer-hub` (requires your authenticated GitHub session / AI Studio GitHub Sync).
- Importing `itsme-cuya-developer-hub` into Vercel Hobby.
- Populating official brand/product assets in `public/assets/` and real release URLs/metadata in `src/data/products.ts` and `src/data/developer.ts`.

### NEXT
1. Trigger **GitHub Sync / Push Changes** in AI Studio (or run the manual `git push -u origin main` commands above) targeting `itsme-cuya-developer-hub`.
2. Import `itsme-cuya-developer-hub` into Vercel Hobby and verify the live `*.vercel.app` deployment.
3. Add official APK release links, logos, screenshots, and developer social URLs when ready, then push to `main` for automatic redeployment.
