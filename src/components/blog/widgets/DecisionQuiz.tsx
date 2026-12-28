import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import type { DecisionQuizConfig } from './types';

export default function DecisionQuiz({
  title,
  subtitle,
  questions,
  outcomes,
}: DecisionQuizConfig) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const complete = answeredCount === questions.length;

  const getWinner = () => {
    const totals: Record<string, number> = {};
    for (const o of outcomes) totals[o.id] = 0;
    for (const q of questions) {
      const idx = answers[q.id];
      if (idx === undefined) continue;
      const choice = q.choices[idx];
      if (!choice) continue;
      for (const [k, v] of Object.entries(choice.scores)) {
        totals[k] = (totals[k] ?? 0) + v;
      }
    }
    let best = outcomes[0];
    let bestScore = -Infinity;
    for (const o of outcomes) {
      if ((totals[o.id] ?? 0) > bestScore) {
        bestScore = totals[o.id] ?? 0;
        best = o;
      }
    }
    return best;
  };

  const winner = complete ? getWinner() : null;

  return (
    <section
      aria-label={title}
      className="rounded-3xl p-5 sm:p-7 border border-[#F5C518]/25 bg-[#14161F]/85"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-1">
            Quick Decision Quiz
          </p>
          <h3 className="font-display font-bold text-lg sm:text-xl text-white">
            {title}
          </h3>
          {subtitle && <p className="text-sm text-[#A0A0AA] mt-1">{subtitle}</p>}
        </div>
        <span className="text-xs font-semibold text-[#A0A0AA] shrink-0">
          {answeredCount}/{questions.length} answered
        </span>
      </div>

      <div className="space-y-5">
        {questions.map((q, qi) => (
          <fieldset key={q.id} className="space-y-2.5">
            <legend className="text-sm font-semibold text-white">
              {qi + 1}. {q.question}
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {q.choices.map((c, ci) => {
                const selected = answers[q.id] === ci;
                return (
                  <button
                    key={c.label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: ci }))
                    }
                    className={`min-h-[46px] px-4 py-2.5 rounded-xl text-left text-xs sm:text-sm font-medium border transition-colors ${
                      selected
                        ? 'bg-[#F5C518]/15 border-[#F5C518] text-white'
                        : 'bg-white/[0.03] border-white/10 text-[#C8C8D2] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      {winner && (
        <div
          className="mt-6 rounded-2xl p-5 border border-[#F5C518]/45 bg-[#F5C518]/[0.08]"
          aria-live="polite"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F5C518] mb-1">
            Recommended Path
          </p>
          <h4 className="font-display font-bold text-lg text-white mb-2">
            {winner.title}
          </h4>
          <p className="text-sm text-[#D4D4DC] leading-relaxed mb-4">
            {winner.summary}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={winner.ctaHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold text-black bg-[#F5C518] hover:bg-[#FFE57F] transition-colors"
            >
              {winner.ctaLabel}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold text-[#D4D4DC] border border-white/20 hover:bg-white/[0.05] transition-colors"
            >
              <RotateCcw size={13} aria-hidden="true" />
              Retake
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
