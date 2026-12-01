import type { QA } from "./types";
import type { ToolSlug } from "@/lib/lead-tools/types";

export interface ToolGuide {
  /** What the tool measures, in one or two sentences. */
  measures: string;
  /** Who the tool is built for. */
  audience: string;
  /** How to read and use the result. */
  readingResults: string;
  faqs: QA[];
}

const sharedFaqs: QA[] = [
  {
    q: "Is this assessment free?",
    a: "Yes. The assessment is free to use. Results are directional and based only on the answers you provide.",
  },
  {
    q: "Are the results a guarantee of revenue or savings?",
    a: "No. The results estimate where a gap may exist so you can decide what to look at first. They are not a promise of revenue, savings, valuation, or performance.",
  },
];

/** Crawlable explainer copy shown under each interactive tool. */
export const toolGuides: Record<ToolSlug, ToolGuide> = {
  "revenue-leak-scorecard": {
    measures:
      "How well the systems between a new inquiry and a booked job are working: call handling, response time, lead tracking, estimate follow-up, and ownership of each step.",
    audience:
      "Owners and office managers at contractors and service businesses who want to know where booked work is slipping before it reaches the schedule.",
    readingResults:
      "The scorecard highlights the three gaps most likely to deserve attention. Start with the gap that is easiest to measure and fix, prove it, then move to the next one.",
    faqs: [
      {
        q: "What does a revenue leak mean for a service business?",
        a: "A revenue leak is demand you already paid to generate that never becomes booked work, such as missed calls, slow responses, or estimates that never get a follow-up.",
      },
      ...sharedFaqs,
    ],
  },
  "missed-call-calculator": {
    measures:
      "A conservative range of revenue potentially exposed by qualified calls that go unanswered, based on your call volume, answer rate, close rate, and average job value.",
    audience:
      "Contractors and service businesses that rely on inbound phone calls and want to size the cost of calls that go to voicemail or are never returned.",
    readingResults:
      "Treat the result as a range to check against your own phone records, not a precise figure. If the range is meaningful, a missed-call text-back and callback workflow is usually a practical first fix.",
    faqs: [
      {
        q: "How do you calculate the cost of missed calls?",
        a: "Multiply the number of missed qualified calls by the share you would normally close and by your average job value. The calculator applies that logic with conservative assumptions.",
      },
      ...sharedFaqs,
    ],
  },
  "estimate-follow-up-gap": {
    measures:
      "How consistently open estimates are followed up and how much value is sitting in estimates that have not been won or closed out.",
    audience:
      "Contractors, installers, and service companies that send quotes or estimates and rely on manual reminders to follow up.",
    readingResults:
      "A large open-estimate value combined with inconsistent follow-up points to a structured follow-up sequence, with a person approving messages at first, as a measurable place to start.",
    faqs: [
      {
        q: "How many times should you follow up on an estimate?",
        a: "There is no single right number. What matters is that every open estimate has a defined next touch, an owner, and a clear end point, so nothing goes quiet by accident.",
      },
      ...sharedFaqs,
    ],
  },
  "seller-independence-check": {
    measures:
      "How dependent the business is on the owner for sales, operations, and key relationships, and how transferable its processes and records are.",
    audience:
      "Owners of service businesses thinking about a sale, succession, or simply stepping back from day-to-day operations.",
    readingResults:
      "Lower scores point to processes that live in one person's head. Documenting and systemizing those first is operational readiness work, not financial, legal, or valuation advice.",
    faqs: [
      {
        q: "Why does owner dependence matter when selling a business?",
        a: "A buyer needs confidence the business keeps running without the current owner. Documented processes, clean records, and clear ownership of key work make that easier to show.",
      },
      ...sharedFaqs,
    ],
  },
  "website-revenue-audit": {
    measures:
      "Whether one public page gives visitors a clear way to reach you: mobile contact paths, after-hours inquiry capture, form expectations, trackability, and a clear next action.",
    audience:
      "Service businesses that get leads from their website and want a quick check of the basics that turn visits into inquiries.",
    readingResults:
      "You get three priority findings. They are a starting point, not a complete accessibility, analytics, security, SEO, privacy, or conversion review.",
    faqs: [
      {
        q: "What does the website revenue-funnel assessment check?",
        a: "It reviews one public page for practical lead-capture signals, such as how easy it is to call or message from a phone and whether after-hours inquiries are captured.",
      },
      ...sharedFaqs,
    ],
  },
};
