# ITSME CUYA Developer Hub — Project Status Ledger

- **Production Target**: `https://itsme-cuya-hub.vercel.app/`
- **GitHub Target**: `itsmecuya/itsme-cuya-developer-hub` (`main`)
- **Overall Acceptance Status**: **CUYAX PATCH PREPARED — LOCAL VERIFICATION REQUIRED**. CUYAX catalog registration, release parser support, regression tests, and CI metadata checks are included in the patch. TypeScript, the complete test suite, production build, GitHub Actions dispatch, and Vercel production verification remain pending.

---

## 1. Engineering & Integration Modules (Implemented & Verified)

| Area | Status | Notes |
| :--- | :--- | :--- |
| Studio Visual Design | **Done & Verified** | Charcoal `#0B0B10`, `#13141C` elevated surfaces, `#8B5CF6` violet accent, editorial typography, hairline divisions, asymmetric split showcase. |
| Official GitHub Assets (`CUYARA Core`, `CUYARA Lite`, and `CUYAX`) | **Partial** | Core/Lite artwork remains integrated; CUYAX currently uses its `CX` monogram because no official logo/screenshots were included in the source archive. |
| Automatic GitHub Release Sync | **Implemented; verification pending** | Live sync from `api.github.com/repos/itsmecuya/CUYARA-Core/releases/latest` (`v1.0.0`, Build `1`, `159.0 MB`) and `CUYARA-Lite/releases/latest` (`v1.1.0`, Build `7`, `159.2 MB`), plus `CUYAX/releases/latest` (`v1.0.0`, Build `35`, `3.4 MB`) with GitHub asset SHA-256 digest, 15-min cache, timeout, and rate-limit fallback. |
| Catalog Truth & Download Guard | **Implemented; verification pending** | `resolveDownloadRequest`, `canDownloadProduct`, and `applyReleaseSnapshotToProduct` keep `CUYARA Pro`, `Dompet Detective`, `OURSPACE`, and `Other Android Projects` locked (`in_development`, non-downloadable); CUYAX is now explicitly `released`. |
| GitHub Actions Release Sync Workflow | **Implemented; verification pending** | Added `.github/workflows/release-sync-deploy.yml` (`repository_dispatch`, `workflow_dispatch`, daily `schedule`) using `secrets.VERCEL_DEPLOY_HOOK_URL` (zero hardcoded secrets). |
| SEO & Structured Data | **Done & Verified** | Dynamic per-route `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:url`, `twitter:*`, live-synced Schema.org JSON-LD (`SoftwareApplication`), `public/robots.txt`, and `public/sitemap.xml`. |
| Automated Unit & Browser QA | **Pending** | The CUYAX patch adds regression coverage. Rerun TypeScript, the complete unit-test suite, production build, and browser verification before push. |

---

## 2. Pending External Owner Assets & Configuration

| Item | Current State | Owner Action Required |
| :--- | :--- | :--- |
| Official **ITSME CUYA** Studio Logo | Intentional `IC` monogram fallback | Add SVG/PNG to `public/assets/branding/` and set `brandLogoSlot.assetUrl` in `src/data/developer.ts` when created. |
| Developer Contact & Social URLs | `@itsme.cuya · Unpublished` | Add verified email and `https://` profile URLs in `src/data/developer.ts` when ready to publish. |
| Hub Repo Secrets (`VERCEL_DEPLOY_HOOK_URL`) | Workflow file ready in `.github/workflows/release-sync-deploy.yml` | Create a Vercel Deploy Hook in Vercel Dashboard and add it as `VERCEL_DEPLOY_HOOK_URL` in GitHub Repository Secrets. |
| Cross-Repo Release Dispatch (Optional) | Hub listens for `product-release-published` | CUYAX already contains `.github/workflows/notify-developer-hub.yml`; confirm its `DEVELOPER_HUB_DISPATCH_TOKEN` secret. Core/Lite can be wired similarly later using `templates/github-workflows/notify-developer-hub.yml` sending `repository_dispatch` (`product-release-published`) to `itsmecuya/itsme-cuya-developer-hub` using a `DEVELOPER_HUB_DISPATCH_TOKEN` secret. |
| GitHub Repository Push & Vercel Deploy | Workspace ready locally (`.git` managed externally) | Use the local Git checkout to commit and push the verified patch to `itsmecuya/itsme-cuya-developer-hub` (`main`) and verify `https://itsme-cuya-hub.vercel.app/`. |
