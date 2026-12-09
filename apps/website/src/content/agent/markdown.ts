import { midSentence } from "@/lib/text";
import type {
  LandingContent,
  ServicePageContent,
} from "@/components/landing/types";
import { ai101Content } from "@/content/landing/101";
import { firmsContent } from "@/content/landing/firms";
import { operationsContent } from "@/content/landing/operations";
import { homeFaqs } from "@/content/home";
import { growthCapabilities, growthCapabilitiesIntro } from "@/content/capabilities";
import { industries, getIndustry } from "@/content/industries";
import { resources, getResource } from "@/content/resources";
import type { Industry, QA, Resource, ResourceBlock } from "@/content/types";
import {
  roofingHubContent,
  roofingServicePages,
} from "@/content/landing/roofing";
import {
  contractorAnsweringServiceContent,
  contractorEstimateFollowUpContent,
  missedCallTextBackContent,
} from "@/content/landing/services";
import { serviceLinePages } from "@/content/landing/service-lines";
import { tradeAnsweringServicePages } from "@/content/landing/trades";
import { getToolGuide } from "@/content/tools/guides";
import {
  assessmentTools,
  getAssessmentTool,
} from "@/lib/lead-tools/catalog";

import { siteUrl } from "@/lib/seo";

const homeMarkdown = `# NewRevGen

> Practical AI systems and workflow automation for growing businesses.

NewRevGen designs, deploys, and manages AI systems that connect existing tools, automate repetitive work, and improve how a business markets, sells, serves customers, and operates. If a customer needs something built, NewRevGen can build it.

## When NewRevGen is a good fit

- Leads or customer requests are missed, delayed, or routed inconsistently.
- Quotes, estimates, proposals, or follow-ups are assembled manually.
- Staff repeatedly copy information between email, spreadsheets, CRM, accounting, and field-service systems.
- Managers lack a reliable view of pipeline, work status, or customer history.
- Important operational knowledge lives in one person's memory instead of a documented workflow.
- A team wants a narrow, measurable automation with human approval for consequential actions.

## Capabilities

- Workflow discovery and operational audits
- AI-assisted CRM and data systems
- Lead, contact, and account research and enrichment
- Inbox, intake, routing, quote, proposal, and follow-up automation
- Internal knowledge search and grounded AI assistants
- Reporting, dashboards, alerts, and operational metrics
- Integrations across email, CRM, spreadsheets, calendars, accounting, and other systems
- Marketing data pipelines and data warehouses that AI agents read
- Meta and social ad optimization with human approval of changes
- Marketing video and image production, including before and after visuals and drone footage edits
- Custom software, AI agents, portals, and internal tools built to order

## Marketing, data, and creative

${growthCapabilitiesIntro.description}

${growthCapabilities.map((capability) => `### ${capability.title}\n\n${capability.text}`).join("\n\n")}

## How engagements work

NewRevGen starts with a measurable workflow, builds around the client's current operating context, keeps high-impact actions reviewable, and monitors the system after launch. The goal is reliable day-to-day capacity: faster response, fewer handoffs, better data quality, and more consistent execution.

## Industries

- [AI for roofing contractors](${siteUrl}/roofing)
${industries.map((industry) => `- [AI for ${midSentence(industry.name)}](${siteUrl}/industries/${industry.slug})`).join("\n")}
- [Accounting and finance firms](${siteUrl}/firms)

## Frequently asked questions

${homeFaqs.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}

## Contact

Email [team@newrevgen.com](mailto:team@newrevgen.com), [book a call](https://calendar.app.google/fvAx1yvcih4jMp346), or review the [contact page](${siteUrl}/contact).

## Site index

- [Roofing companies](${siteUrl}/roofing)
${roofingServicePages.map((page) => `  - [${page.h1}](${siteUrl}${page.path})`).join("\n")}
- [Contractors and service businesses](${siteUrl}/operations)
- [About NewRevGen](${siteUrl}/about)
- [Free assessments and calculators](${siteUrl}/tools)
- [Industries](${siteUrl}/industries)
- [Resources and guides](${siteUrl}/resources)
- [Privacy policy](${siteUrl}/privacy)
- [Terms of use](${siteUrl}/terms)
- [Sitemap](${siteUrl}/sitemap.xml)
- [Agent guidance](${siteUrl}/llms.txt)
`;

const aboutMarkdown = `# About NewRevGen

> NewRevGen is an AI automation agency that turns useful AI capabilities into reliable day-to-day business systems.

NewRevGen works with operationally intensive service businesses and growing teams whose work is coordinated through calls, email, forms, spreadsheets, CRMs, dispatch systems, accounting tools, and institutional knowledge. The team looks for repetitive, manual, slow, or error-prone workflows and improves them with practical automation and system integration. NewRevGen also builds marketing data pipelines and data warehouses that AI agents read to optimize Meta and other social ad campaigns, produces marketing videos and images such as before and after visuals and drone footage edits, and builds custom software when nothing off the shelf fits.

## Approach

The work starts with the business outcome and the workflow, not a model name. NewRevGen prefers a narrow, measurable starting point, builds around the client's existing systems, and expands only after the first workflow proves useful. Consequential actions such as sending campaigns, changing customer records, or deleting data retain a human approval step.

## Best-fit organizations

Primary clients include contractors, field-service businesses, energy and fuel suppliers, construction companies, logistics operators, repair businesses, and other owner-led or operationally intensive service companies. NewRevGen also supports growing consumer brands, distributors, manufacturers, professional teams, and companies improving process documentation and data quality before a sale or acquisition.

## Leadership and contact

NewRevGen was founded by Ryan DeBerardinis and is built around an operator-led approach. For a practical conversation about a workflow, email [team@newrevgen.com](mailto:team@newrevgen.com) or visit the [contact page](${siteUrl}/contact).
`;

const contactMarkdown = `# Contact NewRevGen

> Contact NewRevGen about workflow discovery, AI automation, systems integration, or a focused operational assessment.

The best first step is a short description of the business, the workflow that is slow or unreliable, the systems involved, and the outcome you want to improve. Do not send credentials, customer exports, production payloads, transcripts, or other sensitive information in an initial message.

## Email

Email [team@newrevgen.com](mailto:team@newrevgen.com) for general, sales, support, privacy, or partnership questions. NewRevGen aims to respond within one business day.

## Schedule a conversation

[Book a call](https://calendar.app.google/fvAx1yvcih4jMp346) to discuss a workflow directly. A useful discovery conversation covers the current process, failure points, systems of record, approval requirements, and a measurable definition of success.

## What happens next

NewRevGen will determine whether the problem is a good fit, identify a small and testable first workflow, and explain the information or access needed for discovery. High-impact changes require human approval, and any later exchange of sensitive data should use an agreed secure channel rather than ordinary website forms.
`;

const privacyMarkdown = `# NewRevGen Privacy Policy

> This policy explains what NewRevGen collects through its website, why it is collected, and the choices available to visitors.

NewRevGen collects information a visitor chooses to provide, such as work email, company name, website URL, assessment answers, form messages, and benchmark consent. Basic technical and security signals may also be processed. Information is used to deliver requested results, respond to inquiries, operate and secure the service, and improve NewRevGen's tools.

Benchmark information is included only with affirmative consent and is de-identified and reported in aggregate. NewRevGen does not sell personal information. Service providers receive information only as needed to operate hosting, CRM, email, security, or analytics services.

Visitors may ask to access, correct, or delete information associated with a submission, or opt out of non-transactional communications, subject to legitimate security and legal retention needs. For privacy questions or requests, email [team@newrevgen.com](mailto:team@newrevgen.com).

Read the [complete HTML privacy policy](${siteUrl}/privacy).
`;

const termsMarkdown = `# NewRevGen Terms of Use

> These terms govern use of the NewRevGen website, assessments, calculators, and automated public-page assessment.

Website scores, maturity bands, findings, and modeled opportunity ranges are directional educational estimates, not guarantees or financial, legal, tax, accounting, or investment advice. A visitor may submit only a public business webpage they are authorized to evaluate and may not use the assessment to probe private networks, bypass controls, overload systems, or inspect content unlawfully.

Users may not submit unlawful or deceptive information, introduce malicious code, automate excessive requests, interfere with the service, impersonate another party, or defeat security and rate limits. The website and free tools are provided as-is to the extent permitted by law.

Questions about the terms may be sent to [team@newrevgen.com](mailto:team@newrevgen.com). Read the [complete HTML terms](${siteUrl}/terms).
`;

function list(items: string[]): string {
  return items.map((item) => `- ${item}`).join("\n");
}

function landingPageMarkdown(content: LandingContent): string {
  const heading = [...content.hero.headlineLines, content.hero.highlightLine].join(
    " ",
  );
  const faq = content.faq.items
    .map(({ q, a }) => `### ${q}\n\n${a}`)
    .join("\n\n");

  return `# ${heading}

> ${content.meta.description}

${content.hero.subheadline}

## What NewRevGen can improve

${list(content.whatWeDo.services)}

## Why this approach

${content.stickyCards.description}

${content.stickyCards.cards
  .map((card) => `### ${card.heading}\n\n${card.text}`)
  .join("\n\n")}

## Engagement

### ${content.pricing.mainCard.title}

${content.pricing.mainCard.description}

Included:

${list(content.pricing.includedCard.items)}

### ${content.pricing.quickStartCard.title}

${content.pricing.quickStartCard.description}

## Frequently asked questions

${faq}

## Next step

${content.cta.description} [Contact NewRevGen](${siteUrl}/contact).
`;
}

function linkList(links: Array<{ href: string; label: string; description: string }>): string {
  return list(links.map((link) => `[${link.label}](${siteUrl}${link.href}): ${link.description}`));
}

function servicePageMarkdown(content: ServicePageContent): string {
  const sections = content.sections
    .map((section) =>
      [
        `## ${section.heading}`,
        ...section.paragraphs.map(absolutizeLinks),
        section.bullets ? list(section.bullets.map(absolutizeLinks)) : "",
        section.steps
          ? section.steps.map((step, index) => `${index + 1}. ${absolutizeLinks(step)}`).join("\n")
          : "",
        section.closing ? absolutizeLinks(section.closing) : "",
      ]
        .filter(Boolean)
        .join("\n\n"),
    )
    .join("\n\n");

  return `# ${content.h1}

> ${content.meta.description}

${content.intro}

## Short answers

${content.quickAnswers.map(({ q, a }) => `### ${q}\n\n${absolutizeLinks(a)}`).join("\n\n")}

${sections}

## ${content.setup.heading}

${content.setup.intro}

${list(content.setup.items.map((item) => `**${item.title}:** ${absolutizeLinks(item.text)}`))}

${content.setup.approvalNote}

## Frequently asked questions

${content.faq.items.map(({ q, a }) => `### ${q}\n\n${absolutizeLinks(a)}`).join("\n\n")}

## Related pages

${linkList(content.related)}

## Next step

${content.cta.description} [Contact NewRevGen](${siteUrl}/contact).
`;
}

function roofingHubMarkdown(): string {
  const hub = roofingHubContent;
  return `# ${hub.h1}

> ${hub.meta.description}

${hub.intro}

## ${hub.quickAnswer.q}

${absolutizeLinks(hub.quickAnswer.a)}

## Roofing pages

${linkList(hub.pages)}

## How we work with roofing owners

${list(hub.approach)}

## Free calculators

${linkList(hub.tools)}

## Other trades

[${hub.otherTrades.label}](${siteUrl}${hub.otherTrades.href}): ${hub.otherTrades.description}

## Next step

${hub.cta.description} [Contact NewRevGen](${siteUrl}/contact).
`;
}

function toolsMarkdown(): string {
  const tools = assessmentTools
    .map(
      (tool) =>
        `- [${tool.title}](${siteUrl}/tools/${tool.slug}): ${tool.description}`,
    )
    .join("\n");

  return `# Free NewRevGen assessments and calculators

> Directional tools for finding revenue leaks, operational opportunities, owner dependence, and digital conversion gaps.

Use these tools to identify a measurable place to start. Results depend on the information supplied and are not promises of revenue or business performance.

## Assessments

${tools}

- [Three-Point Website Revenue-Funnel Assessment](${siteUrl}/tools/website-revenue-audit): Check a public page for lead-capture and conversion signals.
`;
}

function assessmentMarkdown(slug: string): string | undefined {
  if (slug === "website-revenue-audit") {
    return `# Three-Point Website Revenue-Funnel Assessment

> Check one public business page for practical lead-capture signals and receive three priority findings.

The assessment reviews mobile contact paths, after-hours inquiry capture, form expectations, trackability, and whether the page gives a visitor a clear next action. It accepts public HTTP or HTTPS pages only, blocks private-network addresses, limits repeated requests, and does not replace a complete accessibility, analytics, security, SEO, privacy, or conversion review.

[Open the assessment](${siteUrl}/tools/website-revenue-audit) or [contact NewRevGen](${siteUrl}/contact).
`;
  }

  const tool = getAssessmentTool(slug);
  if (!tool) return undefined;
  const guide = getToolGuide(tool.slug);

  return `# ${tool.title}

> ${tool.description}

Estimated completion time: ${tool.timeEstimate}.

## What the assessment asks

${list(tool.questions.map((question) => question.label))}

Results are directional and based on the answers supplied. They are intended to identify a practical next workflow, not guarantee revenue, savings, valuation, or performance.
${guide ? `
## ${guide.heading}

${guide.paragraphs.map(absolutizeLinks).join("\n\n")}

## Frequently asked questions

${guide.faq.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}

## Related pages

${linkList(guide.related)}
` : ""}
[Open the interactive assessment](${siteUrl}/tools/${tool.slug}) or [contact NewRevGen](${siteUrl}/contact).
`;
}


/** Make site-relative Markdown links absolute for agents reading out of context. */
function absolutizeLinks(text: string): string {
  return text.replace(/\]\(\//g, `](${siteUrl}/`);
}

function faqMarkdown(qas: QA[]): string {
  return qas.map(({ q, a }) => `### ${q}\n\n${absolutizeLinks(a)}`).join("\n\n");
}

function hrefLabel(href: string): string {
  const tool = href.startsWith("/tools/") ? getAssessmentTool(href.slice(7)) : undefined;
  if (tool) return tool.title;
  if (href === "/tools/website-revenue-audit") return "Three-Point Website Revenue-Funnel Assessment";
  return href;
}

function industryMarkdown(industry: Industry): string {
  const related = industry.relatedResources
    .map((slug) => getResource(slug))
    .filter((resource): resource is Resource => Boolean(resource));
  return `# ${industry.h1}

> ${industry.metaDescription}

${absolutizeLinks(industry.summary)}

## Where the work gets stuck

${list(industry.painPoints.map(absolutizeLinks))}

## Workflows NewRevGen builds for ${industry.name}

${industry.workflows.map((workflow) => `### ${workflow.title}\n\n${absolutizeLinks(workflow.description)}`).join("\n\n")}

## Systems these workflows connect

${list(industry.systems)}

## How an engagement starts

${industry.firstSteps.map((step, index) => `${index + 1}. ${absolutizeLinks(step)}`).join("\n")}

## Frequently asked questions

${faqMarkdown(industry.faqs)}

## Related

${list([
    ...industry.relatedTools.map((href) => `[${hrefLabel(href)}](${siteUrl}${href})`),
    ...related.map((resource) => `[${resource.title}](${siteUrl}/resources/${resource.slug})`),
    `[All service-business systems](${siteUrl}${industry.parent})`,
  ])}

[Contact NewRevGen](${siteUrl}/contact) to discuss a workflow.
`;
}

function blockMarkdown(block: ResourceBlock): string {
  switch (block.type) {
    case "h2":
      return `## ${block.text}`;
    case "p":
      return absolutizeLinks(block.text);
    case "ul":
      return list(block.items.map(absolutizeLinks));
    case "ol":
      return block.items.map((item, index) => `${index + 1}. ${absolutizeLinks(item)}`).join("\n");
    case "callout":
      return `> **${block.title}** ${absolutizeLinks(block.text)}`;
  }
}

function resourceMarkdown(resource: Resource): string {
  return `# ${resource.title}

> ${absolutizeLinks(resource.answer)}

Published ${resource.datePublished}. Updated ${resource.dateModified}. By the NewRevGen team.

## Key takeaways

${list(resource.takeaways.map(absolutizeLinks))}

${resource.body.map(blockMarkdown).join("\n\n")}

## Frequently asked questions

${faqMarkdown(resource.faqs)}

## Related

${list([
    ...resource.relatedTools.map((href) => `[${hrefLabel(href)}](${siteUrl}${href})`),
    ...resource.relatedIndustries
      .map((slug) => getIndustry(slug))
      .filter((industry): industry is Industry => Boolean(industry))
      .map((industry) => `[AI for ${midSentence(industry.name)}](${siteUrl}/industries/${industry.slug})`),
  ])}
`;
}

function industriesIndexMarkdown(): string {
  return `# Industries NewRevGen serves

> AI workflow systems for operationally intensive service businesses, built around the tools each trade already uses.

${list([
    ...industries.map(
      (industry) => `[AI for ${midSentence(industry.name)}](${siteUrl}/industries/${industry.slug}): ${industry.metaDescription}`,
    ),
    `[Contractors and service businesses](${siteUrl}/operations): Revenue systems for field-service teams.`,
    `[Accounting and finance firms](${siteUrl}/firms): Workflow automation for professional practices.`,
  ])}

## Marketing, data, and creative for any trade

Beyond operations, NewRevGen builds marketing data pipelines and data warehouses that AI agents read to optimize Meta and other social ad campaigns, produces marketing videos and images such as before and after visuals and drone footage edits, and builds custom software when nothing off the shelf fits. See the [homepage capabilities](${siteUrl}/#capabilities).
`;
}

function resourcesIndexMarkdown(): string {
  return `# NewRevGen resources

> Answer-first guides for owners and operators deciding where AI and automation should start.

${list(resources.map((resource) => `[${resource.title}](${siteUrl}/resources/${resource.slug}): ${resource.metaDescription}`))}
`;
}

const staticPages = new Map<string, string>([
  ["/", homeMarkdown],
  ["/about", aboutMarkdown],
  ["/contact", contactMarkdown],
  ["/privacy", privacyMarkdown],
  ["/terms", termsMarkdown],
  ["/operations", landingPageMarkdown(operationsContent)],
  ["/roofing", roofingHubMarkdown()],
  ...roofingServicePages.map(
    (page): [string, string] => [page.path, servicePageMarkdown(page)],
  ),
  // Service pages shipped 2026-12-02/03. Their HTML advertises a .md copy, so each needs one here.
  ...[
    missedCallTextBackContent,
    contractorAnsweringServiceContent,
    contractorEstimateFollowUpContent,
    ...serviceLinePages,
    ...tradeAnsweringServicePages,
  ].map((page): [string, string] => [page.path, servicePageMarkdown(page)]),
  ["/firms", landingPageMarkdown(firmsContent)],
  ["/101", landingPageMarkdown(ai101Content)],
  ["/tools", toolsMarkdown()],
  ["/industries", industriesIndexMarkdown()],
  ["/resources", resourcesIndexMarkdown()],
  ...industries.map((industry): [string, string] => [`/industries/${industry.slug}`, industryMarkdown(industry)]),
  ...resources.map((resource): [string, string] => [`/resources/${resource.slug}`, resourceMarkdown(resource)]),
]);

/** Every Markdown page keyed by canonical path, for llms-full.txt. */
export function allMarkdownPages(): Array<[string, string]> {
  return [
    ...staticPages.entries(),
    ...assessmentTools.map((tool): [string, string] => [`/tools/${tool.slug}`, assessmentMarkdown(tool.slug) ?? ""]),
    ["/tools/website-revenue-audit", assessmentMarkdown("website-revenue-audit") ?? ""],
  ];
}

export const markdownNotFound = `# 404: Page not found

The requested path does not exist on NewRevGen.

- [Homepage](${siteUrl}/)
- [Site map](${siteUrl}/sitemap.xml)
- [Agent guidance](${siteUrl}/llms.txt)
- [About NewRevGen](${siteUrl}/about)
- [Contact NewRevGen](${siteUrl}/contact)
`;

export function getMarkdownPage(pathname: string): string | undefined {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;
  const staticPage = staticPages.get(normalized);
  if (staticPage) return staticPage;

  const toolMatch = normalized.match(/^\/tools\/([^/]+)$/);
  return toolMatch ? assessmentMarkdown(toolMatch[1]) : undefined;
}
