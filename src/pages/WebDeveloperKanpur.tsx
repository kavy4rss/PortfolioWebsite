import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { SITE_URL, OG_IMAGES } from '../seo.config';
import { portfolio } from '../data/portfolio';
import { workCaseStudies } from '../data/work';
import { blogPosts } from '../data/blog';
import {
  KANPUR_FAQS,
  KANPUR_LOCALITIES,
  KANPUR_PRICING_TIERS,
  KANPUR_CUSTOM_CALLOUT,
  MAINTENANCE_PLANS,
  PRICING_TRANSPARENCY,
} from '../data/kanpurHub';
import {
  breadcrumbSchema,
  faqSchema,
  hubServiceSchema,
  professionalServiceSchema,
} from '../lib/schema';
import AtAGlanceBox from '../components/conversion/AtAGlanceBox';
import CostEstimator from '../components/conversion/CostEstimator';
import QuickLeadForm from '../components/conversion/QuickLeadForm';
import StickyWhatsAppCta from '../components/conversion/StickyWhatsAppCta';
import ObfuscatedEmail from '../components/ui/ObfuscatedEmail';

const NICHE_SERVICES = [
  {
    to: '#pricing',
    title: 'Local Business Websites',
    desc: 'Shops, clinics, CAs, real estate & template-free WhatsApp lead flows.',
  },
  {
    to: '/services/ecommerce-website-kanpur',
    title: 'E-Commerce (UPI / Razorpay)',
    desc: 'Leather, textile, retail stores & WhatsApp ordering.',
  },
  {
    to: '/work/sgmic-kanpur',
    title: 'Schools & Kakadeo Coaching',
    desc: 'Bilingual Hindi/English portals & admissions, backed by sgmic.in.',
  },
  {
    to: '/saas-software-kanpur',
    title: 'Custom Software & B2B SaaS',
    desc: 'Remote React/Next.js startup MVPs, ERPs & dashboards.',
  },
];

const PAIN_POINTS = [
  {
    Icon: Zap,
    title: 'Slow template websites lose mobile visitors',
    detail:
      'Heavy page builders stall on everyday 4G/5G phones. Lean React and Next.js builds keep pages responsive and lightweight.',
  },
  {
    Icon: Phone,
    title: 'Buried phone numbers & broken inquiry forms',
    detail:
      'Kanpur buyers want to call or WhatsApp immediately. Every layout puts contact CTAs and crisp trust proof upfront.',
  },
  {
    Icon: ShieldCheck,
    title: 'Agency lock-in & plugin vulnerabilities',
    detail:
      'You work directly with the engineer writing your code, keep 100% domain/repo ownership, and skip fragile plugin chains.',
  },
];

export default function WebDeveloperKanpur() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const canonicalUrl = `${SITE_URL}/web-developer-kanpur`;
  const pageTitle = 'Website Developer in Kanpur | Freelance Web Designer';
  const pageDesc =
    'Hire Kavya Agrawal, a freelance website developer in Kalyanpur, Kanpur. Fast React/Next.js business sites, e-commerce, school portals & local SEO.';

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
        <meta property="og:image" content={OG_IMAGES['website-development-kanpur'].url} />
        <meta property="og:image:alt" content={OG_IMAGES['website-development-kanpur'].alt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={OG_IMAGES['website-development-kanpur'].url} />
        <meta name="twitter:image:alt" content={OG_IMAGES['website-development-kanpur'].alt} />
        <script type="application/ld+json">{JSON.stringify(professionalServiceSchema())}</script>
        <script type="application/ld+json">
          {JSON.stringify(
            hubServiceSchema({
              path: '/web-developer-kanpur',
              name: 'Website Development in Kanpur',
              serviceType: 'Website Development & Local SEO',
              description: pageDesc,
              areaServed: ['Kanpur Nagar', 'Kanpur', 'Uttar Pradesh', 'India'],
            })
          )}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema(KANPUR_FAQS, `${canonicalUrl}#faq`))}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: `${SITE_URL}/` },
              { name: 'Website Developer in Kanpur', url: canonicalUrl },
            ])
          )}
        </script>
      </Helmet>

      <main id="main-content" className="min-h-[100svh] pt-28 pb-28 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Hero */}
          <section aria-labelledby="kanpur-hero-h1" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C518]">
                  Freelance Web Designer &amp; Engineer
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs text-[#E4E4EC]"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <MapPin size={12} className="text-[#F5C518]" aria-hidden="true" />
                  Kalyanpur, Kanpur · 208026
                </span>
              </div>

              <h1
                id="kanpur-hero-h1"
                className="font-display font-bold tracking-tight text-white mb-5"
                style={{ fontSize: 'clamp(2.2rem, 4.9vw, 3.6rem)', lineHeight: 1.08 }}
              >
                Website Developer in Kanpur Built for Real Business Inquiries
              </h1>

              <p className="text-base sm:text-lg leading-relaxed max-w-[62ch] text-[#C8C8D2] mb-7">
                I&apos;m <strong className="text-white">Kavya Agrawal</strong>, a freelance web developer and full-stack engineer in Kalyanpur, Kanpur. I design fast, clean React and Next.js websites, e-commerce stores, and institutional portals for Kanpur businesses—engineered for mobile clarity, strong local SEO, and direct WhatsApp &amp; phone leads.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <a
                  href={`https://wa.me/918467078545?text=${encodeURIComponent(
                    'Hi Kavya, I need a website for my business in Kanpur.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] transition-colors min-h-[48px]"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Get Free Kanpur Quote on WhatsApp
                </a>
                <a
                  href="#estimator"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white border border-white/30 hover:bg-white/5 transition-colors min-h-[48px]"
                >
                  Estimate INR Cost
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#A0A0AA]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-[#F5C518]" aria-hidden="true" />
                  7–14 days for business sites
                </span>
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
                heading="Request a Free Kanpur Quote"
                contextLabel="Website Development in Kanpur"
              />
            </div>
          </section>

          {/* AEO / GEO Extractable Quick Answer Block */}
          <AtAGlanceBox
            id="web-at-a-glance"
            title="Website Development in Kanpur — At a Glance"
            summary="Kavya Agrawal builds custom React and Next.js business websites, Razorpay/UPI e-commerce stores, and bilingual school or coaching portals from Kalyanpur, Kanpur (208026). Every build includes mobile-first UX, direct WhatsApp/phone CTAs, clean on-page SEO, and 100% client ownership of domain, hosting, and source code."
            items={[
              { label: 'Typical INR Range', value: '₹8,000 – ₹85,000 (Web Apps ₹75k+)' },
              { label: 'Delivery Timeline', value: '3–7 days (Starter) · 10–15 days (Growth)' },
              { label: 'Core Tech Stack', value: 'React, Next.js, TypeScript, Tailwind' },
              { label: 'Location & Terms', value: 'Kalyanpur, Kanpur 208026 · 50/50 split' },
            ]}
          />

          {/* Pain Points */}
          <section aria-labelledby="pain-points-heading">
            <h2
              id="pain-points-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              Why Local Businesses Switch From Templates to Clean Engineering
            </h2>
            <p className="text-base text-[#A0A0AA] max-w-[65ch] mb-8">
              Web development services in Kanpur should do more than put up a brochure. Every site is structured around what real local customers actually do on their phones.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PAIN_POINTS.map(({ Icon, title, detail }) => (
                <article
                  key={title}
                  className="rounded-2xl p-6"
                  style={{
                    background: 'rgba(20, 22, 31, 0.72)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#F5C518]/12 text-[#F5C518] mb-4">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="font-display font-semibold text-lg text-white mb-2">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B4B4C0]">{detail}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Services Grid */}
          <section aria-labelledby="kanpur-services-heading">
            <h2
              id="kanpur-services-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              Web Development Services in Kanpur
            </h2>
            <p className="text-base text-[#A0A0AA] max-w-[65ch] mb-8">
              Pick the package tailored to your industry—from neighborhood service businesses and Kakadeo coaching centres to national Next.js SaaS startups.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {NICHE_SERVICES.map((svc) =>
                svc.to.startsWith('#') ? (
                  <a
                    key={svc.title}
                    href={svc.to}
                    className="group rounded-2xl p-6 flex flex-col justify-between gap-4 transition-transform hover:-translate-y-0.5"
                    style={{
                      background: 'rgba(20, 22, 31, 0.72)',
                      border: '1px solid rgba(255, 255, 255, 0.09)',
                    }}
                  >
                    <div>
                      <h3 className="font-display font-semibold text-lg text-white mb-2 group-hover:text-[#F5C518] transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-sm text-[#B4B4C0] leading-relaxed">{svc.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C518]">
                      See packages
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </a>
                ) : (
                  <Link
                    key={svc.to}
                    to={svc.to}
                    className="group rounded-2xl p-6 flex flex-col justify-between gap-4 transition-transform hover:-translate-y-0.5"
                    style={{
                      background: 'rgba(20, 22, 31, 0.72)',
                      border: '1px solid rgba(255, 255, 255, 0.09)',
                    }}
                  >
                    <div>
                      <h3 className="font-display font-semibold text-lg text-white mb-2 group-hover:text-[#F5C518] transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-sm text-[#B4B4C0] leading-relaxed">{svc.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C518]">
                      View details
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                )
              )}
            </div>

            <div
              className="mt-6 rounded-2xl p-6 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-6"
              style={{
                background: 'rgba(20, 22, 31, 0.65)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div>
                <h3 className="font-display font-semibold text-lg text-white mb-2">
                  Local Shops, Clinics, CAs &amp; Service Businesses
                </h3>
                <p className="text-sm text-[#B4B4C0] leading-relaxed">
                  Clean, template-free mobile sites built for real Kanpur buyer behavior—clear service menus, prominent phone and WhatsApp buttons, local schema markup, and fast everyday 4G/5G performance without fragile WordPress plugins.
                </p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg text-white mb-2">
                  Schools &amp; Kakadeo Coaching Institutes
                </h3>
                <p className="text-sm text-[#B4B4C0] leading-relaxed">
                  English/Hindi bilingual navigation, clear batch and course structures, facility pages, and direct admission inquiry forms—backed by the live{' '}
                  <Link to="/work/sgmic-kanpur" className="text-[#F5C518] hover:text-white underline underline-offset-2">
                    SGMIC Azad Nagar Kanpur (sgmic.in)
                  </Link>{' '}
                  case study.
                </p>
              </div>
            </div>
          </section>

          {/* Transparent INR Pricing */}
          <section id="pricing" aria-labelledby="pricing-heading" className="scroll-mt-28">
            <h2
              id="pricing-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              Transparent Website Development Pricing (INR)
            </h2>
            <p className="text-base text-[#A0A0AA] max-w-[65ch] mb-8">
              Clear starting ranges with no hidden agency markups. Domain and hosting renewals stay directly under your own account.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {KANPUR_PRICING_TIERS.map((tier) => (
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
                        <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F5C518] text-[#0B0C10]">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="font-display font-bold text-2xl sm:text-3xl text-[#F5C518]">
                      {tier.price}
                    </p>
                    <p className="text-xs text-[#A0A0AA] mt-1 mb-4">
                      Delivery: {tier.timeline}
                    </p>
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
                      `Hi Kavya, I'm interested in the ${tier.name} (${tier.price}) website package in Kanpur.`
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

            {/* 4th Callout: Custom Web App / SaaS */}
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
                    {KANPUR_CUSTOM_CALLOUT.name}
                  </h3>
                  <span className="font-display font-bold text-xl text-[#F5C518]">
                    {KANPUR_CUSTOM_CALLOUT.price}{' '}
                    <span className="text-xs font-medium text-[#A0A0AA]">
                      ({KANPUR_CUSTOM_CALLOUT.priceNote})
                    </span>
                  </span>
                </div>
                <p className="text-sm text-[#B4B4C0] mb-3">
                  {KANPUR_CUSTOM_CALLOUT.idealFor} · Delivery: {KANPUR_CUSTOM_CALLOUT.timeline}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {KANPUR_CUSTOM_CALLOUT.features.map((feat) => (
                    <span key={feat} className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#D4D4DC]">
                      <CheckCircle2 size={14} className="text-[#F5C518] shrink-0" aria-hidden="true" />
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={`https://wa.me/918467078545?text=${encodeURIComponent(
                  `Hi Kavya, I'd like a scoped quote for ${KANPUR_CUSTOM_CALLOUT.name} (${KANPUR_CUSTOM_CALLOUT.price}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white border border-white/25 hover:bg-white/5 transition-colors min-h-[48px]"
              >
                Request Scoped Quote
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>

            {/* Included vs Not Included Transparency Block */}
            <div
              className="mt-6 rounded-3xl p-6 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-6"
              style={{
                background: 'rgba(11, 12, 16, 0.72)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div>
                <h3 className="font-display font-bold text-base text-white mb-3">
                  Included in Every One-Time Build
                </h3>
                <ul className="space-y-2 text-sm text-[#C8C8D2]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#F5C518] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>100% ownership of source code, domain, and hosting accounts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#F5C518] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{PRICING_TRANSPARENCY.revisions}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#F5C518] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{PRICING_TRANSPARENCY.milestones}</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-display font-bold text-base text-white mb-3">
                  Separate Recurring Costs (Optional / Client-Owned)
                </h3>
                <ul className="space-y-2 text-sm text-[#C8C8D2]">
                  <li>
                    <strong className="text-white">Domain &amp; Hosting:</strong>{' '}
                    {PRICING_TRANSPARENCY.domainHosting} (paid directly to your registrar/host)
                  </li>
                  {MAINTENANCE_PLANS.map((plan) => (
                    <li key={plan.label}>
                      <strong className="text-white">Maintenance ({plan.label}):</strong>{' '}
                      {plan.price}
                    </li>
                  ))}
                  <li className="text-xs text-[#A0A0AA]">
                    Paid third-party APIs, SMS credits, or premium stock licenses are billed directly at cost.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Interactive 60-Second INR Estimator */}
          <section aria-label="Project Cost Estimator">
            <CostEstimator />
          </section>

          {/* Real Work & Honest Case Studies */}
          <section aria-labelledby="work-proof-heading">
            <h2
              id="work-proof-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              Case Studies &amp; Concept Work
            </h2>
            <p className="text-base text-[#A0A0AA] max-w-[65ch] mb-8">
              Every project is labeled honestly—live client deliveries, deployed prototypes, and unlaunched client concepts.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {workCaseStudies.map((item) => (
                <Link
                  key={item.slug}
                  to={`/work/${item.slug}`}
                  className="group rounded-2xl p-6 flex flex-col justify-between gap-4 transition-transform hover:-translate-y-0.5"
                  style={{
                    background: 'rgba(20, 22, 31, 0.72)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 text-[#F5C518] border border-[#F5C518]/25">
                        {item.status}
                      </span>
                      <span className="text-xs text-[#A0A0AA]">{item.location}</span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mb-2 group-hover:text-[#F5C518] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#B4B4C0] leading-relaxed">{item.headline}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C518]">
                    Read full case study
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Local Service Areas */}
          <section
            aria-labelledby="areas-heading"
            className="rounded-3xl p-7 sm:p-9"
            style={{
              background: 'rgba(20, 22, 31, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <h2
              id="areas-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              Areas Served Across Kanpur Nagar &amp; Remote India
            </h2>
            <p className="text-sm sm:text-base text-[#B4B4C0] max-w-[65ch] mb-6">
              Based in Kalyanpur, Kanpur (208026), available for in-person meetings across Kanpur Nagar and remote collaboration nationwide.
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {KANPUR_LOCALITIES.map((area) => (
                <li
                  key={area}
                  className="px-3.5 py-2 rounded-full text-xs sm:text-sm text-[#E4E4EC]"
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  {area}
                </li>
              ))}
            </ul>
          </section>

          {/* Buyer Guides Preview */}
          <section aria-labelledby="guides-heading">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <h2
                  id="guides-heading"
                  className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
                >
                  Kanpur Website Buyer Guides
                </h2>
                <p className="text-sm sm:text-base text-[#A0A0AA]">
                  Honest pricing breakdowns, tech comparisons, and local SEO checklists.
                </p>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5C518] hover:text-white transition-colors"
              >
                View all guides
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {blogPosts
                .filter((p) =>
                  [
                    'website-development-cost-kanpur',
                    'nextjs-vs-wordpress-kanpur',
                    'kanpur-google-maps-ranking-guide',
                    'website-cost-calculator-guide-india',
                    'whatsapp-ordering-website-vs-zomato',
                    'local-seo-google-business-profile-checklist',
                  ].includes(p.slug)
                )
                .map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="rounded-2xl p-6 flex flex-col justify-between gap-3 transition-transform hover:-translate-y-0.5"
                  style={{
                    background: 'rgba(20, 22, 31, 0.72)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F5C518]">
                      {post.category} · {post.readTime}
                    </span>
                    <h3 className="font-display font-semibold text-base text-white mt-2 mb-2">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A0A0AA] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                    Read guide
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* 6-Question FAQ */}
          <section aria-labelledby="kanpur-faq-heading">
            <h2
              id="kanpur-faq-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-6"
            >
              Frequently Asked Questions
            </h2>
            <div className="space-y-3 max-w-4xl">
              {KANPUR_FAQS.map((faq, idx) => {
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

      <StickyWhatsAppCta />
    </>
  );
}
