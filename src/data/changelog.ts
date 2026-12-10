import type { ChangelogEntry } from '../types/hub';

/**
 * CENTRALIZED CHANGELOG DATA
 * ------------------------------------------------------------
 * Add real release entries here as versions are published.
 * Supported change categories: Added, Changed, Fixed, Removed, Security.
 *
 * Example entry structure:
 * {
 *   id: 'cuyara-core-1.0.0',
 *   productId: 'cuyara-core',
 *   version: '1.0.0',
 *   date: '2026-XX-XX',
 *   summary: 'Initial public Android release.',
 *   changes: {
 *     Added: ['...'],
 *     Changed: ['...'],
 *     Fixed: ['...'],
 *     Removed: ['...'],
 *     Security: ['...'],
 *   },
 * }
 */
export const changelogEntries: ChangelogEntry[] = [];
