import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { StatusLabel } from '../components/StatusLabel';
import { developerProfile } from '../data/developer';
import { products } from '../data/products';
import { Link } from '../lib/router';
import { buildProductPath } from '../utils/routes';

export function AboutPage() {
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
      {/* Developer Header */}
      <header className="grid grid-cols-1 gap-8 border-b border-[#1F212D] pb-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-[#C4B5FD]">Developer Profile</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#F5F5F7] sm:text-4xl">
            {developerProfile.name}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
            <span className="font-mono text-[#A1A1AA]">{developerProfile.username}</span>
            <span aria-hidden="true" className="text-[#71717A]">·</span>
            <span className="text-[#A1A1AA]">{developerProfile.role}</span>
          </div>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
            {developerProfile.bio}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyUsername}
              className="inline-flex items-center gap-2 border border-[#272937] bg-[#13141C] px-4 py-2 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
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
        {/* Interests & Tech Stack */}
        <section className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
              Development Focus
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
              {developerProfile.interests.map((interest) => (
                <li
                  key={interest}
                  className="border-b border-[#1F212D] pb-2.5 last:border-b-0"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
              Technology Stack
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {developerProfile.techStack.map((group) => (
                <div
                  key={group.group}
                  className="border border-[#1F212D] bg-[#13141C] p-5"
                >
                  <h3 className="text-xs font-semibold text-[#C4B5FD]">
                    {group.group}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#F5F5F7]">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Development Philosophy */}
        <section className="py-12">
          <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
            Development Philosophy
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {developerProfile.philosophy.map((item, idx) => (
              <div
                key={item.title}
                className="border border-[#1F212D] bg-[#13141C] p-6"
              >
                <p className="font-mono text-xs text-[#8B5CF6]">0{idx + 1}.</p>
                <h3 className="mt-2 font-display text-base font-semibold text-[#F5F5F7]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Directory */}
        <section className="py-12">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
              Projects Under {developerProfile.brandName}
            </h2>
            <Link
              to="/products"
              className="text-xs font-medium text-[#C4B5FD] hover:text-[#F5F5F7]"
            >
              Open Full Catalog
            </Link>
          </div>
          <div className="mt-6 divide-y divide-[#1F212D] border border-[#1F212D] bg-[#13141C]">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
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
        </section>

        {/* Social Links & Contact */}
        <section className="py-12">
          <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
            Social Links &amp; Contact
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-[#1F212D] bg-[#13141C] p-5">
              <div className="flex items-center gap-2 text-xs text-[#71717A]">
                <Mail className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                <span>Direct Contact</span>
              </div>
              {developerProfile.contactEmail ? (
                <a
                  href={`mailto:${developerProfile.contactEmail}`}
                  className="mt-2 block font-mono text-xs text-[#C4B5FD] hover:underline break-all"
                >
                  {developerProfile.contactEmail}
                </a>
              ) : (
                <p className="mt-2 font-mono text-xs text-[#A1A1AA]">
                  Contact email slot (configured in src/data/developer.ts)
                </p>
              )}
            </div>

            {developerProfile.socialLinks.map((social) => (
              <div
                key={social.id}
                className="border border-[#1F212D] bg-[#13141C] p-5"
              >
                <p className="text-xs text-[#71717A]">{social.label}</p>
                {social.url ? (
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 font-mono text-xs text-[#C4B5FD] hover:underline"
                  >
                    <span>{social.handleOrDisplay}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="mt-2 font-mono text-xs text-[#A1A1AA]">
                    {social.handleOrDisplay}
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
