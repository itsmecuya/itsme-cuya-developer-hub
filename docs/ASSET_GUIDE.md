# Asset & Release Publishing Guide — ITSME CUYA Developer Hub

This guide documents how official product assets and release metadata are integrated from the `CUYARA-Core` and `CUYARA-Lite` GitHub repositories, alongside how to supply studio-level assets (`ITSME CUYA` brand mark and social links).

> **Anti-Fabrication Rule**: Never populate placeholder URLs, simulated screenshots, unverified checksums, or future release dates. Leave unready studio/in-development fields as `null` or `[]`.

---

## 1. Connected GitHub Raw Assets (Released Products)

Released products reference verified official assets from their respective GitHub repositories (`main` branch via `raw.githubusercontent.com`) inside `src/data/products.ts`:

### CUYARA Core (`itsmecuya/CUYARA-Core`)
- **Logo** (`variant: 'wide'`): `https://raw.githubusercontent.com/itsmecuya/CUYARA-Core/main/assets/brand/cuyara-core-logo.svg`
- **Hero Banner**: `https://raw.githubusercontent.com/itsmecuya/CUYARA-Core/main/assets/banners/cuyara-core-hero.svg`
- **Architecture Diagram**: `https://raw.githubusercontent.com/itsmecuya/CUYARA-Core/main/assets/banners/cuyara-core-architecture.svg`
- **Screenshots** (`10` authentic captures):
  - `assets/screenshots/mobile-dashboard.png` (`9:16` portrait — featured inside studio Android device showcase)
  - `assets/screenshots/dashboard-overview.png` (`16:10`)
  - `assets/screenshots/automation-studio.png` (`16:10`)
  - `assets/screenshots/pairing-session.png` (`16:10`)
  - `assets/screenshots/business-center.png` (`16:10`)
  - `assets/screenshots/business-inventory.png` (`16:10`)
  - `assets/screenshots/business-pos.png` (`16:10`)
  - `assets/screenshots/business-printer.png` (`16:10`)
  - `assets/screenshots/bot-features.png` (`16:10`)
  - `assets/screenshots/system-settings.png` (`16:10`)

### CUYARA Lite (`itsmecuya/CUYARA-Lite`)
- **Logo** (`variant: 'square'`): `https://raw.githubusercontent.com/itsmecuya/CUYARA-Lite/main/assets/icons/cuyara-lite-logo.jpg`
- **Banner**: `https://raw.githubusercontent.com/itsmecuya/CUYARA-Lite/main/assets/banner/cuyara-lite-banner.jpg`
- **Screenshots** (`5` authentic captures):
  - `assets/screenshots/dashboard.png` (`16:10`)
  - `assets/screenshots/connection.png` (`16:10`)
  - `assets/screenshots/features.png` (`16:10`)
  - `assets/screenshots/multibot.png` (`16:10`)
  - `assets/screenshots/tools.png` (`3:2`)

---

## 2. Automatic GitHub Release Sync (`src/utils/githubReleases.ts`)

Both released products bind their `githubRepo` (`itsmecuya/CUYARA-Core` and `itsmecuya/CUYARA-Lite`) to `<ReleaseDataProvider>` (`src/lib/releases.tsx`):

1. **Endpoints Queried**:
   - `https://api.github.com/repos/itsmecuya/CUYARA-Core/releases/latest`
   - `https://api.github.com/repos/itsmecuya/CUYARA-Lite/releases/latest`
2. **Safety & Asset Selection Rules**:
   - Excludes `draft: true` and `prerelease: true` payloads unconditionally.
   - Selects `.apk` binaries strictly by `.apk` suffix and `application/vnd.android.package-archive` / `application/octet-stream` content type (never by asset array index).
   - Selects matching `.sha256` checksum files alongside the normalized `sha256:` digest.
   - Validates `https://` protocol via `isValidHttpsUrl` on both release page and download URLs.
   - Parses both Markdown (`CUYARA-Core`) and HTML (`CUYARA-Lite`) release notes into clean text without raw HTML injection or emojis.
   - **Never unlocks `in_development` projects** (`CUYAX`, `CUYARA Pro`, `Dompet Detective`, `OURSPACE`, `Other Android Projects`).
3. **Caching & Fallback**:
   - Caches verified release snapshots in `localStorage` (`itsme-cuya-github-releases-v2`) with a **15-minute TTL** and a `6000ms` request timeout.
   - If GitHub API rate-limits (`403`/`429`) or times out, the hub retains the cached snapshot or verified baseline data in `src/data/products.ts` and `src/data/changelog.ts` without UI crashes or flickering.

---

## 3. Studio Brand Mark & Developer Links (`src/data/developer.ts`)

The **ITSME CUYA** studio brand uses its `IC` monogram fallback intentionally until a studio logo is supplied:

- **Studio Logo**: Place `itsme-cuya-logo.svg` (or PNG) in `public/assets/branding/` and set `brandLogoSlot.assetUrl` in `src/data/developer.ts`. Do not reuse `CUYARA Core` or `CUYARA Lite` icons for the studio mark.
- **Social Links & Contact**: Update `contactEmail` and `socialLinks[].url` in `src/data/developer.ts` with verified `https://` URLs when ready.

---

## 4. Verification After Content Updates

```bash
npm run lint
npx --yes tsx --test src/utils/catalog.test.ts src/utils/routes.test.ts src/utils/githubReleases.test.ts
npm run build
```
