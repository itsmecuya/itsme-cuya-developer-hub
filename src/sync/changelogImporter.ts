import type { ChangelogChanges, ChangelogEntry } from '../types/hub';
import { fetchRawRepoText, type GitHubFetchOptions } from './githubClient';

export function parseChangelogMarkdown(
  productId: string,
  markdown: string,
  releaseCommit?: string
): ChangelogEntry[] {
  const entries: ChangelogEntry[] = [];
  const normalized = markdown.replace(/\r\n/g, '\n');
  const sections = normalized.split(/^##\s+/m).slice(1);

  for (const section of sections.slice(0, 12)) {
    const lines = section.split('\n');
    const headerLine = lines[0]?.trim() ?? '';
    const verMatch = headerLine.match(/\[?v?(\d+\.\d+\.\d+(?:[-+][A-Za-z0-9.-]+)?)\]?/i);
    if (!verMatch) continue;
    const version = verMatch[1];
    const dateMatch = headerLine.match(/(\d{4}-\d{2}-\d{2})/);
    const date = dateMatch ? dateMatch[1] : '';

    const changes: ChangelogChanges = {};
    let activeCategory: keyof ChangelogChanges = 'Added';
    const summaryLines: string[] = [];

    for (const rawLine of lines.slice(1)) {
      const line = rawLine.replace(/[*_`]/g, '').trim();
      if (!line || /^---+$/.test(line)) continue;

      if (line.startsWith('###')) {
        const heading = line.replace(/^#+\s*/, '').toLowerCase();
        if (/security|keamanan/i.test(heading)) activeCategory = 'Security';
        else if (/removed|dihapus/i.test(heading)) activeCategory = 'Removed';
        else if (/fix|perbaikan|bug/i.test(heading)) activeCategory = 'Fixed';
        else if (/change|peningkatan|improvement/i.test(heading)) activeCategory = 'Changed';
        else activeCategory = 'Added';
        continue;
      }

      const bullet = line.match(/^(?:[-*•]|\d+\.)\s+(.+)$/);
      if (bullet) {
        const item = bullet[1].trim();
        if (item) {
          const prev = changes[activeCategory] ?? [];
          if (prev.length < 12) {
            changes[activeCategory] = [...prev, item];
          }
        }
        continue;
      }

      if (!line.startsWith('>') && summaryLines.length < 2 && line.length > 20) {
        summaryLines.push(line);
      }
    }

    const summary =
      summaryLines.join(' ').slice(0, 280).trim() ||
      (changes.Added?.[0] ? `${changes.Added[0]}` : `Release v${version}`);

    entries.push({
      id: `${productId}-${version}`,
      productId,
      version,
      date,
      summary,
      releaseTag: `v${version}`,
      releaseCommit,
      changes,
    });
  }

  return entries;
}

export function mergeAndDedupeChangelogEntries(
  groups: ChangelogEntry[][]
): ChangelogEntry[] {
  const byKey = new Map<string, ChangelogEntry>();

  for (const group of groups) {
    for (const entry of group) {
      const key = `${entry.productId.toLowerCase()}@${entry.version.toLowerCase()}`;
      const existing = byKey.get(key);
      if (!existing) {
        byKey.set(key, entry);
      } else {
        const existingCount = Object.values(existing.changes).reduce(
          (sum, list) => sum + (list?.length ?? 0),
          0
        );
        const nextCount = Object.values(entry.changes).reduce(
          (sum, list) => sum + (list?.length ?? 0),
          0
        );
        byKey.set(key, {
          ...existing,
          ...entry,
          date: entry.date || existing.date,
          summary: entry.summary || existing.summary,
          changes: nextCount >= existingCount ? entry.changes : existing.changes,
        });
      }
    }
  }

  return Array.from(byKey.values()).sort((a, b) =>
    (b.date || '').localeCompare(a.date || '')
  );
}

export async function importProductChangelogFromRepo(params: {
  productId: string;
  repo: string;
  ref: string;
  sourceCommitSha: string | null;
  fetchOptions?: GitHubFetchOptions;
}): Promise<ChangelogEntry[]> {
  const res = await fetchRawRepoText(
    params.repo,
    params.ref,
    'CHANGELOG.md',
    params.fetchOptions
  );
  if (!res.ok || !res.text) return [];
  return parseChangelogMarkdown(
    params.productId,
    res.text,
    params.sourceCommitSha ?? undefined
  );
}
