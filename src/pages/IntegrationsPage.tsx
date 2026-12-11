import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  PlugZap,
  ShieldAlert,
  Webhook,
} from 'lucide-react';
import { ConsoleSubNav } from '../components/ConsoleSubNav';
import { useReleases } from '../lib/releases';
import { Link } from '../lib/router';
import {
  buildIntegrationRegistry,
  DISPATCH_WEBHOOK_SPEC,
  getApiEndpointCatalog,
  type IntegrationAdapterState,
} from '../utils/integrationRegistry';

function AdapterStateBadge({ state, label }: { state: IntegrationAdapterState; label: string }) {
  if (state === 'active') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400 whitespace-nowrap shrink-0">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (state === 'failed') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-400 whitespace-nowrap shrink-0">
        <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA] whitespace-nowrap shrink-0">
      <Clock className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function IntegrationsPage() {
  const { products, workflowRuns, workflowStatusError, freshnessState } = useReleases();
  const [copiedCurl, setCopiedCurl] = useState(false);

  const endpoints = useMemo(() => getApiEndpointCatalog(), []);
  const registry = useMemo(
    () => buildIntegrationRegistry(products, workflowRuns, workflowStatusError, freshnessState),
    [products, workflowRuns, workflowStatusError, freshnessState]
  );

  const handleCopyCurl = async () => {
    try {
      await navigator.clipboard.writeText(DISPATCH_WEBHOOK_SPEC.sampleCurl);
      setCopiedCurl(true);
      window.setTimeout(() => setCopiedCurl(false), 2000);
    } catch {
      setCopiedCurl(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="space-y-8 border-b border-[#1F212D] pb-8">
        <ConsoleSubNav />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
              Platform Contracts &amp; Adapters
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
              API &amp; Integration Center
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Authoritative registry of public GitHub REST endpoints, repository dispatch webhooks, and optional server-side analytics/deployment adapters.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <Link
              to="/security"
              className="border border-[#272937] bg-[#13141C] px-3.5 py-2 font-medium text-[#C4B5FD] hover:border-[#3A3D52]"
            >
              Open Dispatch Payload Validator →
            </Link>
            <Link
              to="/onboarding"
              className="bg-[#8B5CF6] px-4 py-2 font-semibold text-white hover:bg-[#7C3AED]"
            >
              Onboard New App →
            </Link>
          </div>
        </div>
      </header>

      {/* 1. Integration Registry Matrix */}
      <section aria-labelledby="integration-registry-heading" className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#1F212D] pb-4">
          <div className="flex items-center gap-2.5">
            <PlugZap className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
            <h2 id="integration-registry-heading" className="font-display text-2xl font-bold text-[#F5F5F7]">
              Integration Registry &amp; Adapter States
            </h2>
          </div>
          <span className="font-mono text-xs text-[#71717A]">
            Strict live vs unconfigured separation
          </span>
        </div>

        <div className="overflow-x-auto border-b border-[#1F212D]">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#1F212D] font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                <th className="py-3.5 pr-4 font-medium">Integration</th>
                <th className="py-3.5 px-3 font-medium">Provider / Scope</th>
                <th className="py-3.5 px-3 font-medium">Boundary</th>
                <th className="py-3.5 px-3 font-medium">Current State</th>
                <th className="py-3.5 pl-3 font-medium">Operational Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F212D]">
              {registry.map((entry) => (
                <tr key={entry.id} className="hover:bg-[#13141C]/70">
                  <td className="py-3.5 pr-4 font-display text-sm font-semibold text-[#F5F5F7]">
                    {entry.name}
                  </td>
                  <td className="py-3.5 px-3">
                    <p className="text-[#D4D4D8]">{entry.provider}</p>
                    <p className="font-mono text-[11px] text-[#71717A]">{entry.scope}</p>
                  </td>
                  <td className="py-3.5 px-3 font-mono text-[11px] text-[#A1A1AA]">
                    {entry.requiresServerSideSecret ? 'Server/CI Secret Required' : 'Public Read-Only'}
                  </td>
                  <td className="py-3.5 px-3">
                    <AdapterStateBadge state={entry.state} label={entry.stateLabel} />
                  </td>
                  <td className="py-3.5 pl-3 text-[#A1A1AA]">
                    <p className="max-w-md">{entry.detail}</p>
                    {entry.targetUrl && (
                      <a
                        href={entry.targetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-[#C4B5FD] hover:underline"
                      >
                        <span>Inspect Target</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. API & Endpoint Catalog */}
      <section aria-labelledby="api-catalog-heading" className="mt-14">
        <div className="border-b border-[#1F212D] pb-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
            Endpoint Contracts
          </p>
          <h2 id="api-catalog-heading" className="mt-1.5 font-display text-2xl font-bold text-[#F5F5F7]">
            API &amp; Adapter Catalog
          </h2>
        </div>

        <div className="divide-y divide-[#1F212D] border-b border-[#1F212D]">
          {endpoints.map((api) => (
            <article key={api.id} className="py-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="border border-[#272937] bg-[#13141C] px-2 py-0.5 font-mono text-[11px] text-[#C4B5FD]">
                      {api.method}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[#F5F5F7]">
                      {api.name}
                    </h3>
                  </div>
                  <p className="mt-2 font-mono text-xs text-[#A1A1AA] break-all">{api.endpoint}</p>
                </div>
                <span
                  className={`font-mono text-xs ${
                    api.status === 'active' ? 'text-emerald-400' : 'text-[#A1A1AA]'
                  }`}
                >
                  {api.status === 'active' ? 'Active Contract' : 'Optional / Not Configured'}
                </span>
              </div>

              <p className="mt-3 max-w-3xl text-xs leading-relaxed text-[#D4D4D8]">
                {api.description}
              </p>

              <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-[#1F212D] pt-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="text-[#71717A]">Auth &amp; Permission</dt>
                  <dd className="mt-1 text-[#A1A1AA]">{api.authModel}</dd>
                </div>
                <div>
                  <dt className="text-[#71717A]">Rate Limit &amp; Retry</dt>
                  <dd className="mt-1 text-[#A1A1AA]">{api.rateLimitPolicy}</dd>
                </div>
                <div>
                  <dt className="text-[#71717A]">Idempotency</dt>
                  <dd className="mt-1 text-[#A1A1AA]">{api.idempotency}</dd>
                </div>
                <div>
                  <dt className="text-[#71717A]">Error Contract</dt>
                  <dd className="mt-1 text-[#A1A1AA]">{api.errorContract}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Repository Dispatch Webhook Architecture */}
      <section aria-labelledby="webhook-architecture-heading" className="mt-14">
        <div className="border border-[#1F212D] bg-[#13141C] p-6 studio-surface-bevel">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1F212D] pb-4">
            <div className="flex items-center gap-2.5">
              <Webhook className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <div>
                <h2 id="webhook-architecture-heading" className="font-display text-xl font-semibold text-[#F5F5F7]">
                  Webhook &amp; Repository Dispatch Architecture
                </h2>
                <p className="font-mono text-[11px] text-[#71717A]">
                  event_type: {DISPATCH_WEBHOOK_SPEC.eventType}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void handleCopyCurl()}
              className="inline-flex items-center gap-1.5 border border-[#272937] bg-[#0B0B10] px-3 py-1.5 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
            >
              {copiedCurl ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Copied Dispatch Example</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy cURL Example</span>
                </>
              )}
            </button>
          </div>

          <dl className="mt-5 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-[#71717A]">Required Authorization</dt>
              <dd className="mt-1 text-[#D4D4D8]">{DISPATCH_WEBHOOK_SPEC.requiredPermission}</dd>
            </div>
            <div>
              <dt className="text-[#71717A]">Retry &amp; Cache Policy</dt>
              <dd className="mt-1 text-[#D4D4D8]">{DISPATCH_WEBHOOK_SPEC.retryPolicy}</dd>
            </div>
            <div>
              <dt className="text-[#71717A]">Idempotency Model</dt>
              <dd className="mt-1 text-[#D4D4D8]">{DISPATCH_WEBHOOK_SPEC.idempotency}</dd>
            </div>
            <div>
              <dt className="text-[#71717A]">Sender Workflow Template</dt>
              <dd className="mt-1 font-mono text-[#C4B5FD]">
                templates/github-workflows/notify-developer-hub.yml
              </dd>
            </div>
          </dl>

          <pre className="mt-5 overflow-x-auto border border-[#1F212D] bg-[#0B0B10] p-4 font-mono text-xs leading-relaxed text-[#F5F5F7]">
            <code>{DISPATCH_WEBHOOK_SPEC.sampleCurl}</code>
          </pre>
        </div>
      </section>
    </div>
  );
}
