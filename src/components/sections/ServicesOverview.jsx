import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Smartphone, Layers, ShoppingBag } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const CORE_SERVICES = [
  {
    slug: 'website-development-kanpur',
    to: '/web-developer-kanpur',
    title: 'Website Developer in Kanpur',
    summary:
      'Template-free React & Next.js websites for local shops, clinics, CAs, schools & Kakadeo coaching institutes—with bilingual support, local SEO, and WhatsApp leads.',
    Icon: Globe,
  },
  {
    slug: 'app-development-kanpur',
    to: '/app-developer-kanpur',
    title: 'Application Developer in Kanpur',
    summary:
      'Cross-platform Android & iOS apps (React Native / Expo & Flutter) for businesses, schools, coaching portals, booking flows & UP startups with full store ownership.',
    Icon: Smartphone,
  },
  {
    slug: 'saas-development',
    to: '/saas-software-kanpur',
    title: 'Custom Software & B2B SaaS',
    summary:
      'Internal business tools, ERPs, CRMs & multi-tenant B2B SaaS MVPs built with React, Next.js, Node/FastAPI & PostgreSQL—100% IP owned and zero per-seat fees.',
    Icon: Layers,
  },
  {
    slug: 'ecommerce-website-kanpur',
    to: '/services/ecommerce-website-kanpur',
    title: 'E-Commerce Website Kanpur',
    summary:
      'Commission-free online stores for Kanpur leather exporters, textile sellers, retail brands & food kitchens with Razorpay/UPI checkout and WhatsApp ordering.',
    Icon: ShoppingBag,
  },
];

export default function ServicesOverview() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="section-padding" aria-labelledby="services-overview-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3 text-[#F5C518]">
              Services · Kanpur &amp; Remote
            </p>
            <h2
              id="services-overview-heading"
              className="font-display font-bold"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}
            >
              Website, App, SaaS &amp; E-Commerce Development
            </h2>
            <p className="mt-3 text-sm sm:text-base max-w-xl text-[#A0A0AA]">
              Four focused engineering pillars for Kanpur businesses, institutions, and remote startups across India.
            </p>
          </div>
          <Link
            to="/client-concepts"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5C518] hover:text-white transition-colors shrink-0"
          >
            Explore Client Concepts <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CORE_SERVICES.map(({ slug, to, title, summary, Icon }, idx) => (
            <motion.div
              key={slug}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reducedMotion ? 0 : 0.35,
                delay: reducedMotion ? 0 : idx * 0.06,
              }}
            >
              <Link
                to={to}
                className="glass-card p-6 sm:p-7 h-full flex flex-col gap-4 border border-white/[0.08] hover:border-[#F5C518]/35 transition-all duration-200 group"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#F5C518]/10 border border-[#F5C518]/25 text-[#F5C518]">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3
                  id={`home-service-${slug}`}
                  className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-[#F5C518] transition-colors"
                >
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A0A0AA] flex-1">
                  {summary}
                </p>
                <div className="pt-3 border-t border-white/[0.06]">
                  <span
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#F5C518] border transition-colors duration-200 group-hover:bg-[#F5C518]/10 group-hover:border-[#F5C518]"
                    style={{
                      borderColor: 'rgba(245, 197, 24, 0.35)',
                      borderRadius: '8px',
                    }}
                  >
                    Explore Service &amp; Pricing <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
