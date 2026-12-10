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
      <header className="border-b border-[#1F212D] pb-8">
        <h1 className="font-display text-3xl font-bold text-[#F5F5F7] sm:text-4xl">
          News &amp; Updates
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          Official announcements, development notes, release bulletins, and maintenance notices published from ITSME CUYA.
        </p>

        <div
          role="group"
          aria-label="Filter updates by category"
          className="mt-8 inline-flex flex-wrap items-center gap-1 border border-[#1F212D] bg-[#13141C] p-1"
        >
          {UPDATE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#8B5CF6] text-white'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                }`}
              >
                {category === 'all' ? 'All Updates' : category}
              </button>
            );
          })}
        </div>
      </header>

      {filteredPosts.length === 0 ? (
        <div className="mt-10 border border-[#1F212D] bg-[#13141C] p-8">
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
            className="mt-4 border border-[#272937] bg-[#0B0B10] px-4 py-2 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
          >
            Show All Categories
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-6">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="border border-[#1F212D] bg-[#13141C] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                <span className="font-medium text-[#C4B5FD]">{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.publishedAt ?? 'Hub Baseline Notice'}</span>
              </div>

              <h2 className="mt-3 font-display text-xl font-semibold text-[#F5F5F7] sm:text-2xl">
                {post.title}
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#F5F5F7]">
                {post.summary}
              </p>

              <div className="mt-5 max-w-3xl space-y-3 border-t border-[#1F212D] pt-5 text-sm leading-relaxed text-[#A1A1AA]">
                {post.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
