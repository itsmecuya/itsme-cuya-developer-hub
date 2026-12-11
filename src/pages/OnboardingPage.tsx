import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  FileCode2,
  Rocket,
  ShieldAlert,
} from 'lucide-react';
import { ConsoleSubNav } from '../components/ConsoleSubNav';
import { StatusLabel } from '../components/StatusLabel';
import { documentationByProduct } from '../data/documentation';
import { useReleases } from '../lib/releases';
import { Link } from '../lib/router';
import type { ProductStatus } from '../types/hub';
import {
  buildOnboardingConfigSnippet,
  evaluateAllProductsOnboarding,
  ONBOARDING_WIZARD_STEPS,
} from '../utils/onboardingChecklist';
import { buildDocsPath, buildProductPath } from '../utils/routes';

export function OnboardingPage() {
  const { products, changelogEntries } = useReleases();
  const [productName, setProductName] = useState('CUYAX');
  const [repoName, setRepoName] = useState('CUYAX');
  const [slug, setSlug] = useState('cuyax');
  const [category, setCategory] = useState('Android Suite');
  const [targetStatus, setTargetStatus] = useState<ProductStatus>('in_development');
  const [copiedCatalog, setCopiedCatalog] = useState(false);

  const reports = useMemo(
    () => evaluateAllProductsOnboarding(products, documentationByProduct, changelogEntries),
    [products, changelogEntries]
  );

  const generated = useMemo(
    () =>
      buildOnboardingConfigSnippet({
        productName,
        repoName,
        slug,
        category,
        status: targetStatus,
      }),
    [productName, repoName, slug, category, targetStatus]
  );

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(generated.catalogSnippet);
      setCopiedCatalog(true);
      window.setTimeout(() => setCopiedCatalog(false), 2000);
    } catch {
      setCopiedCatalog(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="space-y-8 border-b border-[#1F212D] pb-8">
        <ConsoleSubNav />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
              Self-Service Ecosystem Tooling
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
              Developer Onboarding &amp; Readiness
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Standardized 5-step repository workflow, automated catalog readiness verification, and safe metadata registration generator for new ITSME CUYA applications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <Link
              to="/integrations"
              className="border border-[#272937] bg-[#13141C] px-3.5 py-2 font-medium text-[#C4B5FD] hover:border-[#3A3D52]"
            >
              API &amp; Integrations →
            </Link>
            <Link
              to="/docs"
              className="border border-[#272937] bg-[#13141C] px-3.5 py-2 font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
            >
              Migration Guide →
            </Link>
          </div>
        </div>
      </header>

      {/* 1. 5-Step Getting Started Wizard */}
      <section aria-labelledby="onboarding-steps-heading" className="mt-10">
        <div className="flex items-center gap-2.5 border-b border-[#1F212D] pb-4">
          <Rocket className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
          <h2 id="onboarding-steps-heading" className="font-display text-2xl font-bold text-[#F5F5F7]">
            New Repository Integration Wizard
          </h2>
        </div>

        <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-5">
          {ONBOARDING_WIZARD_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col justify-between border border-[#1F212D] bg-[#13141C] p-5 studio-surface-bevel"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
                  Step 0{item.step}
                </p>
                <h3 className="mt-2 font-display text-sm font-semibold text-[#F5F5F7]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">{item.summary}</p>
              </div>
              <p className="mt-4 border-t border-[#1F212D] pt-3 font-mono text-[10px] text-[#71717A] break-all">
                {item.verificationTarget}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 2. Interactive Registration Snippet Builder */}
      <section aria-labelledby="snippet-builder-heading" className="mt-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="border border-[#1F212D] bg-[#13141C] p-6 lg:col-span-5 studio-surface-bevel">
            <div className="flex items-center gap-2 border-b border-[#1F212D] pb-4">
              <FileCode2 className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <h2 id="snippet-builder-heading" className="font-display text-lg font-semibold text-[#F5F5F7]">
                Catalog Entry Builder
              </h2>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div>
                <label htmlFor="ob-name" className="block text-[#A1A1AA]">
                  Product Name
                </label>
                <input
                  id="ob-name"
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="mt-1.5 w-full border border-[#1F212D] bg-[#0B0B10] px-3 py-2 text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="ob-slug" className="block text-[#A1A1AA]">
                  URL Slug &amp; ID
                </label>
                <input
                  id="ob-slug"
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="mt-1.5 w-full border border-[#1F212D] bg-[#0B0B10] px-3 py-2 font-mono text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="ob-repo" className="block text-[#A1A1AA]">
                  Repository Name (under <span className="font-mono text-[#C4B5FD]">itsmecuya/</span>)
                </label>
                <input
                  id="ob-repo"
                  type="text"
                  value={repoName}
                  onChange={(e) => setRepoName(e.target.value)}
                  className="mt-1.5 w-full border border-[#1F212D] bg-[#0B0B10] px-3 py-2 font-mono text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="ob-category" className="block text-[#A1A1AA]">
                    Category
                  </label>
                  <input
                    id="ob-category"
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1.5 w-full border border-[#1F212D] bg-[#0B0B10] px-3 py-2 text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ob-status" className="block text-[#A1A1AA]">
                    Initial Status
                  </label>
                  <select
                    id="ob-status"
                    value={targetStatus}
                    onChange={(e) => setTargetStatus(e.target.value as ProductStatus)}
                    className="mt-1.5 w-full border border-[#1F212D] bg-[#0B0B10] px-3 py-2 text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
                  >
                    <option value="in_development">in_development (Locked)</option>
                    <option value="released">released (Public)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-[#1F212D] bg-[#13141C] p-6 lg:col-span-7 studio-surface-bevel">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F212D] pb-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#F5F5F7]">
                  Generated Registration Config
                </h3>
                <p className="font-mono text-[11px] text-[#71717A]">
                  src/data/products.ts · notify-developer-hub.yml
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleCopySnippet()}
                className="inline-flex items-center gap-1.5 border border-[#272937] bg-[#0B0B10] px-3 py-1.5 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
              >
                {copiedCatalog ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Catalog Snippet</span>
                  </>
                )}
              </button>
            </div>

            <pre className="mt-4 overflow-x-auto border border-[#1F212D] bg-[#0B0B10] p-4 font-mono text-xs leading-relaxed text-[#F5F5F7]">
              <code>{generated.catalogSnippet}</code>
            </pre>

            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
              Sender Workflow Env Override (templates/github-workflows/notify-developer-hub.yml)
            </p>
            <pre className="mt-2 overflow-x-auto border border-[#1F212D] bg-[#0B0B10] p-3 font-mono text-xs leading-relaxed text-[#C4B5FD]">
              <code>{generated.workflowEnvLine}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* 3. Automated Catalog Readiness Matrix */}
      <section aria-labelledby="readiness-matrix-heading" className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#1F212D] pb-4">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
            <h2 id="readiness-matrix-heading" className="font-display text-2xl font-bold text-[#F5F5F7]">
              Catalog Integration Readiness Audit
            </h2>
          </div>
          <span className="font-mono text-xs text-[#71717A]">
            Evaluated across all {reports.length} registered entries
          </span>
        </div>

        <div className="divide-y divide-[#1F212D] border-b border-[#1F212D]">
          {reports.map((report) => (
            <article key={report.productId} className="py-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={buildProductPath(report.productId)}
                    className="font-display text-lg font-semibold text-[#F5F5F7] hover:text-[#C4B5FD]"
                  >
                    {report.productName}
                  </Link>
                  <StatusLabel status={report.status} />
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <span className="font-mono tabular-nums text-[#C4B5FD]">
                    {report.passedCount}/{report.totalCount} checks ({report.scorePercent}%)
                  </span>
                  {report.readyForPublicRelease ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Policy Compliant</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-amber-400">
                      <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Action Required</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {report.checks.map((chk) => (
                  <div
                    key={chk.key}
                    className="border border-[#1F212D] bg-[#11121A] p-3 text-xs"
                  >
                    <p
                      className={`font-medium ${
                        chk.passed ? 'text-[#F5F5F7]' : 'text-amber-400'
                      }`}
                    >
                      {chk.passed ? '✓' : '!'} {chk.label}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#71717A]">{chk.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 text-right">
                <Link
                  to={buildDocsPath(report.productId)}
                  className="font-mono text-[11px] text-[#C4B5FD] hover:underline"
                >
                  Open {report.productName} Docs →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
