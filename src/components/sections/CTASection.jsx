import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { trackConversionEvent } from '../../lib/analytics';

const WHATSAPP_URL =
  'https://wa.me/918467078545?text=' +
  encodeURIComponent(
    'Hi Kavya, I visited your portfolio and would like to discuss a website, app, SaaS, or design project.'
  );

export default function CTASection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="section-padding relative overflow-hidden" aria-labelledby="cta-heading">
      {/* Background — yellow glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 100% at 50% 50%, rgba(245,197,24,0.08) 0%, transparent 70%),
            linear-gradient(180deg, transparent 0%, rgba(245,197,24,0.03) 100%)
          `,
        }}
      />

      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(245,197,24,0.5), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)' }} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
          className="flex flex-col items-center gap-6"
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F5C518]">
            Kanpur &amp; Remote · Open for Work
          </p>

          <h2
            id="cta-heading"
            className="font-display font-bold"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Ready to build something{' '}
            <span className="gradient-text">fast &amp; reliable</span>?
          </h2>

          <p className="text-base max-w-xl text-[#B4B4C0]">
            Need a business website, Android/iOS app, custom SaaS portal, or brand visuals in Kanpur, Uttar Pradesh, or remotely? Send a quick brief or chat directly on WhatsApp.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 mt-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="cta-whatsapp-link"
              onClick={() => trackConversionEvent('home_cta_whatsapp_clicked')}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 min-h-[48px] rounded-pill font-semibold text-black text-sm transition-transform duration-200 hover:scale-[1.03]"
              style={{ background: 'linear-gradient(135deg, #F5C518, #FFE57F)' }}
            >
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp +91 84670 78545
            </a>
            <Link
              to="/contact"
              id="cta-contact-link"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 min-h-[48px] rounded-pill font-semibold text-sm border border-white/30 text-white transition-colors duration-200 hover:bg-white/[0.06] hover:border-white/60"
            >
              Send Project Brief
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              to="/projects"
              id="cta-projects-link"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 min-h-[48px] rounded-pill font-semibold text-sm text-[#A0A0AA] hover:text-white transition-colors duration-200"
            >
              See My Work
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
