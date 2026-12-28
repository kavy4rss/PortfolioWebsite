import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { projects } from '../../data/projects';
import Card from '../ui/Card';
import Tag from '../ui/Tag';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const featured = projects.filter((p) => p.featured);

const tagColors = {
  'Web': '#FFFFFF',
  'App': '#F5C518',
  'SaaS': '#F59E0B',
  'AI': '#FDE047',
  'Productivity': '#E5E5EA',
};

function ProjectCard({ project, index, reducedMotion }) {
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : index * 0.06 }}
      className="h-full"
    >
      <Card tilt glow className="p-6 sm:p-7 h-full flex flex-col gap-5 border border-white/[0.08] hover:border-white/[0.16]">
        {/* Top bar: color indicator + honest status label */}
        <div className="flex items-center justify-between gap-3">
          <div className="h-1 w-14 rounded-full shrink-0" style={{ background: project.color }} aria-hidden="true" />
          {project.demoLabel && (
            <span
              className="text-[11px] font-medium px-2.5 py-1 rounded-full border border-white/10 text-[#C8C8D2] bg-white/[0.04] whitespace-nowrap"
            >
              {project.demoLabel}
            </span>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <Tag key={t} color={tagColors[t] || '#F5C518'}>{t}</Tag>
          ))}
        </div>

        {/* Title & tagline */}
        <div>
          <h3 id={`project-${project.slug}-heading`} className="font-display font-bold text-xl text-white mb-1.5">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-[#B4B4C0]">{project.tagline}</p>
        </div>

        {/* Tech stack (WCAG AA contrast >= 4.5:1) */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.tech.slice(0, 5).map((t) => (
            <span
              key={t}
              className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.05] text-[#B4B4C0] border border-white/[0.08]"
            >
              {t}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.05] text-[#B4B4C0] border border-white/[0.08]">
              +{project.tech.length - 5}
            </span>
          )}
        </div>

        {/* Links (min 44px touch targets + unique accessible names) */}
        <div className="flex items-center gap-3 pt-3 border-t border-white/[0.07]">
          <Link
            to={`/projects/${project.slug}`}
            aria-label={`View details for ${project.title}`}
            className="inline-flex items-center gap-1.5 min-h-[44px] pr-2 text-sm font-semibold text-[#F5C518] transition-colors hover:text-white"
          >
            View Details <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <div className="flex items-center gap-1.5 ml-auto">
            {project.githubUrl !== '#' && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#A0A0AA] hover:text-white hover:bg-white/[0.06] transition-colors"
                aria-label={`GitHub repository for ${project.title}`}
              >
                <Github size={16} aria-hidden="true" />
              </a>
            )}
            {project.liveUrl !== '#' && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#A0A0AA] hover:text-[#F5C518] hover:bg-white/[0.06] transition-colors"
                aria-label={`Open live demo for ${project.title}`}
              >
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export default function FeaturedProjects() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="section-padding" aria-labelledby="featured-projects-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reducedMotion ? 0 : 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3 text-[#F5C518]">Portfolio</p>
            <h2 id="featured-projects-heading" className="font-display font-bold" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>
              Featured Projects
            </h2>
            <p className="mt-3 text-sm sm:text-base max-w-md text-[#A0A0AA]">
              Four selected builds and prototypes clearly labelled by live demo or concept status.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold shrink-0 text-[#F5C518] transition-colors hover:text-white"
          >
            View all projects <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </motion.div>

        {/* Balanced 2x2 Grid on desktop/tablet (eliminates orphan 4th card) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} reducedMotion={reducedMotion} />
          ))}
        </div>
      </div>
    </section>
  );
}
