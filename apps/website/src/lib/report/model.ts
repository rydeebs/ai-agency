import { getAssessmentTool } from "@/lib/lead-tools/catalog";
import type { ToolAnswers, ToolResult, ToolSlug } from "@/lib/lead-tools/types";
import { buildPlanFor, type BuildPlan } from "./buildPlan";

/** Everything the PDF and the result email need, already formatted for print. */
export interface ReportModel {
  toolSlug: ToolSlug;
  toolTitle: string;
  eyebrow: string;
  company: string;
  preparedOn: string;
  inputs: Array<{ label: string; value: string }>;
  result: ToolResult;
  buildPlan: BuildPlan;
}

export const websiteAuditMeta = {
  title: "Three-Point Website Revenue-Funnel Assessment",
  eyebrow: "Website revenue-funnel assessment",
} as const;

function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
}

/** Turns stored answers back into the wording the visitor saw. */
export function formatInputs(
  toolSlug: ToolSlug,
  answers: ToolAnswers,
  websiteUrl?: string,
): ReportModel["inputs"] {
  if (toolSlug === "website-revenue-audit") {
    return websiteUrl ? [{ label: "Page reviewed", value: websiteUrl }] : [];
  }
  const tool = getAssessmentTool(toolSlug);
  if (!tool) return [];
  return tool.questions.flatMap((question) => {
    const answer = answers[question.id];
    if (answer === undefined || answer === "") return [];
    let value: string;
    if (question.type === "boolean") {
      value = answer === true || answer === "true" ? "Yes" : "No";
    } else if (question.type === "select") {
      value = question.options?.find((option) => option.value === String(answer))?.label ?? String(answer);
    } else {
      const numeric = typeof answer === "number" ? answer : Number(answer);
      const body = Number.isFinite(numeric) ? formatNumber(numeric) : String(answer);
      const suffix = question.suffix ? (question.suffix === "%" ? "%" : ` ${question.suffix}`) : "";
      value = `${question.prefix ?? ""}${body}${suffix}`;
    }
    return [{ label: question.label, value }];
  });
}

export function preparedOnLabel(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function buildReportModel(args: {
  toolSlug: ToolSlug;
  company: string;
  answers: ToolAnswers;
  websiteUrl?: string;
  result: ToolResult;
  generatedAt?: Date;
}): ReportModel {
  const tool = args.toolSlug === "website-revenue-audit" ? undefined : getAssessmentTool(args.toolSlug);
  return {
    toolSlug: args.toolSlug,
    toolTitle: tool?.title ?? websiteAuditMeta.title,
    eyebrow: tool?.eyebrow ?? websiteAuditMeta.eyebrow,
    company: args.company,
    preparedOn: preparedOnLabel(args.generatedAt ?? new Date()),
    inputs: formatInputs(args.toolSlug, args.answers, args.websiteUrl),
    result: args.result,
    buildPlan: buildPlanFor(args.toolSlug, args.answers, args.result),
  };
}

/** A filesystem- and mail-safe attachment name, e.g. `NewRevGen-Revenue-Leak-Scorecard-Acme-Roofing.pdf`. */
export function reportFilename(model: Pick<ReportModel, "toolSlug" | "company">): string {
  const tool = model.toolSlug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("-");
  const company = model.company
    .normalize("NFKD")
    .replace(/[^A-Za-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return `NewRevGen-${tool}${company ? `-${company}` : ""}.pdf`;
}
