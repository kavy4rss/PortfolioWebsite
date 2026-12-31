import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, ArrowUpRight, Layers, Github, Sparkles } from 'lucide-react';
import type { ShowcaseItem } from './ProjectShowcaseCard';

interface ConceptDetailModalProps {
  concept: ShowcaseItem | null;
  onClose: () => void;
  reducedMotion: boolean;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ConceptDetailModal({
  concept,
  onClose,
  reducedMotion,
}: ConceptDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartYRef = useRef<number | null>(null);

  // Lock body scroll, focus close button, trap Tab, and handle Escape
  useEffect(() => {
    if (!concept) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const focusTimer = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [concept, onClose]);

  const handleHeaderTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleHeaderTouchEnd = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null) return;
    const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
    const delta = endY - touchStartYRef.current;
    touchStartYRef.current = null;
    if (delta > 80) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {concept && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
          role="presentation"
        >
          {/* Backdrop */}
          <motion.div
            key="concept-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 md:backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Dialog / Mobile Bottom Sheet */}
          <motion.div
            key={concept.slug}
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="concept-modal-title"
            aria-describedby="concept-modal-desc"
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 36, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 32, scale: 0.98 }
            }
            transition={{ duration: reducedMotion ? 0 : 0.24, ease: 'easeOut' }}
            className="relative z-10 w-full sm:max-w-2xl max-h-[92svh] sm:max-h-[88svh] flex flex-col overflow-hidden rounded-t-[24px] sm:rounded-[24px]"
            style={{
              background: '#111218',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 24px 80px rgba(0, 0, 0, 0.75)',
              paddingBottom: 'env(safe-area-inset-bottom)',
            }}
          >
            {/* Mobile swipe-down handle & header */}
            <div
              onTouchStart={handleHeaderTouchStart}
              onTouchEnd={handleHeaderTouchEnd}
              className="flex flex-col border-b border-white/[0.08] shrink-0"
            >
              <div className="sm:hidden flex justify-center pt-2.5 pb-1" aria-hidden="true">
                <span className="w-10 h-1 rounded-full bg-white/20" />
              </div>

              <div className="flex items-center justify-between gap-3 px-5 py-3.5 sm:px-6 sm:py-4">
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#F5C518]">
                    {concept.category}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#C2C2CC',
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A0A0AA]" aria-hidden="true" />
                    {concept.status}
                  </span>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close concept details"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-[#E5E5EA] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto overscroll-contain p-5 sm:p-6 flex flex-col gap-5">
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0C10]">
                {concept.thumbnail ? (
                  <img
                    src={concept.thumbnail}
                    srcSet={concept.thumbnailSrcSet}
                    sizes="(max-width: 640px) 100vw, 640px"
                    width={1200}
                    height={750}
                    decoding="async"
                    alt={concept.thumbnailAlt || `${concept.title} preview screenshot`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
                    style={{
                      background: `radial-gradient(ellipse 85% 75% at 50% 30%, ${
                        concept.accentColor || '#F5C518'
                      }26, #0B0C10 75%)`,
                    }}
                  >
                    <Sparkles
                      size={28}
                      style={{ color: concept.accentColor || '#F5C518' }}
                      aria-hidden="true"
                    />
                    <span className="font-display font-bold text-xl text-white mt-3">
                      {concept.title}
                    </span>
                    <span className="text-sm text-[#A0A0AA] mt-1">{concept.category}</span>
                  </div>
                )}
              </div>

              {/* Title + Description */}
              <div className="flex flex-col gap-2.5">
                <h2
                  id="concept-modal-title"
                  className="font-display font-bold text-xl sm:text-2xl text-white leading-snug"
                >
                  {concept.title}
                </h2>
                <p
                  id="concept-modal-desc"
                  className="text-base leading-relaxed max-w-[65ch]"
                  style={{ color: '#B5B5C0' }}
                >
                  {concept.description}
                </p>
              </div>

              {/* Cross-reference note for Funnel Fix Pro & Vyoamax */}
              {concept.featuredProjectSlug && (
                <Link
                  to={`/projects/${concept.featuredProjectSlug}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-colors hover:border-[#F5C518]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                  style={{
                    background: 'rgba(245, 197, 24, 0.08)',
                    borderColor: 'rgba(245, 197, 24, 0.25)',
                  }}
                >
                  <span className="flex items-center gap-2 text-sm font-semibold text-[#F5C518]">
                    <Layers size={16} aria-hidden="true" />
                    Also featured in Projects — read full case study
                  </span>
                  <ArrowUpRight size={16} className="text-[#F5C518] shrink-0" aria-hidden="true" />
                </Link>
              )}

              {/* Full Case Study Link on /projects items */}
              {concept.detailRoute && !concept.featuredProjectSlug && (
                <Link
                  to={concept.detailRoute}
                  onClick={onClose}
                  className="inline-flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-colors hover:border-[#F5C518]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                  style={{
                    background: 'rgba(245, 197, 24, 0.08)',
                    borderColor: 'rgba(245, 197, 24, 0.25)',
                  }}
                >
                  <span className="flex items-center gap-2 text-sm font-semibold text-[#F5C518]">
                    <Layers size={16} aria-hidden="true" />
                    Open full project page
                  </span>
                  <ArrowUpRight size={16} className="text-[#F5C518] shrink-0" aria-hidden="true" />
                </Link>
              )}

              {/* Highlights */}
              <div>
                <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white mb-3">
                  Key Highlights
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {concept.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={17}
                        className="mt-1 shrink-0 text-[#F5C518]"
                        aria-hidden="true"
                      />
                      <span className="text-base leading-relaxed text-[#D0D0DA]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech / Feature Tags */}
              <div>
                <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white mb-2.5">
                  Stack &amp; Focus
                </h3>
                <div className="flex flex-wrap gap-2">
                  {concept.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1.5 rounded-lg"
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.09)',
                        color: '#E0E0E8',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 px-5 py-4 sm:px-6 border-t border-white/[0.08] bg-[#0E0F15] shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-5 py-2.5 rounded-pill text-sm font-semibold text-[#D0D0DA] hover:text-white border border-white/10 hover:bg-white/[0.05] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
              >
                Close
              </button>
              {concept.githubUrl && concept.githubUrl !== '#' && (
                <a
                  href={concept.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-pill text-sm font-semibold text-white border border-white/15 hover:bg-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>Source</span>
                </a>
              )}
              {concept.liveUrl && concept.liveUrl !== '#' && (
                <a
                  href={concept.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live preview for ${concept.title}`}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-pill text-sm font-semibold text-black transition-transform [@media(hover:hover)]:hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                  style={{ background: 'linear-gradient(135deg, #F5C518, #FFE57F)' }}
                >
                  <span>Open Live Preview</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
