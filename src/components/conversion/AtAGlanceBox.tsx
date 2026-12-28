export interface AtAGlanceItem {
  label: string;
  value: string;
}

interface AtAGlanceBoxProps {
  id: string;
  title?: string;
  summary: string;
  items: AtAGlanceItem[];
}

/**
 * Compact, factual "At a Glance" direct-answer summary designed for
 * fast human scanning and clean extraction by Google AI Overviews,
 * ChatGPT Search, Perplexity, Gemini, and Claude.
 */
export default function AtAGlanceBox({
  id,
  title = 'At a Glance',
  summary,
  items,
}: AtAGlanceBoxProps) {
  return (
    <section
      aria-labelledby={id}
      className="rounded-3xl p-6 sm:p-7"
      style={{
        background: 'rgba(20, 22, 31, 0.78)',
        border: '1px solid rgba(245, 197, 24, 0.22)',
      }}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <h2
          id={id}
          className="font-display font-bold text-lg sm:text-xl text-white"
        >
          {title}
        </h2>
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C518]">
          Quick Answer
        </span>
      </div>

      <p className="text-sm sm:text-[15px] leading-relaxed text-[#D4D4DC] max-w-[78ch] mb-5">
        {summary}
      </p>

      <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-white/[0.08]">
        {items.map((item) => (
          <div key={item.label}>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A0A0AA] mb-1">
              {item.label}
            </dt>
            <dd className="text-sm font-medium text-white leading-snug">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
