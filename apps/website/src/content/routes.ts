import { midSentence } from "@/lib/text";
import { industries } from "./industries";
import { roofingHubContent, roofingServicePages } from "./landing/roofing";
import { contractorAnsweringServiceContent, contractorEstimateFollowUpContent, missedCallTextBackContent } from "./landing/services";
import { serviceLinePages } from "./landing/service-lines";
import { tradeAnsweringServicePages } from "./landing/trades";
import { resources } from "./resources";

export type RouteSection = "primary" | "roofing" | "industries" | "resources" | "tools" | "policies";

export interface SiteRoute {
  path: string;
  /** Short human label used in llms.txt and hub lists. */
  label: string;
  /** One-line description for llms.txt. */
  summary: string;
  section: RouteSection;
  /** ISO date of the last meaningful content change. */
  lastModified: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
}

/** Bump when the page copy meaningfully changes. */
const SEO_RELEASE = "2026-12-01";

const staticRoutes: SiteRoute[] = [
  { path: "/", label: "Homepage", summary: "Company overview, best-fit problems, capabilities (operations, marketing data, ad optimization, creative, and custom builds), approach, FAQ, and contact options.", section: "primary", lastModified: SEO_RELEASE, priority: 1, changeFrequency: "monthly" },
  { path: "/operations", label: "Contractors and service businesses", summary: "Revenue and workflow systems for contractors and field-service businesses: missed calls, estimate follow-up, routing, and tool cleanup.", section: "primary", lastModified: SEO_RELEASE, priority: 0.9, changeFrequency: "monthly" },
  { path: "/firms", label: "Accounting and finance firms", summary: "Workflow automation for accounting and finance practices without replatforming.", section: "primary", lastModified: SEO_RELEASE, priority: 0.8, changeFrequency: "monthly" },
  { path: missedCallTextBackContent.path, label: "Missed-call text-back", summary: missedCallTextBackContent.meta.description, section: "primary", lastModified: "2026-12-02", priority: 0.9, changeFrequency: "monthly" },
  { path: contractorAnsweringServiceContent.path, label: "Answering service for contractors", summary: contractorAnsweringServiceContent.meta.description, section: "primary", lastModified: "2026-12-02", priority: 0.9, changeFrequency: "monthly" },
  { path: contractorEstimateFollowUpContent.path, label: "Estimate follow-up for contractors", summary: contractorEstimateFollowUpContent.meta.description, section: "primary", lastModified: "2026-12-02", priority: 0.9, changeFrequency: "monthly" },
  ...serviceLinePages.map((page): SiteRoute => ({ path: page.path, label: page.service.name, summary: page.meta.description, section: "primary", lastModified: "2026-12-02", priority: 0.9, changeFrequency: "monthly" })),
  { path: "/speed-to-lead", label: "Speed-to-lead agent", summary: "What speed to lead is, how to calculate it, and an AI agent that turns a field project manager's door conversation into a CRM lead and a sent intro email by text.", section: "primary", lastModified: "2026-12-04", priority: 0.9, changeFrequency: "monthly" },
  { path: "/101", label: "AI 101", summary: "Practical AI literacy and training for non-technical professionals.", section: "primary", lastModified: SEO_RELEASE, priority: 0.7, changeFrequency: "monthly" },
  { path: "/about", label: "About", summary: "Company identity, who NewRevGen serves, operating principles, and leadership.", section: "primary", lastModified: SEO_RELEASE, priority: 0.7, changeFrequency: "yearly" },
  { path: "/contact", label: "Contact", summary: "How to start a conversation and what information to provide.", section: "primary", lastModified: SEO_RELEASE, priority: 0.7, changeFrequency: "yearly" },
  { path: "/industries", label: "Industries", summary: "Index of the service industries NewRevGen builds AI workflows for, including HVAC, plumbing, electrical, remodeling, and more.", section: "industries", lastModified: "2026-12-14", priority: 0.8, changeFrequency: "monthly" },
  { path: "/resources", label: "Resources", summary: "Answer-first guides on missed calls, texting and AI call rules, estimate follow-up, AI pilots, integrations, and succession readiness.", section: "resources", lastModified: "2026-12-14", priority: 0.8, changeFrequency: "weekly" },
  { path: "/tools", label: "Tool directory", summary: "Index of free assessments and calculators.", section: "tools", lastModified: SEO_RELEASE, priority: 0.8, changeFrequency: "monthly" },
  { path: "/tools/revenue-leak-scorecard", label: "Booked-Revenue Leak Scorecard", summary: "Score the process from inbound lead to booked job.", section: "tools", lastModified: SEO_RELEASE, priority: 0.7, changeFrequency: "monthly" },
  { path: "/tools/missed-call-calculator", label: "Missed-Call Revenue Calculator", summary: "Model revenue potentially exposed by missed qualified calls.", section: "tools", lastModified: SEO_RELEASE, priority: 0.7, changeFrequency: "monthly" },
  { path: "/tools/estimate-follow-up-gap", label: "Estimate Follow-Up Gap Check", summary: "Evaluate follow-up maturity and open-estimate opportunity.", section: "tools", lastModified: SEO_RELEASE, priority: 0.7, changeFrequency: "monthly" },
  { path: "/tools/seller-independence-check", label: "Seller Independence Check", summary: "Evaluate owner dependence and process transferability.", section: "tools", lastModified: SEO_RELEASE, priority: 0.7, changeFrequency: "monthly" },
  { path: "/tools/website-revenue-audit", label: "Website Revenue-Funnel Assessment", summary: "Review a public business page for lead-capture signals.", section: "tools", lastModified: SEO_RELEASE, priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy", label: "Privacy policy", summary: "Information collection, use, retention, and visitor choices.", section: "policies", lastModified: "2026-09-08", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", label: "Terms of use", summary: "Terms for the website and free tools.", section: "policies", lastModified: "2026-09-08", priority: 0.3, changeFrequency: "yearly" },
];

/** Roofing pages shipped 2026-11-23 (PR #4). */
const ROOFING_RELEASE = "2026-11-23";

const roofingRoutes: SiteRoute[] = [
  {
    path: roofingHubContent.path,
    label: "Roofing hub",
    summary: roofingHubContent.meta.description,
    section: "roofing",
    lastModified: ROOFING_RELEASE,
    priority: 0.9,
    changeFrequency: "monthly",
  },
  ...roofingServicePages.map(
    (page): SiteRoute => ({
      path: page.path,
      label: page.breadcrumbLabel,
      summary: page.meta.description,
      section: "roofing",
      lastModified: ROOFING_RELEASE,
      priority: 0.9,
      changeFrequency: "monthly",
    }),
  ),
];

/** Trade answering-service pages, first shipped 2026-12-02. */
const TRADE_ANSWERING_RELEASE = "2026-12-02";

const tradeAnsweringRoutes: SiteRoute[] = tradeAnsweringServicePages.map(
  (page): SiteRoute => ({
    path: page.path,
    label: `${page.parent.label} ${page.breadcrumbLabel.toLowerCase()}`,
    summary: page.meta.description,
    section: "industries",
    lastModified: TRADE_ANSWERING_RELEASE,
    priority: 0.8,
    changeFrequency: "monthly",
  }),
);

export const siteRoutes: SiteRoute[] = [
  ...staticRoutes,
  ...roofingRoutes,
  ...tradeAnsweringRoutes,
  ...industries.map((industry) => ({
    path: `/industries/${industry.slug}`,
    label: `AI for ${midSentence(industry.name)}`,
    summary: industry.metaDescription,
    section: "industries" as const,
    lastModified: SEO_RELEASE,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  })),
  ...resources.map((resource) => ({
    path: `/resources/${resource.slug}`,
    label: resource.title,
    summary: resource.metaDescription,
    section: "resources" as const,
    lastModified: resource.dateModified,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  })),
];
