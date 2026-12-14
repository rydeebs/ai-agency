import { midSentence } from "@/lib/text";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ContentPage } from "@/components/content/ContentPage";
import { industries } from "@/content/industries";
import { breadcrumbNode, buildMetadata, graph, itemListNode, webPageNode } from "@/lib/seo";

const title = "AI Automation for Service Industries";
const description =
  "How NewRevGen applies practical AI and workflow automation to HVAC, plumbing, electrical, remodeling, propane, septic, roofing, restoration, logistics, and paving companies.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/industries" });

const items = [
  { name: "AI for roofing contractors", path: "/roofing" },
  ...industries.map((industry) => ({ name: `AI for ${midSentence(industry.name)}`, path: `/industries/${industry.slug}` })),
  { name: "AI for accounting and finance firms", path: "/firms" },
];

const jsonLd = graph(
  webPageNode({
    path: "/industries",
    name: title,
    description,
    type: "CollectionPage",
    extra: { mainEntity: itemListNode(items) },
  }),
  breadcrumbNode([{ name: "Industries", path: "/industries" }]),
);

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ContentPage
        eyebrow="Industries"
        title="AI systems built around how your trade actually runs."
        introduction="NewRevGen works with operationally intensive service businesses where calls, quotes, dispatch, and follow-up still run on phones, inboxes, spreadsheets, and memory."
        breadcrumbs={[{ name: "Industries", href: "/industries" }]}
      >
        <div className="content-answer">
          <p className="content-label">In short</p>
          <p>
            NewRevGen builds practical AI workflows for field-service and operations-heavy businesses: capturing and
            routing every lead, following up on estimates, coordinating schedules and handoffs, and giving owners a
            clear view of the work. Each engagement starts with one measurable workflow inside the tools the business
            already uses.
          </p>
        </div>

        <h2>Service industries</h2>
        <div className="content-cards">
          {industries.map((industry) => (
            <Link key={industry.slug} className="content-card" href={`/industries/${industry.slug}`}>
              <strong>{industry.name}</strong>
              <span>{industry.metaDescription}</span>
            </Link>
          ))}
        </div>

        <h2>Also built for</h2>
        <div className="content-cards">
          <Link className="content-card" href="/roofing">
            <strong>Roofing contractors</strong>
            <span>Missed-call recovery, estimate follow-up, and storm lead response for owner-led roofing companies.</span>
          </Link>
          <Link className="content-card" href="/operations">
            <strong>Contractors and service businesses</strong>
            <span>Missed-call text-back, estimate follow-up, AI-assisted routing, and cleaner tools and reporting.</span>
          </Link>
          <Link className="content-card" href="/firms">
            <strong>Accounting and finance firms</strong>
            <span>Adopt AI inside your existing practice without replatforming.</span>
          </Link>
        </div>

        <h2>Marketing, data, and creative for any trade</h2>
        <p>
          Beyond operations, we build marketing data pipelines and data warehouses that AI agents read to optimize Meta
          and other social ad campaigns, produce marketing videos and images such as before and after visuals and drone
          footage edits, and build custom software when nothing off the shelf fits.{" "}
          <Link href="/#capabilities">See everything we build</Link>.
        </p>

        <h2>Don&apos;t see your industry?</h2>
        <p>
          The same patterns apply to equipment repair, automotive, appliance, pressure washing, property maintenance,
          distributors, manufacturers, and growing brands. If work moves between calls, inboxes, spreadsheets, and
          people, <Link href="/contact">tell us where it gets stuck</Link>.
        </p>
      </ContentPage>
    </>
  );
}
