import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import type { ReadinessScorecardConfig } from './types';

export default function ReadinessScorecard({
  title,
  subtitle,
  criteria,
  ctaLabel,
  ctaHref,
}: ReadinessScorecardConfig) {
  const [met, setMet] = useState<Record<string, boolean>>({});

  const totalWeight = criteria.reduce((s, c) => s + (c.weight ?? 1), 0);
  const scoredWeight = criteria.reduce(
    (s, c) => s + (met[c.id] ? c.weight ?? 1 : 0),
    0
  );
  const score = totalWeight > 0 ? Math.round((scoredWeight / totalWeight) * 100) : 0;
  const gaps = criteria.filter((c) => !met[c.id]);

  const toggle = (id: string) =>
    setMet((prev) => ({ ...prev, [id]: !prev[id] }));

  const band =
    score >= 80
      ? { label: 'Strong Foundation', color: 'text-[#86EFAC]' }
      : score >= 50
        ? { label: 'Needs Focused Fixes', color: 'text-[#F5C518]' }
        : { label: 'High-Priority Gaps', color: 'text-[#FCA5A5]' };

  return (
    <section
      aria-label={title}
      className="rounded-3xl p-5 sm:p-7 border border-[#F5C518]/25 bg-[#14161F]/85"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-1">
            Interactive Readiness Scorecard
          </p>
          <h3 className="font-display font-bold text-lg sm:text-xl text-white">
            {title}
          </h3>
          {subtitle && <p className="text-sm text-[#A0A0AA] mt-1">{subtitle}</p>}
        </div>
        <div className="text-right shrink-0" aria-live="polite">
          <p className="font-display font-bold text-2xl sm:text-3xl text-white">
            {score}%
          </p>
          <p className={`text-xs font-semibold ${band.color}`}>{band.label}</p>
        </div>
      </div>

      <div className="space-y-2.5">
        {criteria.map((c) => {
          const isMet = Boolean(met[c.id]);
          return (
            <button
              key={c.id}
              type="button"
              role="checkbox"
              aria-checked={isMet}
              onClick={() => toggle(c.id)}
              className={`w-full min-h-[48px] text-left flex items-start gap-3 p-3.5 rounded-xl border transition-colors ${
                isMet
                  ? 'bg-[#86EFAC]/[0.07] border-[#86EFAC]/35'
                  : 'bg-white/[0.03] border-white/[0.08] hover:border-white/20'
              }`}
            >
              <span
                className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                  isMet
                    ? 'bg-[#86EFAC] border-[#86EFAC] text-black'
                    : 'border-white/30'
                }`}
                aria-hidden="true"
              >
                {isMet && <Check size={13} strokeWidth={3} />}
              </span>
              <span className="text-sm text-white font-medium leading-snug">
                {c.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-2xl p-4 sm:p-5 bg-[#0B0C10]/70 border border-white/10">
        {gaps.length > 0 ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F5C518] mb-2">
              Top Next Fixes ({gaps.length} remaining)
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#C8C8D2] list-disc pl-4 mb-4">
              {gaps.slice(0, 3).map((g) => (
                <li key={g.id}>{g.fixHint}</li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-sm text-[#86EFAC] font-medium mb-4">
            Every criterion is checked—your setup covers the core baseline.
          </p>
        )}
        <Link
          to={ctaHref}
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold text-black bg-[#F5C518] hover:bg-[#FFE57F] transition-colors"
        >
          {ctaLabel}
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
