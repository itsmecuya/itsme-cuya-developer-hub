import { isValidGitHubRepoSlug } from '../utils/catalog';

export interface GitHubFetchOptions {
  token?: string | null;
  timeoutMs?: number;
  maxRetries?: number;
  fetchFn?: typeof fetch;
}

export interface GitHubTreeItem {
  path: string;
  type: 'blob' | 'tree';
  sha: string;
  size?: number;
}

const DEFAULT_TIMEOUT_MS = 10_000;
const DEFAULT_MAX_RETRIES = 2;

function isTransientStatus(status: number): boolean {
  return status === 500 || status === 502 || status === 503 || status === 504;
}

export async function fetchWithTimeoutAndRetry(
  url: string,
  options?: GitHubFetchOptions & { headers?: Record<string, string> }
): Promise<Response> {
  const fetchFn = options?.fetchFn ?? fetch;
  const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const maxRetries = options?.maxRetries ?? DEFAULT_MAX_RETRIES;

  let lastError: Error | null = null;
  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const headers: Record<string, string> = {
        'User-Agent': 'itsme-cuya-developer-hub-sync/1.0',
        ...(options?.headers ?? {}),
      };
      if (options?.token && url.startsWith('https://api.github.com/')) {
        headers.Authorization = `Bearer ${options.token}`;
      }
      const res = await fetchFn(url, { headers, signal: controller.signal });
      clearTimeout(timer);

      if (res.status === 403 || res.status === 429) {
        return res;
      }
      if (!res.ok && isTransientStatus(res.status) && attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 350 * Math.pow(2, attempt)));
        continue;
      }
      return res;
    } catch (err) {
      clearTimeout(timer);
      lastError = err instanceof Error ? err : new Error(String(err));
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 350 * Math.pow(2, attempt)));
        continue;
      }
    }
  }
  throw lastError ?? new Error(`Network failure fetching ${url}`);
}

export async function resolveBranchHeadSha(
  repo: string,
  branch: string,
  options?: GitHubFetchOptions
): Promise<{ ok: boolean; sha: string | null; rateLimited?: boolean; error?: string }> {
  if (!isValidGitHubRepoSlug(repo)) {
    return { ok: false, sha: null, error: `Invalid repo slug: ${repo}` };
  }
  const url = `https://api.github.com/repos/${repo}/commits/${encodeURIComponent(branch)}`;
  const res = await fetchWithTimeoutAndRetry(url, {
    ...options,
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (res.status === 403 || res.status === 429) {
    return { ok: false, sha: null, rateLimited: true, error: `GitHub API rate limit (${res.status})` };
  }
  if (!res.ok) {
    return { ok: false, sha: null, error: `HTTP ${res.status} resolving commit for ${repo}@${branch}` };
  }
  const json = (await res.json()) as { sha?: string };
  return {
    ok: Boolean(json.sha),
    sha: typeof json.sha === 'string' ? json.sha : null,
  };
}

export async function fetchRepoTree(
  repo: string,
  ref: string,
  options?: GitHubFetchOptions
): Promise<{ ok: boolean; tree: GitHubTreeItem[]; error?: string }> {
  if (!isValidGitHubRepoSlug(repo)) {
    return { ok: false, tree: [], error: `Invalid repo slug: ${repo}` };
  }
  const url = `https://api.github.com/repos/${repo}/git/trees/${encodeURIComponent(ref)}?recursive=1`;
  const res = await fetchWithTimeoutAndRetry(url, {
    ...options,
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) {
    return { ok: false, tree: [], error: `HTTP ${res.status} reading tree for ${repo}@${ref}` };
  }
  const json = (await res.json()) as { tree?: GitHubTreeItem[] };
  return {
    ok: true,
    tree: Array.isArray(json.tree) ? json.tree : [],
  };
}

export async function fetchRawRepoText(
  repo: string,
  ref: string,
  filePath: string,
  options?: GitHubFetchOptions
): Promise<{ ok: boolean; status: number; text: string | null }> {
  if (!isValidGitHubRepoSlug(repo)) {
    return { ok: false, status: 400, text: null };
  }
  const cleanPath = filePath.replace(/^\/+/, '');
  const url = `https://raw.githubusercontent.com/${repo}/${encodeURIComponent(ref)}/${cleanPath}`;
  const res = await fetchWithTimeoutAndRetry(url, options);
  if (!res.ok) {
    return { ok: false, status: res.status, text: null };
  }
  const text = await res.text();
  return { ok: true, status: res.status, text };
}

export async function fetchBinaryAsset(
  url: string,
  maxBytes: number,
  options?: GitHubFetchOptions
): Promise<{ ok: boolean; status: number; buffer: Buffer | null; contentType: string | null; error?: string }> {
  const res = await fetchWithTimeoutAndRetry(url, options);
  if (!res.ok) {
    return { ok: false, status: res.status, buffer: null, contentType: null, error: `HTTP ${res.status}` };
  }
  const contentLengthHeader = res.headers.get('content-length');
  if (contentLengthHeader) {
    const declared = Number.parseInt(contentLengthHeader, 10);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return {
        ok: false,
        status: res.status,
        buffer: null,
        contentType: res.headers.get('content-type'),
        error: `Asset size (${declared} bytes) exceeds max limit (${maxBytes} bytes).`,
      };
    }
  }

  const arrayBuf = await res.arrayBuffer();
  const buffer = Buffer.from(arrayBuf);
  if (buffer.byteLength === 0) {
    return { ok: false, status: res.status, buffer: null, contentType: null, error: 'Empty asset payload.' };
  }
  if (buffer.byteLength > maxBytes) {
    return {
      ok: false,
      status: res.status,
      buffer: null,
      contentType: res.headers.get('content-type'),
      error: `Asset size (${buffer.byteLength} bytes) exceeds max limit (${maxBytes} bytes).`,
    };
  }

  return {
    ok: true,
    status: res.status,
    buffer,
    contentType: res.headers.get('content-type'),
  };
}
