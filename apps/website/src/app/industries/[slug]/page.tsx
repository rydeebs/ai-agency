import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ContentPage } from "@/components/content/ContentPage";
import { RelatedLinks, toolLink, type RelatedLink } from "@/components/content/RelatedLinks";
import { RichText } from "@/components/content/RichText";
import { midSentence } from "@/lib/text";
import { getIndustry, industries } from "@/content/industries";
import { getResource } from "@/content/resources";
import type { Industry } from "@/content/types";
import { breadcrumbNode, buildMetadata, faqNode, graph, plainText, serviceNode, webPageNode } from "@/lib/seo";

interface IndustryRouteProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: IndustryRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return buildMetadata({
    title: industry.metaTitle,
    description: industry.metaDescription,
    path: `/industries/${industry.slug}`,
    ogTitle: industry.h1,
    image: { url: `/industries/${industry.slug}/opengraph-image`, alt: industry.h1 },
  });
}

function industryJsonLd(industry: Industry) {
  const path = `/industries/${industry.slug}`;
  return graph(
    webPageNode({ path, name: industry.metaTitle, description: industry.metaDescription }),
    breadcrumbNode([
      { name: "Industries", path: "/industries" },
      { name: industry.name, path },
    ]),
    serviceNode({
      path,
      name: `AI workflow automation for ${industry.name}`,
      description: plainText(industry.summary),
      serviceType: "AI workflow automation",
      audience: industry.name,
    }),
    faqNode(industry.faqs, path),
  );
}

export default async function IndustryRoute({ params }: IndustryRouteProps) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const related: RelatedLink[] = [
    ...industry.relatedTools.map(toolLink).filter((link): link is RelatedLink => Boolean(link)),
    ...industry.relatedResources
      .map(getResource)
      .filter((resource) => resource !== undefined)
      .map((resource) => ({
        href: `/resources/${resource.slug}`,
        title: resource.title,
        description: resource.metaDescription,
      })),
  ];
  const others = industries.filter((other) => other.slug !== industry.slug);

  return (
    <>
      <JsonLd data={industryJsonLd(industry)} />
      <ContentPage
        eyebrow={industry.eyebrow}
        title={industry.h1}
        breadcrumbs={[
          { name: "Industries", href: "/industries" },
          { name: industry.name, href: `/industries/${industry.slug}` },
        ]}
      >
        <div className="content-answer">
          <p className="content-label">In short</p>
          <p>
            <RichText text={industry.summary} />
          </p>
        </div>

        <h2>Where the work gets stuck</h2>
        <ul>
          {industry.painPoints.map((point) => (
            <li key={point}>
              <RichText text={point} />
            </li>
          ))}
        </ul>

        <h2>Workflows we build for {midSentence(industry.name)}</h2>
        {industry.workflows.map((workflow) => (
          <div key={workflow.title}>
            <h3>{workflow.title}</h3>
            <p>
              <RichText text={workflow.description} />
            </p>
          </div>
        ))}

        <h2>Systems these workflows connect</h2>
        <ul>
          {industry.systems.map((system) => (
            <li key={system}>{system}</li>
          ))}
        </ul>

        <h2>How an engagement starts</h2>
        <ol>
          {industry.firstSteps.map((step) => (
            <li key={step}>
              <RichText text={step} />
            </li>
          ))}
        </ol>

        <h2>Frequently asked questions</h2>
        {industry.faqs.map((faq) => (
          <div key={faq.q}>
            <h3>{faq.q}</h3>
            <p>
              <RichText text={faq.a} />
            </p>
          </div>
        ))}

        <RelatedLinks heading="Free tools and guides" links={related} />

        <h2>Other industries we serve</h2>
        <ul>
          {others.map((other) => (
            <li key={other.slug}>
              <RichText text={`[AI for ${midSentence(other.name)}](/industries/${other.slug})`} />
            </li>
          ))}
          <li>
            <RichText text="[AI for roofing contractors](/roofing)" />
          </li>
          <li>
            <RichText text="[All contractor and service-business systems](/operations)" />
          </li>
        </ul>
      </ContentPage>
    </>
  );
}
