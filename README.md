# ITSME CUYA — Official Developer Hub

Official Developer Hub for **ITSME CUYA**, maintained by **Surya Alfarizky (`@itsme.cuya`)** — a centralized hub for product showcase, Android APK release distribution, centralized changelogs, product documentation, and official announcements.

- **Production Domain**: `https://itsme-cuya-hub.vercel.app/`
- **Target Repository**: `itsmecuya/itsme-cuya-developer-hub` (`main`)

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8 (with vendor chunk splitting via Rolldown)
- **Styling**: Tailwind CSS v4
- **Icons & Motion**: Lucide React + Motion
- **Deployment Target**: Vercel Hobby (`vercel.json` SPA rewrites + security headers)

---

## Project Architecture

```text
public/
├── robots.txt          # Crawler directives + sitemap declaration
├── sitemap.xml         # Canonical route index for itsme-cuya-hub.vercel.app
└── assets/
    ├── branding/       # Official ITSME CUYA SVG/PNG mark
    ├── icons/          # Studio and system UI icons
    ├── illustrations/  # Optional product diagrams
    ├── logos/          # Official product logos
    └── screenshots/    # Official product screenshots (cuyara-core/, cuyara-lite/, ...)
src/
├── components/         # Reusable UI modules (BrandMark, ProductAssetSlots, DownloadConfirmationModal, etc.)
├── data/               # Single source of truth for products, developer profile, changelog, docs, updates
├── layouts/            # MainLayout (sticky studio header, mobile drawer, footer)
├── lib/                # History API router + per-route canonical, OpenGraph, and JSON-LD synchronization
├── pages/              # Home, Products, ProductDetail, Downloads, Changelog, Documentation, Updates, About, NotFound
├── types/              # Shared TypeScript interfaces (src/types/hub.ts)
└── utils/              # Pure validation, download guard, search, route parsing, and unit tests
docs/
├── ASSET_GUIDE.md             # Guide for publishing real logos, screenshots, APKs, and links
├── PROJECT_STATUS.md          # Honest status ledger of engineering vs pending external assets
├── GITHUB_VERCEL_HANDOFF.md   # GitHub Sync and Vercel Hobby deployment checklist
└── EXECUTION_CHECKPOINT.md    # Full phased execution and verification checkpoint
```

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
npx --yes tsx --test src/utils/catalog.test.ts src/utils/routes.test.ts
```

Create a production build:

```bash
npm run build
```

Preview the production bundle locally:

```bash
npm run preview
```

---

## Safety & Download Guard

All catalog entries live in `src/data/products.ts` and are validated by `src/utils/catalog.ts`:

- **Released Products**: `CUYARA Core`, `CUYARA Lite`
- **In-Development Products**: `CUYAX`, `CUYARA Pro`, `Dompet Detective`, `OURSPACE`, `Other Android Projects`
- **Strict Download Guard**: `resolveDownloadRequest` and `canDownloadProduct` enforce that `in_development` products can never unlock APK downloads via UI cards, direct `/downloads/:slug` URLs, or query strings (`/downloads?product=...`). Only `released` products with valid `https://` release URLs unlock the download confirmation modal.

---

## Documentation Index

- **[Asset & Release Publishing Guide](docs/ASSET_GUIDE.md)** — How to add real logos, screenshots, APK URLs, SHA-256 checksums, and social profile URLs.
- **[Project Status Ledger](docs/PROJECT_STATUS.md)** — Verified status of all engineering modules and pending external assets.
- **[GitHub & Vercel Handoff](docs/GITHUB_VERCEL_HANDOFF.md)** — Dedicated repository setup and Vercel Hobby deployment steps.
- **[Execution Checkpoint](docs/EXECUTION_CHECKPOINT.md)** — Complete phased execution report and QA results.
