/**
 * Growth, data, and creative capabilities that sit alongside NewRevGen's
 * operations work. Shared by the homepage section, agent Markdown, llms.txt,
 * and structured data so every surface describes the same offer.
 */

export interface GrowthCapability {
  title: string;
  text: string;
  tags: string[];
}

export const growthCapabilitiesIntro = {
  eyebrow: "MARKETING, DATA, AND CREATIVE",
  headline: "Beyond the office.",
  highlight: "If you need it, we build it.",
  description:
    "The same team that automates your operations builds the systems that bring work in: the data behind your ads, the agents that tune them, the creative that runs in them, and custom software for whatever your business needs next.",
  ctaLabel: "Tell us what you want built ↗",
  ctaHref: "/contact",
};

export const growthCapabilities: GrowthCapability[] = [
  {
    title: "Marketing data pipelines",
    text: "We pull ad platform, CRM, call, website, and sales data into one data warehouse that your team and your AI agents can read, so you can see which campaigns turn into booked jobs and revenue, not just clicks.",
    tags: ["Data warehouse", "Attribution", "Reporting"],
  },
  {
    title: "Meta and social ad optimization",
    text: "AI agents read that warehouse to spot wasted spend, compare audiences and creative, and draft budget, targeting, and creative changes for Meta and other social campaigns. You approve changes before they go live.",
    tags: ["Meta ads", "Social campaigns", "Spend alerts"],
  },
  {
    title: "Marketing videos and images",
    text: "Creative built from your real work: before and after visuals, drone footage edits, project walkthroughs, ad variations, and social-ready cuts for posts, reels, and campaigns.",
    tags: ["Before and after", "Drone edits", "Social content"],
  },
  {
    title: "Custom builds",
    text: "Customer portals, internal tools, AI agents, integrations, websites, dashboards, and automations that do not exist off the shelf. If your business needs it, we scope it and build it.",
    tags: ["Apps and portals", "Internal tools", "AI agents"],
  },
];

/** Short labels for service tickers and lists. */
export const growthServiceLabels = [
  "Marketing Data Pipelines",
  "Ad Optimization Agents",
  "Video & Image Production",
  "Custom Software Builds",
];

/** Service names for JSON-LD offer catalogs. */
export const growthServiceLines = [
  "Marketing data pipelines and data warehouses that AI agents read",
  "Meta and social ad optimization with AI agents and human approval",
  "Marketing video and image production, including before and after visuals and drone footage edits",
  "Custom software, AI agents, portals, and internal tools built to order",
];
