// Hidden for now ("Who we are" section); restore with the JSX below.
// import { FoundersSection } from "../FoundersSection";
import { Footer } from "../Footer";
import { HeroVariant } from "./HeroVariant";
import { StatementVariant } from "./StatementVariant";
import { WhatWeDoVariant } from "./WhatWeDoVariant";
import { StickyCardsVariant } from "./StickyCardsVariant";
import { TickerStripsVariant } from "./TickerStripsVariant";
import { PricingVariant } from "./PricingVariant";
import { FAQVariant } from "./FAQVariant";
import { CTAVariant } from "./CTAVariant";
import { LeadFormSection } from "./LeadFormSection";
import { AnswerSummary } from "./AnswerSummary";
import { JsonLd } from "../JsonLd";
import { industries } from "@/content/industries";
import {
  breadcrumbNode,
  faqNode,
  graph,
  organizationId,
  serviceNode,
  webPageNode,
  absoluteUrl,
} from "@/lib/seo";
import type { LandingContent } from "./types";

/** The contractor service pages /operations is the parent of; it should link to each one. */
const operationsServiceLinks = [
  { label: "Missed-call text-back", href: "/missed-call-text-back" },
  { label: "Answering service", href: "/answering-service-for-contractors" },
  { label: "Estimate follow-up", href: "/estimate-follow-up" },
  { label: "Outbound automation", href: "/outbound-automation" },
  { label: "Data entry automation", href: "/data-entry-automation" },
  { label: "Custom reporting", href: "/custom-reporting" },
  { label: "Automated texts and emails", href: "/automated-texts-and-emails" },
  { label: "Custom software", href: "/custom-software" },
];

export function landingPath(content: LandingContent): string {
  return `/${content.vertical}`;
}

function landingJsonLd(content: LandingContent) {
  const path = landingPath(content);
  const offer =
    content.schema.kind === "Course"
      ? {
          "@type": "Course",
          "@id": `${absoluteUrl(path)}#course`,
          name: content.schema.name,
          description: content.summary,
          url: absoluteUrl(path),
          provider: { "@id": organizationId },
          educationalLevel: "Beginner",
          audience: { "@type": "Audience", audienceType: content.schema.audience },
          inLanguage: "en-US",
        }
      : serviceNode({
          path,
          name: content.schema.name,
          description: content.summary,
          serviceType: content.schema.serviceType,
          audience: content.schema.audience,
        });
  return graph(
    webPageNode({ path, name: content.meta.title, description: content.meta.description }),
    breadcrumbNode([{ name: content.schema.name, path }]),
    offer,
    faqNode(content.faq.items, path),
  );
}

interface Props {
  content: LandingContent;
}

export function LandingPageTemplate({ content }: Props) {
  return (
    <main style={{ backgroundColor: "#EFEFEF" }}>
      <JsonLd data={landingJsonLd(content)} />
      <HeroVariant content={content.hero} />
      <AnswerSummary
        summary={content.summary}
        linkGroups={
          content.vertical === "operations"
            ? [
                { heading: "What we set up", links: operationsServiceLinks },
                {
                  heading: "Built for your trade",
                  links: [
                    { label: "Roofing contractors", href: "/roofing" },
                    ...industries.map((industry) => ({ label: industry.name, href: `/industries/${industry.slug}` })),
                  ],
                },
              ]
            : content.vertical === "firms"
              ? [
                  {
                    heading: "Read next",
                    links: [
                      {
                        label: "Using AI without risking client data",
                        href: "/resources/ai-for-accounting-firms-client-data",
                      },
                    ],
                  },
                ]
              : undefined
        }
      />
      <StatementVariant content={content.statement} />
      <WhatWeDoVariant content={content.whatWeDo} />
      <StickyCardsVariant content={content.stickyCards} />
      <TickerStripsVariant content={content.ticker} />
      <PricingVariant content={content.pricing} />
      {/* <FoundersSection /> */}
      <FAQVariant content={content.faq} />
      <LeadFormSection content={content.leadForm} vertical={content.vertical} />
      <CTAVariant content={content.cta} />
      <Footer />
    </main>
  );
}
