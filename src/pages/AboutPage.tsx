import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { StatusLabel } from '../components/StatusLabel';
import { developerProfile } from '../data/developer';
import { useReleases } from '../lib/releases';
import { Link } from '../lib/router';
import { buildProductPath } from '../utils/routes';

export function AboutPage() {
  const { products } = useReleases();
  const [copiedHandle, setCopiedHandle] = useState(false);

  const handleCopyUsername = async () => {
    try {
      await navigator.clipboard.writeText(developerProfile.username);
      setCopiedHandle(true);
      setTimeout(() => setCopiedHandle(false), 2000);
    } catch {
      setCopiedHandle(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Studio Monograph Header */}
      <header className="grid grid-cols-1 gap-10 border-b border-[#1F212D] pb-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
            Developer Monograph
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
            {developerProfile.name}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
            <span className="font-mono text-[#C4B5FD]">{developerProfile.username}</span>
            <span aria-hidden="true" className="text-[#71717A]">·</span>
            <span className="text-[#A1A1AA]">{developerProfile.role}</span>
          </div>
          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-[#D4D4D8]">
            {developerProfile.bio}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyUsername}
              className="inline-flex items-center gap-2 border border-[#272937] bg-[#13141C] px-4 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#3A3D52] studio-surface-bevel"
            >
              {copiedHandle ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Copied {developerProfile.username}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                  <span>Copy Handle ({developerProfile.username})</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <BrandMark variant="showcase" />
        </div>
      </header>

      <div className="divide-y divide-[#1F212D]">
        {/* 01. Focus & Capabilities (Open Hairline Matrix) */}
        <section className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
              01 · Capabilities
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F5F5F7]">
              Development Focus &amp; Stack
            </h2>
            <ul className="mt-6 divide-y divide-[#1F212D] border-t border-b border-[#1F212D] text-sm text-[#A1A1AA]">
              {developerProfile.interests.map((interest) => (
                <li key={interest} className="py-3">
                  {interest}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {developerProfile.techStack.map((group) => (
                <div key={group.group} className="border-t border-[#272937] pt-5">
                  <h3 className="font-mono text-xs font-medium text-[#C4B5FD]">
                    {group.group}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#F5F5F7]">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02. Engineering Principles (Open Editorial Columns) */}
        <section className="py-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
            02 · Principles
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F5F5F7]">
            Development Philosophy
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {developerProfile.philosophy.map((item, idx) => (
              <div key={item.title} className="border-t border-[#272937] pt-5">
                <p className="font-mono text-xs text-[#8B5CF6]">0{idx + 1}.</p>
                <h3 className="mt-2.5 font-display text-base font-semibold text-[#F5F5F7]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 03. Studio Software Index */}
        <section className="py-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#1F212D] pb-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
                03 · Software Index
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#F5F5F7]">
                Projects Under {developerProfile.brandName}
              </h2>
            </div>
            <Link
              to="/products"
              className="text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
            >
              Open Full Catalog →
            </Link>
          </div>

          <div className="divide-y divide-[#1F212D] border-b border-[#1F212D]">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col gap-2 py-4 transition-colors hover:bg-[#13141C]/50 sm:flex-row sm:items-center sm:justify-between sm:px-3"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <Link
                    to={buildProductPath(product.slug)}
                    className="font-display text-sm font-semibold text-[#F5F5F7] hover:text-[#C4B5FD]"
                  >
                    {product.name}
                  </Link>
                  <span className="text-xs text-[#71717A]" aria-hidden="true">·</span>
                  <span className="text-xs text-[#A1A1AA]">{product.category}</span>
                </div>
                <div className="flex items-center gap-4">
                  <StatusLabel status={product.status} />
                  <Link
                    to={buildProductPath(product.slug)}
                    className="inline-flex items-center gap-1 text-xs text-[#C4B5FD] hover:text-[#F5F5F7]"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 border-b border-[#1F212D] pb-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#A1A1AA]">
              New studio products follow the standardized 7-step onboarding workflow (catalog registration, schema validation, GitHub dispatch template <code className="font-mono text-[#F5F5F7]">notify-developer-hub.yml</code>, and Command Center verification).
            </p>
            <div className="flex flex-wrap gap-4 text-xs shrink-0">
              <Link to="/onboarding" className="font-medium text-[#C4B5FD] hover:underline">
                Self-Service Onboarding →
              </Link>
              <Link to="/docs" className="text-[#A1A1AA] hover:text-[#F5F5F7]">
                Documentation →
              </Link>
              <Link to="/support" className="text-[#A1A1AA] hover:text-[#F5F5F7]">
                Support →
              </Link>
            </div>
          </div>
        </section>

        {/* 04. Social Links & Contact */}
        <section className="py-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
            04 · Channels
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F5F5F7]">
            Social Links &amp; Contact
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-t border-[#272937] pt-5">
              <div className="flex items-center gap-2 text-xs text-[#71717A]">
                <Mail className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                <span>Direct Contact</span>
              </div>
              {developerProfile.contactEmail ? (
                <a
                  href={`mailto:${developerProfile.contactEmail}`}
                  className="mt-2.5 block font-mono text-xs text-[#C4B5FD] hover:underline break-all"
                >
                  {developerProfile.contactEmail}
                </a>
              ) : (
                <p className="mt-2.5 text-xs text-[#A1A1AA]">
                  Official contact address unpublished
                </p>
              )}
            </div>

            {developerProfile.socialLinks.map((social) => (
              <div key={social.id} className="border-t border-[#272937] pt-5">
                <p className="text-xs text-[#71717A]">{social.label}</p>
                {social.url ? (
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 font-mono text-xs text-[#C4B5FD] hover:underline"
                  >
                    <span>{social.handleOrDisplay}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="mt-2.5 font-mono text-xs text-[#A1A1AA]">
                    {social.handleOrDisplay}{' '}
                    <span className="font-sans text-[#71717A]">· Unpublished</span>
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
