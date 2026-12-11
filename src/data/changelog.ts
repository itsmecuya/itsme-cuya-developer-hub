import { generatedChangelogEntries } from '../generated/productCatalog';
import type { ChangelogEntry } from '../types/hub';

/**
 * CENTRALIZED SYNCHRONIZED CHANGELOG LEDGER
 * ------------------------------------------------------------
 * Populated automatically from upstream CHANGELOG.md files, product manifests,
 * GitHub Release summaries, and baseline snapshots.
 */
export const changelogEntries: ChangelogEntry[] = generatedChangelogEntries;
