import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ContentPage } from "@/components/content/ContentPage";
import { RelatedLinks, toolLink, type RelatedLink } from "@/components/content/RelatedLinks";
import { RichText } from "@/components/content/RichText";
import { midSentence } from "@/lib/text";
import { getIndustry } from "@/content/industries";
import { getResource, resources } from "@/content/resources";
import type { Resource, ResourceBlock } from "@/content/types";
import {
  absoluteUrl,
  breadcrumbNode,
  buildMetadata,
  faqNode,
  founderId,
  graph,
  organizationId,
  plainText,
  webPageNode,
} from "@/lib/seo";

interface ResourceRouteProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return resources.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({ params }: ResourceRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) return {};
  return buildMetadata({
    title: resource.metaTitle,
    description: resource.metaDescription,
    path: `/resources/${resource.slug}`,
    ogTitle: resource.title,
    image: { url: `/resources/${resource.slug}/opengraph-image`, alt: resource.title },
    type: "article",
    publishedTime: resource.datePublished,
    modifiedTime: resource.dateModified,
  });
}

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function resourceJsonLd(resource: Resource) {
  const path = `/resources/${resource.slug}`;
  const url = absoluteUrl(path);
  return graph(
    webPageNode({ path, name: resource.title, description: resource.metaDescription }),
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: resource.title,
      description: plainText(resource.answer),
      url,
      mainEntityOfPage: { "@id": `${url}#webpage` },
      datePublished: resource.datePublished,
      dateModified: resource.dateModified,
      articleSection: resource.category,
      inLanguage: "en-US",
      image: `${url}/opengraph-image`,
      author: { "@id": founderId },
      publisher: { "@id": organizationId },
      about: resource.relatedIndustries
        .map(getIndustry)
        .filter((industry) => industry !== undefined)
        .map((industry) => ({ "@type": "Thing", name: industry.name })),
    },
    breadcrumbNode([
      { name: "Resources", path: "/resources" },
      { name: resource.title, path },
    ]),
    faqNode(resource.faqs, path),
  );
}

function Block({ block }: { block: ResourceBlock }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "p":
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "callout":
      return (
        <aside className="content-callout">
          <strong>{block.title}</strong>
          <p>
            <RichText text={block.text} />
          </p>
        </aside>
      );
  }
}

export default async function ResourceRoute({ params }: ResourceRouteProps) {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) notFound();

  const related: RelatedLink[] = [
    ...resource.relatedTools.map(toolLink).filter((link): link is RelatedLink => Boolean(link)),
    ...resource.relatedIndustries
      .map(getIndustry)
      .filter((industry) => industry !== undefined)
      .map((industry) => ({
        href: `/industries/${industry.slug}`,
        title: `AI for ${midSentence(industry.name)}`,
        description: industry.metaDescription,
      })),
    ...(resource.category === "Firms"
      ? [
          {
            href: "/firms",
            title: "AI for accounting and finance firms",
            description: "Adopt AI inside your existing practice without replatforming.",
          },
        ]
      : []),
  ];
  const moreGuides = resources.filter((other) => other.slug !== resource.slug).slice(0, 4);

  return (
    <>
      <JsonLd data={resourceJsonLd(resource)} />
      <ContentPage
        eyebrow={resource.category}
        title={resource.title}
        breadcrumbs={[
          { name: "Resources", href: "/resources" },
          { name: resource.title, href: `/resources/${resource.slug}` },
        ]}
        meta={
          <>
            By the NewRevGen team · Updated{" "}
            <time dateTime={resource.dateModified}>{formatDate(resource.dateModified)}</time>
          </>
        }
      >
        <div className="content-answer">
          <p className="content-label">Short answer</p>
          <p>
            <RichText text={resource.answer} />
          </p>
        </div>

        <h2>Key takeaways</h2>
        <ul>
          {resource.takeaways.map((takeaway) => (
            <li key={takeaway}>
              <RichText text={takeaway} />
            </li>
          ))}
        </ul>

        {resource.body.map((block, index) => (
          <Block key={index} block={block} />
        ))}

        <h2>Frequently asked questions</h2>
        {resource.faqs.map((faq) => (
          <div key={faq.q}>
            <h3>{faq.q}</h3>
            <p>
              <RichText text={faq.a} />
            </p>
          </div>
        ))}

        <RelatedLinks heading="Related tools and industries" links={related} />
        <RelatedLinks
          heading="More guides"
          links={moreGuides.map((guide) => ({
            href: `/resources/${guide.slug}`,
            title: guide.title,
            description: guide.metaDescription,
          }))}
        />
      </ContentPage>
    </>
  );
}
