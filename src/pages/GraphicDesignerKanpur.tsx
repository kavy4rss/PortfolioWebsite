import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Globe,
  Layers,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  Smartphone,
} from 'lucide-react';
import { SITE_URL, OG_IMAGES } from '../seo.config';
import { portfolio } from '../data/portfolio';
import { blogPosts } from '../data/blog';
import {
  DESIGN_PRICING_TIERS,
  DESIGN_CUSTOM_CALLOUT,
  DESIGN_COMPARISON_ROWS,
  DESIGN_CATEGORIES,
  DESIGN_PROCESS,
  DESIGN_KANPUR_LOCALITIES,
  UP_DESIGN_CITIES,
  DESIGN_FAQS,
} from '../data/designHub';
import {
  breadcrumbSchema,
  faqSchema,
  hubServiceSchema,
  professionalServiceSchema,
} from '../lib/schema';
import AtAGlanceBox from '../components/conversion/AtAGlanceBox';
import DesignCostEstimator from '../components/conversion/DesignCostEstimator';
import QuickLeadForm from '../components/conversion/QuickLeadForm';
import StickyWhatsAppCta from '../components/conversion/StickyWhatsAppCta';
import ObfuscatedEmail from '../components/ui/ObfuscatedEmail';

export default function GraphicDesignerKanpur() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const canonicalUrl = `${SITE_URL}/graphic-designer-kanpur`;
  const pageTitle = 'AI Graphic Designer in Kanpur & UP | Logos, Print & Social';
  const pageDesc =
    'Hire Kavya Agrawal, an AI graphic designer in Kalyanpur, Kanpur & UP. Brand kits, logos, 300 DPI print posters, social media packs & Hindi/English designs.';

  const designGuide = blogPosts.find(
    (p) => p.slug === 'graphic-design-ai-design-cost-kanpur-up'
  );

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
        <meta property="og:image:alt" content="AI Graphic Designer in Kanpur and Uttar Pradesh — Kavya Agrawal" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={OG_IMAGES.home.url} />
        <meta name="twitter:image:alt" content="AI Graphic Designer in Kanpur and Uttar Pradesh — Kavya Agrawal" />
        <script type="application/ld+json">
          {JSON.stringify(professionalServiceSchema('₹–₹₹'))}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(
            hubServiceSchema({
              path: '/graphic-designer-kanpur',
              name: 'AI Graphic Design & Visual Branding in Kanpur & Uttar Pradesh',
              serviceType: 'Logo Design, Print Collateral, AI Visuals & Social Media Creatives',
              description: pageDesc,
              areaServed: ['Kanpur Nagar', 'Kanpur', 'Uttar Pradesh', 'India'],
            })
          )}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema(DESIGN_FAQS, `${canonicalUrl}#faq`))}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: `${SITE_URL}/` },
              { name: 'AI & Graphic Design (Kanpur & UP)', url: canonicalUrl },
            ])
          )}
        </script>
      </Helmet>

      <main id="main-content" className="min-h-[100svh] pt-28 pb-28 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Hero */}
          <section
            aria-labelledby="design-hero-h1"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          >
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C518]">
                  <Palette size={14} aria-hidden="true" />
                  AI &amp; Commercial Graphic Design
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs text-[#E4E4EC]"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <MapPin size={12} className="text-[#F5C518]" aria-hidden="true" />
                  Kalyanpur, Kanpur (208026) · Across UP
                </span>
              </div>

              <h1
                id="design-hero-h1"
                className="font-display font-bold tracking-tight text-white mb-5"
                style={{ fontSize: 'clamp(2.1rem, 4.7vw, 3.45rem)', lineHeight: 1.08 }}
              >
                AI Graphic Designer &amp; Visual Branding in Kanpur &amp; Uttar Pradesh
              </h1>

              <p className="text-base sm:text-lg leading-relaxed max-w-[64ch] text-[#C8C8D2] mb-7">
                I&apos;m <strong className="text-white">Kavya Agrawal</strong>, combining AI-accelerated visual concepts with human art direction to design logos, 300 DPI print posters, social media packs, product mockups, and bilingual Hindi/English commercial creatives for businesses across Kanpur and Uttar Pradesh.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <a
                  href={`https://wa.me/918467078545?text=${encodeURIComponent(
                    'Hi Kavya, I need graphic design / AI visual creatives for my business in Kanpur / UP.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] transition-colors min-h-[48px]"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Request Design Quote on WhatsApp
                </a>
                <a
                  href="#design-estimator"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white border border-white/30 hover:bg-white/5 transition-colors min-h-[48px]"
                >
                  Estimate Design Cost (INR)
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#A0A0AA]">
                <span className="inline-flex items-center gap-1.5">
                  <Phone size={14} className="text-[#F5C518]" aria-hidden="true" />
                  <a href={portfolio.profile.phoneHref} className="hover:text-white transition-colors">
                    {portfolio.profile.phone}
                  </a>
                </span>
                <ObfuscatedEmail className="hover:text-white transition-colors" />
              </div>
            </div>

            <div className="lg:col-span-5">
              <QuickLeadForm
                heading="Request a Free Design Quote"
                contextLabel="AI Graphic Design (Kanpur & UP)"
              />
            </div>
          </section>

          {/* AEO / GEO Extractable Quick Answer Block */}
          <AtAGlanceBox
            id="design-at-a-glance"
            title="AI & Graphic Design in Kanpur & UP — At a Glance"
            summary="Kavya Agrawal combines AI-accelerated visual concepts with human art direction to deliver logos, brand kits, 300 DPI CMYK print posters, product mockups, social media packs, and bilingual Hindi/English commercial creatives from Kalyanpur, Kanpur (208026) across Uttar Pradesh."
            items={[
              { label: 'Typical INR Range', value: '₹1,500 – ₹28,000 (Retainer ₹5k–₹15k/mo)' },
              { label: 'Turnaround Time', value: '24–72 hrs (Quick) · 5–8 days (Brand Kit)' },
              { label: 'Print & File Specs', value: '300 DPI CMYK + editable source files' },
              { label: 'Commercial Rights', value: '2 revisions · full rights on payment' },
            ]}
          />

          {/* Comparison Table */}
          <section aria-labelledby="design-comparison-heading">
            <h2
              id="design-comparison-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              AI-Accelerated Design vs Template Shops &amp; Agencies
            </h2>
            <p className="text-base text-[#A0A0AA] max-w-[65ch] mb-6">
              Human brand direction paired with AI concept speed—faster than agencies and far sharper than recycled local templates.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#14161F]/75">
              <table className="w-full min-w-[660px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-[#A0A0AA]">
                    <th className="py-4 px-5 font-semibold">Factor</th>
                    <th className="py-4 px-5 font-semibold text-[#F5C518]">
                      AI-Accelerated Designer (Direct)
                    </th>
                    <th className="py-4 px-5 font-semibold">Cheap Template Shop</th>
                    <th className="py-4 px-5 font-semibold">Traditional Agency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-[#C8C8D2]">
                  {DESIGN_COMPARISON_ROWS.map((row) => (
                    <tr key={row.factor}>
                      <td className="py-4 px-5 font-semibold text-white">{row.factor}</td>
                      <td className="py-4 px-5 text-white">{row.aiDesigner}</td>
                      <td className="py-4 px-5">{row.templateShop}</td>
                      <td className="py-4 px-5">{row.agency}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 6 Design Service Categories */}
          <section aria-labelledby="design-categories-heading">
            <h2
              id="design-categories-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              Graphic &amp; AI Design Services
            </h2>
            <p className="text-base text-[#A0A0AA] max-w-[65ch] mb-8">
              Screen-ready and 300 DPI print-ready visuals crafted cleanly for retail, coaching institutes, exporters, clinics, and startups.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {DESIGN_CATEGORIES.map((cat) => (
                <article
                  key={cat.title}
                  className="rounded-2xl p-6"
                  style={{
                    background: 'rgba(20, 22, 31, 0.72)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <h3 className="font-display font-semibold text-lg text-white mb-2">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[#B4B4C0] leading-relaxed">{cat.desc}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 4-Step Workflow */}
          <section aria-labelledby="design-process-heading">
            <h2
              id="design-process-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-8"
            >
              4-Step Creative Workflow
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {DESIGN_PROCESS.map((item) => (
                <article
                  key={item.step}
                  className="rounded-2xl p-6"
                  style={{
                    background: 'rgba(20, 22, 31, 0.72)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <span className="font-display font-bold text-2xl text-[#F5C518]">
                    {item.step}
                  </span>
                  <h3 className="font-display font-semibold text-lg text-white mt-2 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#B4B4C0] leading-relaxed">{item.detail}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Pricing Cards + Retainer Callout */}
          <section aria-labelledby="design-pricing-heading">
            <h2
              id="design-pricing-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              Graphic Design &amp; AI Design Pricing (INR)
            </h2>
            <p className="text-base text-[#A0A0AA] max-w-[65ch] mb-8">
              Transparent Kanpur &amp; Uttar Pradesh freelance rates—far sharper than agency retainers, with commercial rights and clean print specs included.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DESIGN_PRICING_TIERS.map((tier) => (
                <article
                  key={tier.name}
                  className="rounded-3xl p-7 flex flex-col justify-between gap-6"
                  style={{
                    background: tier.featured
                      ? 'linear-gradient(180deg, rgba(245, 197, 24, 0.08), rgba(20, 22, 31, 0.9))'
                      : 'rgba(20, 22, 31, 0.75)',
                    border: tier.featured
                      ? '1px solid rgba(245, 197, 24, 0.45)'
                      : '1px solid rgba(255, 255, 255, 0.09)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="font-display font-bold text-xl text-white">{tier.name}</h3>
                      {tier.featured && (
                        <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F5C518] text-[#0B0C10]">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="font-display font-bold text-2xl sm:text-3xl text-[#F5C518]">
                      {tier.price}
                    </p>
                    <p className="text-xs text-[#A0A0AA] mt-1 mb-4">Delivery: {tier.timeline}</p>
                    <p className="text-sm text-[#D4D4DC] mb-5">{tier.idealFor}</p>
                    <ul className="space-y-2.5">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-[#C8C8D2]">
                          <CheckCircle2
                            size={16}
                            className="text-[#F5C518] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={`https://wa.me/918467078545?text=${encodeURIComponent(
                      `Hi Kavya, I'm interested in the ${tier.name} (${tier.price}) design package.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-colors min-h-[44px] ${
                      tier.featured
                        ? 'bg-[#F5C518] text-[#0B0C10] hover:bg-[#ffcf2d]'
                        : 'text-white border border-white/25 hover:bg-white/5'
                    }`}
                  >
                    Ask About {tier.name}
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>

            {/* Monthly Retainer Callout */}
            <div
              className="mt-6 rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              style={{
                background: 'rgba(20, 22, 31, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                    {DESIGN_CUSTOM_CALLOUT.name}
                  </h3>
                  <span className="font-display font-bold text-xl text-[#F5C518]">
                    {DESIGN_CUSTOM_CALLOUT.price}{' '}
                    <span className="text-xs font-medium text-[#A0A0AA]">
                      {DESIGN_CUSTOM_CALLOUT.priceNote}
                    </span>
                  </span>
                </div>
                <p className="text-sm text-[#B4B4C0] mb-3">{DESIGN_CUSTOM_CALLOUT.idealFor}</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {DESIGN_CUSTOM_CALLOUT.features.map((feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#D4D4DC]"
                    >
                      <CheckCircle2 size={14} className="text-[#F5C518] shrink-0" aria-hidden="true" />
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={`https://wa.me/918467078545?text=${encodeURIComponent(
                  `Hi Kavya, I'd like details about the Monthly Design Retainer (${DESIGN_CUSTOM_CALLOUT.price}/mo).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white border border-white/25 hover:bg-white/5 transition-colors min-h-[48px]"
              >
                Start Monthly Retainer
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* Interactive Cost Estimator */}
          <section aria-label="Graphic and AI Design Cost Estimator">
            <DesignCostEstimator />
          </section>

          {/* Areas Served */}
          <section
            aria-labelledby="design-areas-heading"
            className="rounded-3xl p-7 sm:p-9 space-y-6"
            style={{
              background: 'rgba(20, 22, 31, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <div>
              <h2
                id="design-areas-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
              >
                Serving Kanpur Localities &amp; Uttar Pradesh Cities
              </h2>
              <p className="text-sm sm:text-base text-[#B4B4C0] max-w-[68ch]">
                Based in Kalyanpur, Kanpur (208026) with in-person print &amp; briefing coordination across Kanpur and fast WhatsApp file delivery across Uttar Pradesh.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
                Kanpur Areas
              </h3>
              <ul className="flex flex-wrap gap-2">
                {DESIGN_KANPUR_LOCALITIES.map((area) => (
                  <li
                    key={area}
                    className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm text-[#E4E4EC] bg-white/[0.04] border border-white/10"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
                Uttar Pradesh Cities Served Remotely
              </h3>
              <ul className="flex flex-wrap gap-2">
                {UP_DESIGN_CITIES.map((city) => (
                  <li
                    key={city}
                    className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm text-[#E4E4EC] bg-[#F5C518]/[0.06] border border-[#F5C518]/20"
                  >
                    {city}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Buyer Guide Card */}
          {designGuide && (
            <section aria-labelledby="design-guide-heading">
              <Link
                to={`/blog/${designGuide.slug}`}
                className="block rounded-3xl p-7 border border-white/10 bg-[#14161F]/75 hover:border-[#F5C518]/40 transition-colors"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F5C518]">
                  {designGuide.category} · {designGuide.readTime}
                </span>
                <h2
                  id="design-guide-heading"
                  className="font-display font-bold text-xl sm:text-2xl text-white mt-2 mb-2"
                >
                  {designGuide.title}
                </h2>
                <p className="text-sm sm:text-base text-[#B4B4C0] max-w-[68ch] mb-4">
                  {designGuide.excerpt}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5C518]">
                  Read full pricing guide <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            </section>
          )}

          {/* Cross-Links to Sister Hubs */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              to="/web-developer-kanpur"
              className="rounded-3xl p-6 flex items-center justify-between gap-4 border border-white/10 bg-[#14161F]/80 hover:border-[#F5C518]/35 transition-colors"
            >
              <div className="flex items-start gap-3">
                <Globe size={18} className="text-[#F5C518] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h2 className="font-display font-bold text-base text-white">Web Development</h2>
                  <p className="text-xs text-[#A0A0AA] mt-0.5">Kanpur sites &amp; SEO</p>
                </div>
              </div>
              <ArrowRight size={16} className="text-[#F5C518] shrink-0" aria-hidden="true" />
            </Link>

            <Link
              to="/app-developer-kanpur"
              className="rounded-3xl p-6 flex items-center justify-between gap-4 border border-white/10 bg-[#14161F]/80 hover:border-[#F5C518]/35 transition-colors"
            >
              <div className="flex items-start gap-3">
                <Smartphone size={18} className="text-[#F5C518] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h2 className="font-display font-bold text-base text-white">App Development</h2>
                  <p className="text-xs text-[#A0A0AA] mt-0.5">Android &amp; iOS apps</p>
                </div>
              </div>
              <ArrowRight size={16} className="text-[#F5C518] shrink-0" aria-hidden="true" />
            </Link>

            <Link
              to="/saas-software-kanpur"
              className="rounded-3xl p-6 flex items-center justify-between gap-4 border border-white/10 bg-[#14161F]/80 hover:border-[#F5C518]/35 transition-colors"
            >
              <div className="flex items-start gap-3">
                <Layers size={18} className="text-[#F5C518] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h2 className="font-display font-bold text-base text-white">Software &amp; SaaS</h2>
                  <p className="text-xs text-[#A0A0AA] mt-0.5">ERPs, CRMs &amp; MVPs</p>
                </div>
              </div>
              <ArrowRight size={16} className="text-[#F5C518] shrink-0" aria-hidden="true" />
            </Link>
          </section>

          {/* 7-Question FAQ */}
          <section aria-labelledby="design-faq-heading">
            <h2
              id="design-faq-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-6"
            >
              Frequently Asked Questions
            </h2>
            <div className="space-y-3 max-w-4xl">
              {DESIGN_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl overflow-hidden"
                    style={{
                      background: 'rgba(20, 22, 31, 0.75)',
                      border: isOpen
                        ? '1px solid rgba(245, 197, 24, 0.35)'
                        : '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-medium text-sm sm:text-base text-white min-h-[52px]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        size={18}
                        className={`text-[#F5C518] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm leading-relaxed text-[#C8C8D2]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <StickyWhatsAppCta
        label="Design Quote on WhatsApp"
        message="Hi Kavya, I want a graphic design or AI visual quote for my business in Kanpur / UP."
      />
    </>
  );
}
