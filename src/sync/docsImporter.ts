import type { DocSection, DocSectionKey, ProductDocumentation } from '../types/hub';
import type { NormalizedProductManifest } from '../types/manifest';
import { isSafeRelativeRepoPath } from '../utils/manifestValidator';
import { fetchRawRepoText, type GitHubFetchOptions, type GitHubTreeItem } from './githubClient';
import { sanitizeAndParseMarkdown } from './markdownSanitizer';

const DOC_KEY_CANDIDATES: Array<{
  key: DocSectionKey;
  title: string;
  manifestField: keyof NormalizedProductManifest['documentationPaths'];
  filePatterns: RegExp[];
}> = [
  {
    key: 'getting-started',
    title: 'Getting Started',
    manifestField: 'overview',
    filePatterns: [/^docs\/PRODUCT_SUMMARY\.md$/i, /^docs\/OVERVIEW\.md$/i, /^README\.md$/i],
  },
  {
    key: 'installation',
    title: 'Installation',
    manifestField: 'installation',
    filePatterns: [/^docs\/INSTALLATION\.md$/i, /^docs\/UPDATE_GUIDE\.md$/i],
  },
  {
    key: 'setup-guide',
    title: 'Setup Guide',
    manifestField: 'compatibility',
    filePatterns: [/^docs\/COMPATIBILITY\.md$/i, /^docs\/SETUP\.md$/i],
  },
  {
    key: 'user-guide',
    title: 'User Guide',
    manifestField: 'userGuide',
    filePatterns: [/^docs\/USER_GUIDE\.md$/i, /^docs\/GUIDE\.md$/i],
  },
  {
    key: 'features',
    title: 'Features',
    manifestField: 'features',
    filePatterns: [/^docs\/FEATURES\.md$/i],
  },
  {
    key: 'faq',
    title: 'FAQ',
    manifestField: 'faq',
    filePatterns: [/^docs\/FAQ\.md$/i],
  },
  {
    key: 'troubleshooting',
    title: 'Troubleshooting',
    manifestField: 'troubleshooting',
    filePatterns: [/^docs\/TROUBLESHOOTING\.md$/i],
  },
  {
    key: 'release-notes',
    title: 'Release Notes',
    manifestField: 'security',
    filePatterns: [/^CHANGELOG\.md$/i, /^docs\/RELEASE_CHECKLIST\.md$/i],
  },
];

export async function importProductDocumentation(params: {
  manifest: NormalizedProductManifest;
  repo: string | null;
  ref: string;
  sourceCommitSha: string | null;
  tree: GitHubTreeItem[];
  fetchOptions?: GitHubFetchOptions;
  fallbackSections?: DocSection[];
}): Promise<{
  documentation: ProductDocumentation;
  importedCount: number;
  warnings: string[];
}> {
  const { manifest, repo, ref, sourceCommitSha, tree, fetchOptions, fallbackSections } = params;
  const warnings: string[] = [];
  let importedCount = 0;
  const isReleased = manifest.status === 'released';
  const treePaths = tree.filter((t) => t.type === 'blob').map((t) => t.path);

  const sections: DocSection[] = [];

  for (const spec of DOC_KEY_CANDIDATES) {
    let targetPath: string | null = null;
    const explicitPath = manifest.documentationPaths[spec.manifestField];
    if (explicitPath && isSafeRelativeRepoPath(explicitPath)) {
      targetPath = explicitPath;
    } else if (treePaths.length > 0) {
      for (const pattern of spec.filePatterns) {
        const found = treePaths.find((p) => pattern.test(p));
        if (found) {
          targetPath = found;
          break;
        }
      }
    }

    let importedSection: DocSection | null = null;

    if (repo && targetPath) {
      const res = await fetchRawRepoText(repo, ref, targetPath, fetchOptions);
      if (res.ok && res.text && res.text.trim()) {
        const parsed = sanitizeAndParseMarkdown(res.text, { repoSlug: repo, branch: ref });
        const contentLines = parsed.paragraphs.slice(0, 12);
        const bulletLines = parsed.bullets.slice(0, 18);

        if (contentLines.length > 0 || bulletLines.length > 0 || parsed.tables.length > 0) {
          importedCount += 1;
          importedSection = {
            key: spec.key,
            title: spec.title,
            summary: parsed.summary,
            content:
              contentLines.length > 0
                ? contentLines
                : [`Synchronized from ${repo}/${targetPath}.`],
            bullets: bulletLines.length > 0 ? bulletLines : undefined,
            tables: parsed.tables.length > 0 ? parsed.tables.slice(0, 4) : undefined,
            sourceFile: `${repo}/${targetPath}`,
            markdownContent: parsed.sanitizedMarkdown.slice(0, 12_000),
            codeSnippet: parsed.codeBlocks[0]
              ? {
                  label: `${parsed.codeBlocks[0].language.toUpperCase()} Snippet`,
                  code: parsed.codeBlocks[0].code,
                }
              : undefined,
            isPendingProductDetails: false,
          };
        }
      } else if (explicitPath) {
        warnings.push(`Declared documentation file "${explicitPath}" could not be fetched from ${repo}.`);
      }
    }

    if (!importedSection) {
      if (spec.key === 'getting-started') {
        importedSection = {
          key: 'getting-started',
          title: 'Getting Started',
          summary: manifest.tagline,
          content: [
            manifest.description,
            isReleased
              ? `${manifest.name} (${manifest.packageName ?? manifest.productId}) is published as ${manifest.lifecycleStage} (${manifest.version ? `v${manifest.version}` : 'released'}).`
              : `${manifest.name} is currently in ${manifest.lifecycleStage} stage; public packages are not yet distributed.`,
          ],
          isPendingProductDetails: !isReleased,
        };
      } else if (spec.key === 'features' && manifest.features.length > 0) {
        importedSection = {
          key: 'features',
          title: 'Features',
          summary: `Verified capabilities and feature modules included in ${manifest.name}.`,
          content:
            manifest.featureGroups.length > 0
              ? manifest.featureGroups.map((g) => `${g.title}: ${g.items.join('; ')}`)
              : manifest.features,
          bullets: manifest.features,
          isPendingProductDetails: false,
        };
      } else if (spec.key === 'faq' && manifest.faq.length > 0) {
        importedSection = {
          key: 'faq',
          title: 'FAQ',
          summary: `Frequently asked questions for ${manifest.name}.`,
          content: manifest.faq.flatMap((item) => [`Q: ${item.question}`, `A: ${item.answer}`]),
          isPendingProductDetails: false,
        };
      } else if (spec.key === 'troubleshooting' && manifest.troubleshooting.length > 0) {
        importedSection = {
          key: 'troubleshooting',
          title: 'Troubleshooting',
          summary: `Diagnostic and recovery guidance for ${manifest.name}.`,
          content: manifest.troubleshooting.map(
            (item) => `${item.issue}: ${item.resolution.join(' ')}`
          ),
          isPendingProductDetails: false,
        };
      } else if (spec.key === 'release-notes' && isReleased) {
        importedSection = {
          key: 'release-notes',
          title: 'Release Notes',
          summary: `Official release metadata and changelog tracking for ${manifest.name}.`,
          content: [
            manifest.releaseNotes ??
              `${manifest.name} latest stable release: ${manifest.version ? `v${manifest.version}` : 'Published'}.`,
            manifest.signingCertificateFingerprint
              ? `Declared signing certificate SHA-256: ${manifest.signingCertificateFingerprint}`
              : 'Verify published SHA-256 checksums in the Download Center before installation.',
          ],
          isPendingProductDetails: false,
        };
      } else {
        const existingFallback = fallbackSections?.find((s) => s.key === spec.key);
        if (existingFallback && (!isReleased || !existingFallback.isPendingProductDetails)) {
          importedSection = existingFallback;
        } else {
          importedSection = {
            key: spec.key,
            title: spec.title,
            summary: `${spec.title} reference for ${manifest.name}.`,
            content: isReleased
              ? [
                  `${manifest.name} is an official ${manifest.lifecycleStage} release (${manifest.version ? `v${manifest.version}` : 'published'}).`,
                  manifest.compatibilityNotes ??
                    `Refer to the Download Center and ${manifest.repositoryUrl ?? 'official repository'} for verified package details.`,
                ]
              : [
                  `${manifest.name} is currently in active ${manifest.lifecycleStage}.`,
                  'Public release documentation will expand here upon release.',
                ],
            isPendingProductDetails: !isReleased,
          };
        }
      }
    }

    sections.push(importedSection);
  }

  return {
    documentation: {
      productId: manifest.productId,
      productName: manifest.name,
      lastReviewed: manifest.lastUpdated ?? manifest.releaseDate ?? new Date().toISOString().slice(0, 10),
      sourceCommitSha,
      sections,
    },
    importedCount,
    warnings,
  };
}
