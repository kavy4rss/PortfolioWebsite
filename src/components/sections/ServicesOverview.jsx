import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Smartphone, Layers } from 'lucide-react';
import { services } from '../../data/services';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const iconMap = {
  'website-development-kanpur': Globe,
  'app-development-kanpur': Smartphone,
  'saas-development': Layers,
};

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
              Website, App &amp; SaaS Development
            </h2>
            <p className="mt-3 text-sm sm:text-base max-w-xl text-[#A0A0AA]">
              Dedicated software, website, and Flutter mobile app engineering for Kanpur businesses and global startups.
            </p>
          </div>
          <Link
            to="/client-concepts"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5C518] hover:text-white transition-colors shrink-0"
          >
            Explore Client Concepts <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((svc, idx) => {
            const Icon = iconMap[svc.slug] || Globe;
            return (
              <motion.div
                key={svc.slug}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : idx * 0.08 }}
              >
                <Link
                  to={`/services/${svc.slug}`}
                  className="glass-card p-6 h-full flex flex-col gap-4 border border-white/[0.08] hover:border-[#F5C518]/35 transition-all duration-200 group"
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#F5C518]/10 border border-[#F5C518]/25 text-[#F5C518]">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3
                    id={`home-service-${svc.slug}`}
                    className="font-display font-bold text-lg text-white group-hover:text-[#F5C518] transition-colors"
                  >
                    {svc.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A0A0AA] flex-1">
                    {svc.leadSummary}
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
