import { useState, useRef, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight, ArrowUpRight, Eye, Sparkles } from 'lucide-react';
import {
  clientConcepts,
  clientConceptCategories,
  type ClientConcept,
  type ClientConceptCategory,
} from '../data/clientConcepts';
import { SITE_URL, OG_IMAGE } from '../seo.config';
import { breadcrumbSchema, clientConceptsCollectionSchema } from '../lib/schema';
import { useReducedMotion } from '../hooks/useReducedMotion';
import ConceptDetailModal from '../components/concepts/ConceptDetailModal';

interface ConceptCardProps {
  concept: ClientConcept;
  index: number;
  reducedMotion: boolean;
  onSelect: (concept: ClientConcept, triggerEl: HTMLElement | null) => void;
}

function ConceptCard({ concept, index, reducedMotion, onSelect }: ConceptCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleCardClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('a, button')) return;
    onSelect(concept, e.currentTarget);
  };

  return (
    <motion.div
      layout={!reducedMotion}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={
        reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.96, transition: { duration: 0.15, delay: 0 } }
      }
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reducedMotion ? 0 : 0.25,
        delay: reducedMotion ? 0 : Math.min(index * 0.05, 0.2),
        ease: 'easeOut',
      }}
      className="h-full"
    >
      <article
        onClick={handleCardClick}
        className="group relative h-full flex flex-col overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#13141A]/90 md:backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.42)] transition-all duration-300 cursor-pointer [@media(hover:hover)]:hover:-translate-y-1.5 [@media(hover:hover)]:hover:border-[#F5C518]/30 [@media(hover:hover)]:hover:shadow-[0_16px_44px_rgba(0,0,0,0.55)]"
      >
        {/* 16:10 Thumbnail with skeleton placeholder */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0F14] border-b border-white/[0.06]">
          {!imageLoaded && (
            <div
              className={`absolute inset-0 bg-white/[0.04] ${
                reducedMotion ? '' : 'animate-pulse'
              }`}
              aria-hidden="true"
            />
          )}
          <img
            src={concept.thumbnail}
            srcSet={concept.thumbnailSrcSet}
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
            alt={concept.thumbnailAlt}
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-300 [@media(hover:hover)]:group-hover:scale-[1.04] ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#13141A]/75 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Body */}
        <div className="flex flex-col flex-1 gap-4 p-5 sm:p-6">
          {/* Category + Status */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#F5C518]">
              {concept.category}
            </span>
            <span
              className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#A8A8B3',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#A8A8B3]" aria-hidden="true" />
              {concept.status}
            </span>
          </div>

          {/* Title & Summary */}
          <div className="flex flex-col gap-1.5">
            <h2 className="font-display font-bold text-lg sm:text-xl text-white leading-snug">
              {concept.title}
            </h2>
            <p className="text-base leading-relaxed text-[#A0A0AA] line-clamp-2 max-w-[65ch]">
              {concept.summary}
            </p>
          </div>

          {/* Cross-reference for Funnel Fix Pro & Vyoamax */}
          {concept.featuredProjectSlug && (
            <div>
              <Link
                to={`/projects/${concept.featuredProjectSlug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C518] hover:text-white transition-colors py-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
              >
                <span>Also featured in Projects</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          )}

          {/* 3-4 Tech/Feature Tags */}
          <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
            {concept.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 rounded-lg"
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  color: '#B5B5C0',
                  border: '1px solid rgba(255, 255, 255, 0.07)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-white/[0.06]">
            <a
              href={concept.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-black transition-transform [@media(hover:hover)]:hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
              style={{ background: 'linear-gradient(135deg, #F5C518, #FFE57F)' }}
            >
              <span>Live Preview</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={(e) => onSelect(concept, e.currentTarget)}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-white bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
            >
              <Eye size={14} aria-hidden="true" />
              <span>Details</span>
            </button>
          </div>
        </div>
      </article>
    </motion.div>
  );
}

export default function ClientConcepts() {
  const [activeFilter, setActiveFilter] = useState<'All' | ClientConceptCategory>('All');
  const [selectedConcept, setSelectedConcept] = useState<ClientConcept | null>(null);
  const triggerElRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  const filtered =
    activeFilter === 'All'
      ? clientConcepts
      : clientConcepts.filter((c) => c.category === activeFilter);

  const handleOpenDetails = useCallback(
    (concept: ClientConcept, triggerEl: HTMLElement | null) => {
      triggerElRef.current = triggerEl;
      setSelectedConcept(concept);
    },
    []
  );

  const handleCloseDetails = useCallback(() => {
    setSelectedConcept(null);
    const elToFocus = triggerElRef.current;
    triggerElRef.current = null;
    if (elToFocus && typeof elToFocus.focus === 'function') {
      requestAnimationFrame(() => elToFocus.focus());
    }
  }, []);

  const pageTitle = 'Client Concepts — Kavya Agrawal | Business Websites & Web App Concepts';
  const pageDesc =
    'Explore 6 live websites and web applications designed and built by Kavya Agrawal for real businesses—spanning food & beverage, consulting, events, SaaS, and 3D portfolios.';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={`${SITE_URL}/client-concepts`} />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/client-concepts`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: `${SITE_URL}/` },
              { name: 'Projects', url: `${SITE_URL}/projects` },
              { name: 'Client Concepts', url: `${SITE_URL}/client-concepts` },
            ])
          )}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(clientConceptsCollectionSchema(clientConcepts))}
        </script>
      </Helmet>

      <main
        id="main-content"
        className="relative min-h-[100svh] pt-28 pb-20 overflow-x-clip"
        style={{
          paddingLeft: 'env(safe-area-inset-left)',
          paddingRight: 'env(safe-area-inset-right)',
        }}
      >
        {/* Subtle hero ambient gradient (lightweight, disabled heavy blur on mobile) */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[420px] opacity-60"
          style={{
            background:
              'radial-gradient(ellipse 75% 60% at 50% 0%, rgba(245, 197, 24, 0.12), transparent 72%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 1. Hero */}
          <section aria-labelledby="client-concepts-heading" className="mb-10 sm:mb-12">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.45, ease: 'easeOut' }}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="text-xs font-semibold tracking-[0.2em] uppercase"
                  style={{ color: '#F5C518' }}
                >
                  Portfolio Archive
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill text-xs font-semibold"
                  style={{
                    background: 'rgba(245, 197, 24, 0.12)',
                    border: '1px solid rgba(245, 197, 24, 0.28)',
                    color: '#F5C518',
                  }}
                >
                  <Sparkles size={12} aria-hidden="true" />
                  {clientConcepts.length} concepts
                </span>
              </div>

              <h1
                id="client-concepts-heading"
                className="font-display font-bold tracking-tight"
                style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)' }}
              >
                Client <span className="gradient-text">Concepts</span>
              </h1>

              <p
                className="text-base sm:text-lg leading-relaxed max-w-[65ch]"
                style={{ color: '#B5B5C0' }}
              >
                Websites and apps I designed and built for real businesses. The projects
                didn&apos;t move forward with the client, so I&apos;m sharing them here as live
                portfolio work.
              </p>
            </motion.div>
          </section>

          {/* 2. Filter Chips */}
          <section aria-label="Filter concepts by category" className="mb-8 sm:mb-10">
            <div className="flex flex-nowrap md:flex-wrap items-center gap-2 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar edge-fade-x -mx-4 px-4 md:mx-0 md:px-0 py-1">
              {clientConceptCategories.map((cat) => {
                const isActive = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(cat)}
                    className={`relative shrink-0 snap-start min-h-[44px] px-5 py-2.5 rounded-pill text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] ${
                      isActive
                        ? 'text-black font-semibold'
                        : 'text-[#B5B5C0] hover:text-white bg-white/[0.04] border border-white/[0.08]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={reducedMotion ? undefined : 'concept-filter-pill'}
                        transition={{ duration: reducedMotion ? 0 : 0.22, ease: 'easeOut' }}
                        className="absolute inset-0 rounded-pill -z-0"
                        style={{ background: 'linear-gradient(135deg, #F5C518, #FFE57F)' }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">{cat}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Project Grid */}
          <section aria-label="Client concept projects">
            <motion.div
              layout={!reducedMotion}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((concept, idx) => (
                  <ConceptCard
                    key={concept.slug}
                    concept={concept}
                    index={idx}
                    reducedMotion={reducedMotion}
                    onSelect={handleOpenDetails}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <p className="text-base text-[#A0A0AA]">No concepts in this category yet.</p>
              </div>
            )}
          </section>

          {/* 4. Closing CTA */}
          <section
            aria-label="Start a similar project"
            className="mt-16 sm:mt-20"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: reducedMotion ? 0 : 0.4 }}
              className="relative overflow-hidden rounded-[24px] border p-7 sm:p-10 md:p-12 text-center"
              style={{
                background:
                  'linear-gradient(135deg, rgba(245, 197, 24, 0.08) 0%, rgba(19, 20, 26, 0.96) 65%)',
                borderColor: 'rgba(245, 197, 24, 0.26)',
              }}
            >
              <div className="max-w-2xl mx-auto flex flex-col items-center gap-4 sm:gap-5">
                <p
                  className="text-xs font-semibold tracking-[0.2em] uppercase"
                  style={{ color: '#F5C518' }}
                >
                  Custom Builds
                </p>
                <h2
                  className="font-display font-bold text-white leading-tight"
                  style={{ fontSize: 'clamp(1.65rem, 3.8vw, 2.5rem)' }}
                >
                  Want a site like one of these for your business?
                </h2>
                <p className="text-base leading-relaxed max-w-[65ch]" style={{ color: '#B5B5C0' }}>
                  I design and build fast, conversion-focused websites and custom web apps tailored
                  to your brand and ready to launch.
                </p>
                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-pill text-sm font-semibold text-black transition-transform [@media(hover:hover)]:hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                    style={{ background: 'linear-gradient(135deg, #F5C518, #FFE57F)' }}
                  >
                    <span>Start a Project</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </section>
        </div>
      </main>

      <ConceptDetailModal
        concept={selectedConcept}
        onClose={handleCloseDetails}
        reducedMotion={reducedMotion}
      />
    </>
  );
}
