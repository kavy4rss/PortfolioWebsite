import { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, Sparkles, X } from 'lucide-react';
import { blogPosts, BLOG_PILLARS, type BlogPost } from '../data/blog';
import { SITE_URL, OG_IMAGES } from '../seo.config';
import { breadcrumbSchema } from '../lib/schema';

function matchesPillar(post: BlogPost, pillar: string): boolean {
  if (pillar === 'All') return true;
  if (pillar === 'Local Guides') return !post.pillar;
  return post.pillar === pillar;
}

export default function BlogIndex() {
  const [activePillar, setActivePillar] = useState<string>('All');
  const [query, setQuery] = useState('');

  const canonicalUrl = `${SITE_URL}/blog`;
  const pageTitle = 'Web, App, SaaS & SEO Guides | Kanpur & UP — Kavya Agrawal';
  const pageDesc =
    'Practical INR pricing guides, interactive checklists, tech comparisons, AI workflows, and local SEO playbooks for Kanpur, UP, and Indian founders.';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter((post) => {
      if (!matchesPillar(post, activePillar)) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activePillar, query]);

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={canonicalUrl} />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:image" content={OG_IMAGES.blog.url} />
        <meta property="og:image:alt" content={OG_IMAGES.blog.alt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={OG_IMAGES.blog.url} />
        <meta name="twitter:image:alt" content={OG_IMAGES.blog.alt} />
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: `${SITE_URL}/` },
              { name: 'Blog', url: canonicalUrl },
            ])
          )}
        </script>
      </Helmet>

      <main id="main-content" className="min-h-[100svh] pt-28 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C518]">
                <BookOpen size={14} aria-hidden="true" />
                Practical Buyer Guides
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[#D4D4DC]">
                {blogPosts.length} guides
              </span>
            </div>
            <h1
              className="font-display font-bold tracking-tight text-white mb-4"
              style={{ fontSize: 'clamp(2.1rem, 4.6vw, 3.3rem)' }}
            >
              Web, App, SaaS &amp; SEO Guides for Kanpur &amp; UP
            </h1>
            <p className="text-base sm:text-lg text-[#C8C8D2] max-w-[66ch]">
              Honest INR pricing breakdowns, interactive checklists, tech comparisons, AI workflows, and local SEO playbooks for businesses and founders across Kanpur and India.
            </p>
          </header>

          {/* Search + Category Filter Chips */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1"
              role="group"
              aria-label="Filter guides by topic"
            >
              {BLOG_PILLARS.map((pillar) => {
                const active = activePillar === pillar;
                const count = blogPosts.filter((p) => matchesPillar(p, pillar)).length;
                return (
                  <button
                    key={pillar}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActivePillar(pillar)}
                    className={`shrink-0 min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#F5C518] text-black border-[#F5C518]'
                        : 'bg-white/[0.04] text-[#D4D4DC] border-white/15 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {pillar} <span className={active ? 'opacity-75' : 'text-[#A0A0AA]'}>({count})</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A0A0AA] pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides, tools, SEO..."
                aria-label="Search blog guides"
                className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-xl text-sm text-white placeholder-[#A0A0AA] bg-[#14161F]/90 border border-white/15 focus:outline-none focus:border-[#F5C518]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg text-[#A0A0AA] hover:text-white"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-3xl p-10 text-center border border-white/10 bg-[#14161F]/70">
              <p className="text-white font-semibold mb-2">No guides match your filter.</p>
              <p className="text-sm text-[#A0A0AA] mb-4">
                Try another keyword or switch back to all guides.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActivePillar('All');
                  setQuery('');
                }}
                className="inline-flex items-center px-5 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold text-black bg-[#F5C518] hover:bg-[#FFE57F] transition-colors"
              >
                Show All {blogPosts.length} Guides
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post) => (
                <article
                  key={post.slug}
                  className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5 border border-white/[0.09] hover:border-[#F5C518]/35 transition-colors"
                  style={{ background: 'rgba(20, 22, 31, 0.78)' }}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#F5C518] font-semibold uppercase tracking-wider mb-3">
                      <span>{post.category}</span>
                      <span className="text-[#A0A0AA]">•</span>
                      <span className="text-[#A0A0AA] normal-case tracking-normal font-normal">
                        {post.readTime}
                      </span>
                      {post.widget && (
                        <span className="ml-auto inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#F5C518]/12 text-[#F5C518] border border-[#F5C518]/30">
                          <Sparkles size={10} aria-hidden="true" />
                          Interactive
                        </span>
                      )}
                    </div>
                    <h2 className="font-display font-bold text-xl text-white mb-3 leading-snug">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="hover:text-[#F5C518] transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-sm leading-relaxed text-[#B4B4C0]">
                      {post.excerpt}
                    </p>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5C518] hover:text-white transition-colors min-h-[44px]"
                  >
                    Read full guide
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
