import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { ConsoleSubNav } from '../components/ConsoleSubNav';
import { useReleases } from '../lib/releases';
import {
  HUB_DISPATCH_EVENT_TYPE,
  validateDispatchPayload,
} from '../utils/githubReleases';
import {
  runSecurityAndReliabilityAudit,
  type SecurityCheckOutcome,
} from '../utils/securityAudit';

const SAMPLE_VALID_DISPATCH = JSON.stringify(
  {
    event_type: HUB_DISPATCH_EVENT_TYPE,
    client_payload: {
      product: 'CUYARA Core',
      repository: 'itsmecuya/CUYARA-Core',
      tag: 'v1.0.0',
      release_url: 'https://github.com/itsmecuya/CUYARA-Core/releases/tag/v1.0.0',
    },
  },
  null,
  2
);

function OutcomeLabel({ outcome }: { outcome: SecurityCheckOutcome }) {
  if (outcome === 'pass') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400 whitespace-nowrap shrink-0">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Verified Pass</span>
      </span>
    );
  }
  if (outcome === 'fail') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-red-400 whitespace-nowrap shrink-0">
        <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Failed</span>
      </span>
    );
  }
  if (outcome === 'warn') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-400 whitespace-nowrap shrink-0">
        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Attention Needed</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA] whitespace-nowrap shrink-0">
      <Clock className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
      <span>Partial / Local Check Required</span>
    </span>
  );
}

export function SecurityPage() {
  const { products, excludedTagsByRepo, eventLogs } = useReleases();
  const [payloadInput, setPayloadInput] = useState(SAMPLE_VALID_DISPATCH);

  const report = useMemo(
    () => runSecurityAndReliabilityAudit(products, excludedTagsByRepo, eventLogs),
    [products, excludedTagsByRepo, eventLogs]
  );

  const dispatchValidation = useMemo(() => {
    try {
      const parsed = JSON.parse(payloadInput);
      return validateDispatchPayload(parsed);
    } catch {
      return {
        valid: false,
        issues: ['Invalid JSON syntax. Fix syntax errors to evaluate dispatch schema.'],
      };
    }
  }, [payloadInput]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="space-y-8 border-b border-[#1F212D] pb-8">
        <ConsoleSubNav />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
              Verification &amp; Guardrails
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
              Security &amp; Reliability Center
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Live inspection of catalog lock invariants, HTTPS domain allowlists, SHA-256 format boundaries, client secret isolation, retry policies, and webhook schema validation.
            </p>
          </div>

          <div className="border border-[#1F212D] bg-[#13141C] px-4 py-3 text-xs studio-surface-bevel">
            <p className="font-mono text-[11px] text-[#71717A]">Audit Basis</p>
            <p className="mt-1 font-mono text-[#F5F5F7] tabular-nums">
              {report.totals.pass} Pass · {report.totals.warn} Warn · {report.totals.fail} Fail ·{' '}
              {report.totals.unverified} Partial
            </p>
          </div>
        </div>
      </header>

      {/* 1. Real Check Matrix */}
      <section aria-labelledby="security-checks-heading" className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#1F212D] pb-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
            <h2 id="security-checks-heading" className="font-display text-2xl font-bold text-[#F5F5F7]">
              Runtime Security &amp; Integrity Checks
            </h2>
          </div>
          <span className="font-mono text-xs text-[#71717A]">
            No unverified green badges
          </span>
        </div>

        <div className="divide-y divide-[#1F212D] border-b border-[#1F212D]">
          {report.checks.map((check) => (
            <article key={check.id} className="py-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                    {check.domain}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F5F7]">
                    {check.title}
                  </h3>
                </div>
                <OutcomeLabel outcome={check.outcome} />
              </div>

              <p className="mt-2 font-mono text-[11px] text-[#A1A1AA]">
                Basis: {check.basis}
              </p>

              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[#D4D4D8]">
                {check.details.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Reliability Policy + Interactive Dispatch Payload Validator */}
      <section className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Reliability Configuration & Sanitized Logs */}
        <div className="space-y-8 lg:col-span-6">
          <div>
            <div className="flex items-center gap-2 border-b border-[#1F212D] pb-3.5">
              <Lock className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
                Network &amp; Cache Resilience
              </h2>
            </div>

            <dl className="divide-y divide-[#1F212D] border-b border-[#1F212D] text-xs">
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#71717A]">Request Timeout</dt>
                <dd className="font-mono tabular-nums text-[#F5F5F7]">
                  {report.reliabilityConfig.timeoutMs} ms
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#71717A]">Transient 5xx/Network Retries</dt>
                <dd className="font-mono tabular-nums text-[#F5F5F7]">
                  Max {report.reliabilityConfig.maxTransientRetries} (Exponential Backoff)
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#71717A]">Release Cache TTL</dt>
                <dd className="font-mono tabular-nums text-[#F5F5F7]">
                  {report.reliabilityConfig.cacheTtlMinutes} minutes
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#71717A]">Excluded Draft/Prerelease Tags</dt>
                <dd className="font-mono tabular-nums text-[#C4B5FD]">
                  {report.reliabilityConfig.excludedPreOrDraftCount}
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <div className="flex items-center justify-between border-b border-[#1F212D] pb-3.5">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
                  Sanitized Sync Event Log
                </h2>
              </div>
              <span className="font-mono text-[11px] tabular-nums text-[#71717A]">
                {eventLogs.length} deduplicated entries
              </span>
            </div>

            {eventLogs.length === 0 ? (
              <p className="border-b border-[#1F212D] py-6 text-xs text-[#A1A1AA]">
                No runtime sync events logged in this browser session yet (cached baseline active).
              </p>
            ) : (
              <ul className="max-h-72 divide-y divide-[#1F212D] overflow-y-auto border-b border-[#1F212D] text-xs">
                {eventLogs.map((entry) => (
                  <li key={entry.id} className="py-3">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span
                        className={
                          entry.level === 'error'
                            ? 'text-red-400'
                            : entry.level === 'warn'
                              ? 'text-amber-400'
                              : 'text-[#C4B5FD]'
                        }
                      >
                        [{entry.level.toUpperCase()}] {entry.scope}
                      </span>
                      <span className="text-[#71717A] tabular-nums">
                        {entry.occurrences > 1 ? `×${entry.occurrences} · ` : ''}
                        {entry.timestamp.slice(11, 19)}Z
                      </span>
                    </div>
                    <p className="mt-1 text-[#D4D4D8] break-words">{entry.message}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Interactive Repository Dispatch Schema Validator */}
        <div className="border border-[#1F212D] bg-[#13141C] p-6 lg:col-span-6 studio-surface-bevel">
          <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
            Repository Dispatch Payload Validator
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
            Test a <code className="font-mono text-[#C4B5FD]">repository_dispatch</code> JSON body locally against the Developer Hub schema before configuring a new product repository.
          </p>

          <label htmlFor="dispatch-validator-input" className="sr-only">
            Dispatch JSON payload
          </label>
          <textarea
            id="dispatch-validator-input"
            value={payloadInput}
            onChange={(e) => setPayloadInput(e.target.value)}
            rows={10}
            spellCheck={false}
            className="mt-4 w-full border border-[#1F212D] bg-[#0B0B10] p-3 font-mono text-xs leading-relaxed text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
          />

          <div className="mt-4 border-t border-[#1F212D] pt-4 text-xs">
            {dispatchValidation.valid ? (
              <p className="flex items-center gap-2 font-medium text-emerald-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Payload valid for event_type "{HUB_DISPATCH_EVENT_TYPE}".</span>
              </p>
            ) : (
              <div className="space-y-1.5 text-amber-400">
                <p className="flex items-center gap-2 font-medium">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Payload validation failed:</span>
                </p>
                <ul className="list-disc space-y-1 pl-6 text-[#D4D4D8]">
                  {dispatchValidation.issues.map((issue, idx) => (
                    <li key={idx}>{issue}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
