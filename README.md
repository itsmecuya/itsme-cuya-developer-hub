# ITSME CUYA — Official Developer Hub

Official Developer Hub for **ITSME CUYA**, maintained by **Surya Alfarizky (`@itsme.cuya`)** — a centralized hub for product showcase, automated GitHub Releases Android APK distribution, centralized changelogs, product documentation, and studio dispatches.

- **Production Domain**: `https://itsme-cuya-hub.vercel.app/`
- **Target Repository**: `itsmecuya/itsme-cuya-developer-hub` (`main`)
- **Connected Release Sources**:
  - `itsmecuya/CUYARA-Core`
  - `itsmecuya/CUYARA-Lite`

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8 (with vendor chunk splitting via Rolldown)
- **Styling**: Tailwind CSS v4
- **Icons & Motion**: Lucide React + Motion
- **Release Sync**: Public GitHub Releases API (`api.github.com`) with 15-minute `localStorage` caching, timeout control, and baseline/stale fallback
- **Deployment Target**: Vercel Hobby (`vercel.json` SPA rewrites + security headers)

---

## Project Architecture

```text
.github/
└── workflows/
    └── release-sync-deploy.yml  # Verifies tests/build & triggers Vercel Deploy Hook via Secrets
public/
├── robots.txt                   # Crawler directives + sitemap declaration
├── sitemap.xml                  # Canonical route index for itsme-cuya-hub.vercel.app
└── assets/                      # Optional studio-hosted overrides (branding, icons, logos, screenshots)
src/
├── components/                  # Reusable UI modules (BrandMark, ProductAssetSlots, DownloadConfirmationModal, etc.)
├── data/                        # Single source of truth for products, developer profile, changelog, docs, updates
├── layouts/                     # MainLayout (sticky studio header, mobile drawer, footer)
├── lib/                         # History API router, SEO/JSON-LD sync, and <ReleaseDataProvider>
├── pages/                       # Home, Products, ProductDetail, Downloads, Changelog, Documentation, Updates, About, NotFound
├── types/                       # Shared TypeScript interfaces (src/types/hub.ts)
└── utils/                       # Catalog guard, route parsing, GitHub Release sync engine, and unit tests
docs/
├── ASSET_GUIDE.md               # Guide for connected product assets, GitHub Releases, and studio brand files
├── PROJECT_STATUS.md            # Honest status ledger of engineering vs pending external owner actions
├── GITHUB_VERCEL_HANDOFF.md     # GitHub Sync, Actions workflow secrets, and Vercel Hobby deployment checklist
└── EXECUTION_CHECKPOINT.md      # Full phased execution and QA verification checkpoint
```

---

## Automated GitHub Release & Asset Integration

`CUYARA Core` and `CUYARA Lite` pull official media and release metadata directly from their public repositories:

- **Brand logos, banners, architecture diagram, and screenshots**: Served via `raw.githubusercontent.com/itsmecuya/<repo>/main/...` with aspect-locked containers, lazy loading, and graceful UI fallbacks.
- **Live Release Sync (`src/utils/githubReleases.ts`)**: Queries `/releases/latest` for `CUYARA-Core` and `CUYARA-Lite`, selects `.apk` and `.sha256` assets by file extension and `content_type`, excludes `draft` and `prerelease` tags, validates `https://` URLs, strips raw HTML and decorative emojis from release notes, caches snapshots for 15 minutes, and falls back gracefully on GitHub API rate limits or downtime.
- **Strict Download Guard (`src/utils/catalog.ts`)**: `CUYAX`, `CUYARA Pro`, `Dompet Detective`, `OURSPACE`, and `Other Android Projects` remain locked (`in_development`, `downloadUrl: null`) across every view, route, and sync cycle.

---

## Local Development

Install dependencies cleanly from lockfile:

```bash
npm ci
```

Start the development server on port `3000`:

```bash
npm run dev
```

Run TypeScript type checking (`tsc --noEmit`):

```bash
npm run lint
```

Run unit tests (`node:test` via `tsx`):

```bash
npx --yes tsx --test src/utils/catalog.test.ts src/utils/routes.test.ts src/utils/githubReleases.test.ts
```

Create a production build:

```bash
npm run build
```

---

## Documentation Index

- **[Asset & Release Publishing Guide](docs/ASSET_GUIDE.md)** — Official GitHub raw asset paths, release sync behavior, and studio brand guidelines.
- **[Project Status Ledger](docs/PROJECT_STATUS.md)** — Verified status of engineering, GitHub integration, and pending external owner items.
- **[GitHub & Vercel Handoff](docs/GITHUB_VERCEL_HANDOFF.md)** — GitHub Sync, `release-sync-deploy.yml` secrets setup, and Vercel Hobby deployment steps.
- **[Execution Checkpoint](docs/EXECUTION_CHECKPOINT.md)** — Complete phased execution report and QA results.
