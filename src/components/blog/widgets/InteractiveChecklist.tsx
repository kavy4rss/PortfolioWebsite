import { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import type { InteractiveChecklistConfig } from './types';

export default function InteractiveChecklist({
  title,
  subtitle,
  items,
}: InteractiveChecklistConfig) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const total = items.length;
  const doneCount = items.filter((item) => checked[item.id]).length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const reset = () => {
    setChecked({});
    setCopied(false);
  };

  const copyRemaining = async () => {
    const remaining = items.filter((item) => !checked[item.id]);
    const text =
      remaining.length > 0
        ? remaining.map((item) => `[ ] ${item.label}`).join('\n')
        : 'All items completed!';
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label={title}
      className="rounded-3xl p-5 sm:p-7 border border-[#F5C518]/25 bg-[#14161F]/85"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-1">
            Interactive Checklist
          </p>
          <h3 className="font-display font-bold text-lg sm:text-xl text-white">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm text-[#A0A0AA] mt-1">{subtitle}</p>
          )}
        </div>
        <span
          className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#F5C518]/12 text-[#F5C518] border border-[#F5C518]/30 shrink-0"
          aria-live="polite"
        >
          {doneCount}/{total} done ({pct}%)
        </span>
      </div>

      {/* Progress bar */}
      <div
        className="h-2 w-full rounded-full bg-white/[0.08] overflow-hidden mb-5"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Checklist completion progress"
      >
        <div
          className="h-full bg-[#F5C518] transition-all duration-200"
          style={{ width: `${pct}%` }}
        />
      </div>

      <ul className="space-y-2.5">
        {items.map((item) => {
          const isDone = Boolean(checked[item.id]);
          return (
            <li key={item.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={isDone}
                onClick={() => toggle(item.id)}
                className={`w-full min-h-[48px] text-left flex items-start gap-3 p-3.5 rounded-xl border transition-colors ${
                  isDone
                    ? 'bg-[#F5C518]/[0.08] border-[#F5C518]/35'
                    : 'bg-white/[0.03] border-white/[0.08] hover:border-white/20'
                }`}
              >
                <span
                  className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                    isDone
                      ? 'bg-[#F5C518] border-[#F5C518] text-black'
                      : 'border-white/30 bg-transparent'
                  }`}
                  aria-hidden="true"
                >
                  {isDone && <Check size={13} strokeWidth={3} />}
                </span>
                <span className="flex-1 min-w-0">
                  <span
                    className={`block text-sm font-medium leading-snug ${
                      isDone ? 'text-[#E5E5EA] line-through opacity-80' : 'text-white'
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.note && (
                    <span className="block text-xs text-[#A0A0AA] mt-1">
                      {item.note}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap items-center gap-3 mt-5 pt-4 border-t border-white/[0.08]">
        <button
          type="button"
          onClick={copyRemaining}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold text-black bg-[#F5C518] hover:bg-[#FFE57F] transition-colors"
        >
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          {copied ? 'Copied Remaining Items' : 'Copy Remaining Items'}
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold text-[#D4D4DC] border border-white/20 hover:bg-white/[0.05] transition-colors"
        >
          <RotateCcw size={13} aria-hidden="true" />
          Reset
        </button>
      </div>
    </section>
  );
}
