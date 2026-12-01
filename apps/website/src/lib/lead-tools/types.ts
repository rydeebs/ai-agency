export const toolSlugs = [
  "revenue-leak-scorecard",
  "missed-call-calculator",
  "estimate-follow-up-gap",
  "seller-independence-check",
  "website-revenue-audit",
] as const;

export type ToolSlug = (typeof toolSlugs)[number];

export type AnswerValue = string | number | boolean;
export type ToolAnswers = Record<string, AnswerValue>;

export interface ToolOption {
  label: string;
  value: string;
}

export interface ToolQuestion {
  id: string;
  label: string;
  help?: string;
  type: "number" | "select" | "boolean";
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  placeholder?: string;
  options?: ToolOption[];
}

export interface ToolDefinition {
  slug: Exclude<ToolSlug, "website-revenue-audit">;
  eyebrow: string;
  title: string;
  description: string;
  timeEstimate: string;
  questions: ToolQuestion[];
}

export interface ResultMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface ResultFinding {
  title: string;
  description: string;
  status?: "pass" | "warning";
}

export interface BenchmarkMetrics {
  missedCallRecovery?: number;
  responseTime?: number;
  estimateFollowUp?: number;
  crmCompleteness?: number;
  afterHoursCoverage?: number;
  ownerIndependence?: number;
}

/** A 0..max score drawn as a gauge in the PDF report. */
export interface ResultGauge {
  label: string;
  value: number;
  max: number;
  band?: string;
  /** True when a lower value is the healthier one (owner dependence). */
  lowerIsBetter?: boolean;
}

/** One horizontal bar. `value` is plotted against `max`; `display` is the printed label. */
export interface ResultBar {
  label: string;
  value: number;
  max: number;
  display: string;
}

export interface ResultBarChart {
  title: string;
  /** "score" bars are 0 to 100 health scores; "count" bars are plain quantities. */
  scale: "score" | "count";
  caption?: string;
  bars: ResultBar[];
}

/** Low, middle, and high scenario values for the calculator range chart. */
export interface ResultRange {
  title: string;
  caption?: string;
  low: number;
  middle?: number;
  high: number;
}

/**
 * Structured chart data for the emailed PDF report. Every number here is
 * derived from the respondent's inputs or the deterministic score; nothing is
 * a third-party statistic.
 */
export interface ResultVisuals {
  gauges?: ResultGauge[];
  barCharts?: ResultBarChart[];
  range?: ResultRange;
  signals?: Array<{ label: string; passed: boolean }>;
}

export interface ToolResult {
  toolSlug: ToolSlug;
  preview: {
    label: string;
    value: string;
    context: string;
  };
  headline: string;
  summary: string;
  metrics: ResultMetric[];
  findings: ResultFinding[];
  nextAction: string;
  disclaimer: string;
  benchmarkMetrics: BenchmarkMetrics;
  visuals?: ResultVisuals;
}

export interface LeadIdentity {
  email: string;
  company: string;
  benchmarkConsent: boolean;
}

