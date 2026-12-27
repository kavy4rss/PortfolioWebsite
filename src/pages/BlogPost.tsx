import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { getBlogPostBySlug, blogPosts } from '../data/blog';
import { SITE_URL, OG_IMAGES } from '../seo.config';
import { blogPostingSchema, breadcrumbSchema } from '../lib/schema';
import StickyWhatsAppCta from '../components/conversion/StickyWhatsAppCta';

export default function BlogPost() {
  const { slug } = useParams();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <main id="main-content" className="min-h-[100svh] flex flex-col items-center justify-center gap-6 pt-28 px-4">
        <h1 className="font-display font-bold text-3xl text-white">Article not found</h1>
        <Link to="/blog" className="text-sm font-semibold text-[#F5C518] hover:text-white transition-colors">
          ← Back to Buyer Guides
        </Link>
      </main>
    );
  }

  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;
  const ogImg = post.ogImage ? `${SITE_URL}${post.ogImage}` : OG_IMAGES.home.url;
  const others = blogPosts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <Helmet>
        <title>{post.metaTitle}</title>
        <meta name="description" content={post.metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={post.metaTitle} />
        <meta property="og:description" content={post.metaDescription} />
        <meta property="og:image" content={ogImg} />
        <meta property="og:image:alt" content={post.title} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.metaTitle} />
        <meta name="twitter:description" content={post.metaDescription} />
        <meta name="twitter:image" content={ogImg} />
        <script type="application/ld+json">{JSON.stringify(blogPostingSchema(post))}</script>
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: `${SITE_URL}/` },
              { name: 'Blog', url: `${SITE_URL}/blog` },
              { name: post.shortTitle, url: canonicalUrl },
            ])
          )}
        </script>
      </Helmet>

      <main id="main-content" className="min-h-[100svh] pt-28 pb-28 sm:pb-24">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-[#A0A0AA] hover:text-white transition-colors min-h-[44px]"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>All Buyer Guides</span>
            </Link>
          </nav>

          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#A0A0AA] mb-4">
              <span className="font-semibold uppercase tracking-wider text-[#F5C518]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={13} aria-hidden="true" />
                <time dateTime={post.publishedAt}>{post.publishedAt}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} aria-hidden="true" />
                {post.readTime}
              </span>
            </div>

            <h1
              className="font-display font-bold tracking-tight text-white mb-5"
              style={{ fontSize: 'clamp(1.9rem, 4.4vw, 2.9rem)', lineHeight: 1.12 }}
            >
              {post.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#C8C8D2]">
              {post.excerpt}
            </p>
          </header>

          <div className="space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-white mb-3">
                  {section.heading}
                </h2>
                <div className="space-y-4">
                  {section.paragraphs.map((p) => (
                    <p key={p} className="text-base leading-relaxed text-[#C8C8D2]">
                      {p}
                    </p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 list-disc pl-5 text-base leading-relaxed text-[#C8C8D2]">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div
            className="mt-12 rounded-3xl p-7"
            style={{
              background: 'rgba(20, 22, 31, 0.85)',
              border: '1px solid rgba(245, 197, 24, 0.28)',
            }}
          >
            <h2 className="font-display font-bold text-xl text-white mb-2">
              Ready to plan your Kanpur website?
            </h2>
            <p className="text-sm text-[#B4B4C0] mb-5">
              Get a clear scope, realistic timeline, and transparent INR quote directly from Kavya Agrawal.
            </p>
            <Link
              to={post.ctaHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] transition-colors min-h-[44px]"
            >
              {post.ctaLabel}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <section className="mt-14 pt-8 border-t border-white/10">
            <h2 className="font-display font-bold text-lg text-white mb-4">More Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  to={`/blog/${o.slug}`}
                  className="rounded-2xl p-4 border border-white/10 bg-[#14161F]/70 hover:border-[#F5C518]/40 transition-colors"
                >
                  <p className="text-xs font-semibold text-[#F5C518] mb-1">{o.category}</p>
                  <p className="font-semibold text-sm text-white">{o.title}</p>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <StickyWhatsAppCta />
    </>
  );
}
