# CUYAX Release Synchronization — Implementation Checkpoint

## Source of Truth

- Product repository: `itsmecuya/CUYAX`
- Developer Hub repository: `itsmecuya/itsme-cuya-developer-hub`, branch `main`
- Hub production: `https://itsme-cuya-hub.vercel.app/`
- Release: `v1.0.0`, published `2026-12-11`
- Package ID: `com.cuyax.app`
- Version code: `35`
- Minimum Android: `7.0+ (API 24)`
- APK: `CUYAX-v1.0.0.apk` (`3,595,337` bytes; displayed as `3.4 MB`)
- APK SHA-256: `853e6b702e72557e73872f29c332bbef14c467cf7f6d8caf46771902b440c087`
- Pinned signing-certificate SHA-256 from `latest.json`: `3DA5A6ED49D76FB251CE45871458202FC7A8C468A8735F260FF2C749B7597856`
- Feed: `https://raw.githubusercontent.com/itsmecuya/CUYAX/main/latest.json`
- Release: `https://github.com/itsmecuya/CUYAX/releases/tag/v1.0.0`

## Root Cause

The catalog entry in `src/data/products.ts` still classified CUYAX as `in_development` and set `githubRepo: null`. The release engine intentionally syncs only products whose status is `released` and whose `githubRepo` is set. Therefore, CUYAX was excluded even though the GitHub Release and `latest.json` existed.

## Implementation in This Patch

1. Register CUYAX as an explicitly released product with its verified package, baseline version, APK URL, SHA-256, Android minimum, and GitHub repository.
2. Keep the generic rule that `applyReleaseSnapshotToProduct` never promotes an in-development product. Other in-development products remain protected.
3. Parse `versionCode` from explicit `Build N` / `Version Code N` release metadata when the APK filename does not encode the code. This supports the official `CUYAX-v1.0.0.apk` naming pattern.
4. Add CUYAX to release-sync test coverage and update catalog counts.
5. Extend `.github/workflows/release-sync-deploy.yml` to check the CUYAX stable release and compare `latest.json` with the GitHub Release APK asset, including package ID, tag/version, APK URL, APK SHA-256, and the pinned signing-certificate fingerprint.
6. Preserve the existing client-side release synchronization design: the Hub fetches GitHub Releases when the release provider initializes, caches snapshots for 15 minutes, and falls back to cache/baseline on rate limits or transient failures. The repository-dispatch workflow triggers validation and Vercel redeployment; it does not write generated product data into the repository.

## Security / Verification Boundary

- The workflow checks that the public `latest.json` metadata matches the latest GitHub Release and the pinned certificate fingerprint.
- This metadata comparison does **not** cryptographically inspect the APK signature itself. CUYAX's own update mechanism remains responsible for APK signing-certificate pinning at installation/update time.
- The Hub release parser trusts the GitHub Release asset digest when provided and validates the APK asset URL and release stability. It does not extract the Android package ID from the APK binary.
- Do not describe this CI metadata check as a cryptographic APK-signature verification.

## Required Local Verification Before Push

Run from the repository root:

```powershell
npm run lint
npx --yes tsx --test src/utils/catalog.test.ts src/utils/routes.test.ts src/utils/githubReleases.test.ts src/utils/phase2Upgrade.test.ts src/utils/ultimateUpgrade.test.ts
npm run build
git status --short
git diff --check
```

Only commit and push if all checks pass. After push, verify the CUYAX dispatch workflow, Hub release-sync workflow, Vercel deployment, and production routes `/products/cuyax`, `/downloads/cuyax`, and `/changelog`.
