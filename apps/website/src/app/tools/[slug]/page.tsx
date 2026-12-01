import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { AssessmentExperience } from "@/components/tools/AssessmentExperience";
import { PublicAuditExperience } from "@/components/tools/PublicAuditExperience";
import { ToolGuideSection } from "@/components/tools/ToolGuideSection";
import { ToolExplainer } from "@/components/tools/ToolExplainer";
import { ToolPageFrame } from "@/components/tools/ToolPageFrame";
import { toolGuides } from "@/content/toolGuides";
import { getToolGuide } from "@/content/tools/guides";
import { assessmentTools, getAssessmentTool } from "@/lib/lead-tools/catalog";
import {
  absoluteUrl,
  breadcrumbNode,
  buildMetadata,
  faqNode,
  graph,
  organizationId,
  webPageNode,
} from "@/lib/seo";
import type { ToolSlug } from "@/lib/lead-tools/types";

interface ToolRouteProps {
  params: Promise<{ slug: string }>;
}

const websiteAudit = {
  slug: "website-revenue-audit" as const,
  title: "Three-Point Website Revenue-Funnel Assessment",
  description:
    "Check one public business page for practical lead-capture signals and get three priority findings on where website visitors may be slipping away.",
  timeEstimate: "About 60 seconds",
};

function gateMode(): "preview" | "email-only" {
  return process.env.TOOL_RESULTS_GATE_MODE === "email-only" ? "email-only" : "preview";
}

function toolInfo(slug: string) {
  if (slug === websiteAudit.slug) return { ...websiteAudit, questions: [] as string[] };
  const tool = getAssessmentTool(slug);
  if (!tool) return undefined;
  return {
    slug: tool.slug,
    title: tool.title,
    description: tool.description,
    timeEstimate: tool.timeEstimate,
    questions: tool.questions.map((question) => question.label),
  };
}

export function generateStaticParams() {
  return [...assessmentTools.map((tool) => ({ slug: tool.slug })), { slug: websiteAudit.slug }];
}

export async function generateMetadata({ params }: ToolRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const info = toolInfo(slug);
  if (!info) return {};
  return buildMetadata({
    title: info.title,
    description: info.description,
    path: `/tools/${info.slug}`,
  });
}

/** Master's detailed guides (missed-call, estimate gap) win; the generic explainer covers the rest. */
function toolFaqs(slug: string) {
  return getToolGuide(slug)?.faq ?? toolGuides[slug as ToolSlug]?.faqs ?? [];
}

function toolJsonLd(info: NonNullable<ReturnType<typeof toolInfo>>) {
  const path = `/tools/${info.slug}`;
  return graph(
    webPageNode({ path, name: info.title, description: info.description }),
    {
      "@type": "WebApplication",
      "@id": `${absoluteUrl(path)}#app`,
      name: info.title,
      description: info.description,
      url: absoluteUrl(path),
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any (web browser)",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      provider: { "@id": organizationId },
    },
    breadcrumbNode([
      { name: "Free assessments", path: "/tools" },
      { name: info.title, path },
    ]),
    faqNode(toolFaqs(info.slug), path),
  );
}

export default async function ToolRoute({ params }: ToolRouteProps) {
  const { slug } = await params;
  const info = toolInfo(slug);
  if (!info) notFound();

  const detailedGuide = getToolGuide(info.slug);
  const fallbackGuide = toolGuides[info.slug as ToolSlug];
  const explainer = detailedGuide ? (
    <ToolGuideSection guide={detailedGuide} />
  ) : fallbackGuide ? (
    <ToolExplainer
      href={`/tools/${info.slug}`}
      timeEstimate={info.timeEstimate}
      questions={info.questions}
      guide={fallbackGuide}
    />
  ) : null;

  if (info.slug === websiteAudit.slug) {
    return (
      <>
        <JsonLd data={toolJsonLd(info)} />
        <ToolPageFrame after={explainer}>
          <PublicAuditExperience gateMode={gateMode()} />
        </ToolPageFrame>
      </>
    );
  }

  const tool = getAssessmentTool(info.slug);
  if (!tool) notFound();
  return (
    <>
      <JsonLd data={toolJsonLd(info)} />
      <ToolPageFrame after={explainer}>
        <AssessmentExperience tool={tool} gateMode={gateMode()} />
      </ToolPageFrame>
    </>
  );
}
