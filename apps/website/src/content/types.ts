/**
 * Shared content types for crawlable, answer-first pages (industries and
 * resources). Inline links in text fields use Markdown syntax: [label](/path).
 * The same strings feed the HTML pages, the .md variants, llms.txt, and JSON-LD.
 */

export interface QA {
  q: string;
  a: string;
}

export interface IndustryWorkflow {
  /** Short name of the workflow, e.g. "Missed-call text-back". */
  title: string;
  /** One or two sentences: what breaks today and what the system does about it. */
  description: string;
}

export interface Industry {
  slug: string;
  /** Plain industry name, e.g. "HVAC contractors". */
  name: string;
  /** Title without the "| NewRevGen" suffix; the layout template adds it. Aim for 50-60 chars total. */
  metaTitle: string;
  /** 140-160 characters. */
  metaDescription: string;
  eyebrow: string;
  /** Problem-and-outcome headline. */
  h1: string;
  /** Answer-first paragraph, 40-60 words, directly answering "how can AI help <industry>?" */
  summary: string;
  /** Where the work gets stuck today; 4-6 short bullet strings. */
  painPoints: string[];
  /** 4-6 trade-specific workflows. */
  workflows: IndustryWorkflow[];
  /** Generic system categories this trade typically runs on. */
  systems: string[];
  /** How an engagement starts; 3-4 ordered steps. */
  firstSteps: string[];
  /** 4-5 trade-specific questions. */
  faqs: QA[];
  /** Hrefs of related free tools, e.g. "/tools/missed-call-calculator". */
  relatedTools: string[];
  /** Slugs of related resources articles. */
  relatedResources: string[];
  /** The broader landing page this industry belongs under. */
  parent: "/operations" | "/firms";
}

export type ResourceBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string };

export interface Resource {
  slug: string;
  /** The question, used as the h1. */
  title: string;
  /** Title without the "| NewRevGen" suffix. */
  metaTitle: string;
  /** 140-160 characters. */
  metaDescription: string;
  category: "Revenue operations" | "Automation basics" | "Systems & integrations" | "Firms" | "Succession readiness";
  /** 2-3 sentence direct answer shown first on the page. */
  answer: string;
  /** 3-5 key takeaways. */
  takeaways: string[];
  body: ResourceBlock[];
  faqs: QA[];
  /** ISO date, e.g. "2026-12-01". */
  datePublished: string;
  dateModified: string;
  relatedTools: string[];
  /** Industry slugs. */
  relatedIndustries: string[];
}
