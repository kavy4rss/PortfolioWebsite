import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, Eye, ArrowUpRight, Sparkles } from 'lucide-react';

export type ProjectKind = 'showcase' | 'client-concept';

export interface ShowcaseItem {
  slug: string;
  title: string;
  kind?: ProjectKind;
  category: string;
  summary: string;
  description: string;
  liveUrl: string;
  githubUrl?: string;
  thumbnail?: string;
  thumbnailSrcSet?: string;
  thumbnailAlt?: string;
  tags: string[];
  highlights: string[];
  status: string;
  accentColor?: string;
  featuredProjectSlug?: string;
  detailRoute?: string;
  comingSoon?: boolean;
}

interface ProjectShowcaseCardProps {
  item: ShowcaseItem;
  index: number;
  reducedMotion: boolean;
  onSelect: (item: ShowcaseItem, triggerEl: HTMLElement | null) => void;
}

export default function ProjectShowcaseCard({
  item,
  index,
  reducedMotion,
  onSelect,
}: ProjectShowcaseCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const hasExternalLiveUrl = Boolean(item.liveUrl && item.liveUrl !== '#');

  const handleCardClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('a, button')) return;
    onSelect(item, e.currentTarget);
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
        {/* 16:10 Thumbnail (or refined visual placeholder if no screenshot yet) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0F14] border-b border-white/[0.06]">
          {item.thumbnail ? (
            <>
              {!imageLoaded && (
                <div
                  className={`absolute inset-0 bg-white/[0.04] ${
                    reducedMotion ? '' : 'animate-pulse'
                  }`}
                  aria-hidden="true"
                />
              )}
              <img
                src={item.thumbnail}
                srcSet={item.thumbnailSrcSet}
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                alt={item.thumbnailAlt || `${item.title} preview screenshot`}
                onLoad={() => setImageLoaded(true)}
                className={`w-full h-full object-cover transition-all duration-300 [@media(hover:hover)]:group-hover:scale-[1.04] ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </>
          ) : (
            <div
              className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-[1.03]"
              style={{
                background: `radial-gradient(ellipse 85% 75% at 50% 30%, ${
                  item.accentColor || '#F5C518'
                }22, #0E0F14 75%)`,
              }}
            >
              <span
                className="inline-flex items-center justify-center w-11 h-11 rounded-2xl mb-3 border border-white/[0.1]"
                style={{
                  background: `${item.accentColor || '#F5C518'}1A`,
                  color: item.accentColor || '#F5C518',
                }}
                aria-hidden="true"
              >
                <Sparkles size={20} />
              </span>
              <span className="font-display font-bold text-lg text-white/95 tracking-tight">
                {item.title}
              </span>
              <span className="text-xs font-medium text-[#A8A8B3] mt-1">
                {item.category}
              </span>
            </div>
          )}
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
              {item.category}
            </span>
            <span
              className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
              style={
                item.status === 'Showcase'
                  ? {
                      background: 'rgba(245, 197, 24, 0.1)',
                      border: '1px solid rgba(245, 197, 24, 0.28)',
                      color: '#F5C518',
                    }
                  : {
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#A8A8B3',
                    }
              }
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: item.status === 'Showcase' ? '#F5C518' : '#A8A8B3',
                }}
                aria-hidden="true"
              />
              {item.status}
            </span>
          </div>

          {/* Title & Summary */}
          <div className="flex flex-col gap-1.5">
            <h2 className="font-display font-bold text-lg sm:text-xl text-white leading-snug">
              {item.detailRoute ? (
                <Link
                  to={item.detailRoute}
                  aria-label={`Read case study for ${item.title}`}
                  className="hover:text-[#F5C518] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] rounded-md"
                >
                  {item.title}
                </Link>
              ) : (
                item.title
              )}
            </h2>
            <p className="text-base leading-relaxed text-[#A8A8B3] line-clamp-2 max-w-[65ch]">
              {item.summary}
            </p>
          </div>

          {/* Direct case-study link for showcase items so /projects/<slug> gets strong crawlable anchor equity */}
          {item.detailRoute && !item.featuredProjectSlug && (
            <div>
              <Link
                to={item.detailRoute}
                aria-label={`Read full case study for ${item.title}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C518] hover:text-white transition-colors py-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
              >
                <span>Read case study</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          )}

          {/* Cross-reference for Funnel Fix Pro & Vyoamax on /client-concepts */}
          {item.featuredProjectSlug && (
            <div>
              <Link
                to={`/projects/${item.featuredProjectSlug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C518] hover:text-white transition-colors py-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
              >
                <span>Also featured in Projects</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          )}

          {/* 3-4 Tech/Feature Tags */}
          <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
            {item.tags.slice(0, 4).map((tag) => (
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
            {hasExternalLiveUrl ? (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live preview for ${item.title}`}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-black transition-transform [@media(hover:hover)]:hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                style={{ background: 'linear-gradient(135deg, #F5C518, #FFE57F)' }}
              >
                <span>Live Preview</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            ) : item.detailRoute ? (
              <Link
                to={item.detailRoute}
                aria-label={`View details for ${item.title}`}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-black transition-transform [@media(hover:hover)]:hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                style={{ background: 'linear-gradient(135deg, #F5C518, #FFE57F)' }}
              >
                <span>Case Study</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            ) : (
              <span
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#8A8A96] bg-white/[0.03] border border-white/[0.06]"
                aria-disabled="true"
              >
                <span>Unavailable</span>
              </span>
            )}

            <button
              type="button"
              onClick={(e) => onSelect(item, e.currentTarget)}
              aria-label={`View details for ${item.title}`}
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
