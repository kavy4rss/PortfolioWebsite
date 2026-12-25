import { useState, useRef, useCallback, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { projects } from '../data/projects';
import { SITE_URL, OG_IMAGES } from '../seo.config';
import { breadcrumbSchema, projectItemListSchema } from '../lib/schema';
import { useReducedMotion } from '../hooks/useReducedMotion';
import ConceptDetailModal from '../components/concepts/ConceptDetailModal';
import ProjectShowcaseCard from '../components/concepts/ProjectShowcaseCard';

function toShowcaseItem(project) {
  return {
    slug: project.slug,
    title: project.title,
    kind: project.kind || 'showcase',
    category: project.category,
    summary: project.tagline,
    description: project.description || project.whatItIs,
    liveUrl: project.liveUrl,
    githubUrl: project.githubUrl,
    thumbnail: project.thumbnail,
    thumbnailSrcSet: project.thumbnailSrcSet,
    thumbnailAlt: project.thumbnailAlt,
    tags: project.cardTags || project.tech.slice(0, 4),
    highlights: project.features || [],
    status: project.status || (project.comingSoon ? 'Coming Soon' : 'Case Study'),
    accentColor: project.color,
    detailRoute: `/projects/${project.slug}`,
    comingSoon: project.comingSoon,
  };
}

const visibleProjects = projects.filter((p) => p.kind === 'showcase');
const conceptProjects = projects.filter((p) => p.kind !== 'showcase');
const visibleCategories = ['All', 'SaaS', 'Productivity', 'Inventory', 'Web'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const triggerElRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const filtered = useMemo(() => {
    const list =
      activeFilter === 'All'
        ? visibleProjects
        : visibleProjects.filter((p) => p.tags.includes(activeFilter));
    return list.map(toShowcaseItem);
  }, [activeFilter]);

  const handleOpenDetails = useCallback((item, triggerEl) => {
    triggerElRef.current = triggerEl;
    setSelectedProject(item);
  }, []);

  const handleCloseDetails = useCallback(() => {
    setSelectedProject(null);
    const elToFocus = triggerElRef.current;
    triggerElRef.current = null;
    if (elToFocus && typeof elToFocus.focus === 'function') {
      requestAnimationFrame(() => elToFocus.focus());
    }
  }, []);

  const pageTitle = 'Projects | SaaS & Web App Showcases — Kavya Agrawal';
  const pageDesc =
    'Explore live showcase web apps built by Kavya Agrawal in Kanpur—FreelanceCRM (auth-gated demo) and Craft Stock Manager (offline-first LocalStorage demo).';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={`${SITE_URL}/projects`} />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/projects`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:image" content={OG_IMAGES.projects.url} />
        <meta property="og:image:alt" content={OG_IMAGES.projects.alt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={OG_IMAGES.projects.url} />
        <meta name="twitter:image:alt" content={OG_IMAGES.projects.alt} />
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: `${SITE_URL}/` },
              { name: 'Projects', url: `${SITE_URL}/projects` },
            ])
          )}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(projectItemListSchema(visibleProjects, `${SITE_URL}/projects#project-list`))}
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
        {/* Subtle hero ambient gradient */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[420px] opacity-60"
          style={{
            background:
              'radial-gradient(ellipse 75% 60% at 50% 0%, rgba(245, 197, 24, 0.12), transparent 72%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <section aria-labelledby="projects-heading" className="mb-10 sm:mb-12">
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
                  Portfolio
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
                  {visibleProjects.length} projects
                </span>
              </div>

              <h1
                id="projects-heading"
                className="font-display font-bold tracking-tight"
                style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)' }}
              >
                My <span className="gradient-text">Projects</span>
              </h1>

              <p
                className="text-base sm:text-lg leading-relaxed max-w-[65ch]"
                style={{ color: '#B5B5C0' }}
              >
                A curated collection of showcase apps, SaaS platforms, web applications, and AI
                projects engineered with React, TypeScript, Next.js, and Flutter.
              </p>
            </motion.div>
          </section>

          {/* Filter Chips */}
          <section aria-label="Filter projects by category" className="mb-8 sm:mb-10">
            <div className="flex flex-nowrap md:flex-wrap items-center gap-2 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar edge-fade-x -mx-4 px-4 md:mx-0 md:px-0 py-1">
              {visibleCategories.map((cat) => {
                const isActive = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    id={`filter-${cat.toLowerCase()}`}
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
                        layoutId={reducedMotion ? undefined : 'projects-filter-pill'}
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

          {/* Grid */}
          <section aria-label="Portfolio projects">
            <motion.div
              layout={!reducedMotion}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((item, idx) => (
                  <ProjectShowcaseCard
                    key={item.slug}
                    item={item}
                    index={idx}
                    reducedMotion={reducedMotion}
                    onSelect={handleOpenDetails}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <p className="text-base text-[#A0A0AA]">No projects in this category yet.</p>
              </div>
            )}
          </section>

          {/* Concepts & Prototypes Section (honestly labeled links to the other 6 project pages) */}
          <section aria-labelledby="concepts-prototypes-heading" className="mt-16 sm:mt-20">
            <div className="mb-6 sm:mb-8">
              <p
                className="text-xs font-semibold tracking-[0.2em] uppercase mb-2"
                style={{ color: '#F5C518' }}
              >
                Archive &amp; Explorations
              </p>
              <h2
                id="concepts-prototypes-heading"
                className="font-display font-bold text-white"
                style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)' }}
              >
                Concepts &amp; prototypes
              </h2>
              <p className="text-sm sm:text-base text-[#A0A0AA] mt-2 max-w-[65ch]">
                Additional architecture explorations, interactive demos, unlaunched client concepts,
                and upcoming builds documented as project notes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {conceptProjects.map((project) => (
                <Link
                  key={project.slug}
                  to={`/projects/${project.slug}`}
                  className="group glass-card p-5 border border-white/[0.08] hover:border-[#F5C518]/35 rounded-2xl flex flex-col gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#F5C518]">
                      {project.category}
                    </span>
                    <span
                      className="text-xs font-medium px-2.5 py-0.5 rounded-full"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: '#C2C2CC',
                      }}
                    >
                      {project.demoLabel || (project.comingSoon ? 'Coming Soon' : 'Concept')}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white group-hover:text-[#F5C518] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#A0A0AA] line-clamp-2 flex-1">
                    {project.tagline}
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C518] pt-2 border-t border-white/[0.06]">
                    <span>Read project notes</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Bottom Cross-link to Client Concepts */}
          <section aria-label="Client Concepts cross-link" className="mt-16 sm:mt-20">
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
                  Client Archive
                </p>
                <h2
                  className="font-display font-bold text-white leading-tight"
                  style={{ fontSize: 'clamp(1.6rem, 3.6vw, 2.3rem)' }}
                >
                  Looking for work built for real businesses?
                </h2>
                <p className="text-base leading-relaxed max-w-[65ch]" style={{ color: '#B5B5C0' }}>
                  Explore live concept websites and apps I designed for local stores, restaurants,
                  consultants, and event brands.
                </p>
                <div className="pt-2">
                  <Link
                    to="/client-concepts"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-pill text-sm font-semibold text-black transition-transform [@media(hover:hover)]:hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                    style={{ background: 'linear-gradient(135deg, #F5C518, #FFE57F)' }}
                  >
                    <span>See Client Concepts</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </section>
        </div>
      </main>

      <ConceptDetailModal
        concept={selectedProject}
        onClose={handleCloseDetails}
        reducedMotion={reducedMotion}
      />
    </>
  );
}
