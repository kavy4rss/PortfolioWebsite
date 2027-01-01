import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowRight, Calendar, ChevronDown, Clock } from 'lucide-react';
import { getBlogPostBySlug, blogPosts } from '../data/blog';
import { SITE_URL, OG_IMAGES } from '../seo.config';
import { blogPostingSchema, breadcrumbSchema, faqSchema } from '../lib/schema';
import StickyWhatsAppCta from '../components/conversion/StickyWhatsAppCta';
import BlogWidgetRenderer from '../components/blog/BlogWidgetRenderer';

export default function BlogPost() {
  const { slug } = useParams();
  const post = slug ? getBlogPostBySlug(slug) : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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

  const relatedPosts = (() => {
    const postIdx = blogPosts.findIndex((p) => p.slug === post.slug);
    const picked = (post.relatedSlugs ?? [])
      .map((s) => getBlogPostBySlug(s))
      .filter((p): p is NonNullable<typeof p> => Boolean(p) && p!.slug !== post.slug);
    const ring: typeof blogPosts = [];
    for (let offset = 1; offset <= 3; offset++) {
      const candidate = blogPosts[(postIdx + offset) % blogPosts.length];
      if (
        candidate &&
        candidate.slug !== post.slug &&
        !picked.some((x) => x.slug === candidate.slug) &&
        !ring.some((x) => x.slug === candidate.slug)
      ) {
        ring.push(candidate);
      }
    }
    return [...picked, ...ring].slice(0, 4);
  })();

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
        <meta name="twitter:image:alt" content={post.title} />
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
        {post.faqs && post.faqs.length > 0 && (
          <script type="application/ld+json">
            {JSON.stringify(faqSchema(post.faqs, `${canonicalUrl}#faq`))}
          </script>
        )}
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

          <header className="mb-8">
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

          {/* AEO / AI Overview Direct Answer Block */}
          {post.directAnswer && (
            <section
              aria-labelledby="direct-answer-heading"
              className="mb-10 rounded-3xl p-6 sm:p-7 border border-[#F5C518]/25 bg-[#14161F]/80"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                <h2
                  id="direct-answer-heading"
                  className="font-display font-bold text-base sm:text-lg text-white"
                >
                  Direct Answer (TL;DR)
                </h2>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C518]">
                  At a Glance
                </span>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#D4D4DC] mb-4">
                {post.directAnswer.summary}
              </p>
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-4 border-t border-white/[0.08]">
                {post.directAnswer.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#A0A0AA]">
                      {f.label}
                    </dt>
                    <dd className="text-xs sm:text-sm font-medium text-white mt-0.5 leading-snug">
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Reusable Interactive Widget */}
          {post.widget && (
            <div className="mb-10">
              <BlogWidgetRenderer widget={post.widget} />
            </div>
          )}

          {/* Article Sections */}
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

          {/* Visible FAQs (mirrored 1:1 into FAQPage JSON-LD) */}
          {post.faqs && post.faqs.length > 0 && (
            <section aria-labelledby="blog-faq-heading" className="mt-12">
              <h2
                id="blog-faq-heading"
                className="font-display font-bold text-xl sm:text-2xl text-white mb-5"
              >
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {post.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-2xl overflow-hidden border transition-colors"
                      style={{
                        background: 'rgba(20, 22, 31, 0.78)',
                        borderColor: isOpen
                          ? 'rgba(245, 197, 24, 0.35)'
                          : 'rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      <h3 className="m-0">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full min-h-[52px] flex items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-medium text-white"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            size={17}
                            className={`text-[#F5C518] shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>
                      <div
                        className="grid transition-[grid-template-rows,opacity] duration-200 ease-out"
                        style={{
                          gridTemplateRows: isOpen ? '1fr' : '0fr',
                          opacity: isOpen ? 1 : 0,
                        }}
                      >
                        <div className="overflow-hidden">
                          <div className="px-5 pb-5 text-sm leading-relaxed text-[#C8C8D2]">
                            {faq.answer}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Proof Links */}
          {post.proofLinks && post.proofLinks.length > 0 && (
            <section aria-labelledby="blog-proof-heading" className="mt-10">
              <h2 id="blog-proof-heading" className="font-display font-bold text-base text-white mb-3">
                Related Proof &amp; Service Pages
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {post.proofLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold text-[#F5C518] border border-[#F5C518]/30 bg-[#F5C518]/[0.06] hover:bg-[#F5C518]/[0.12] transition-colors"
                  >
                    {link.label}
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Primary CTA */}
          <div
            className="mt-12 rounded-3xl p-7"
            style={{
              background: 'rgba(20, 22, 31, 0.85)',
              border: '1px solid rgba(245, 197, 24, 0.28)',
            }}
          >
            <h2 className="font-display font-bold text-xl text-white mb-2">
              Ready to plan your next project?
            </h2>
            <p className="text-sm text-[#B4B4C0] mb-5">
              Get a clear scope, realistic timeline, and transparent INR quote directly from Kavya Agrawal in Kalyanpur, Kanpur (208026).
            </p>
            <Link
              to={post.ctaHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] transition-colors min-h-[44px]"
            >
              {post.ctaLabel}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* Core Hubs */}
          <section aria-labelledby="blog-hubs-heading" className="mt-10">
            <h2 id="blog-hubs-heading" className="font-display font-bold text-lg text-white mb-4">
              Explore Core Kanpur &amp; UP Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { to: '/web-developer-kanpur', label: 'Website Developer in Kanpur', note: 'INR ₹8k–₹85k · Estimator' },
                { to: '/app-developer-kanpur', label: 'Application Developer in Kanpur & UP', note: 'Android & iOS · INR ₹35k+' },
                { to: '/saas-software-kanpur', label: 'Custom Software & B2B SaaS', note: 'ERPs, CRMs & MVPs · INR ₹45k+' },
                { to: '/graphic-designer-kanpur', label: 'AI & Graphic Design (Kanpur & UP)', note: 'Logos, Print & Social · INR ₹1.5k+' },
              ].map((hub) => (
                <Link
                  key={hub.to}
                  to={hub.to}
                  className="rounded-2xl p-4 border border-white/10 bg-[#14161F]/70 hover:border-[#F5C518]/40 transition-colors flex items-center justify-between gap-3 min-h-[56px]"
                >
                  <div>
                    <p className="font-semibold text-sm text-white">{hub.label}</p>
                    <p className="text-xs text-[#A0A0AA]">{hub.note}</p>
                  </div>
                  <ArrowRight size={14} className="text-[#F5C518] shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>

          {/* Related Guides */}
          {relatedPosts.length > 0 && (
            <section className="mt-14 pt-8 border-t border-white/10">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="font-display font-bold text-lg text-white">Related Guides</h2>
                <Link to="/blog" className="text-xs font-semibold text-[#F5C518] hover:text-white">
                  Browse all {blogPosts.length} guides →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedPosts.map((o) => (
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
          )}
        </article>
      </main>

      <StickyWhatsAppCta />
    </>
  );
}
