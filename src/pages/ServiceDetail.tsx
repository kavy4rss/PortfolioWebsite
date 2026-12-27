import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { getServiceBySlug, services } from '../data/services';
import { contactInfo } from '../data/social';
import { SITE_URL, OG_IMAGES } from '../seo.config';
import {
  breadcrumbSchema,
  faqSchema,
  professionalServiceSchema,
  serviceSchema,
} from '../lib/schema';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reducedMotion = useReducedMotion();

  if (!service) {
    return (
      <main id="main-content" className="min-h-[100svh] flex flex-col items-center justify-center gap-6 pt-28 px-4">
        <h1 className="font-display font-bold text-3xl text-white">Service not found</h1>
        <Link to="/" className="text-sm font-semibold text-[#F5C518] hover:text-white transition-colors">
          ← Return to Home
        </Link>
      </main>
    );
  }

  const otherServices = services.filter((s) => s.slug !== service.slug);
  const canonicalUrl = `${SITE_URL}/services/${service.slug}`;
  const serviceOg = OG_IMAGES[service.slug as keyof typeof OG_IMAGES] || OG_IMAGES.home;

  return (
    <>
      <Helmet>
        <title>{service.metaTitle}</title>
        <meta name="description" content={service.metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={service.metaTitle} />
        <meta property="og:description" content={service.metaDescription} />
        <meta property="og:image" content={serviceOg.url} />
        <meta property="og:image:alt" content={serviceOg.alt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={service.metaTitle} />
        <meta name="twitter:description" content={service.metaDescription} />
        <meta name="twitter:image" content={serviceOg.url} />
        <meta name="twitter:image:alt" content={serviceOg.alt} />
        <script type="application/ld+json">{JSON.stringify(serviceSchema(service))}</script>
        <script type="application/ld+json">
          {JSON.stringify(
            professionalServiceSchema(
              /(app-|saas|software|crm-erp)/.test(service.slug) ? '₹₹–₹₹₹' : '₹₹'
            )
          )}
        </script>
        <script type="application/ld+json">{JSON.stringify(faqSchema(service.faqs, `${canonicalUrl}#faq`))}</script>
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: `${SITE_URL}/` },
              { name: service.shortTitle, url: canonicalUrl },
            ])
          )}
        </script>
      </Helmet>

      <main id="main-content" className="min-h-[100svh] pt-28 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-[#A0A0AA] hover:text-white transition-colors min-h-[44px]"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </nav>

          {/* Hero */}
          <section aria-labelledby="service-heading" className="mb-14">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F5C518]">
                {service.heroEyebrow}
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill text-xs font-medium text-[#D4D4DC]"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <MapPin size={12} className="text-[#F5C518]" aria-hidden="true" />
                Kanpur, Uttar Pradesh · Remote Worldwide
              </span>
            </div>

            <h1
              id="service-heading"
              className="font-display font-bold tracking-tight text-white mb-5"
              style={{ fontSize: 'clamp(2.1rem, 4.8vw, 3.4rem)' }}
            >
              {service.h1}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed max-w-[65ch] text-[#C8C8D2] mb-7">
              {service.leadSummary}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <Link
                to="/contact"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-pill text-sm font-semibold text-black transition-transform [@media(hover:hover)]:hover:scale-[1.02]"
                style={{ background: 'linear-gradient(135deg, #F5C518, #FFE57F)' }}
              >
                <span>Request Free Project Quote</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={contactInfo.phoneHref}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-pill text-sm font-semibold text-white border border-white/15 bg-white/[0.04] hover:border-[#F5C518]/60 transition-colors"
              >
                <Phone size={15} className="text-[#F5C518]" aria-hidden="true" />
                <span>Call {contactInfo.phone}</span>
              </a>
            </div>
          </section>

          {/* Overview */}
          <section aria-labelledby="service-overview-heading" className="mb-14">
            <div className="glass-card p-6 sm:p-8 border border-white/[0.08]">
              <h2
                id="service-overview-heading"
                className="font-display font-bold text-xl sm:text-2xl text-white mb-4"
              >
                Why Engineering Quality Matters
              </h2>
              <div className="flex flex-col gap-4 text-base leading-relaxed text-[#B5B5C0] max-w-[75ch]">
                {service.overviewParagraphs.map((para) => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
              </div>
            </div>
          </section>

          {/* Deliverables */}
          <section aria-labelledby="service-deliverables-heading" className="mb-14">
            <h2
              id="service-deliverables-heading"
              className="font-display font-bold text-xl sm:text-2xl text-white mb-6"
            >
              What&apos;s Included in Every Build
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {service.deliverables.map((item) => (
                <div
                  key={item.title}
                  className="glass-card p-5 sm:p-6 border border-white/[0.07] flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={18} className="text-[#F5C518] shrink-0" aria-hidden="true" />
                    <h3 className="font-display font-bold text-base sm:text-lg text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-[#A0A0AA]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Engagement Tiers Table (structured for users & featured snippets) */}
          <section aria-labelledby="service-packages-heading" className="mb-14">
            <h2
              id="service-packages-heading"
              className="font-display font-bold text-xl sm:text-2xl text-white mb-6"
            >
              Project Scopes &amp; Typical Timelines
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#13141A]/90">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.08] text-xs uppercase tracking-wider text-[#F5C518]">
                    <th className="py-3.5 px-4 sm:px-6 font-semibold">Scope Tier</th>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold">Ideal For</th>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold">Timeline</th>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold">Core Deliverables</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm text-[#D4D4DC]">
                  {service.packages.map((pkg) => (
                    <tr key={pkg.tier}>
                      <td className="py-4 px-4 sm:px-6 font-semibold text-white whitespace-nowrap">
                        {pkg.tier}
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-[#B5B5C0]">{pkg.idealFor}</td>
                      <td className="py-4 px-4 sm:px-6 text-[#F5C518] font-medium whitespace-nowrap">
                        {pkg.timeline}
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-[#A0A0AA]">{pkg.highlights}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4-Step Process */}
          <section aria-labelledby="service-process-heading" className="mb-14">
            <h2
              id="service-process-heading"
              className="font-display font-bold text-xl sm:text-2xl text-white mb-6"
            >
              Development Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.processSteps.map((step) => (
                <div
                  key={step.title}
                  className="glass-card p-5 border border-white/[0.07] flex flex-col gap-2"
                >
                  <h3 className="font-display font-bold text-sm sm:text-base text-[#F5C518]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A0A0AA]">{step.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Proof & Stack */}
          <section aria-labelledby="service-proof-heading" className="mb-14">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 flex flex-col gap-4">
                <h2
                  id="service-proof-heading"
                  className="font-display font-bold text-xl sm:text-2xl text-white"
                >
                  Live Portfolio Proof
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {service.proofLinks.map((proof) => (
                    <Link
                      key={proof.to}
                      to={proof.to}
                      className="glass-card p-5 border border-white/[0.08] hover:border-[#F5C518]/40 transition-colors flex flex-col justify-between gap-3"
                    >
                      <div>
                        <h3 className="font-display font-bold text-sm text-white mb-1.5">
                          {proof.label}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#A0A0AA]">{proof.summary}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5C518]">
                        Explore <ArrowRight size={12} aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="glass-card p-5 sm:p-6 border border-white/[0.08] flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={18} className="text-[#F5C518]" aria-hidden="true" />
                  <h2 className="font-display font-bold text-base text-white">Core Tech Stack</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {service.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1.5 rounded-lg"
                      style={{
                        background: 'rgba(245, 197, 24, 0.08)',
                        border: '1px solid rgba(245, 197, 24, 0.22)',
                        color: '#F5C518',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="text-xs leading-relaxed text-[#A0A0AA] mt-auto">
                  Full source code ownership, clean Git history, and direct post-launch support included.
                </p>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section aria-labelledby="service-faq-heading" className="mb-14">
            <h2
              id="service-faq-heading"
              className="font-display font-bold text-xl sm:text-2xl text-white mb-6"
            >
              Frequently Asked Questions
            </h2>
            <div className="flex flex-col gap-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="glass-card rounded-2xl overflow-hidden border"
                    style={{
                      borderColor: isOpen ? 'rgba(245,197,24,0.3)' : 'rgba(255,255,255,0.07)',
                      background: isOpen ? 'rgba(245,197,24,0.03)' : 'rgba(255,255,255,0.02)',
                    }}
                  >
                    <h3 id={`service-faq-${idx}`} className="m-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        aria-controls={`service-faq-ans-${idx}`}
                        className="w-full min-h-[44px] flex items-center justify-between p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                      >
                        <span className="font-display font-semibold text-base text-white pr-4">
                          {faq.question}
                        </span>
                        <ChevronDown
                          size={18}
                          className={`shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#F5C518]' : 'text-[#A0A0AA]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <motion.div
                      id={`service-faq-ans-${idx}`}
                      initial={false}
                      animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? 'auto' : 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 pt-1 text-sm sm:text-base leading-relaxed text-[#B5B5C0]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Other Services + Closing CTA */}
          <section aria-label="Related services and contact" className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                to={`/services/${other.slug}`}
                className="glass-card p-6 border border-white/[0.08] hover:border-[#F5C518]/40 transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#F5C518]">
                    Related Service
                  </span>
                  <h3 className="font-display font-bold text-lg text-white mt-1">
                    {other.shortTitle}
                  </h3>
                  <p className="text-sm text-[#A0A0AA] mt-2 line-clamp-2">{other.leadSummary}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5C518]">
                  View Service <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}

            <div
              className="glass-card p-6 border flex flex-col justify-between gap-4"
              style={{
                background: 'linear-gradient(135deg, rgba(245,197,24,0.1), rgba(19,20,26,0.95))',
                borderColor: 'rgba(245,197,24,0.3)',
              }}
            >
              <div>
                <Sparkles size={20} className="text-[#F5C518] mb-2" aria-hidden="true" />
                <h3 className="font-display font-bold text-lg text-white">Ready to Start?</h3>
                <p className="text-sm text-[#B5B5C0] mt-1">
                  Kavya Agrawal · Kanpur, Uttar Pradesh — call {contactInfo.phone} or send your project brief for a clear timeline and quote.
                </p>
              </div>
              <Link
                to="/contact"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-pill text-sm font-semibold text-black"
                style={{ background: 'linear-gradient(135deg, #F5C518, #FFE57F)' }}
              >
                <span>Start Your Project</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
