import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { blogPosts } from '../data/blog';
import { SITE_URL, OG_IMAGES } from '../seo.config';
import { breadcrumbSchema } from '../lib/schema';

export default function BlogIndex() {
  const canonicalUrl = `${SITE_URL}/blog`;
  const pageTitle = 'Web, App, SaaS & SEO Guides | Kanpur & UP — Kavya Agrawal';
  const pageDesc =
    'Practical INR pricing guides, tech stack comparisons, custom software insights, and local SEO checklists for Kanpur and Uttar Pradesh businesses.';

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
        <meta property="og:image" content={OG_IMAGES.home.url} />
        <meta property="og:image:alt" content={OG_IMAGES.home.alt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={OG_IMAGES.home.url} />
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C518] mb-3">
              <BookOpen size={14} aria-hidden="true" />
              Practical Buyer Guides
            </span>
            <h1
              className="font-display font-bold tracking-tight text-white mb-4"
              style={{ fontSize: 'clamp(2.1rem, 4.6vw, 3.3rem)' }}
            >
              Web, App, SaaS &amp; SEO Guides for Kanpur &amp; UP
            </h1>
            <p className="text-base sm:text-lg text-[#C8C8D2] max-w-[62ch]">
              Honest INR pricing breakdowns, tech comparisons, and local SEO checklists for businesses and founders across Kanpur and Uttar Pradesh.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5"
                style={{
                  background: 'rgba(20, 22, 31, 0.78)',
                  border: '1px solid rgba(255, 255, 255, 0.09)',
                }}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#F5C518] font-semibold uppercase tracking-wider mb-3">
                    <span>{post.category}</span>
                    <span className="text-[#6B6B7A]">•</span>
                    <span className="text-[#A0A0AA] normal-case tracking-normal font-normal">
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-xl text-white mb-3 leading-snug">
                    <Link to={`/blog/${post.slug}`} className="hover:text-[#F5C518] transition-colors">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-[#B4B4C0]">{post.excerpt}</p>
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
        </div>
      </main>
    </>
  );
}
