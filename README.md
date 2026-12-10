# ITSME CUYA — Official Developer Hub

Official Developer Hub for **ITSME CUYA**, maintained by **Surya Alfarizky (`@itsme.cuya`)** — a centralized hub for product showcase, Android APK release distribution, centralized changelogs, product documentation, and official announcements.

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Deployment Target**: Vercel Hobby (static SPA with `vercel.json` rewrites)

---

## Project Architecture

```text
src/
├── components/     # Reusable UI modules (BrandMark, ProductAssetSlots, DownloadConfirmationModal, etc.)
├── data/           # Single source of truth for products, developer profile, changelog, docs, updates
├── layouts/        # MainLayout (header navigation, mobile drawer, footer)
├── lib/            # Client-side History API router & per-route SEO metadata synchronization
├── pages/          # Home, Products, ProductDetail, Downloads, Changelog, Documentation, Updates, About
├── types/          # Shared TypeScript interfaces (src/types/hub.ts)
└── utils/          # Pure validation, filtering, search, route parsing, and unit tests
public/
└── assets/
    ├── branding/   # Drop official ITSME CUYA SVG/PNG mark here
    ├── logos/      # Drop official product logos here
    └── screenshots/# Drop official product screenshots here
```

---

## Local Development

Install dependencies:

```bash
npm install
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

## GitHub Setup (Dedicated Repository)

Keep this website in its own repository, separate from all Android application repositories:

```bash
git init -b main
git add .
git commit -m "chore: initialize ITSME CUYA Developer Hub"
git remote add origin https://github.com/<your-username>/itsme-cuya-developer-hub.git
git push -u origin main
```

---

## Vercel Hobby Deployment

This project is pre-configured for **Vercel Hobby** via `vercel.json` (SPA fallback rewrites + security headers).

1. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import your `itsme-cuya-developer-hub` GitHub repository.
3. Confirm build settings (automatically detected from `vercel.json`):
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.
5. Your hub will be published on a default `*.vercel.app` domain. Every subsequent push to `main` automatically triggers a new production deployment.

---

## Content Management Guide

All content is managed from centralized files under `src/data/` without creating new page components.

### 1. Adding or Updating a Product (`src/data/products.ts`)

Add a new `Product` entry to the `products` array:

- `status`: `'released'` or `'in_development'`
- **Important Safety Rule**: Products with `status: 'in_development'` are automatically blocked from the Download Center and never show active APK download buttons.
- Only populate `downloadUrl` and `githubReleaseUrl` with verified `https://` URLs once an official APK release exists.

### 2. Adding Brand & Product Assets (`public/assets/`)

- **Brand Logo**: Place your official mark at `public/assets/branding/itsme-cuya-logo.svg` and set `brandLogoSlot.assetUrl: '/assets/branding/itsme-cuya-logo.svg'` in `src/data/developer.ts`.
- **Product Logo**: Place product icons under `public/assets/logos/<product-slug>.png` and set `logo.assetUrl: '/assets/logos/<product-slug>.png'` in `src/data/products.ts`.
- **Screenshots**: Place screenshots under `public/assets/screenshots/<product-slug>/` and append objects to the product's `screenshots` array.

### 3. Publishing Changelogs (`src/data/changelog.ts`)

Append a `ChangelogEntry` object using the standard sections: `Added`, `Changed`, `Fixed`, `Removed`, `Security`.

### 4. Extending Product Documentation (`src/data/documentation.ts`)

Add section overrides inside `productSpecificDocs` keyed by `productId` (`getting-started`, `installation`, `setup-guide`, `user-guide`, `features`, `faq`, `troubleshooting`, `release-notes`).

### 5. Publishing News & Announcements (`src/data/updates.ts`)

Append an `UpdatePost` object under one of the official categories (`Product Announcements`, `Development Updates`, `New Releases`, `Maintenance Notices`, `Important Information`).

### 6. Updating Developer Profile & Links (`src/data/developer.ts`)

Update `contactEmail` and `socialLinks` URLs in `src/data/developer.ts`.
