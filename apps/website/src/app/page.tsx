import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { homeFaqs } from "@/content/home";
import { buildMetadata, faqNode, graph, webPageNode } from "@/lib/seo";
import { HeroSection } from "@/components/HeroSection";
import { StatementSection } from "@/components/StatementSection";
import { WhatWeDoSection } from "@/components/WhatWeDoSection";
import { StickyCardsSection } from "@/components/StickyCardsSection";
import { GrowthCapabilitiesSection } from "@/components/GrowthCapabilitiesSection";
import { TickerStrips } from "@/components/TickerStrips";
import { PricingSection } from "@/components/PricingSection";
// Hidden for now ("Who we are" section); restore with the JSX below.
// import { FoundersSection } from "@/components/FoundersSection";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

const homeTitle = "NewRevGen | Practical AI Systems for Service Businesses";
const homeDescription =
  "NewRevGen builds practical AI agents, automations, marketing data systems, ad optimization, video and image creative, and custom software for service businesses and growing teams.";

export const metadata: Metadata = buildMetadata({
  title: homeTitle,
  absoluteTitle: true,
  description: homeDescription,
  path: "/",
  ogDescription:
    "Practical AI systems that connect your tools, automate busywork, and help service businesses book more of the work they already earn.",
});

const homeJsonLd = graph(
  webPageNode({ path: "/", name: homeTitle, description: homeDescription }),
  faqNode(homeFaqs, "/"),
);

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <main style={{ backgroundColor: "#EFEFEF" }}>
        <HeroSection />
        {/* <ReviewsSection /> */}
        <StatementSection />
        <WhatWeDoSection />
        <StickyCardsSection />
        <GrowthCapabilitiesSection />
        <TickerStrips />
        <PricingSection />
        {/* <FoundersSection /> */}
        <FAQSection />
        <CTASection />
        <Footer />
      </main>
    </>
  );
}
