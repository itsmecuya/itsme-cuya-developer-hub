# ITSME CUYA Developer Hub — Project Status Ledger

- **Production Target**: `https://itsme-cuya-hub.vercel.app/`
- **GitHub Target**: `itsmecuya/itsme-cuya-developer-hub` (`main`)
- **Overall Acceptance Status**: **PARTIALLY COMPLETE** (Engineering, visual redesign, SEO, download guard, unit tests, and headless browser QA are complete and verified; live deployment polish remains pending owner-supplied brand assets, real APK release URLs, verified social profile URLs, and external GitHub Sync push).

---

## 1. Engineering & UI Modules (Implemented & Verified)

| Area | Status | Notes |
| :--- | :--- | :--- |
| Studio Visual Redesign | **Done & Verified** | Charcoal `#0B0B10`, `#13141C` elevated surfaces, `#8B5CF6` violet accent, editorial typography, hairline layout divisions, asymmetric hero & product showcase. |
| Catalog Truth & Separation | **Done & Verified** | Strictly separates Released (`CUYARA Core`, `CUYARA Lite`) from In Development (`CUYAX`, `CUYARA Pro`, `Dompet Detective`, `OURSPACE`, `Other Android Projects`). |
| Download Guard Security | **Done & Verified** | `resolveDownloadRequest` and `canDownloadProduct` block APK downloads across UI cards, `/downloads/:slug`, `/downloads?product=...`, and `/products/:slug` for unreleased apps; accepts `https://` URLs only. |
| Visitor Copy & Fallbacks | **Done & Verified** | Zero raw filesystem paths (`src/data/`, `public/assets/`, `screenshots/`) or internal placeholder wording visible in public UI across all 18 tested routes. |
| SEO & Structured Data | **Done & Verified** | Per-route `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:url`, `twitter:*`, dynamic JSON-LD (`WebSite`, `ProfilePage`, `CollectionPage`, `SoftwareApplication`), `public/robots.txt`, and `public/sitemap.xml`. |
| Build & Code Splitting | **Done & Verified** | Vite 8 Rolldown vendor chunks (`vendor-react`, `vendor-motion`, `vendor-icons`); clean `npm ci` + `npm run build` in 833ms with 0 warnings and 0 audit vulnerabilities. |
| Automated Unit & Browser QA | **Done & Verified** | 14/14 unit tests pass via `node:test`; 18/18 routes verified in headless Chromium at `1440×900`, `1280×800`, `390×844`, and `360×740` with 0 console/page errors and 0 horizontal overflow. |

---

## 2. Pending External Owner Assets & Actions

| Item | Current State | Owner Action Required |
| :--- | :--- | :--- |
| Official Studio Brand Logo | Editorial `IC` monogram fallback | Add SVG/PNG to `public/assets/branding/` and set `brandLogoSlot.assetUrl` in `src/data/developer.ts`. |
| Official Product Logos | Monogram fallbacks (`CC`, `CL`, etc.) | Add PNG/SVG icons to `public/assets/logos/` and set `logo.assetUrl` in `src/data/products.ts`. |
| Real Product Screenshots | Honest studio waiting panel | Add authentic captures under `public/assets/screenshots/<slug>/` and populate `screenshots[]`. |
| Verified APK Release Links & Metadata | `downloadUrl: null` (`APK Package Pending`) | Populate verified `https://` download/GitHub release URLs, versions, sizes, and SHA-256 hashes when APKs are published. |
| Developer Contact & Social URLs | `@itsme.cuya · Unpublished` | Add verified email and `https://` profile URLs in `src/data/developer.ts` when ready. |
| GitHub Repository Push & Live Redeploy | Workspace updated locally (`.git` managed externally) | Trigger AI Studio **GitHub Sync / Push Changes** targeting `itsmecuya/itsme-cuya-developer-hub` (`main`) and verify live Vercel deploy. |
