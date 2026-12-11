import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  LifeBuoy,
  Mail,
  MessageSquarePlus,
  ShieldCheck,
} from 'lucide-react';
import { developerProfile } from '../data/developer';
import { useReleases } from '../lib/releases';
import { Link } from '../lib/router';

type IssueReportKind = 'bug' | 'feature';

export function SupportPage() {
  const { products } = useReleases();
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id ?? 'cuyara-core');
  const [reportKind, setReportKind] = useState<IssueReportKind>('bug');
  const [title, setTitle] = useState('');
  const [environmentInfo, setEnvironmentInfo] = useState('Android 14 · arm64-v8a');
  const [description, setDescription] = useState('');
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) ?? products[0],
    [products, selectedProductId]
  );

  const targetIssuesUrl = useMemo(() => {
    if (selectedProduct?.repositoryUrl) {
      return `${selectedProduct.repositoryUrl}/issues/new`;
    }
    return 'https://github.com/itsmecuya/itsme-cuya-developer-hub/issues/new';
  }, [selectedProduct]);

  const formattedMarkdown = useMemo(() => {
    const kindLabel = reportKind === 'bug' ? 'Bug Report' : 'Feature Request';
    const versionText = selectedProduct?.version ? `v${selectedProduct.version}` : 'Not published';
    return `### [${kindLabel}] ${title.trim() || 'Describe issue or request concisely'}

**Product:** ${selectedProduct?.name ?? 'ITSME CUYA Developer Hub'} (${versionText})
**Environment / Device:** ${environmentInfo.trim() || 'Not specified'}

#### Details / Steps
${description.trim() || '- Describe steps to reproduce, expected behavior, and observed behavior.'}

> Privacy Reminder: Never include personal tokens, WhatsApp session files, or API secrets in public issues.`;
  }, [reportKind, title, selectedProduct, environmentInfo, description]);

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(formattedMarkdown);
      setCopiedMarkdown(true);
      window.setTimeout(() => setCopiedMarkdown(false), 2000);
    } catch {
      setCopiedMarkdown(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-[#1F212D] pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
          Community &amp; Issue Tracking
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
          Support &amp; Feedback Center
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          Submit structured bug reports or feature proposals through official ITSME CUYA GitHub Issues without unverified third-party forms or fake ticket queues.
        </p>
      </header>

      {/* 1. Direct Repository Issue Trackers */}
      <section aria-labelledby="official-trackers-heading" className="mt-10">
        <div className="flex items-center gap-2.5 border-b border-[#1F212D] pb-4">
          <LifeBuoy className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
          <h2 id="official-trackers-heading" className="font-display text-2xl font-bold text-[#F5F5F7]">
            Official Issue Trackers
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {products
            .filter((p) => p.status === 'released' && p.repositoryUrl)
            .map((product) => (
              <article
                key={product.id}
                className="flex flex-col justify-between border border-[#1F212D] bg-[#13141C] p-5 studio-surface-bevel"
              >
                <div>
                  <p className="font-mono text-[11px] text-[#8B5CF6]">{product.githubRepo}</p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#F5F5F7]">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    Version {product.version ? `v${product.version}` : 'Baseline'} · Active Support
                  </p>
                </div>
                <a
                  href={`${product.repositoryUrl}/issues`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#C4B5FD] hover:underline"
                >
                  <span>Open GitHub Issues</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}

          <article className="flex flex-col justify-between border border-[#1F212D] bg-[#13141C] p-5 studio-surface-bevel">
            <div>
              <p className="font-mono text-[11px] text-[#8B5CF6]">
                itsmecuya/itsme-cuya-developer-hub
              </p>
              <h3 className="mt-1.5 font-display text-lg font-semibold text-[#F5F5F7]">
                Developer Hub Platform
              </h3>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Website UI, documentation, and release sync issues.
              </p>
            </div>
            <a
              href="https://github.com/itsmecuya/itsme-cuya-developer-hub/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#C4B5FD] hover:underline"
            >
              <span>Open Hub Issues</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </article>
        </div>
      </section>

      {/* 2. Formatted Issue Template Builder */}
      <section aria-labelledby="issue-builder-heading" className="mt-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="border border-[#1F212D] bg-[#13141C] p-6 lg:col-span-5 studio-surface-bevel">
            <div className="flex items-center gap-2 border-b border-[#1F212D] pb-4">
              <MessageSquarePlus className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <h2 id="issue-builder-heading" className="font-display text-lg font-semibold text-[#F5F5F7]">
                Structured Report Builder
              </h2>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div>
                <label htmlFor="support-product" className="block text-[#A1A1AA]">
                  Product / Scope
                </label>
                <select
                  id="support-product"
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="mt-1.5 w-full border border-[#1F212D] bg-[#0B0B10] px-3 py-2 text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
                >
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} ({product.status === 'released' ? 'Released' : 'In Development'})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-[#A1A1AA]">Report Type</span>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setReportKind('bug')}
                    aria-pressed={reportKind === 'bug'}
                    className={`border px-3 py-2 font-medium ${
                      reportKind === 'bug'
                        ? 'border-[#8B5CF6] bg-[#8B5CF6]/15 text-[#F5F5F7]'
                        : 'border-[#1F212D] bg-[#0B0B10] text-[#A1A1AA]'
                    }`}
                  >
                    Bug Report
                  </button>
                  <button
                    type="button"
                    onClick={() => setReportKind('feature')}
                    aria-pressed={reportKind === 'feature'}
                    className={`border px-3 py-2 font-medium ${
                      reportKind === 'feature'
                        ? 'border-[#8B5CF6] bg-[#8B5CF6]/15 text-[#F5F5F7]'
                        : 'border-[#1F212D] bg-[#0B0B10] text-[#A1A1AA]'
                    }`}
                  >
                    Feature Request
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="support-title" className="block text-[#A1A1AA]">
                  Concise Title
                </label>
                <input
                  id="support-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Pairing QR timeout on Android 14"
                  className="mt-1.5 w-full border border-[#1F212D] bg-[#0B0B10] px-3 py-2 text-[#F5F5F7] placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="support-env" className="block text-[#A1A1AA]">
                  Device / OS / Build
                </label>
                <input
                  id="support-env"
                  type="text"
                  value={environmentInfo}
                  onChange={(e) => setEnvironmentInfo(e.target.value)}
                  className="mt-1.5 w-full border border-[#1F212D] bg-[#0B0B10] px-3 py-2 font-mono text-[#F5F5F7] focus:border-[#8B5CF6] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="support-desc" className="block text-[#A1A1AA]">
                  Reproduction Steps or Proposal
                </label>
                <textarea
                  id="support-desc"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Avoid pasting secrets, PATs, or private session tokens."
                  className="mt-1.5 w-full border border-[#1F212D] bg-[#0B0B10] px-3 py-2 text-[#F5F5F7] placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border border-[#1F212D] bg-[#13141C] p-6 lg:col-span-7 studio-surface-bevel">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F212D] pb-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#F5F5F7]">
                  Markdown Issue Preview
                </h3>
                <p className="font-mono text-[11px] text-[#71717A]">
                  Copy formatted Markdown and paste directly into GitHub Issues
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopyMarkdown()}
                  className="inline-flex items-center gap-1.5 border border-[#272937] bg-[#0B0B10] px-3 py-1.5 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
                >
                  {copiedMarkdown ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Markdown</span>
                    </>
                  )}
                </button>
                <a
                  href={targetIssuesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#8B5CF6] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#7C3AED]"
                >
                  <span>Open GitHub Issue Form</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <pre className="mt-4 overflow-x-auto border border-[#1F212D] bg-[#0B0B10] p-4 font-mono text-xs leading-relaxed text-[#F5F5F7] whitespace-pre-wrap">
              <code>{formattedMarkdown}</code>
            </pre>

            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#1F212D] pt-5 text-xs sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F5F5F7]">Privacy &amp; Support Scope</p>
                  <p className="mt-1 leading-relaxed text-[#A1A1AA]">
                    Official support covers Released builds only (
                    {products
                      .filter((p) => p.status === 'released')
                      .map((p) => p.name)
                      .join(', ') || 'Released applications'}
                    ) and Developer Hub infrastructure. No telemetry forms or background tracking run on this page.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F5F5F7]">Official Maintainer Channels</p>
                  <ul className="mt-1 space-y-1 text-[#A1A1AA]">
                    {developerProfile.socialLinks.map((social) => (
                      <li key={social.id}>
                        {social.label}:{' '}
                        {social.url ? (
                          <a
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[#C4B5FD] hover:underline"
                          >
                            {social.handleOrDisplay}
                          </a>
                        ) : (
                          <span className="font-mono text-[#71717A]">{social.handleOrDisplay}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                  <Link to="/docs" className="mt-2 inline-block font-mono text-[11px] text-[#C4B5FD] hover:underline">
                    Browse Troubleshooting Docs →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
