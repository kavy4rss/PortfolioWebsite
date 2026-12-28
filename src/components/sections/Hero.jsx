import { Suspense, lazy, useEffect, useState } from 'react';
import { ArrowDown, Download, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../ui/Badge';
import profilePhoto256 from '../../media/Kavy/IMG_9062-256.webp';
import profilePhoto320 from '../../media/Kavy/IMG_9062-320.webp';
import profilePhoto512 from '../../media/Kavy/IMG_9062-512.webp';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { portfolio } from '../../data/portfolio';
import publicProfile from '../../generated/publicProfile.json';

const HeroDecor = lazy(() => import('../../three/HeroDecor'));

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const [showDecor, setShowDecor] = useState(false);

  useEffect(() => {
    if (reducedMotion || window.innerWidth < 768) return;
    let cancelled = false;
    const enable = () => {
      if (!cancelled) setShowDecor(true);
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(enable, { timeout: 1500 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }
    const timer = setTimeout(enable, 1200);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center pt-24 pb-16 overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background mesh gradient — yellow tones */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 20% 40%, rgba(245,197,24,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 80% 60%, rgba(255,255,255,0.04) 0%, transparent 60%),
            #0B0C10
          `,
        }}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: Text Content (pure CSS compositor entrance, zero JS motion) ── */}
          <div className="flex flex-col gap-6 hero-enter">
            <div>
              <Badge variant="success">Open to Freelance &amp; Full-time</Badge>
            </div>

            <span className="block text-sm font-semibold tracking-[0.18em] uppercase text-[#F5C518]">
              Hi, I&apos;m
            </span>

            <h1 id="hero-heading" className="flex flex-col gap-3">
              <span
                className="font-display font-bold leading-none text-yellow-400 bg-gradient-to-r from-yellow-400 via-amber-200 to-white bg-clip-text text-transparent"
                style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
              >
                {portfolio.profile.name}
              </span>{' '}
              <span
                className="font-display font-semibold text-slate-200 tracking-tight"
                style={{ fontSize: 'clamp(1.05rem, 2.1vw, 1.4rem)', lineHeight: 1.35 }}
              >
                — {portfolio.profile.headline} in {portfolio.profile.city}
              </span>
            </h1>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="warning">Full-Stack &amp; SaaS Engineer</Badge>
              <Badge variant="info">Kanpur &amp; Remote</Badge>
            </div>

            <div className="flex flex-col gap-3 max-w-xl">
              <p id="hero-summary" className="text-base leading-relaxed text-slate-200">
                {portfolio.summary[0]}
                {portfolio.showAge && publicProfile.age !== null ? ` Age: ${publicProfile.age}.` : ''}
              </p>
              <p className="text-base leading-relaxed text-slate-300">
                {portfolio.summary[1]}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 pt-2">
              <Link
                to="/projects"
                id="hero-view-projects"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] rounded-pill font-semibold text-black text-sm transition-transform duration-200 hover:scale-[1.03] hover:shadow-glow-yellow w-full sm:w-auto"
                style={{ background: 'linear-gradient(135deg, #F5C518, #FFE57F)' }}
              >
                <ExternalLink size={15} aria-hidden="true" />
                View Projects
              </Link>
              <Link
                to="/web-developer-kanpur#estimator"
                id="hero-estimate-link"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-pill font-semibold text-sm border border-white/30 text-white hover:border-[#F5C518] hover:text-[#F5C518] bg-transparent transition-colors duration-200 w-full sm:w-auto"
              >
                Estimate Cost
              </Link>
              <a
                href="/resume.pdf"
                download="Kavya_Agrawal_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-download-resume"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-pill font-semibold text-sm border border-yellow-400/40 text-slate-200 hover:text-white hover:border-yellow-400 bg-transparent transition-colors duration-200 w-full sm:w-auto"
                aria-label={`Download ${portfolio.profile.name} Resume PDF`}
                title="Download Resume PDF"
              >
                <Download size={15} aria-hidden="true" />
                Resume PDF
              </a>
            </div>

            {/* 3-second fast paths to live proof & Kanpur/UP service hubs */}
            <nav
              aria-label="Quick service and proof links"
              className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs text-[#A0A0AA]"
            >
              <span className="uppercase tracking-[0.14em] text-[#A0A0AA]">Quick paths:</span>
              <Link to="/web-developer-kanpur" className="text-[#E5E5EA] hover:text-[#F5C518] underline decoration-white/20 underline-offset-4 transition-colors">
                Web Dev
              </Link>
              <Link to="/app-developer-kanpur" className="text-[#E5E5EA] hover:text-[#F5C518] underline decoration-white/20 underline-offset-4 transition-colors">
                App Dev
              </Link>
              <Link to="/saas-software-kanpur" className="text-[#E5E5EA] hover:text-[#F5C518] underline decoration-white/20 underline-offset-4 transition-colors">
                SaaS &amp; ERP
              </Link>
              <Link to="/graphic-designer-kanpur" className="text-[#E5E5EA] hover:text-[#F5C518] underline decoration-white/20 underline-offset-4 transition-colors">
                AI Design
              </Link>
              <Link to="/work/sgmic-kanpur" className="text-[#F5C518] hover:text-white underline decoration-[#F5C518]/40 underline-offset-4 transition-colors">
                SGMIC Case Study
              </Link>
            </nav>
          </div>

          {/* ── Right: Photo + Lazy 3D Decor ── */}
          <div className="relative flex items-center justify-center">
            {showDecor && (
              <div className="hidden md:block absolute inset-0">
                <Suspense fallback={null}>
                  <HeroDecor />
                </Suspense>
              </div>
            )}

            <div className="relative z-10 md:animate-float">
              <div
                className="hidden sm:block absolute -inset-8 rounded-full blur-3xl opacity-25 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #F5C518 0%, rgba(255,255,255,0.3) 60%, transparent 100%)' }}
              />

              <div
                className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-[30px] overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #F5C518, #FFFFFF)',
                  padding: '2px',
                }}
              >
                <div
                  className="w-full h-full rounded-[28px] flex items-center justify-center overflow-hidden"
                  style={{ background: '#13141A' }}
                >
                  <img
                    src={profilePhoto320}
                    srcSet={`${profilePhoto256} 256w, ${profilePhoto320} 320w, ${profilePhoto512} 512w`}
                    sizes="(max-width: 639px) 256px, 320px"
                    alt="Kavya Agrawal — Website and software developer in Kanpur, Uttar Pradesh"
                    className="w-full h-full object-cover object-top"
                    width="320"
                    height="320"
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    draggable={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator — pure CSS compositor animation, anchored bottom center */}
      <div className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 pointer-events-none z-10">
        <span className="text-xs tracking-[0.2em] uppercase" style={{ color: '#A0A0AA' }}>Scroll</span>
        <div className="scroll-bob">
          <ArrowDown size={16} style={{ color: '#F5C518' }} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
