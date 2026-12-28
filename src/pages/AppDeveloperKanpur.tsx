import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Globe,
  MapPin,
  MessageCircle,
  Phone,
  Smartphone,
} from 'lucide-react';
import { SITE_URL, OG_IMAGES } from '../seo.config';
import { portfolio } from '../data/portfolio';
import { blogPosts } from '../data/blog';
import {
  APP_PRICING_TIERS,
  APP_CUSTOM_CALLOUT,
  APP_COMPARISON_ROWS,
  APP_CATEGORIES,
  APP_BUILD_PROCESS,
  APP_KANPUR_LOCALITIES,
  UP_SERVICE_AREAS,
  APP_FAQS,
} from '../data/appDevHub';
import {
  breadcrumbSchema,
  faqSchema,
  hubServiceSchema,
  professionalServiceSchema,
} from '../lib/schema';
import AtAGlanceBox from '../components/conversion/AtAGlanceBox';
import AppCostEstimator from '../components/conversion/AppCostEstimator';
import QuickLeadForm from '../components/conversion/QuickLeadForm';
import StickyWhatsAppCta from '../components/conversion/StickyWhatsAppCta';
import ObfuscatedEmail from '../components/ui/ObfuscatedEmail';

const APP_NICHE_SERVICES = [
  {
    slug: 'android-ios-app-kanpur',
    title: 'Android & iOS Apps (Kanpur)',
    desc: 'Cross-platform React Native / Expo business & customer apps.',
  },
  {
    slug: 'app-developer-uttar-pradesh',
    title: 'UP Statewide App Development',
    desc: 'Remote delivery across Lucknow, Noida, Agra, Varanasi & Prayagraj.',
  },
  {
    slug: 'school-coaching-app-kanpur',
    title: 'School & Coaching Apps',
    desc: 'Attendance, fee notices, study materials & parent portals.',
  },
];

export default function AppDeveloperKanpur() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const canonicalUrl = `${SITE_URL}/app-developer-kanpur`;
  const pageTitle = 'Application Developer in Kanpur & UP | Android & iOS';
  const pageDesc =
    'Hire Kavya Agrawal, a freelance mobile app developer in Kalyanpur, Kanpur & UP. Android & iOS apps (React Native/Expo), APIs, admin panels & store launch.';

  const appGuides = blogPosts.filter(
    (p) =>
      p.slug === 'mobile-app-development-cost-kanpur-up' ||
      p.slug === 'react-native-vs-flutter-vs-native-kanpur'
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
        <meta property="og:image" content={OG_IMAGES['app-development-kanpur'].url} />
        <meta property="og:image:alt" content={OG_IMAGES['app-development-kanpur'].alt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={OG_IMAGES['app-development-kanpur'].url} />
        <meta name="twitter:image:alt" content={OG_IMAGES['app-development-kanpur'].alt} />
        <script type="application/ld+json">
          {JSON.stringify(professionalServiceSchema('₹₹–₹₹₹'))}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(
            hubServiceSchema({
              path: '/app-developer-kanpur',
              name: 'Mobile Application Development in Kanpur & Uttar Pradesh',
              serviceType: 'Android & iOS Mobile App Development',
              description: pageDesc,
              areaServed: ['Kanpur Nagar', 'Kanpur', 'Uttar Pradesh', 'India'],
            })
          )}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema(APP_FAQS, `${canonicalUrl}#faq`))}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: `${SITE_URL}/` },
              { name: 'Application Developer in Kanpur & UP', url: canonicalUrl },
            ])
          )}
        </script>
      </Helmet>

      <main id="main-content" className="min-h-[100svh] pt-28 pb-28 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Hero */}
          <section
            aria-labelledby="app-hero-h1"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          >
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C518]">
                  <Smartphone size={14} aria-hidden="true" />
                  Android &amp; iOS Engineering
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
                id="app-hero-h1"
                className="font-display font-bold tracking-tight text-white mb-5"
                style={{ fontSize: 'clamp(2.15rem, 4.8vw, 3.55rem)', lineHeight: 1.08 }}
              >
                Application Developer in Kanpur &amp; Uttar Pradesh
              </h1>

              <p className="text-base sm:text-lg leading-relaxed max-w-[62ch] text-[#C8C8D2] mb-7">
                I&apos;m <strong className="text-white">Kavya Agrawal</strong>, a freelance mobile app developer building fast Android and iOS apps (React Native / Expo &amp; Flutter), backend APIs, Razorpay/UPI checkout, and web admin panels for businesses across Kanpur and Uttar Pradesh—with full Play Store, App Store, and source-code ownership.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <a
                  href={`https://wa.me/918467078545?text=${encodeURIComponent(
                    'Hi Kavya, I want to discuss a mobile app for my business in Kanpur / UP.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] transition-colors min-h-[48px]"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Discuss Your App on WhatsApp
                </a>
                <a
                  href="#app-estimator"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white border border-white/30 hover:bg-white/5 transition-colors min-h-[48px]"
                >
                  Estimate App Cost (INR)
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
                heading="Request a Free App Quote"
                contextLabel="Mobile App Development (Kanpur & UP)"
              />
            </div>
          </section>

          {/* AEO / GEO Extractable Quick Answer Block */}
          <AtAGlanceBox
            id="app-at-a-glance"
            title="Mobile App Development in Kanpur & UP — At a Glance"
            summary="Kavya Agrawal builds cross-platform Android and iOS apps (React Native / Expo & Flutter), REST APIs, Razorpay/UPI checkout, and admin web dashboards for Kanpur businesses, schools, coaching institutes, and startups across Uttar Pradesh—with full Play Store, App Store, and source-code ownership."
            items={[
              { label: 'Typical INR Range', value: '₹35,000 – ₹2,80,000+ (MVP to Store)' },
              { label: 'Delivery Timeline', value: '3–5 wks (MVP) · 6–10 wks (Growth)' },
              { label: 'Core Tech Stack', value: 'React Native / Expo, Flutter, Firebase' },
              { label: 'Service Area', value: 'Kanpur 208026 & 11+ UP cities' },
            ]}
          />

          {/* Comparison Table */}
          <section aria-labelledby="app-comparison-heading">
            <h2
              id="app-comparison-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              Why Modern Cross-Platform Apps Beat Agency Retainers
            </h2>
            <p className="text-base text-[#A0A0AA] max-w-[65ch] mb-6">
              How working directly with a freelance React Native / Flutter engineer compares with local template shops and expensive NCR studios.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#14161F]/75">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-[#A0A0AA]">
                    <th className="py-4 px-5 font-semibold">Factor</th>
                    <th className="py-4 px-5 font-semibold text-[#F5C518]">Kavya Agrawal (Direct)</th>
                    <th className="py-4 px-5 font-semibold">Legacy Local Shop</th>
                    <th className="py-4 px-5 font-semibold">Noida / NCR Agency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-[#C8C8D2]">
                  {APP_COMPARISON_ROWS.map((row) => (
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

          {/* App Categories & Dedicated Service Pages */}
          <section aria-labelledby="app-categories-heading">
            <h2
              id="app-categories-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              Types of Mobile Applications Built
            </h2>
            <p className="text-base text-[#A0A0AA] max-w-[65ch] mb-8">
              Focused, practical mobile software built for real workflows—from Kanpur coaching institutes and D2C brands to startups across Uttar Pradesh.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {APP_CATEGORIES.map((cat) => (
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
              {APP_NICHE_SERVICES.map((svc) => (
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

          {/* 4-Milestone Build Process */}
          <section aria-labelledby="app-process-heading">
            <h2
              id="app-process-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-8"
            >
              4-Milestone App Build Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {APP_BUILD_PROCESS.map((item) => (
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

          {/* Pricing Cards + Custom Callout */}
          <section aria-labelledby="app-pricing-heading">
            <h2
              id="app-pricing-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
            >
              Mobile App Development Pricing (INR)
            </h2>
            <p className="text-base text-[#A0A0AA] max-w-[65ch] mb-8">
              Freelancer-accessible pricing grounded in realistic 2026 Indian engineering scope—clearly separated from store and cloud fees.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {APP_PRICING_TIERS.map((tier) => (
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
                      `Hi Kavya, I'm interested in the ${tier.name} (${tier.price}) mobile app package.`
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

            {/* 4th Callout */}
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
                    {APP_CUSTOM_CALLOUT.name}
                  </h3>
                  <span className="font-display font-bold text-xl text-[#F5C518]">
                    {APP_CUSTOM_CALLOUT.price}{' '}
                    <span className="text-xs font-medium text-[#A0A0AA]">
                      ({APP_CUSTOM_CALLOUT.priceNote})
                    </span>
                  </span>
                </div>
                <p className="text-sm text-[#B4B4C0] mb-3">
                  {APP_CUSTOM_CALLOUT.idealFor} · Delivery: {APP_CUSTOM_CALLOUT.timeline}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {APP_CUSTOM_CALLOUT.features.map((feat) => (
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
                  `Hi Kavya, I'd like a scoped quote for ${APP_CUSTOM_CALLOUT.name} (${APP_CUSTOM_CALLOUT.price}).`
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

          {/* Interactive App Cost Estimator */}
          <section aria-label="Mobile App Cost Estimator">
            <AppCostEstimator />
          </section>

          {/* Areas Served: Kanpur + UP Cities */}
          <section
            aria-labelledby="app-areas-heading"
            className="rounded-3xl p-7 sm:p-9 space-y-6"
            style={{
              background: 'rgba(20, 22, 31, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <div>
              <h2
                id="app-areas-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
              >
                Serving Kanpur &amp; Major Cities Across Uttar Pradesh
              </h2>
              <p className="text-sm sm:text-base text-[#B4B4C0] max-w-[68ch]">
                Based in Kalyanpur, Kanpur (208026) with in-person meetings across Kanpur Nagar and remote sprint demos, test builds, and WhatsApp coordination across Uttar Pradesh.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
                Kanpur Localities
              </h3>
              <ul className="flex flex-wrap gap-2">
                {APP_KANPUR_LOCALITIES.map((area) => (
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
                {UP_SERVICE_AREAS.map((city) => (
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

          {/* App Buyer Guides */}
          {appGuides.length > 0 && (
            <section aria-labelledby="app-guides-heading">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <h2
                  id="app-guides-heading"
                  className="font-display font-bold text-2xl sm:text-3xl text-white"
                >
                  Mobile App Buyer Guides
                </h2>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5C518] hover:text-white transition-colors"
                >
                  All guides
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {appGuides.map((post) => (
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
                      Read guide
                      <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Cross-Link to Web Hub */}
          <section
            className="rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            style={{
              background: 'rgba(20, 22, 31, 0.85)',
              border: '1px solid rgba(245, 197, 24, 0.25)',
            }}
          >
            <div className="flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#F5C518]/15 text-[#F5C518] shrink-0">
                <Globe size={20} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display font-bold text-lg sm:text-xl text-white">
                  Only need a fast business website or web app?
                </h2>
                <p className="text-sm text-[#B4B4C0] mt-1">
                  Explore website pricing (₹8,000–₹85,000), local SEO setup, and our 60-second web cost estimator.
                </p>
              </div>
            </div>
            <Link
              to="/web-developer-kanpur"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] transition-colors min-h-[44px]"
            >
              Visit Web Dev Hub
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </section>

          {/* 7-Question Buyer FAQ */}
          <section aria-labelledby="app-faq-heading">
            <h2
              id="app-faq-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-6"
            >
              Frequently Asked Questions
            </h2>
            <div className="space-y-3 max-w-4xl">
              {APP_FAQS.map((faq, idx) => {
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
        label="Discuss App on WhatsApp"
        message="Hi Kavya, I want a quote for mobile app development in Kanpur / UP."
      />
    </>
  );
}
