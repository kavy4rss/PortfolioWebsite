import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MapPin,
  AlertCircle,
} from 'lucide-react';
import { getWorkBySlug, workCaseStudies } from '../data/work';
import { SITE_URL, OG_IMAGES } from '../seo.config';
import { breadcrumbSchema, workCaseStudySchema } from '../lib/schema';
import StickyWhatsAppCta from '../components/conversion/StickyWhatsAppCta';

export default function WorkDetail() {
  const { slug } = useParams();
  const item = slug ? getWorkBySlug(slug) : undefined;

  if (!item) {
    return (
      <main id="main-content" className="min-h-[100svh] flex flex-col items-center justify-center gap-6 pt-28 px-4">
        <h1 className="font-display font-bold text-3xl text-white">Case study not found</h1>
        <Link to="/web-developer-kanpur" className="text-sm font-semibold text-[#F5C518] hover:text-white transition-colors">
          ← Explore Kanpur Web Development
        </Link>
      </main>
    );
  }

  const canonicalUrl = `${SITE_URL}/work/${item.slug}`;
  const ogImg = item.thumbnail ? `${SITE_URL}${item.thumbnail}` : OG_IMAGES.projects.url;
  const related = workCaseStudies.filter((w) => w.slug !== item.slug).slice(0, 2);

  return (
    <>
      <Helmet>
        <title>{item.metaTitle}</title>
        <meta name="description" content={item.metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={item.metaTitle} />
        <meta property="og:description" content={item.metaDescription} />
        <meta property="og:image" content={ogImg} />
        <meta property="og:image:alt" content={item.thumbnailAlt || item.title} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={item.metaTitle} />
        <meta name="twitter:description" content={item.metaDescription} />
        <meta name="twitter:image" content={ogImg} />
        <script type="application/ld+json">{JSON.stringify(workCaseStudySchema(item))}</script>
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: `${SITE_URL}/` },
              { name: 'Kanpur Web Developer', url: `${SITE_URL}/web-developer-kanpur` },
              { name: item.title, url: canonicalUrl },
            ])
          )}
        </script>
      </Helmet>

      <main id="main-content" className="min-h-[100svh] pt-28 pb-28 sm:pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <nav aria-label="Breadcrumb">
            <Link
              to="/web-developer-kanpur"
              className="inline-flex items-center gap-2 text-sm text-[#A0A0AA] hover:text-white transition-colors min-h-[44px]"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to Kanpur Web Development</span>
            </Link>
          </nav>

          {/* Header */}
          <header>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F5C518]/15 text-[#F5C518] border border-[#F5C518]/30">
                {item.status}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#A0A0AA]">
                <MapPin size={13} className="text-[#F5C518]" aria-hidden="true" />
                {item.location}
              </span>
            </div>

            <h1
              className="font-display font-bold tracking-tight text-white mb-4"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', lineHeight: 1.1 }}
            >
              {item.slug === 'vectorcyb' ? `${item.title} Case Study` : item.title}
            </h1>
            <p className="text-base sm:text-lg text-[#C8C8D2] max-w-[65ch] mb-6">
              {item.headline}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {item.liveUrl && item.liveUrlVerified ? (
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] transition-colors min-h-[44px]"
                >
                  Open Live Website
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-[#E4E4EC] bg-white/5 border border-white/10">
                  <AlertCircle size={14} className="text-[#F5C518]" aria-hidden="true" />
                  {item.statusNote}
                </span>
              )}
              <Link
                to={
                  item.relatedServiceSlug.startsWith('/')
                    ? item.relatedServiceSlug
                    : `/services/${item.relatedServiceSlug}`
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white border border-white/25 hover:bg-white/5 transition-colors min-h-[44px]"
              >
                Explore Similar Service
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </header>

          {item.thumbnail && (
            <div className="rounded-3xl overflow-hidden border border-white/10 bg-[#14161F]">
              <img
                src={item.thumbnail}
                alt={item.thumbnailAlt || item.title}
                width={1200}
                height={750}
                loading="eager"
                decoding="async"
                className="w-full h-auto object-cover"
              />
            </div>
          )}

          {/* Problem */}
          <section aria-labelledby="work-problem">
            <h2 id="work-problem" className="font-display font-bold text-2xl text-white mb-3">
              The Problem
            </h2>
            <p className="text-base leading-relaxed text-[#C8C8D2] max-w-[68ch]">{item.problem}</p>
          </section>

          {/* Architecture */}
          <section aria-labelledby="work-arch">
            <h2 id="work-arch" className="font-display font-bold text-2xl text-white mb-4">
              Architecture &amp; Implementation
            </h2>
            <ul className="space-y-3">
              {item.architecture.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#C8C8D2]">
                  <CheckCircle2 size={18} className="text-[#F5C518] shrink-0 mt-1" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* SEO & Performance Approach */}
          <section aria-labelledby="work-seo">
            <h2 id="work-seo" className="font-display font-bold text-2xl text-white mb-4">
              Speed, UX &amp; Local SEO Focus
            </h2>
            <ul className="space-y-3">
              {item.seoAndPerformance.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#C8C8D2]">
                  <CheckCircle2 size={18} className="text-[#F5C518] shrink-0 mt-1" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Outcomes */}
          <section aria-labelledby="work-outcomes">
            <h2 id="work-outcomes" className="font-display font-bold text-2xl text-white mb-4">
              Status &amp; Practical Takeaways
            </h2>
            <ul className="space-y-3">
              {item.outcomes.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#C8C8D2]">
                  <CheckCircle2 size={18} className="text-[#F5C518] shrink-0 mt-1" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Tech Stack */}
          <section aria-labelledby="work-stack">
            <h2 id="work-stack" className="font-display font-bold text-xl text-white mb-4">
              Technology Used
            </h2>
            <div className="flex flex-wrap gap-2">
              {item.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm text-[#E4E4EC] bg-white/5 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section
            className="rounded-3xl p-7 sm:p-9"
            style={{
              background: 'rgba(20, 22, 31, 0.85)',
              border: '1px solid rgba(245, 197, 24, 0.28)',
            }}
          >
            <h2 className="font-display font-bold text-2xl text-white mb-2">
              Need something similar built?
            </h2>
            <p className="text-sm sm:text-base text-[#B4B4C0] mb-5 max-w-[60ch]">
              Let&apos;s discuss scope, timeline, and a transparent INR quote for your Kanpur business or startup.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/web-developer-kanpur#estimator"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] transition-colors min-h-[44px]"
              >
                Estimate Cost in INR
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white border border-white/25 hover:bg-white/5 transition-colors min-h-[44px]"
              >
                Go to Contact Page
              </Link>
            </div>
          </section>

          {/* More Work */}
          <section aria-labelledby="more-work">
            <h2 id="more-work" className="font-display font-bold text-xl text-white mb-4">
              More Case Studies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/work/${r.slug}`}
                  className="rounded-2xl p-5 border border-white/10 bg-[#14161F]/70 hover:border-[#F5C518]/40 transition-colors"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F5C518]">
                    {r.status}
                  </p>
                  <p className="font-display font-bold text-lg text-white mt-1">{r.title}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <StickyWhatsAppCta message={`Hi Kavya, I saw the ${item.title} case study and want to discuss a similar website.`} />
    </>
  );
}
