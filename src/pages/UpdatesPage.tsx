import { useMemo, useState } from 'react';
import { updatePosts } from '../data/updates';
import type { UpdateCategory } from '../types/hub';
import { filterUpdates } from '../utils/catalog';

const UPDATE_CATEGORIES: ('all' | UpdateCategory)[] = [
  'all',
  'Product Announcements',
  'Development Updates',
  'New Releases',
  'Maintenance Notices',
  'Important Information',
];

export function UpdatesPage() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | UpdateCategory>('all');

  const filteredPosts = useMemo(
    () => filterUpdates(updatePosts, selectedCategory),
    [selectedCategory]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-[#1F212D] pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8B5CF6]">
          Studio Dispatches
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
          News &amp; Updates
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          Official announcements, development notes, release bulletins, and maintenance notices published from ITSME CUYA.
        </p>

        {/* Hairline Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter updates by category"
          className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {UPDATE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`relative pb-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#F5F5F7]'
                    : 'text-[#71717A] hover:text-[#A1A1AA]'
                }`}
              >
                {category === 'all' ? 'All Updates' : category}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#8B5CF6]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </header>

      {filteredPosts.length === 0 ? (
        <div className="border-b border-[#1F212D] py-12">
          <h2 className="font-display text-lg font-semibold text-[#F5F5F7]">
            No Announcements in "{selectedCategory}"
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#A1A1AA]">
            There are currently no published entries under this category. Add announcements in{' '}
            <span className="font-mono text-[#F5F5F7]">src/data/updates.ts</span>.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className="mt-5 border border-[#272937] bg-[#13141C] px-4 py-2 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
          >
            Show All Categories
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#1F212D] border-b border-[#1F212D]">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-12"
            >
              {/* Left Margin Metadata */}
              <div className="lg:col-span-4">
                <p className="text-xs font-medium text-[#C4B5FD]">{post.category}</p>
                <p className="mt-1.5 font-mono text-xs text-[#71717A]">
                  {post.publishedAt ?? 'Hub Baseline Notice'}
                </p>
              </div>

              {/* Right Broadsheet Body */}
              <div className="lg:col-span-8">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-[1.65rem]">
                  {post.title}
                </h2>

                <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[#D4D4D8]">
                  {post.summary}
                </p>

                <div className="mt-5 max-w-[65ch] space-y-3.5 text-sm leading-[1.7] text-[#A1A1AA]">
                  {post.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
