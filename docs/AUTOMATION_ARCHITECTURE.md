# ITSME CUYA Developer Hub — Automation Architecture

> Canonical technical architecture for the automated multi-product synchronization and software distribution platform (`itsmecuya/itsme-cuya-developer-hub`).

## 1. High-Level Architecture

The Developer Hub uses a **GitHub-native, build-time + scheduled reconciliation synchronization pipeline** that collects product manifests, assets, documentation, changelogs, and release artifacts directly from upstream product repositories under the `itsmecuya` owner and compiles them into typed generated modules consumed by the React + Vite frontend.

```text
Upstream Product Repos (itsmecuya/CUYAX, CUYARA-Core, CUYARA-Lite, future apps)
  │
  ├── Event Push / Release Published
  │     └── .github/workflows/notify-developer-hub.yml
  │           └── POST /repos/itsmecuya/itsme-cuya-developer-hub/dispatches
  │                 (product-release-published | product-content-updated)
  │
  ▼
Hub Workflow (.github/workflows/release-sync-deploy.yml)
  ├── Triggers: repository_dispatch | workflow_dispatch | schedule (0 */6 * * *)
  ├── Allowlist check against registry/products.json (owner=itsmecuya, syncEnabled=true)
  └── npx tsx scripts/sync-hub.ts
        ├── repoManifestDiscovery.ts   -> Fetch developer-hub/product.json or fallback paths
        ├── manifestValidator.ts       -> Schema + security + URL + owner validation
        ├── assetImporter.ts           -> Download, sanitize SVG / verify magic bytes -> public/assets/products/<id>/
        ├── docsImporter.ts            -> Fetch & sanitize Markdown docs + tables + commit SHA
        ├── changelogImporter.ts       -> Parse Keep-a-Changelog + GitHub Releases, dedupe & sort
        ├── releaseSyncEngine.ts       -> Latest stable release, APK/SHA256SUMS, anti-downgrade guard
        └── catalogGenerator.ts        -> Merge baseline + previous + synced ->
              ├── src/generated/productCatalog.ts
              ├── src/generated/syncStatus.json
              └── public/sitemap.xml
  │
  ▼
CI Verification & Deployment
  ├── npm run lint (tsc --noEmit)
  ├── npm run validate:catalog (offline registry, example, catalog & asset verification)
  ├── npx tsx --test src/utils/*.test.ts src/sync/*.test.ts
  ├── npm run build (vite build)
  ├── git commit & push (src/generated/, public/assets/products/, public/sitemap.xml) [skip ci]
  └── POST secrets.VERCEL_DEPLOY_HOOK_URL -> Production redeploy on https://itsme-cuya-hub.vercel.app/
```

## 2. Core Modules & Responsibilities

| Layer | File(s) | Responsibility |
| --- | --- | --- |
| **Registry & Schema** | `registry/products.json`, `schemas/product-manifest.schema.json`, `examples/product.manifest.example.json` | Canonical product registration, allowed owner list (`itsmecuya`), expected package names, signing cert SHA-256 constraints, and JSON Schema v1. |
| **Types & Validation** | `src/types/manifest.ts`, `src/types/hub.ts`, `src/utils/manifestValidator.ts` | Supports canonical v1 manifests and legacy `cuyax.product.json` normalization; enforces HTTPS-only public URLs, path-traversal prevention, SSRF private-IP blocking, `in_development` download blocking, and `itsmecuya` owner rules. |
| **GitHub API Client** | `src/sync/githubClient.ts` | Authenticated (`GITHUB_TOKEN`) or public fetch with ETag/branch SHA resolution (`resolveBranchHeadSha`), rate-limit reporting, and clean error isolation. |
| **Sanitizers & Importers** | `src/sync/markdownSanitizer.ts`, `assetImporter.ts`, `docsImporter.ts`, `changelogImporter.ts` | Strips dangerous HTML (`<script>`, `<iframe>`, `on*=` attributes, `javascript:` URIs), validates binary magic bytes (PNG/JPEG/WebP), imports SVG logos/banners cleanly, and parses Markdown headings/tables/callouts. |
| **Release Engine** | `src/sync/releaseSyncEngine.ts`, `src/utils/githubReleases.ts` | Resolves stable releases (excluding draft/prerelease), parses `Build N` / `Version Code N`, matches `SHA256SUMS` digests, strips inline formatting HTML tags like `<sub>`, and enforces anti-downgrade protection. |
| **Catalog Generator** | `src/sync/catalogGenerator.ts`, `scripts/sync-hub.ts` | Produces deterministic sorted `generatedProducts`, `generatedDocumentationByProduct`, `generatedChangelogEntries`, `generatedUpdatePosts`, `syncStatus.json`, and `public/sitemap.xml`. |
| **Frontend Runtime** | `src/data/products.ts`, `documentation.ts`, `changelog.ts`, `updates.ts`, `src/pages/*`, `src/lib/router.tsx` | Consumes generated data synchronously with zero runtime dependency on external APIs for catalog structure, while preserving live GitHub Release enrichment in `ReleasesProvider` (`src/lib/releases.tsx`) and full SEO / JSON-LD metadata. |

## 3. Data Precedence & Fault Tolerance

1. **Canonical Manifest (`remote-manifest`)**: Upstream repo provides `developer-hub/product.json` (or `registryEntry.manifestPath`, e.g., `developer-hub/cuyax.product.json` for `itsmecuya/CUYAX`).
2. **Repo-Derived Fallback (`repo-derived`)**: If a registered public repository has not yet migrated to `developer-hub/product.json` (e.g., `CUYARA-Core`, `CUYARA-Lite`), the engine derives metadata from baseline + upstream repo assets, `README.md`, `docs/`, `CHANGELOG.md`, and live GitHub Releases, marking `migrationStatus: "pending-manifest"`.
3. **Private / Local Tracks (`baseline-manual` / `skipped-private`)**: Products with `repository: null` (`cuyara-pro`, `dompet-detective`, `ourspace`, `other-android-projects`) remain safely in baseline state with `migrationStatus: "pending-repository"`.
4. **Fault & Rate-Limit Isolation**: If a single upstream repo fails validation or hits GitHub API rate limits, `catalogGenerator.ts` isolates the failure to that product, preserves the last known good `previousProducts` state (including local asset files in `public/assets/products/<id>/`), records errors in `syncStatus.json`, and never blanks out healthy products.

## 4. Local Asset Storage & Hygiene

Imported visual assets (logos, banners, architecture diagrams, screenshots) are stored locally under `public/assets/products/<productId>/` with a `.sync-assets.json` manifest cache mapping source URLs to local filenames and SHA-256 hashes.
- Consecutive sync runs retain verified local `/assets/products/...` files on disk and only prune orphaned files no longer referenced by the product.
- `npm run validate:catalog` (`--offline-validate`) checks that every `/assets/...` path referenced in `src/generated/productCatalog.ts` exists on disk under `public/`.
