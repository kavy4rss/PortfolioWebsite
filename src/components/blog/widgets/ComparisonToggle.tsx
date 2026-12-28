import { useState } from 'react';
import { Award } from 'lucide-react';
import type { ComparisonToggleConfig } from './types';

export default function ComparisonToggle({
  title,
  subtitle,
  priorities,
  options,
}: ComparisonToggleConfig) {
  const [selectedId, setSelectedId] = useState(priorities[0]?.id ?? '');
  const activePriority =
    priorities.find((p) => p.id === selectedId) ?? priorities[0];

  return (
    <section
      aria-label={title}
      className="rounded-3xl p-5 sm:p-7 border border-[#F5C518]/25 bg-[#14161F]/85"
    >
      <div className="mb-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-1">
          Interactive Comparison
        </p>
        <h3 className="font-display font-bold text-lg sm:text-xl text-white">
          {title}
        </h3>
        {subtitle && <p className="text-sm text-[#A0A0AA] mt-1">{subtitle}</p>}
      </div>

      {/* Priority Toggle */}
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#A0A0AA] mb-2">
          What matters most to you?
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Select priority">
          {priorities.map((p) => {
            const active = p.id === activePriority?.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(p.id)}
                className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                  active
                    ? 'bg-[#F5C518] text-black border-[#F5C518]'
                    : 'bg-white/[0.04] text-[#D4D4DC] border-white/15 hover:border-white/30 hover:text-white'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Winner callout */}
      {activePriority && (
        <div
          className="rounded-2xl p-4 mb-5 border border-[#F5C518]/35 bg-[#F5C518]/[0.07] flex items-start gap-3"
          aria-live="polite"
        >
          <Award size={18} className="text-[#F5C518] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm">
            <p className="font-semibold text-white">
              Best fit for {activePriority.label}:{' '}
              <span className="text-[#F5C518]">
                {options.find((o) => o.id === activePriority.winnerId)?.label}
              </span>
            </p>
            <p className="text-[#C8C8D2] mt-1 leading-relaxed">
              {activePriority.reason}
            </p>
          </div>
        </div>
      )}

      {/* Option cards */}
      <div
        className={`grid grid-cols-1 gap-4 ${
          options.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
        }`}
      >
        {options.map((opt) => {
          const isWinner = activePriority?.winnerId === opt.id;
          return (
            <div
              key={opt.id}
              className={`rounded-2xl p-4 sm:p-5 border transition-colors ${
                isWinner
                  ? 'border-[#F5C518]/50 bg-[#F5C518]/[0.05]'
                  : 'border-white/10 bg-[#0B0C10]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <h4 className="font-display font-bold text-base text-white">
                  {opt.label}
                </h4>
                {isWinner && (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F5C518] text-black shrink-0">
                    Recommended
                  </span>
                )}
              </div>
              <p className="text-xs text-[#A0A0AA] mb-3">{opt.tagline}</p>

              <dl className="grid grid-cols-2 gap-2 text-xs mb-3 pb-3 border-b border-white/[0.08]">
                <div>
                  <dt className="text-[#A0A0AA]">Typical Range</dt>
                  <dd className="text-white font-medium mt-0.5">{opt.costRange}</dd>
                </div>
                <div>
                  <dt className="text-[#A0A0AA]">Speed / Pace</dt>
                  <dd className="text-white font-medium mt-0.5">{opt.speed}</dd>
                </div>
              </dl>

              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F5C518] mb-1">
                Strengths
              </p>
              <ul className="space-y-1 text-xs text-[#C8C8D2] mb-3 list-disc pl-4">
                {opt.pros.map((pro) => (
                  <li key={pro}>{pro}</li>
                ))}
              </ul>

              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A0A0AA] mb-1">
                Trade-offs
              </p>
              <ul className="space-y-1 text-xs text-[#A0A0AA] list-disc pl-4">
                {opt.cons.map((con) => (
                  <li key={con}>{con}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
