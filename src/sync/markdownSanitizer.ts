import type { DocTableBlock } from '../types/hub';

export interface ParsedMarkdownDocument {
  summary: string;
  headings: string[];
  paragraphs: string[];
  bullets: string[];
  tables: DocTableBlock[];
  codeBlocks: Array<{ language: string; code: string }>;
  sanitizedMarkdown: string;
}

function stripDangerousHtmlAndLinks(raw: string, repoSlug?: string, branch = 'main'): string {
  let out = raw.replace(/\r\n/g, '\n');

  // Remove script, style, iframe, object, embed, form tags with contents
  out = out.replace(/<(script|style|iframe|object|embed|form)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  // Remove inline event handlers and javascript:/data:/vbscript: links in HTML or markdown
  out = out.replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  out = out.replace(/\[([^\]]+)\]\(\s*(?:javascript|data|vbscript):[^)]*\)/gi, '$1');
  // Rewrite relative markdown links when repoSlug is known
  if (repoSlug) {
    out = out.replace(
      /\[([^\]]+)\]\((?!https?:\/\/|#|mailto:)([^)]+)\)/gi,
      (_match, label: string, rel: string) => {
        const clean = rel.replace(/^\.\//, '').replace(/^\/+/, '');
        if (!clean || clean.includes('..')) return label;
        return `[${label}](https://github.com/${repoSlug}/blob/${encodeURIComponent(branch)}/${clean})`;
      }
    );
  }
  // Strip remaining raw HTML tags while preserving angle-bracket generics inside code blocks later or readable text
  out = out.replace(/<\/?(?:div|span|p|br|hr|img|a|table|thead|tbody|tr|td|th|ul|ol|li|h[1-6]|details|summary|section|article|blockquote|strong|em|b|i|code|pre|sub|sup|small)\b[^>]*>/gi, ' ');
  return out;
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.replace(/[*_`]/g, '').trim());
}

export function sanitizeAndParseMarkdown(
  rawMarkdown: string,
  options?: { repoSlug?: string; branch?: string }
): ParsedMarkdownDocument {
  const cleaned = stripDangerousHtmlAndLinks(rawMarkdown, options?.repoSlug, options?.branch);
  const lines = cleaned.split('\n');

  const headings: string[] = [];
  const paragraphs: string[] = [];
  const bullets: string[] = [];
  const tables: DocTableBlock[] = [];
  const codeBlocks: Array<{ language: string; code: string }> = [];

  let inCodeBlock = false;
  let codeLang = 'text';
  let codeLines: string[] = [];
  let paragraphBuf: string[] = [];

  const flushParagraph = () => {
    if (paragraphBuf.length === 0) return;
    const text = paragraphBuf.join(' ').replace(/\s+/g, ' ').trim();
    if (text) {
      paragraphs.push(text.replace(/[*_`]/g, ''));
    }
    paragraphBuf = [];
  };

  for (let i = 0; i < lines.length; i += 1) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (trimmed.startsWith('```')) {
      flushParagraph();
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeLang = trimmed.slice(3).trim() || 'text';
        codeLines = [];
      } else {
        codeBlocks.push({
          language: codeLang,
          code: codeLines.join('\n').trim(),
        });
        inCodeBlock = false;
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(rawLine);
      continue;
    }

    if (!trimmed || /^---+$/.test(trimmed)) {
      flushParagraph();
      continue;
    }

    // Markdown table detection
    if (
      trimmed.startsWith('|') &&
      i + 1 < lines.length &&
      /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/.test(lines[i + 1].trim())
    ) {
      flushParagraph();
      const headers = parseTableRow(trimmed);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const row = parseTableRow(lines[i]);
        if (row.some((c) => c.length > 0)) {
          rows.push(row);
        }
        i += 1;
      }
      i -= 1;
      if (headers.length > 0 && rows.length > 0) {
        tables.push({ headers, rows: rows.slice(0, 25) });
      }
      continue;
    }

    const headingMatch = trimmed.match(/^#{1,6}\s+(.+)$/);
    if (headingMatch) {
      flushParagraph();
      headings.push(headingMatch[1].replace(/[*_`]/g, '').trim());
      continue;
    }

    const bulletMatch = trimmed.match(/^(?:[-*•]|\d+\.)\s+(.+)$/);
    if (bulletMatch) {
      flushParagraph();
      const bulletText = bulletMatch[1]
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)')
        .replace(/[*_`]/g, '')
        .trim();
      if (bulletText) {
        bullets.push(bulletText);
      }
      continue;
    }

    const cleanText = trimmed
      .replace(/^>\s?/, '')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
      .trim();
    if (cleanText) {
      paragraphBuf.push(cleanText);
    }
  }

  flushParagraph();

  const summary =
    paragraphs[0]?.slice(0, 220) ||
    headings[0] ||
    'Documentation imported from repository.';

  return {
    summary,
    headings,
    paragraphs,
    bullets,
    tables,
    codeBlocks,
    sanitizedMarkdown: cleaned.trim(),
  };
}
