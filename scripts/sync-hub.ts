import fs from 'node:fs/promises';
import path from 'node:path';
import {
  baselineChangelogEntries,
  baselineDocumentationByProduct,
  baselineProducts,
  baselineUpdatePosts,
} from '../src/data/baselineCatalog';
import { runCatalogSync, type SyncExecutionMode } from '../src/sync/catalogGenerator';
import type { ChangelogEntry, Product, ProductDocumentation } from '../src/types/hub';
import type { ProductRegistryConfig } from '../src/types/manifest';

import {
  parseIsoTimestampMs,
  sortCatalogProducts,
  validateProductCatalog,
} from '../src/utils/catalog';
import {
  validateAndNormalizeManifest,
  validateRegisteredRepository,
} from '../src/utils/manifestValidator';

function parseCliArgs(argv: string[]): {
  mode: SyncExecutionMode;
  repo: string | null;
  commit: string | null;
  eventType: string;
  dryRun: boolean;
  failOnError: boolean;
  offlineValidate: boolean;
} {
  let mode: SyncExecutionMode = 'full';
  let repo: string | null = null;
  let commit: string | null = null;
  let eventType = 'manual';
  let dryRun = false;
  let failOnError = false;
  let offlineValidate = false;

  for (const arg of argv) {
    if (arg.startsWith('--mode=')) {
      const val = arg.slice('--mode='.length).trim();
      if (val === 'content' || val === 'release' || val === 'reconcile' || val === 'full') {
        mode = val;
      }
    } else if (arg.startsWith('--repo=')) {
      repo = arg.slice('--repo='.length).trim() || null;
    } else if (arg.startsWith('--commit=')) {
      commit = arg.slice('--commit='.length).trim() || null;
    } else if (arg.startsWith('--event=')) {
      eventType = arg.slice('--event='.length).trim() || 'manual';
    } else if (arg === '--dry-run') {
      dryRun = true;
    } else if (arg === '--fail-on-error') {
      failOnError = true;
    } else if (arg === '--offline-validate') {
      offlineValidate = true;
    }
  }

  return { mode, repo, commit, eventType, dryRun, failOnError, offlineValidate };
}

async function loadPreviousGeneratedState(rootDir: string): Promise<{
  products?: Product[];
  docs?: ProductDocumentation[];
  changelog?: ChangelogEntry[];
}> {
  const generatedCatalogPath = path.resolve(rootDir, 'src', 'generated', 'productCatalog.ts');
  try {
    await fs.access(generatedCatalogPath);
    const mod = (await import('../src/generated/productCatalog')) as {
      generatedProducts?: Product[];
      generatedDocumentationByProduct?: ProductDocumentation[];
      generatedChangelogEntries?: ChangelogEntry[];
    };
    return {
      products: Array.isArray(mod.generatedProducts) ? mod.generatedProducts : undefined,
      docs: Array.isArray(mod.generatedDocumentationByProduct)
        ? mod.generatedDocumentationByProduct
        : undefined,
      changelog: Array.isArray(mod.generatedChangelogEntries)
        ? mod.generatedChangelogEntries
        : undefined,
    };
  } catch {
    return {};
  }
}

async function appendGitHubStepSummary(markdown: string): Promise<void> {
  const summaryPath = process.env.GITHUB_STEP_SUMMARY;
  if (!summaryPath) return;
  try {
    await fs.appendFile(summaryPath, markdown + '\n', 'utf8');
  } catch {
    // Ignore step summary errors
  }
}

async function runOfflineValidation(rootDir: string, registry: ProductRegistryConfig): Promise<void> {
  const errors: string[] = [];

  for (const entry of registry.products) {
    if (entry.repository) {
      const check = validateRegisteredRepository(entry.repository, registry);
      if (!check.allowed) {
        errors.push(`Registry entry "${entry.productId}": ${check.reason}`);
      }
    }
  }

  const examplePath = path.resolve(rootDir, 'examples', 'product.manifest.example.json');
  const exampleRaw = JSON.parse(await fs.readFile(examplePath, 'utf8'));
  const exampleCheck = validateAndNormalizeManifest(exampleRaw);
  if (!exampleCheck.valid) {
    errors.push(...exampleCheck.errors.map((e) => `Example manifest: ${e}`));
  }

  const prev = await loadPreviousGeneratedState(rootDir);
  if (!prev.products || prev.products.length === 0) {
    errors.push('Generated catalog src/generated/productCatalog.ts is missing or empty.');
  } else {
    errors.push(...validateProductCatalog(prev.products));

    const generatedById = new Map(prev.products.map((p) => [p.id, p]));
    for (const entry of registry.products) {
      if (!generatedById.has(entry.productId)) {
        errors.push(
          `Registry product "${entry.productId}" is missing from src/generated/productCatalog.ts.`
        );
      }
    }

    const expectedOrder = sortCatalogProducts(prev.products).map((p) => p.id);
    const actualOrder = prev.products.map((p) => p.id);
    if (expectedOrder.join(',') !== actualOrder.join(',')) {
      errors.push(
        `Generated catalog product order [${actualOrder.join(', ')}] differs from canonical order [${expectedOrder.join(', ')}]. Run "npm run sync".`
      );
    }

    for (const product of prev.products) {
      if (product.releasePublishedAt && parseIsoTimestampMs(product.releasePublishedAt) === null) {
        errors.push(
          `Product "${product.id}" has invalid releasePublishedAt timestamp "${product.releasePublishedAt}".`
        );
      }
      if (product.releaseDate && parseIsoTimestampMs(product.releaseDate) === null) {
        errors.push(
          `Product "${product.id}" has invalid releaseDate "${product.releaseDate}".`
        );
      }

      const localPaths = [
        product.logo.assetUrl,
        product.banner?.src,
        product.architectureDiagram?.src,
        ...product.screenshots.map((s) => s.src),
      ].filter((p): p is string => Boolean(p && p.startsWith('/assets/')));

      for (const rel of localPaths) {
        const diskPath = path.resolve(rootDir, 'public', rel.slice(1));
        try {
          await fs.access(diskPath);
        } catch {
          errors.push(`Product "${product.id}" references missing local asset "${rel}".`);
        }
      }
    }
  }

  if (errors.length > 0) {
    console.error('[validate:catalog] FAILED:', errors);
    process.exitCode = 1;
    return;
  }

  console.log(
    `[validate:catalog] OK — ${registry.products.length} registry entries, example manifest, and ${prev.products?.length ?? 0} generated products + local assets verified.`
  );
}

async function main(): Promise<void> {
  const rootDir = process.cwd();
  const args = parseCliArgs(process.argv.slice(2));

  const registryPath = path.resolve(rootDir, 'registry', 'products.json');
  const registryRaw = await fs.readFile(registryPath, 'utf8');
  const registry = JSON.parse(registryRaw) as ProductRegistryConfig;

  if (args.offlineValidate) {
    await runOfflineValidation(rootDir, registry);
    return;
  }

  const prev = await loadPreviousGeneratedState(rootDir);

  const result = await runCatalogSync({
    rootDir,
    registry,
    baselineProducts,
    baselineDocs: baselineDocumentationByProduct,
    baselineChangelog: baselineChangelogEntries,
    baselineUpdates: baselineUpdatePosts,
    previousProducts: prev.products,
    previousDocs: prev.docs,
    previousChangelog: prev.changelog,
    mode: args.mode,
    targetRepo: args.repo,
    commitSha: args.commit,
    eventType: args.eventType,
    dryRun: args.dryRun,
    githubToken: process.env.GITHUB_TOKEN ?? null,
  });

  const { syncStatus } = result;
  console.log(
    `[sync-hub] mode=${args.mode} dryRun=${args.dryRun} status=${syncStatus.overallStatus} ` +
      `products=${syncStatus.totals.totalProducts} synced=${syncStatus.totals.syncedProducts} ` +
      `assets=${syncStatus.totals.importedAssets} docs=${syncStatus.totals.importedDocs}`
  );

  for (const rec of syncStatus.products) {
    console.log(
      `  - ${rec.productId}: outcome=${rec.syncOutcome} migration=${rec.migrationStatus} ` +
        `version=${rec.releaseVersion ?? 'n/a'} assets=${rec.importedAssetsCount} docs=${rec.importedDocsCount}`
    );
    for (const warn of rec.validationWarnings) {
      console.warn(`    [warn] ${warn}`);
    }
    for (const err of rec.validationErrors) {
      console.error(`    [error] ${err}`);
    }
  }

  if (result.changedFiles.length > 0) {
    console.log(`[sync-hub] updated files: ${result.changedFiles.join(', ')}`);
  } else {
    console.log('[sync-hub] no generated file changes required.');
  }

  const summaryLines = [
    '## ITSME CUYA Developer Hub Sync Summary',
    `- **Mode**: \`${args.mode}\` (dryRun: \`${args.dryRun}\`)`,
    `- **Status**: \`${syncStatus.overallStatus}\``,
    `- **Target Repo**: \`${args.repo ?? 'all'}\``,
    `- **Totals**: ${syncStatus.totals.totalProducts} products | ${syncStatus.totals.syncedProducts} manifest-synced | ${syncStatus.totals.importedAssets} assets | ${syncStatus.totals.importedDocs} docs`,
    '',
    '| Product | Outcome | Migration | Release | Assets | Docs |',
    '| --- | --- | --- | --- | ---: | ---: |',
    ...syncStatus.products.map(
      (r) =>
        `| ${r.productName} | \`${r.syncOutcome}\` | \`${r.migrationStatus}\` | ${
          r.releaseVersion ? `v${r.releaseVersion}` : '—'
        } | ${r.importedAssetsCount} | ${r.importedDocsCount} |`
    ),
  ];
  await appendGitHubStepSummary(summaryLines.join('\n'));

  if (
    syncStatus.overallStatus === 'failed' ||
    (args.failOnError && result.catalogErrors.length > 0)
  ) {
    console.error('[sync-hub] failing due to catalog/sync errors:', result.catalogErrors);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('[sync-hub] fatal error:', err instanceof Error ? err.message : String(err));
  process.exitCode = 1;
});
