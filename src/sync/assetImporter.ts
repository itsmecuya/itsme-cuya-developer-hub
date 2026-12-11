import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { isSafeRelativeRepoPath, isValidAssetReference } from '../utils/manifestValidator';
import { fetchBinaryAsset, type GitHubFetchOptions } from './githubClient';

export const MAX_ASSET_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB limit per image asset

const ALLOWED_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg', '.avif']);

export interface ImportedAssetRecord {
  publicUrl: string;
  localRelativePath: string;
  sourceUrl: string;
  sha256: string;
  bytes: number;
  ext: string;
}

interface SyncedAssetIndex {
  productId: string;
  sourceCommitSha: string | null;
  files: Record<string, ImportedAssetRecord>;
}

export function sanitizeSvgContent(svgText: string): string {
  return svgText
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(?:href|xlink:href)\s*=\s*(?:"\s*javascript:[^"]*"|'\s*javascript:[^']*')/gi, '');
}

export function verifyImageMagicBytes(buffer: Buffer, ext: string): boolean {
  const lower = ext.toLowerCase();
  if (lower === '.png') {
    return (
      buffer.length >= 8 &&
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (lower === '.jpg' || lower === '.jpeg') {
    return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (lower === '.webp') {
    return (
      buffer.length >= 12 &&
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  if (lower === '.svg') {
    const head = buffer.subarray(0, 512).toString('utf8').toLowerCase();
    return head.includes('<svg');
  }
  if (lower === '.avif') {
    return buffer.length >= 12 && buffer.subarray(4, 8).toString('ascii') === 'ftyp';
  }
  return false;
}

export function resolveSourceAssetUrl(
  repo: string,
  ref: string,
  sourceUrlOrPath: string
): string | null {
  const check = isValidAssetReference(sourceUrlOrPath);
  if (!check.valid) return null;
  const trimmed = sourceUrlOrPath.trim();
  if (trimmed.startsWith('https://')) {
    return trimmed;
  }
  if (trimmed.startsWith('/assets/')) {
    return trimmed;
  }
  if (!isSafeRelativeRepoPath(trimmed)) {
    return null;
  }
  return `https://raw.githubusercontent.com/${repo}/${encodeURIComponent(ref)}/${trimmed}`;
}

export function buildDeterministicAssetFilename(slotName: string, ext: string): string {
  const safeSlot = slotName
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  const safeExt = ext.toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(safeExt)) {
    throw new Error(`Unsupported asset extension: ${ext}`);
  }
  return `${safeSlot}${safeExt}`;
}

export function resolveConfinedProductAssetPath(
  publicRootDir: string,
  productId: string,
  filename: string
): string {
  if (!/^[a-z0-9-]+$/.test(productId)) {
    throw new Error(`Invalid productId for asset directory: ${productId}`);
  }
  if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
    throw new Error(`Unsafe asset filename: ${filename}`);
  }
  const baseDir = path.resolve(publicRootDir, 'assets', 'products', productId);
  const target = path.resolve(baseDir, filename);
  if (!target.startsWith(baseDir + path.sep)) {
    throw new Error(`Path traversal detected for asset target: ${target}`);
  }
  return target;
}

export async function importProductAssets(params: {
  publicRootDir: string;
  productId: string;
  repo: string;
  ref: string;
  sourceCommitSha: string | null;
  assetsToImport: Array<{
    slotKey: string;
    sourceUrlOrPath: string;
  }>;
  fetchOptions?: GitHubFetchOptions;
  dryRun?: boolean;
}): Promise<{
  importedBySlot: Record<string, ImportedAssetRecord>;
  warnings: string[];
  importedCount: number;
}> {
  const { publicRootDir, productId, repo, ref, sourceCommitSha, assetsToImport, fetchOptions, dryRun } = params;
  const productDir = path.resolve(publicRootDir, 'assets', 'products', productId);
  const indexFile = resolveConfinedProductAssetPath(publicRootDir, productId, '.sync-assets.json');

  let existingIndex: SyncedAssetIndex | null = null;
  try {
    const raw = await fs.readFile(indexFile, 'utf8');
    existingIndex = JSON.parse(raw) as SyncedAssetIndex;
  } catch {
    existingIndex = null;
  }

  const importedBySlot: Record<string, ImportedAssetRecord> = {};
  const warnings: string[] = [];
  const activeFiles = new Set<string>();
  let importedCount = 0;

  if (!dryRun) {
    await fs.mkdir(productDir, { recursive: true });
  }

  for (const item of assetsToImport) {
    let resolvedUrl = resolveSourceAssetUrl(repo, ref, item.sourceUrlOrPath);
    if (!resolvedUrl) {
      warnings.push(`Skipped invalid asset reference for slot "${item.slotKey}": ${item.sourceUrlOrPath}`);
      continue;
    }

    const cachedRecord = existingIndex?.files[item.slotKey];
    if (resolvedUrl.startsWith('/assets/')) {
      const localDiskTarget = path.resolve(publicRootDir, resolvedUrl.slice(1));
      const existsOnDisk = await fs
        .access(localDiskTarget)
        .then(() => true)
        .catch(() => false);
      if (existsOnDisk) {
        if (resolvedUrl.startsWith(`/assets/products/${productId}/`)) {
          activeFiles.add(path.basename(resolvedUrl));
        }
        importedBySlot[item.slotKey] = cachedRecord ?? {
          publicUrl: resolvedUrl,
          localRelativePath: resolvedUrl.slice(1),
          sourceUrl: resolvedUrl,
          sha256: 'local',
          bytes: 0,
          ext: path.extname(resolvedUrl).toLowerCase(),
        };
        continue;
      }
      if (cachedRecord && cachedRecord.sourceUrl.startsWith('https://')) {
        resolvedUrl = cachedRecord.sourceUrl;
      } else {
        warnings.push(`Local asset "${resolvedUrl}" for slot "${item.slotKey}" is missing on disk.`);
        continue;
      }
    }

    const urlPathname = new URL(resolvedUrl).pathname;
    const ext = path.extname(urlPathname).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      warnings.push(`Unsupported extension "${ext}" for asset slot "${item.slotKey}".`);
      continue;
    }

    const filename = buildDeterministicAssetFilename(item.slotKey, ext);
    const targetPath = resolveConfinedProductAssetPath(publicRootDir, productId, filename);
    const publicUrl = `/assets/products/${productId}/${filename}`;

    if (
      cachedRecord &&
      cachedRecord.sourceUrl === resolvedUrl &&
      existingIndex?.sourceCommitSha &&
      sourceCommitSha &&
      existingIndex.sourceCommitSha === sourceCommitSha
    ) {
      try {
        await fs.access(targetPath);
        importedBySlot[item.slotKey] = cachedRecord;
        activeFiles.add(filename);
        continue;
      } catch {
        // File missing locally; proceed to download
      }
    }

    try {
      const downloaded = await fetchBinaryAsset(resolvedUrl, MAX_ASSET_SIZE_BYTES, fetchOptions);
      if (!downloaded.ok || !downloaded.buffer) {
        if (cachedRecord) {
          importedBySlot[item.slotKey] = cachedRecord;
          activeFiles.add(path.basename(cachedRecord.localRelativePath));
          warnings.push(`Asset download failed for "${item.slotKey}" (${downloaded.error}); retained previous asset.`);
        } else {
          warnings.push(`Asset download failed for "${item.slotKey}": ${downloaded.error}`);
        }
        continue;
      }

      let finalBuffer = downloaded.buffer;
      if (!verifyImageMagicBytes(finalBuffer, ext)) {
        warnings.push(`Asset "${item.slotKey}" failed magic-byte/format validation for ${ext}.`);
        continue;
      }

      if (ext === '.svg') {
        const sanitizedSvg = sanitizeSvgContent(finalBuffer.toString('utf8'));
        finalBuffer = Buffer.from(sanitizedSvg, 'utf8');
      }

      const sha256 = crypto.createHash('sha256').update(finalBuffer).digest('hex');

      if (!dryRun) {
        let shouldWrite = true;
        try {
          const prevBytes = await fs.readFile(targetPath);
          const prevHash = crypto.createHash('sha256').update(prevBytes).digest('hex');
          if (prevHash === sha256) {
            shouldWrite = false;
          }
        } catch {
          shouldWrite = true;
        }
        if (shouldWrite) {
          await fs.writeFile(targetPath, finalBuffer);
          importedCount += 1;
        }
      }

      activeFiles.add(filename);
      importedBySlot[item.slotKey] = {
        publicUrl,
        localRelativePath: `assets/products/${productId}/${filename}`,
        sourceUrl: resolvedUrl,
        sha256,
        bytes: finalBuffer.byteLength,
        ext,
      };
    } catch (err) {
      warnings.push(
        `Unexpected error importing "${item.slotKey}": ${err instanceof Error ? err.message : String(err)}`
      );
    }
  }

  if (!dryRun && existingIndex) {
    for (const oldRec of Object.values(existingIndex.files)) {
      const oldFilename = path.basename(oldRec.localRelativePath);
      if (!activeFiles.has(oldFilename) && oldFilename !== '.sync-assets.json') {
        try {
          const oldPath = resolveConfinedProductAssetPath(publicRootDir, productId, oldFilename);
          await fs.unlink(oldPath);
        } catch {
          // Ignore
        }
      }
    }
  }

  if (!dryRun) {
    const nextIndex: SyncedAssetIndex = {
      productId,
      sourceCommitSha,
      files: importedBySlot,
    };
    await fs.writeFile(indexFile, JSON.stringify(nextIndex, null, 2) + '\n', 'utf8');
  }

  return {
    importedBySlot,
    warnings,
    importedCount,
  };
}
