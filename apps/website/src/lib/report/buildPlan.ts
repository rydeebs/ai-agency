import { getAssessmentTool } from "@/lib/lead-tools/catalog";
import type { ToolAnswers, ToolResult, ToolSlug } from "@/lib/lead-tools/types";

/**
 * The "Your build plan" section of the PDF: for the visitor's weakest areas,
 * what they can do on their own this week and what NewRevGen would build.
 *
 * Copy rules: tie every recommendation to the visitor's own answers, describe
 * the manual work being removed, keep a human approval step for anything
 * customer-facing, and never promise results, timelines, or prices.
 */

export type OfferType =
  | "Workflow build"
  | "Integration"
  | "Reporting and data"
  | "Custom build"
  | "Operational readiness";

export interface BuildRecommendation {
  /** What we would build, e.g. "Missed-call text-back and after-hours intake". */
  build: string;
  offer: OfferType;
  /** Why this one, in terms of the visitor's own answers. */
  why: string;
  /** One concrete step they can take this week without us. */
  doNow: string;
  /** What NewRevGen builds and how it behaves. */
  weBuild: string;
  /** The systems it connects to. */
  worksWith: string;
}

export interface BuildPlan {
  intro: string;
  recommendations: BuildRecommendation[];
  steps: Array<{ title: string; text: string }>;
  alsoAvailable: string;
}

const engagementSteps: BuildPlan["steps"] = [
  {
    title: "Walk through this report",
    text: "A short call to check these inputs against how your business actually runs.",
  },
  {
    title: "Pick one workflow",
    text: "We scope the first build around one gap, usually the first recommendation here, and agree how success is measured.",
  },
  {
    title: "Build on your tools",
    text: "We connect it to the phone, CRM, inbox, and calendar you already use. Customer-facing messages start with your approval.",
  },
  {
    title: "Measure, then expand",
    text: "Once the first workflow is working and measured, we move to the next gap on this list.",
  },
];

const alsoAvailable =
  "Beyond these workflows, we build CRM and system integrations, reporting dashboards, marketing data pipelines and ad optimization, marketing videos and images, and custom software such as customer portals, internal tools, and AI agents.";

type Template = Omit<BuildRecommendation, "why">;

/** Reusable builds. Several assessments point at the same fix. */
const builds = {
  missedCallTextBack: {
    build: "Missed-call text-back and after-hours intake",
    offer: "Workflow build",
    doNow: "Pull last month's missed calls from your phone system and count how many got a callback the same day.",
    weBuild:
      "Every missed or after-hours caller gets an immediate text, a short intake that captures the job type and address, and a follow-up task assigned to a named person. You approve the wording before it goes live.",
    worksWith: "Your phone system, CRM or field-service software, and team text alerts",
  },
  speedToLead: {
    build: "Speed-to-lead routing and alerts",
    offer: "Integration",
    doNow: "For the next five inquiries, write down the time each one came in and the time someone actually spoke to the customer.",
    weBuild:
      "Calls, web forms, and emails land in one queue, get routed to whoever is on duty, and trigger an alert if nobody has responded within the window you set.",
    worksWith: "Your website forms, shared inbox, phone system, and CRM",
  },
  estimateFollowUp: {
    build: "Automated estimate follow-up",
    offer: "Workflow build",
    doNow: "List every open estimate with the date it was sent and the last time anyone contacted the customer.",
    weBuild:
      "A follow-up schedule that starts when an estimate goes out, drafts text and email reminders, stops the moment the customer replies, and records the outcome as won, lost, or no decision. At first, your team approves each message.",
    worksWith: "Your estimating tool or CRM, email, and texting",
  },
  ownershipRules: {
    build: "Ownership and next-action rules in your CRM",
    offer: "Workflow build",
    doNow: "Give every active lead and open estimate one named owner and a dated next step, even if it lives on a whiteboard for now.",
    weBuild:
      "Rules that assign every new lead and estimate an owner and a due date, a daily list of what is overdue, and an escalation path that does not run through the owner's phone.",
    worksWith: "Your CRM or field-service software and team notifications",
  },
  pipelineDashboard: {
    build: "Pipeline and lead-source dashboard",
    offer: "Reporting and data",
    doNow: "Choose the five stages every job moves through and use them for every new lead this month.",
    weBuild:
      "One view of calls, forms, estimates, and booked jobs that shows where work stalls and which lead sources turn into revenue. If the data lives in several tools, we connect them first.",
    worksWith: "Your CRM, phone system, website, and accounting software",
  },
  callAnswering: {
    build: "Overflow and after-hours call handling",
    offer: "Custom build",
    doNow: "Check your phone system for the hours when the most calls go unanswered.",
    weBuild:
      "Routing that sends overflow and after-hours calls to a backup line or an AI phone assistant that answers, captures the details, and hands a real summary to your team. Emergencies and complex jobs go straight to a person.",
    worksWith: "Your phone system, calendar, and CRM",
  },
  callTracking: {
    build: "Call tracking tied to booked jobs",
    offer: "Reporting and data",
    doNow: "For two weeks, tag each inbound call as a sales opportunity or not, and note which ones became booked jobs.",
    weBuild:
      "Call and form tracking that follows each inquiry through to a booked job, so missed-call and booking rates come from your records instead of estimates.",
    worksWith: "Your phone system, website, CRM, and ad accounts",
  },
  agedEstimates: {
    build: "Reactivation pass on older estimates",
    offer: "Workflow build",
    doNow: "Sort your open estimates by value and call the top five that are more than 30 days old.",
    weBuild:
      "A reviewed batch of check-in messages for older estimates, sorted by value, with replies routed to the right estimator and closed-out estimates marked so they stop cluttering the pipeline.",
    worksWith: "Your estimating tool or CRM, email, and texting",
  },
  winLossReporting: {
    build: "Close-rate and lost-reason reporting",
    offer: "Reporting and data",
    doNow: "Add a required lost reason to every estimate you close out this month.",
    weBuild:
      "A weekly report of close rate, estimate age, and lost reasons by job type and estimator, so you can see which follow-up changes are working.",
    worksWith: "Your estimating tool or CRM and accounting software",
  },
  crmCleanup: {
    build: "CRM cleanup and a single system of record",
    offer: "Integration",
    doNow: "Decide which tool is the official record for customers and jobs, and stop keeping a second copy in spreadsheets.",
    weBuild:
      "We clean and merge existing records, connect the tools that feed it, and set the required fields and statuses so the record stays current without the owner chasing it.",
    worksWith: "Your CRM, spreadsheets, inbox, and accounting software",
  },
  playbooks: {
    build: "Written playbooks and an internal knowledge assistant",
    offer: "Custom build",
    doNow: "Write down the steps for the one task only you know how to do, the next time you do it.",
    weBuild:
      "We turn how the work is actually done into written playbooks, then set up an internal assistant that answers staff questions from those documents, so answers do not depend on one person.",
    worksWith: "Your shared drive, CRM, and team chat",
  },
  accessInventory: {
    build: "Systems and access inventory",
    offer: "Operational readiness",
    doNow: "List every system the business runs on and who can log in to each one.",
    weBuild:
      "A clear inventory of which systems run the business, who owns each account, and how access is handed over, kept in a password manager your team controls. We never ask for passwords by email.",
    worksWith: "Your password manager and the business systems you already use",
  },
  exceptionRouting: {
    build: "Exception routing and escalation rules",
    offer: "Workflow build",
    doNow: "Write down the last five problems that had to go to the owner, and who could have handled each one.",
    weBuild:
      "Rules that send complaints, scheduling conflicts, and pricing questions to the right person with the context attached, and escalate only what truly needs the owner.",
    worksWith: "Your inbox, CRM, and team chat",
  },
  managementReport: {
    build: "Automated weekly management report",
    offer: "Reporting and data",
    doNow: "Pick the five numbers you check every week and write down where each one comes from.",
    weBuild:
      "A weekly report that pulls leads, booked work, open estimates, and revenue from your systems and lands in the inbox of whoever runs the business that week.",
    worksWith: "Your CRM, accounting software, and phone system",
  },
  mobileContact: {
    build: "Tap-to-call and mobile contact fixes",
    offer: "Custom build",
    doNow: "Open your site on a phone and time how long it takes to find and tap your phone number.",
    weBuild:
      "Website changes that put a tap-to-call button and a short request form within reach on every page, with each tap and submission tracked.",
    worksWith: "Your website platform and analytics",
  },
  formRouting: {
    build: "Form routing and instant confirmation",
    offer: "Integration",
    doNow: "Submit your own website form and see how long it takes for anyone to notice.",
    weBuild:
      "Form submissions go straight into your CRM with an owner assigned, and the customer gets a confirmation that says what happens next and when.",
    worksWith: "Your website forms, CRM, email, and texting",
  },
  primaryCta: {
    build: "One clear call to action",
    offer: "Custom build",
    doNow: "Pick the single action you want a new visitor to take and make it the first button on the page.",
    weBuild:
      "A page update with one literal primary action, such as Get a quote or Book a visit, wired to the intake workflow behind it.",
    worksWith: "Your website platform and CRM",
  },
  marketingPipeline: {
    build: "Marketing data pipeline",
    offer: "Reporting and data",
    doNow: "List each place you spend on marketing and whether you can tie it to a booked job today.",
    weBuild:
      "Ad, call, website, and CRM data in one warehouse, so you can see which campaigns turn into booked jobs and revenue, and so AI agents can flag wasted spend for your approval.",
    worksWith: "Your ad accounts, website analytics, phone system, and CRM",
  },
} satisfies Record<string, Template>;

/** The option label the visitor picked, in their own words. */
function picked(toolSlug: ToolSlug, answers: ToolAnswers, questionId: string): string | undefined {
  if (toolSlug === "website-revenue-audit") return undefined;
  const question = getAssessmentTool(toolSlug)?.questions.find((item) => item.id === questionId);
  const answer = answers[questionId];
  if (!question || answer === undefined) return undefined;
  if (question.type === "boolean") return answer === true || answer === "true" ? "Yes" : "No";
  return question.options?.find((option) => option.value === String(answer))?.label;
}

function ratio(answers: ToolAnswers, key: string): number {
  const value = Number(answers[key]);
  return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
}

function num(answers: ToolAnswers, key: string): number {
  const value = Number(answers[key]);
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

const count = (value: number): string => Math.round(value).toLocaleString("en-US");

const quote = (label: string | undefined): string => (label ? `“${label}”` : "your answer");

interface Candidate {
  /** 0 to 1, where lower means a bigger gap and a higher priority. */
  strength: number;
  template: Template;
  why: string;
}

/** The weakest areas first, three at most. */
function pick(candidates: Candidate[], limit = 3): BuildRecommendation[] {
  return [...candidates]
    .sort((a, b) => a.strength - b.strength)
    .slice(0, limit)
    .map(({ template, why }) => ({ ...template, why }));
}

function revenueLeakPlan(answers: ToolAnswers): BuildRecommendation[] {
  const p = (id: string) => picked("revenue-leak-scorecard", answers, id);
  return pick([
    {
      strength: ratio(answers, "missedCallHandling") * 0.55 + ratio(answers, "afterHoursCoverage") * 0.45,
      template: builds.missedCallTextBack,
      why: `When a call is missed you said ${quote(p("missedCallHandling"))}, and after hours ${quote(p("afterHoursCoverage"))}. With about ${count(num(answers, "monthlyLeads"))} inquiries a month, those gaps add up.`,
    },
    {
      strength: ratio(answers, "responseTime"),
      template: builds.speedToLead,
      why: `Asked how fast a new opportunity gets a human response, you said ${quote(p("responseTime"))}. The slower the first reply, the more often the customer has already called someone else.`,
    },
    {
      strength: ratio(answers, "followUpCadence"),
      template: builds.estimateFollowUp,
      why: `You have about ${count(num(answers, "openEstimateCount"))} open estimates. Asked how many proactive follow-ups each one gets, you said ${quote(p("followUpCadence"))}.`,
    },
    {
      strength: ratio(answers, "opportunityOwnership") * 0.65 + ratio(answers, "ownerIndependence") * 0.35,
      template: builds.ownershipRules,
      why: `Asked whether every opportunity has one accountable owner, you said ${quote(p("opportunityOwnership"))}. Asked whether it could run for 10 days without the owner, you said ${quote(p("ownerIndependence"))}.`,
    },
    {
      strength: ratio(answers, "crmCompleteness") * 0.65 + ratio(answers, "sourceTracking") * 0.35,
      template: builds.pipelineDashboard,
      why: `On keeping CRM status current, you said ${quote(p("crmCompleteness"))}. On tying booked jobs to a lead source, you said ${quote(p("sourceTracking"))}.`,
    },
  ]);
}

function missedCallPlan(answers: ToolAnswers): BuildRecommendation[] {
  const calls = num(answers, "callsPerMonth");
  const missedShare = num(answers, "missedCallPercentage") / 100;
  const missed = calls * missedShare;
  const opportunities = missed * (num(answers, "salesOpportunityPercentage") / 100);
  return [
    {
      ...builds.missedCallTextBack,
      why: `Your inputs put about ${count(missed)} missed calls a month, roughly ${count(opportunities)} of them real sales opportunities. An instant text keeps those callers talking to you instead of the next contractor.`,
    },
    {
      ...builds.callAnswering,
      why:
        missedShare >= 0.15
          ? `You estimate ${count(missedShare * 100)}% of calls are missed. Text-back helps, but at that rate more of those calls should be answered live.`
          : `Even at ${count(missedShare * 100)}% missed, the calls that come in during peaks and after hours are often the most urgent.`,
    },
    {
      ...builds.callTracking,
      why: "This estimate rests on your best guesses for missed-call, qualification, and booking rates. Measuring them turns the range into a number you can manage.",
    },
  ];
}

function estimateGapPlan(answers: ToolAnswers): BuildRecommendation[] {
  const p = (id: string) => picked("estimate-follow-up-gap", answers, id);
  const open7 = num(answers, "open7To13");
  const open14 = num(answers, "open14To29");
  const open30 = num(answers, "open30Plus");
  const aged = open7 + open14 + open30;
  const hasOwner = answers.ownerAndNextAction === true || answers.ownerAndNextAction === "true";
  return pick([
    {
      strength: ratio(answers, "followUpCount"),
      template: builds.estimateFollowUp,
      why: `Asked how many proactive follow-ups each estimate gets, you said ${quote(p("followUpCount"))}. Meanwhile ${count(aged)} estimates are already at least seven days old.`,
    },
    {
      strength: hasOwner ? 0.9 : 0.1,
      template: hasOwner ? builds.winLossReporting : builds.ownershipRules,
      why: hasOwner
        ? "Every open estimate already has an owner and a next action. The next gain is knowing why estimates are lost, so follow-up can be aimed where it pays."
        : "Not every open estimate has both an owner and a dated next action, so follow-up depends on someone remembering.",
    },
    {
      // Ranked after weak follow-up habits, which is the cover's recommended first workflow.
      strength: aged > 0 ? Math.max(0.2, 0.6 - 0.4 * (open30 / Math.max(1, aged))) : 1,
      template: builds.agedEstimates,
      why: `${count(open30)} estimates have been open for 30 days or more. Some are still live; a short, reviewed check-in finds out which.`,
    },
  ]);
}

function sellerPlan(answers: ToolAnswers): BuildRecommendation[] {
  const p = (id: string) => picked("seller-independence-check", answers, id);
  const area = (id: string, template: Template, topic: string): Candidate => ({
    strength: ratio(answers, id),
    template,
    why: `For ${topic}, you said ${quote(p(id))}. A buyer or successor will want to see this run without you.`,
  });
  return pick([
    area("missedCallRecovery", builds.missedCallTextBack, "missed-call recovery"),
    area("estimateFollowUp", builds.estimateFollowUp, "estimate follow-up"),
    area("afterHoursRouting", builds.speedToLead, "after-hours routing"),
    area("crmOwnership", builds.crmCleanup, "CRM ownership"),
    area("processDocumentation", builds.playbooks, "process documentation"),
    area("credentialDocumentation", builds.accessInventory, "access documentation"),
    area("exceptionHandling", builds.exceptionRouting, "exception handling"),
    area("managementReporting", builds.managementReport, "management reporting"),
  ]);
}

function websitePlan(result: ToolResult): BuildRecommendation[] {
  const signals = result.visuals?.signals ?? [];
  const passed = (label: string) => signals.find((signal) => signal.label === label)?.passed ?? false;
  const signal = (label: string, template: Template, missing: string, present: string): Candidate => ({
    strength: passed(label) ? 1 : 0,
    template,
    why: passed(label) ? present : missing,
  });
  return pick([
    signal(
      "Mobile contact path",
      builds.mobileContact,
      "We did not find a strong tap-to-call or contact path on the page. Most local service visitors are on a phone.",
      "Your page already has a mobile contact path. Tracking which taps become jobs is the next step.",
    ),
    signal(
      "After-hours capture",
      builds.missedCallTextBack,
      "The page does not clearly capture inquiries when the office is closed.",
      "The page supports after-hours inquiries. Making sure each one gets an instant reply keeps them warm until morning.",
    ),
    signal(
      "Form expectations and routing",
      builds.formRouting,
      "We did not find a form with a clear promise of what happens after someone submits it.",
      "Your form sets expectations. Routing each submission to a named owner makes sure the promise is kept.",
    ),
    signal(
      "Source and conversion tracking",
      builds.marketingPipeline,
      "We did not detect common analytics or call-tracking markers, so it may be hard to tie marketing spend to booked jobs.",
      "Tracking markers are present. Joining them to your CRM shows which spend actually books jobs.",
    ),
    signal(
      "Clear next action",
      builds.primaryCta,
      "We did not find one clear, action-oriented next step on the page.",
      "The page has a clear next action. Wiring it into your intake workflow is the natural follow-on.",
    ),
  ]);
}

export function buildPlanFor(toolSlug: ToolSlug, answers: ToolAnswers, result: ToolResult): BuildPlan {
  const recommendations =
    toolSlug === "revenue-leak-scorecard"
      ? revenueLeakPlan(answers)
      : toolSlug === "missed-call-calculator"
        ? missedCallPlan(answers)
        : toolSlug === "estimate-follow-up-gap"
          ? estimateGapPlan(answers)
          : toolSlug === "seller-independence-check"
            ? sellerPlan(answers)
            : websitePlan(result);
  return {
    intro:
      "Based on your answers, here is where we would start. Each recommendation has a step you can take this week on your own, and what NewRevGen would build if you want it done for you.",
    recommendations,
    steps: engagementSteps,
    alsoAvailable,
  };
}
