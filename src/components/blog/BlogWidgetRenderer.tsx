import { Suspense, lazy } from 'react';
import type { BlogWidgetConfig } from './widgets/types';

const InteractiveChecklist = lazy(() => import('./widgets/InteractiveChecklist'));
const ComparisonToggle = lazy(() => import('./widgets/ComparisonToggle'));
const DecisionQuiz = lazy(() => import('./widgets/DecisionQuiz'));
const MiniEstimator = lazy(() => import('./widgets/MiniEstimator'));
const ReadinessScorecard = lazy(() => import('./widgets/ReadinessScorecard'));
const CopyableTemplate = lazy(() => import('./widgets/CopyableTemplate'));

export default function BlogWidgetRenderer({
  widget,
}: {
  widget: BlogWidgetConfig;
}) {
  return (
    <Suspense
      fallback={
        <div
          className="rounded-3xl p-6 border border-white/10 bg-[#14161F]/60 text-sm text-[#A0A0AA]"
          aria-busy="true"
        >
          Loading interactive tool…
        </div>
      }
    >
      {widget.type === 'checklist' && <InteractiveChecklist {...widget} />}
      {widget.type === 'comparison' && <ComparisonToggle {...widget} />}
      {widget.type === 'quiz' && <DecisionQuiz {...widget} />}
      {widget.type === 'estimator' && <MiniEstimator {...widget} />}
      {widget.type === 'scorecard' && <ReadinessScorecard {...widget} />}
      {widget.type === 'template' && <CopyableTemplate {...widget} />}
    </Suspense>
  );
}
