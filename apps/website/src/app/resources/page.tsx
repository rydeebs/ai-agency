import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ContentPage } from "@/components/content/ContentPage";
import { resources } from "@/content/resources";
import type { Resource } from "@/content/types";
import { breadcrumbNode, buildMetadata, graph, itemListNode, webPageNode } from "@/lib/seo";

const title = "AI and Automation Guides for Service Businesses";
const description =
  "Plain answers on missed calls, texting and AI call rules, estimate follow-up, AI receptionists, CRM connections, AI pilots, and getting a business ready to sell.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/resources" });

const jsonLd = graph(
  webPageNode({
    path: "/resources",
    name: title,
    description,
    type: "CollectionPage",
    extra: {
      mainEntity: itemListNode(resources.map((resource) => ({ name: resource.title, path: `/resources/${resource.slug}` }))),
    },
  }),
  breadcrumbNode([{ name: "Resources", path: "/resources" }]),
);

function groupByCategory(items: Resource[]): Array<[string, Resource[]]> {
  const groups = new Map<string, Resource[]>();
  for (const item of items) {
    groups.set(item.category, [...(groups.get(item.category) ?? []), item]);
  }
  return [...groups.entries()];
}

export default function ResourcesPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ContentPage
        eyebrow="Resources"
        title="Straight answers on AI for service businesses."
        introduction="Short, practical guides for owners and operators deciding where automation should start, what to measure, and where a person should stay in the loop."
        breadcrumbs={[{ name: "Resources", href: "/resources" }]}
      >
        {groupByCategory(resources).map(([category, items]) => (
          <section key={category}>
            <h2>{category}</h2>
            <div className="content-cards">
              {items.map((resource) => (
                <Link key={resource.slug} className="content-card" href={`/resources/${resource.slug}`}>
                  <strong>{resource.title}</strong>
                  <span>{resource.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")}</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <h2>Prefer to measure first?</h2>
        <p>
          The <Link href="/tools">free assessments</Link> size missed-call exposure, open-estimate value, owner
          dependence, and website lead capture in a few minutes.
        </p>
      </ContentPage>
    </>
  );
}
