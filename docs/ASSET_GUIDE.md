# Asset & Release Publishing Guide — ITSME CUYA Developer Hub

This guide documents how to replace clean editorial fallbacks with official brand logos, app icons, screenshots, APK distribution URLs, and verified social links without modifying page components or layouts.

> **Anti-Fabrication Rule**: Never populate placeholder URLs, simulated screenshots, unverified checksums, or future release dates. Leave unready fields as `null` or `[]` so visitor pages present honest studio fallback states.

---

## 1. Studio & Product Asset Directories (`public/assets/`)

All static files inside `public/` are served from the root path (`/assets/...`) in both local dev and Vercel production builds:

| Asset Type | Target Directory | Recommended Naming | Data Config File |
| :--- | :--- | :--- | :--- |
| Studio Brand Mark | `public/assets/branding/` | `itsme-cuya-logo.svg` | `src/data/developer.ts` (`brandLogoSlot.assetUrl`) |
| App Logos | `public/assets/logos/` | `<product-slug>.png` or `.svg` | `src/data/products.ts` (`logo.assetUrl`) |
| Product Icons | `public/assets/icons/` | `<icon-name>.svg` | Referenced as needed in `src/data/` |
| Core Screenshots | `public/assets/screenshots/cuyara-core/` | `01-home.png`, `02-detail.png` | `src/data/products.ts` (`screenshots[]`) |
| Lite Screenshots | `public/assets/screenshots/cuyara-lite/` | `01-home.png`, `02-detail.png` | `src/data/products.ts` (`screenshots[]`) |
| Illustrations | `public/assets/illustrations/` | `<topic>.svg` or `.webp` | Optional visual assets |

### Screenshot Entry Format (`src/data/products.ts`)

```ts
screenshots: [
  {
    src: '/assets/screenshots/cuyara-core/01-overview.png',
    alt: 'CUYARA Core main Android dashboard view',
    caption: 'Primary dashboard overview',
  },
],
```

Use high-DPI PNG or WebP captures taken directly from an Android device or emulator running the real app.

---

## 2. Publishing an Official APK Release (`src/data/products.ts`)

Only update release distribution fields once a signed APK binary and release tag are live:

1. Verify `status` is `'released'`. (Never set `downloadUrl` or `githubReleaseUrl` on `in_development` projects — catalog validation and UI guards strictly reject unreleased downloads.)
2. Set real binary metadata:
   - `version`: Semantic version string (e.g. `'1.0.0'`)
   - `versionCode`: Numeric Android build code (e.g. `1`)
   - `apkSize`: Verified file size string (e.g. `'8.4 MB'`)
   - `architecture`: ABI support (e.g. `'arm64-v8a, armeabi-v7a'`)
   - `minAndroidVersion`: Minimum OS target (e.g. `'Android 8.0 (API 26)'`)
   - `packageName`: Android application ID
   - `sha256Checksum`: Verified SHA-256 hash of the signed APK
   - `updatedAt` / `releaseDate`: ISO date (`'YYYY-MM-DD'`)
   - `releaseNotes`: Concise summary of the release
3. Set verified HTTPS URLs:
   - `downloadUrl`: Direct `https://` APK artifact URL (HTTP, relative paths, and `javascript:` URLs are rejected automatically by `isValidHttpsUrl`).
   - `githubReleaseUrl`: Direct `https://github.com/.../releases/tag/...` URL.
4. Append the matching version entry to `versionHistory` on the product and in `src/data/changelog.ts`.

---

## 3. Publishing Developer Social & Contact Links (`src/data/developer.ts`)

Update `contactEmail` and `socialLinks[].url` inside `src/data/developer.ts` only when each channel URL is verified and public:

- Leave `url: null` for unpublished profiles (`AboutPage` and `MainLayout` render `@itsme.cuya · Unpublished` cleanly without broken links).
- Only use `https://` URLs for external social profiles.

---

## 4. Verification After Content Updates

Run the automated checks after adding assets or updating `src/data/*`:

```bash
npm run lint
npx --yes tsx --test src/utils/catalog.test.ts src/utils/routes.test.ts
npm run build
```
