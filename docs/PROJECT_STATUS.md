# ITSME CUYA Developer Hub — Project Status Ledger

- **Production Target**: `https://itsme-cuya-hub.vercel.app/`
- **GitHub Target**: `itsmecuya/itsme-cuya-developer-hub` (`main`)
- **Overall Acceptance Status**: **READY FOR SYNC & DEPLOY** (Engineering, GitHub Release & Asset Integration for `CUYARA Core` and `CUYARA Lite`, CI workflow, unit tests, and live browser QA are complete and verified; external GitHub Sync push, GitHub Secrets for auto-redeploy, and optional studio-level logo/social URLs remain external owner items).

---

## 1. Engineering & Integration Modules (Implemented & Verified)

| Area | Status | Notes |
| :--- | :--- | :--- |
| Studio Visual Design | **Done & Verified** | Charcoal `#0B0B10`, `#13141C` elevated surfaces, `#8B5CF6` violet accent, editorial typography, hairline divisions, asymmetric split showcase. |
| Official GitHub Assets (`CUYARA Core` & `CUYARA Lite`) | **Done & Verified** | Integrated official logos, hero banners, Core architecture diagram, and 15 real Android/desktop screenshots (`10` Core, `5` Lite) via `raw.githubusercontent.com`. |
| Automatic GitHub Release Sync | **Done & Verified** | Live sync from `api.github.com/repos/itsmecuya/CUYARA-Core/releases/latest` (`v1.0.0`, Build `1`, `159.0 MB`) and `CUYARA-Lite/releases/latest` (`v1.1.0`, Build `7`, `159.2 MB`) with `.sha256` checksums, 15-min cache, timeout, and rate-limit fallback. |
| Catalog Truth & Download Guard | **Done & Verified** | `resolveDownloadRequest`, `canDownloadProduct`, and `applyReleaseSnapshotToProduct` keep `CUYAX`, `CUYARA Pro`, `Dompet Detective`, `OURSPACE`, and `Other Android Projects` locked (`in_development`, non-downloadable). |
| GitHub Actions Release Sync Workflow | **Done & Verified** | Added `.github/workflows/release-sync-deploy.yml` (`repository_dispatch`, `workflow_dispatch`, daily `schedule`) using `secrets.VERCEL_DEPLOY_HOOK_URL` (zero hardcoded secrets). |
| SEO & Structured Data | **Done & Verified** | Dynamic per-route `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:url`, `twitter:*`, live-synced Schema.org JSON-LD (`SoftwareApplication`), `public/robots.txt`, and `public/sitemap.xml`. |
| Automated Unit & Browser QA | **Done & Verified** | `22/22` unit tests pass (`catalog.test.ts`, `routes.test.ts`, `githubReleases.test.ts`); `tsc --noEmit` & `vite build` clean; headless Chromium verified across desktop (`1440×900`) and mobile (`390×844`) with 0 broken images and 0 console errors. |

---

## 2. Pending External Owner Assets & Configuration

| Item | Current State | Owner Action Required |
| :--- | :--- | :--- |
| Official **ITSME CUYA** Studio Logo | Intentional `IC` monogram fallback | Add SVG/PNG to `public/assets/branding/` and set `brandLogoSlot.assetUrl` in `src/data/developer.ts` when created. |
| Developer Contact & Social URLs | `@itsme.cuya · Unpublished` | Add verified email and `https://` profile URLs in `src/data/developer.ts` when ready to publish. |
| Hub Repo Secrets (`VERCEL_DEPLOY_HOOK_URL`) | Workflow file ready in `.github/workflows/release-sync-deploy.yml` | Create a Vercel Deploy Hook in Vercel Dashboard and add it as `VERCEL_DEPLOY_HOOK_URL` in GitHub Repository Secrets. |
| Cross-Repo Release Dispatch (Optional) | Hub listens for `product-release-published` | In `CUYARA-Core` / `CUYARA-Lite`, add a release-published workflow from `templates/github-workflows/notify-developer-hub.yml` sending `repository_dispatch` (`product-release-published`) to `itsmecuya/itsme-cuya-developer-hub` using a `DEVELOPER_HUB_DISPATCH_TOKEN` secret. |
| GitHub Repository Push & Vercel Deploy | Workspace ready locally (`.git` managed externally) | Trigger AI Studio **GitHub Sync / Push Changes** targeting `itsmecuya/itsme-cuya-developer-hub` (`main`) and verify `https://itsme-cuya-hub.vercel.app/`. |
