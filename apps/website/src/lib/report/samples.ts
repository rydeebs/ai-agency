import { calculateToolResult } from "@/lib/lead-tools/calculators";
import type { ToolAnswers, ToolResult, ToolSlug } from "@/lib/lead-tools/types";
import { buildReportModel, type ReportModel } from "./model";

/**
 * Fixed sample inputs for previewing each report locally. These are made-up
 * demo answers, never shown to visitors.
 */
export const sampleAnswers: Record<Exclude<ToolSlug, "website-revenue-audit">, ToolAnswers> = {
  "revenue-leak-scorecard": {
    monthlyLeads: 150,
    missedCallHandling: "0.3",
    averageJobValue: 4500,
    responseTime: "0.4",
    openEstimateCount: 28,
    openEstimateValue: 185000,
    followUpCadence: "0.35",
    crmCompleteness: "0.6",
    afterHoursCoverage: "0",
    opportunityOwnership: "0.5",
    sourceTracking: "0.75",
    ownerIndependence: "0.35",
  },
  "missed-call-calculator": {
    callsPerMonth: 420,
    missedCallPercentage: 22,
    salesOpportunityPercentage: 45,
    bookingRate: 35,
    averageJobValue: 3500,
    grossMarginRange: "25-35",
  },
  "estimate-follow-up-gap": {
    estimatesPerMonth: 40,
    averageEstimateSize: 6800,
    currentCloseRate: 32,
    open7To13: 9,
    open14To29: 12,
    open30Plus: 15,
    followUpCount: "0.35",
    ownerAndNextAction: false,
  },
  "seller-independence-check": {
    missedCallRecovery: "0.35",
    estimateFollowUp: "0.7",
    afterHoursRouting: "0",
    crmOwnership: "0.7",
    processDocumentation: "0.35",
    credentialDocumentation: "0",
    exceptionHandling: "0.35",
    managementReporting: "0.7",
  },
};

/** A representative website-audit result, built without fetching a live page. */
export function sampleWebsiteAuditResult(): ToolResult {
  const signals = [
    { label: "Mobile contact path", passed: true },
    { label: "After-hours capture", passed: false },
    { label: "Form expectations and routing", passed: false },
    { label: "Source and conversion tracking", passed: true },
    { label: "Clear next action", passed: false },
  ];
  return {
    toolSlug: "website-revenue-audit",
    preview: {
      label: "First revenue-leak signal",
      value: "After-hours capture",
      context:
        "The page does not clearly pair after-hours availability with a capture path. Set expectations and collect the inquiry even when the office is closed.",
    },
    headline: "3 of your three priority findings need attention.",
    summary:
      "This automated check reviewed the submitted page’s public HTML for contact paths, inquiry capture, expectation setting, trackability, and a clear next action.",
    metrics: [
      { label: "Signals checked", value: "5" },
      { label: "Signals detected", value: "2/5" },
      { label: "Page reviewed", value: "example-roofing.com" },
    ],
    findings: [
      {
        title: "After-hours capture",
        description:
          "The page does not clearly pair after-hours availability with a capture path. Set expectations and collect the inquiry even when the office is closed.",
        status: "warning",
      },
      {
        title: "Form expectations and routing",
        description:
          "A form is present, but we did not find a clear response-time or next-step expectation near the public page content.",
        status: "warning",
      },
      {
        title: "Clear next action",
        description:
          "We did not find a clear action-oriented next step in the page markup. Use one literal primary CTA tied to the sales process.",
        status: "warning",
      },
    ],
    nextAction:
      "Fix and test the after-hours capture first, then confirm the change on a real phone and with a test submission.",
    disclaimer:
      "This is a tightly scoped automated assessment of one public page, not a full accessibility, SEO, analytics, security, or conversion review. Some tools load only after interaction and may not be detectable from server-rendered HTML.",
    benchmarkMetrics: {},
    visuals: {
      gauges: [{ label: "Signals detected", value: 2, max: 5 }],
      signals,
    },
  };
}

export function isToolSlug(value: string): value is ToolSlug {
  return value in sampleAnswers || value === "website-revenue-audit";
}

export function sampleReportModel(toolSlug: ToolSlug): ReportModel {
  const company = "Example Roofing Co.";
  const generatedAt = new Date("2026-12-01T12:00:00Z");
  if (toolSlug === "website-revenue-audit") {
    return buildReportModel({
      toolSlug,
      company,
      answers: {},
      websiteUrl: "https://example-roofing.com",
      result: sampleWebsiteAuditResult(),
      generatedAt,
    });
  }
  const answers = sampleAnswers[toolSlug];
  return buildReportModel({
    toolSlug,
    company,
    answers,
    result: calculateToolResult(toolSlug, answers),
    generatedAt,
  });
}
