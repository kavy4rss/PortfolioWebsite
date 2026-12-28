export interface ChecklistItem {
  id: string;
  label: string;
  note?: string;
}

export interface InteractiveChecklistConfig {
  type: 'checklist';
  title: string;
  subtitle?: string;
  items: ChecklistItem[];
}

export interface ComparisonOption {
  id: string;
  label: string;
  tagline: string;
  bestFor: string;
  costRange: string;
  speed: string;
  pros: string[];
  cons: string[];
}

export interface ComparisonPriority {
  id: string;
  label: string;
  winnerId: string;
  reason: string;
}

export interface ComparisonToggleConfig {
  type: 'comparison';
  title: string;
  subtitle?: string;
  priorities: ComparisonPriority[];
  options: ComparisonOption[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  choices: { label: string; scores: Record<string, number> }[];
}

export interface QuizOutcome {
  id: string;
  title: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface DecisionQuizConfig {
  type: 'quiz';
  title: string;
  subtitle?: string;
  questions: QuizQuestion[];
  outcomes: QuizOutcome[];
}

export interface MiniEstimatorAddon {
  id: string;
  label: string;
  priceDelta: number;
}

export interface MiniEstimatorConfig {
  type: 'estimator';
  title: string;
  subtitle?: string;
  mode: 'cost' | 'savings';
  sliderLabel: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  unitPrefix?: string;
  unitSuffix?: string;
  baseLow: number;
  baseHigh: number;
  perUnitLow: number;
  perUnitHigh: number;
  resultLabel: string;
  note: string;
  addons?: MiniEstimatorAddon[];
  ctaLabel: string;
  ctaHref: string;
}

export interface ScorecardCriterion {
  id: string;
  label: string;
  fixHint: string;
  weight?: number;
}

export interface ReadinessScorecardConfig {
  type: 'scorecard';
  title: string;
  subtitle?: string;
  criteria: ScorecardCriterion[];
  ctaLabel: string;
  ctaHref: string;
}

export interface TemplateTab {
  id: string;
  label: string;
  language?: string;
  content: string;
}

export interface CopyableTemplateConfig {
  type: 'template';
  title: string;
  subtitle?: string;
  tabs: TemplateTab[];
}

export type BlogWidgetConfig =
  | InteractiveChecklistConfig
  | ComparisonToggleConfig
  | DecisionQuizConfig
  | MiniEstimatorConfig
  | ReadinessScorecardConfig
  | CopyableTemplateConfig;
