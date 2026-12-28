import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { MiniEstimatorConfig } from './types';

const inr = (n: number) => `₹${new Intl.NumberFormat('en-IN').format(Math.round(n / 500) * 500)}`;

export default function MiniEstimator({
  title,
  subtitle,
  sliderLabel,
  min,
  max,
  step,
  defaultValue,
  unitPrefix = '',
  unitSuffix = '',
  baseLow,
  baseHigh,
  perUnitLow,
  perUnitHigh,
  resultLabel,
  note,
  addons = [],
  ctaLabel,
  ctaHref,
}: MiniEstimatorConfig) {
  const [val, setVal] = useState(defaultValue);
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  const addonSum = addons.reduce(
    (sum, a) => sum + (selected[a.id] ? a.priceDelta : 0),
    0
  );
  const low = baseLow + val * perUnitLow + addonSum;
  const high = baseHigh + val * perUnitHigh + addonSum;

  const toggleAddon = (id: string) =>
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section
      aria-label={title}
      className="rounded-3xl p-5 sm:p-7 border border-[#F5C518]/25 bg-[#14161F]/85"
    >
      <div className="mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-1">
          Interactive INR Estimator
        </p>
        <h3 className="font-display font-bold text-lg sm:text-xl text-white">
          {title}
        </h3>
        {subtitle && <p className="text-sm text-[#A0A0AA] mt-1">{subtitle}</p>}
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-sm mb-2">
            <label htmlFor={`mini-est-${title.slice(0, 10)}`} className="font-medium text-white">
              {sliderLabel}
            </label>
            <span className="font-display font-bold text-[#F5C518]">
              {unitPrefix}
              {new Intl.NumberFormat('en-IN').format(val)}
              {unitSuffix}
            </span>
          </div>
          <input
            id={`mini-est-${title.slice(0, 10)}`}
            type="range"
            min={min}
            max={max}
            step={step}
            value={val}
            onChange={(e) => setVal(Number(e.target.value))}
            className="w-full accent-[#F5C518] h-2 bg-white/10 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-[#A0A0AA] mt-1">
            <span>
              {unitPrefix}
              {new Intl.NumberFormat('en-IN').format(min)}
              {unitSuffix}
            </span>
            <span>
              {unitPrefix}
              {new Intl.NumberFormat('en-IN').format(max)}
              {unitSuffix}
            </span>
          </div>
        </div>

        {addons.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {addons.map((a) => {
              const on = Boolean(selected[a.id]);
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleAddon(a.id)}
                  className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 text-xs sm:text-sm transition-colors ${
                    on
                      ? 'bg-[#F5C518]/12 border-[#F5C518]/50 text-white'
                      : 'bg-white/[0.03] border-white/10 text-[#C8C8D2] hover:border-white/25'
                  }`}
                >
                  <span>{a.label}</span>
                  <span className="font-semibold text-[#F5C518] shrink-0">
                    +{inr(a.priceDelta)}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div
          className="rounded-2xl p-5 bg-[#0B0C10]/70 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          aria-live="polite"
        >
          <div>
            <p className="text-xs uppercase tracking-wider text-[#A0A0AA]">
              {resultLabel}
            </p>
            <p className="font-display font-bold text-2xl sm:text-3xl text-[#F5C518] mt-1">
              {inr(low)} – {inr(high)}
            </p>
            <p className="text-xs text-[#A0A0AA] mt-1 max-w-[42ch]">{note}</p>
          </div>
          <Link
            to={ctaHref}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold text-black bg-[#F5C518] hover:bg-[#FFE57F] transition-colors"
          >
            {ctaLabel}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
