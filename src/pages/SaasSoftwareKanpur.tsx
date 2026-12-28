import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Globe,
  Layers,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  Smartphone,
} from 'lucide-react';
import { SITE_URL, OG_IMAGES } from '../seo.config';
import { portfolio } from '../data/portfolio';
import { blogPosts } from '../data/blog';
import {
  SAAS_PRICING_TIERS,
  SAAS_CUSTOM_CALLOUT,
  SAAS_COMPARISON_ROWS,
  SAAS_CATEGORIES,
  SAAS_SECURITY_POINTS,
  SAAS_BUILD_PROCESS,
  KANPUR_INDUSTRIAL_ZONES,
  UP_SOFTWARE_CITIES,
  SAAS_FAQS,
} from '../data/saasHub';
import {
  breadcrumbSchema,
  faqSchema,
  hubServiceSchema,
  professionalServiceSchema,
} from '../lib/schema';
import AtAGlanceBox from '../components/conversion/AtAGlanceBox';
import SaasCostEstimator from '../components/conversion/SaasCostEstimator';
import QuickLeadForm from '../components/conversion/QuickLeadForm';
import StickyWhatsAppCta from '../components/conversion/StickyWhatsAppCta';
import ObfuscatedEmail from '../components/ui/ObfuscatedEmail';

const SAAS_NICHE_SERVICES = [
  {
    slug: 'custom-software-kanpur',
    title: 'Custom Business Software (Kanpur)',
    desc: 'Internal tools, billing, inventory & Tally/Excel replacements.',
  },
  {
    slug: 'b2b-saas-development-uttar-pradesh',
    title: 'B2B SaaS MVPs (Uttar Pradesh)',
    desc: 'Multi-tenant PostgreSQL, Razorpay/Stripe billing & RBAC.',
  },
  {
    slug: 'crm-erp-development-kanpur',
    title: 'CRM & ERP Development (Kanpur)',
    desc: 'Custom CRM, school/coaching ERP & dealer portals—zero seat fees.',
  },
];

export default function SaasSoftwareKanpur() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const canonicalUrl = `${SITE_URL}/saas-software-kanpur`;
  const pageTitle = 'Custom Software & B2B SaaS Development Kanpur & UP';
  const pageDesc =
    'Custom business software, ERP, CRM & multi-tenant B2B SaaS development in Kalyanpur, Kanpur & Uttar Pradesh. React, Node/Python & PostgreSQL—100% IP owned.';

  const saasGuides = blogPosts.filter(
    (p) =>
      p.slug === 'custom-software-saas-cost-kanpur-up' ||
      p.slug === 'custom-software-vs-off-the-shelf-kanpur'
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
        <meta property="og:image" content={OG_IMAGES['saas-development'].url} />
        <meta property="og:image:alt" content={OG_IMAGES['saas-development'].alt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={OG_IMAGES['saas-development'].url} />
        <meta name="twitter:image:alt" content={OG_IMAGES['saas-development'].alt} />
        <script type="application/ld+json">
          {JSON.stringify(professionalServiceSchema('₹₹–₹₹₹'))}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(
            hubServiceSchema({
              path: '/saas-software-kanpur',
              name: 'Custom Software & B2B SaaS Development in Kanpur & Uttar Pradesh',
              serviceType: 'Custom Software, ERP, CRM & B2B SaaS Engineering',
              description: pageDesc,
              areaServed: ['Kanpur Nagar', 'Kanpur', 'Uttar Pradesh', 'India'],
            })
          )}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema(SAAS_FAQS, `${canonicalUrl}#faq`))}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: `${SITE_URL}/` },
              { name: 'Custom Software & B2B SaaS (Kanpur & UP)', url: canonicalUrl },
            ])
          )}
        </script>
      </Helmet>

      <main id="main-content" className="min-h-[100svh] pt-28 pb-28 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Hero */}
          <section
            aria-labelledby="saas-hero-h1"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          >
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C518]">
                  <Layers size={14} aria-hidden="true" />
                  B2B SaaS &amp; ERP Engineering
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
                id="saas-hero-h1"
                className="font-display font-bold tracking-tight text-white mb-5"
                style={{ fontSize: 'clamp(2.1rem, 4.7vw, 3.45rem)', lineHeight: 1.08 }}
              >
                Custom Software &amp; B2B SaaS Development in Kanpur &amp; Uttar Pradesh
              </h1>

              <p className="text-base sm:text-lg leading-relaxed max-w-[64ch] text-[#C8C8D2] mb-7">
                I&apos;m <strong className="text-white">Kavya Agrawal</strong>, a full-stack engineer serving Kanpur businesses and remote Indian &amp; global startups—building internal tools, manufacturing ERPs, CRMs, TypeScript dashboards, Next.js App Router apps, and multi-tenant B2B SaaS MVPs with React, Node.js / FastAPI, and PostgreSQL. 100% private GitHub IP ownership and zero per-user licensing fees.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <a
                  href={`https://wa.me/918467078545?text=${encodeURIComponent(
                    'Hi Kavya, I want to discuss custom software or a B2B SaaS build for my business in Kanpur / UP.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] transition-colors min-h-[48px]"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Discuss Your Software on WhatsApp
                </a>
                <a
                  href="#saas-estimator"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white border border-white/30 hover:bg-white/5 transition-colors min-h-[48px]"
                >
                  Estimate Software Cost (INR)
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
                heading="Request a Software / SaaS Quote"
                contextLabel="Custom Software & B2B SaaS (Kanpur & UP)"
              />
            </div>
          </section>

          {/* AEO / GEO Extractable Quick Answer Block */}
          <AtAGlanceBox
            id="saas-at-a-glance"
            title="Custom Software & B2B SaaS in Kanpur & UP — At a Glance"
            summary="Kavya Agrawal designs and engineers internal automation tools, manufacturing ERPs, custom CRMs, and multi-tenant B2B SaaS MVPs for Kanpur industrial zones (Panki, Jajmau, Dada Nagar) and founders across Uttar Pradesh. Clients retain 100% private GitHub IP ownership with zero per-user licensing fees."
            items={[
              { label: 'Typical INR Range', value: '₹45,000 – ₹3,80,000+ (Enterprise ₹4L+)' },
              { label: 'Delivery Timeline', value: '3–5 wks (Tool) · 8–14 wks (SaaS MVP)' },
              { label: 'Core Tech Stack', value: 'React, Next.js, Node/Python, Postgres' },
              { label: 'Ownership & Security', value: '100% GitHub IP · RBAC & RLS ready' },
            ]}
          />

          {/* Comparison Table */}
          <section aria-labelledby="saas-comparison-heading">
            <h2
              id="saas-comparison-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              Why Direct Engineering Beats Legacy Shops &amp; Heavy Agency Retainers
            </h2>
            <p className="text-base text-[#A0A0AA] max-w-[65ch] mb-6">
              Transparent side-by-side tradeoffs on ownership, per-user seat creep, stack security, and engineering access.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#14161F]/75">
              <table className="w-full min-w-[660px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-[#A0A0AA]">
                    <th className="py-4 px-5 font-semibold">Factor</th>
                    <th className="py-4 px-5 font-semibold text-[#F5C518]">Kavya Agrawal (Direct)</th>
                    <th className="py-4 px-5 font-semibold">Legacy Local Shop</th>
                    <th className="py-4 px-5 font-semibold">Large NCR Agency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-[#C8C8D2]">
                  {SAAS_COMPARISON_ROWS.map((row) => (
                    <tr key={row.factor}>
                      <td className="py-4 px-5 font-semibold text-white">{row.factor}</td>
                      <td className="py-4 px-5 text-white">{row.freelance}</td>
                      <td className="py-4 px-5">{row.localShop}</td>
                      <td className="py-4 px-5">{row.ncrAgency}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* What I Build + Niche Routes */}
          <section aria-labelledby="saas-categories-heading">
            <h2
              id="saas-categories-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              Custom Software &amp; SaaS Systems I Build
            </h2>
            <p className="text-base text-[#A0A0AA] max-w-[65ch] mb-8">
              Tailored operational software for Kanpur industrial units, institutions, distributors, and early-stage UP SaaS founders.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {SAAS_CATEGORIES.map((cat) => (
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {SAAS_NICHE_SERVICES.map((svc) => (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className="group rounded-2xl p-5 flex flex-col justify-between gap-3 border border-[#F5C518]/25 bg-[#F5C518]/[0.05] hover:bg-[#F5C518]/[0.1] transition-colors"
                >
                  <div>
                    <h3 className="font-display font-semibold text-base text-white group-hover:text-[#F5C518] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#C8C8D2] mt-1">{svc.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C518]">
                    View service page
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Honest Proof Cross-Links */}
          <section aria-labelledby="saas-proof-heading">
            <h2
              id="saas-proof-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              Architecture Proof &amp; Case Studies
            </h2>
            <p className="text-base text-[#A0A0AA] max-w-[65ch] mb-6">
              Every project is labeled honestly—separating delivered client portals from deployed SaaS prototypes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Link
                to="/work/vectorcyb"
                className="group rounded-2xl p-6 border border-white/10 bg-[#14161F]/75 hover:border-[#F5C518]/40 transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 text-[#F5C518] border border-[#F5C518]/25 mb-3">
                    Prototype · B2B SaaS
                  </span>
                  <h3 className="font-display font-bold text-xl text-white group-hover:text-[#F5C518] transition-colors">
                    VectorCyb Case Study
                  </h3>
                  <p className="text-sm text-[#B4B4C0] mt-2 leading-relaxed">
                    Multi-tenant cybersecurity and vector-search SaaS prototype built with Next.js, FastAPI, Qdrant, and PostgreSQL—illustrating SaaS dashboard architecture and product structure.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C518]">
                  Read VectorCyb case study <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>

              <Link
                to="/work/sgmic-kanpur"
                className="group rounded-2xl p-6 border border-white/10 bg-[#14161F]/75 hover:border-[#F5C518]/40 transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 text-[#86EFAC] border border-[#86EFAC]/30 mb-3">
                    Delivered Client Build
                  </span>
                  <h3 className="font-display font-bold text-xl text-white group-hover:text-[#F5C518] transition-colors">
                    SGMIC Azad Nagar, Kanpur
                  </h3>
                  <p className="text-sm text-[#B4B4C0] mt-2 leading-relaxed">
                    Live bilingual institutional web portal delivered for Saraswati Gyan Mandir Inter College in Kanpur with structured admissions workflows.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C518]">
                  Read SGMIC case study <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </section>

          {/* Security, Ownership & DPDP Act 2023 Block */}
          <section
            aria-labelledby="saas-security-heading"
            className="rounded-3xl p-7 sm:p-9"
            style={{
              background: 'rgba(20, 22, 31, 0.78)',
              border: '1px solid rgba(255, 255, 255, 0.09)',
            }}
          >
            <div className="flex items-center gap-2.5 mb-3">
              <Lock size={20} className="text-[#F5C518]" aria-hidden="true" />
              <h2
                id="saas-security-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-white"
              >
                Security, IP Ownership &amp; DPDP Act 2023 Readiness
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#B4B4C0] max-w-[68ch] mb-6">
              Internal software and B2B SaaS products hold sensitive customer, staff, and billing records. Security, isolation, and clean data ownership are designed in from the schema level.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SAAS_SECURITY_POINTS.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl p-5 bg-[#0B0C10]/70 border border-white/10"
                >
                  <h3 className="font-display font-semibold text-base text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#B4B4C0] leading-relaxed">{item.desc}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 4-Milestone Process */}
          <section aria-labelledby="saas-process-heading">
            <h2
              id="saas-process-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-8"
            >
              4-Milestone Delivery Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SAAS_BUILD_PROCESS.map((item) => (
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

          {/* Pricing Cards + Enterprise Callout */}
          <section aria-labelledby="saas-pricing-heading">
            <h2
              id="saas-pricing-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              Custom Software &amp; B2B SaaS Pricing (INR)
            </h2>
            <p className="text-base text-[#A0A0AA] max-w-[65ch] mb-8">
              One-time milestone engineering fees with full source-code ownership—clearly separated from direct cloud and database bills.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SAAS_PRICING_TIERS.map((tier) => (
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
                      <h3 className="font-display font-bold text-lg text-white leading-snug">
                        {tier.name}
                      </h3>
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
                      `Hi Kavya, I'm interested in the ${tier.name} (${tier.price}) software package.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-colors min-h-[44px] ${
                      tier.featured
                        ? 'bg-[#F5C518] text-[#0B0C10] hover:bg-[#ffcf2d]'
                        : 'text-white border border-white/25 hover:bg-white/5'
                    }`}
                  >
                    Ask About This Tier
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>

            {/* 4th Enterprise Callout */}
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
                    {SAAS_CUSTOM_CALLOUT.name}
                  </h3>
                  <span className="font-display font-bold text-xl text-[#F5C518]">
                    {SAAS_CUSTOM_CALLOUT.price}{' '}
                    <span className="text-xs font-medium text-[#A0A0AA]">
                      ({SAAS_CUSTOM_CALLOUT.priceNote})
                    </span>
                  </span>
                </div>
                <p className="text-sm text-[#B4B4C0] mb-3">
                  {SAAS_CUSTOM_CALLOUT.idealFor} · Delivery: {SAAS_CUSTOM_CALLOUT.timeline}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {SAAS_CUSTOM_CALLOUT.features.map((feat) => (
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
                  `Hi Kavya, I'd like a scoped quote for ${SAAS_CUSTOM_CALLOUT.name} (${SAAS_CUSTOM_CALLOUT.price}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white border border-white/25 hover:bg-white/5 transition-colors min-h-[48px]"
              >
                Request Scoped Quote
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* Interactive Software & SaaS Cost Estimator */}
          <section aria-label="Software and SaaS Cost Estimator">
            <SaasCostEstimator />
          </section>

          {/* Industrial Zones & UP Cities Served */}
          <section
            aria-labelledby="saas-areas-heading"
            className="rounded-3xl p-7 sm:p-9 space-y-6"
            style={{
              background: 'rgba(20, 22, 31, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <div>
              <h2
                id="saas-areas-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
              >
                Kanpur Industrial Zones &amp; Uttar Pradesh Cities Served
              </h2>
              <p className="text-sm sm:text-base text-[#B4B4C0] max-w-[68ch]">
                Based in Kalyanpur, Kanpur (208026) for in-person discovery meetings across Kanpur’s industrial estates and commercial hubs, plus remote sprint demos and GitHub delivery across Uttar Pradesh.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
                Kanpur Industrial Estates &amp; Commercial Hubs
              </h3>
              <ul className="flex flex-wrap gap-2">
                {KANPUR_INDUSTRIAL_ZONES.map((zone) => (
                  <li
                    key={zone}
                    className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm text-[#E4E4EC] bg-white/[0.04] border border-white/10"
                  >
                    {zone}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
                Uttar Pradesh Cities Served Remotely
              </h3>
              <ul className="flex flex-wrap gap-2">
                {UP_SOFTWARE_CITIES.map((city) => (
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

          {/* SaaS Buyer Guides */}
          {saasGuides.length > 0 && (
            <section aria-labelledby="saas-guides-heading">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <h2
                  id="saas-guides-heading"
                  className="font-display font-bold text-2xl sm:text-3xl text-white"
                >
                  Software &amp; SaaS Buyer Guides
                </h2>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5C518] hover:text-white transition-colors"
                >
                  All guides <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {saasGuides.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/blog/${post.slug}`}
                    className="rounded-2xl p-6 flex flex-col justify-between gap-3 border border-white/10 bg-[#14161F]/75 hover:border-[#F5C518]/35 transition-colors"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F5C518]">
                        {post.category} · {post.readTime}
                      </span>
                      <h3 className="font-display font-semibold text-lg text-white mt-2 mb-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-[#A0A0AA] leading-relaxed">{post.excerpt}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                      Read guide <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Cross-Links to Sister Hubs */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              to="/web-developer-kanpur"
              className="rounded-3xl p-6 flex items-center justify-between gap-4 border border-white/10 bg-[#14161F]/80 hover:border-[#F5C518]/35 transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#F5C518]/15 text-[#F5C518] shrink-0">
                  <Globe size={18} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display font-bold text-base sm:text-lg text-white">
                    Need a Fast Business Website?
                  </h2>
                  <p className="text-xs sm:text-sm text-[#A0A0AA] mt-0.5">
                    Explore Web Development in Kanpur &amp; INR estimator.
                  </p>
                </div>
              </div>
              <ArrowRight size={18} className="text-[#F5C518] shrink-0" aria-hidden="true" />
            </Link>

            <Link
              to="/app-developer-kanpur"
              className="rounded-3xl p-6 flex items-center justify-between gap-4 border border-white/10 bg-[#14161F]/80 hover:border-[#F5C518]/35 transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#F5C518]/15 text-[#F5C518] shrink-0">
                  <Smartphone size={18} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display font-bold text-base sm:text-lg text-white">
                    Need an Android or iOS App?
                  </h2>
                  <p className="text-xs sm:text-sm text-[#A0A0AA] mt-0.5">
                    Explore App Development in Kanpur &amp; UP.
                  </p>
                </div>
              </div>
              <ArrowRight size={18} className="text-[#F5C518] shrink-0" aria-hidden="true" />
            </Link>
          </section>

          {/* 7-Question Buyer FAQ */}
          <section aria-labelledby="saas-faq-heading">
            <h2
              id="saas-faq-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-6"
            >
              Frequently Asked Questions
            </h2>
            <div className="space-y-3 max-w-4xl">
              {SAAS_FAQS.map((faq, idx) => {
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
        label="Discuss Software on WhatsApp"
        message="Hi Kavya, I want a quote for custom software or B2B SaaS development in Kanpur / UP."
      />
    </>
  );
}
