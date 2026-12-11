/**
 * Sanitized, deduplicated in-memory diagnostic logger for ITSME CUYA Developer Hub.
 * Ensures tokens, PATs, Bearer headers, and query secrets are never retained or exposed.
 */

export type HubLogLevel = 'info' | 'warn' | 'error';

export interface HubEventLogEntry {
  id: string;
  timestamp: string;
  level: HubLogLevel;
  scope: string;
  message: string;
  dedupKey: string;
  occurrences: number;
}

const MAX_LOG_ENTRIES = 60;
const DEDUP_WINDOW_MS = 30_000;

const eventBuffer: HubEventLogEntry[] = [];

/**
 * Redacts common secret formats (GitHub PATs, Bearer tokens, API keys, URL query secrets).
 */
export function redactSensitiveText(input: string): string {
  if (!input) return '';
  return input
    .replace(/\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{12,}\b/g, '[REDACTED_GITHUB_TOKEN]')
    .replace(/\bgithub_pat_[A-Za-z0-9_]{16,}\b/g, '[REDACTED_GITHUB_PAT]')
    .replace(/\bAIza[0-9A-Za-z\-_]{20,}\b/g, '[REDACTED_API_KEY]')
    .replace(/\bsk-[A-Za-z0-9\-_]{16,}\b/g, '[REDACTED_SECRET_KEY]')
    .replace(/(Bearer\s+)[A-Za-z0-9._\-+/=]{8,}/gi, '$1[REDACTED_TOKEN]')
    .replace(/([?&](?:token|key|secret|apikey|access_token|auth)=)[^&\s]+/gi, '$1[REDACTED]');
}

export function logHubEvent(
  level: HubLogLevel,
  scope: string,
  message: string,
  dedupKey?: string,
  nowMs: number = Date.now()
): HubEventLogEntry {
  const safeScope = redactSensitiveText(scope.trim() || 'hub');
  const safeMessage = redactSensitiveText(message.trim());
  const key = dedupKey ?? `${level}:${safeScope}:${safeMessage}`;

  const existingIndex = eventBuffer.findIndex((entry) => {
    if (entry.dedupKey !== key) return false;
    const entryMs = Date.parse(entry.timestamp);
    return Number.isFinite(entryMs) && nowMs - entryMs <= DEDUP_WINDOW_MS;
  });

  if (existingIndex >= 0) {
    const updated: HubEventLogEntry = {
      ...eventBuffer[existingIndex],
      timestamp: new Date(nowMs).toISOString(),
      occurrences: eventBuffer[existingIndex].occurrences + 1,
    };
    eventBuffer.splice(existingIndex, 1);
    eventBuffer.unshift(updated);
    return updated;
  }

  const nextEntry: HubEventLogEntry = {
    id: `${nowMs}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: new Date(nowMs).toISOString(),
    level,
    scope: safeScope,
    message: safeMessage,
    dedupKey: key,
    occurrences: 1,
  };

  eventBuffer.unshift(nextEntry);
  if (eventBuffer.length > MAX_LOG_ENTRIES) {
    eventBuffer.length = MAX_LOG_ENTRIES;
  }

  return nextEntry;
}

export function getHubEventLogs(): HubEventLogEntry[] {
  return [...eventBuffer];
}

export function clearHubEventLogs(): void {
  eventBuffer.length = 0;
}
