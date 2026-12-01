import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ToolPageFrame } from "@/components/tools/ToolPageFrame";
import { toolDirectory as tools } from "@/components/tools/toolDirectory";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbNode, buildMetadata, graph, itemListNode, webPageNode } from "@/lib/seo";

const toolsTitle = "Free Business AI Assessments and Calculators";
const toolsDescription =
  "Use free assessments and calculators to uncover revenue leaks, missed-call costs, estimate follow-up gaps, owner dependence, and website conversion gaps.";

export const metadata: Metadata = buildMetadata({
  title: toolsTitle,
  description: toolsDescription,
  path: "/tools",
});

const toolsJsonLd = graph(
  webPageNode({
    path: "/tools",
    name: toolsTitle,
    description: toolsDescription,
    type: "CollectionPage",
    extra: { mainEntity: itemListNode(tools.map((tool) => ({ name: tool.title, path: tool.href }))) },
  }),
  breadcrumbNode([{ name: "Free assessments", path: "/tools" }]),
);



export default function ToolsPage() {
  return (
    <ToolPageFrame>
      <JsonLd data={toolsJsonLd} />
      <section className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-12 pt-8 text-white sm:px-8 sm:pb-20 sm:pt-14 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cp-lime">Free assessments and calculators</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-medium leading-[0.94] text-white sm:text-7xl">
          Find the next workflow worth improving.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">
          Practical, directional tools for revenue, digital conversion, and business transferability. Use them to find a measurable place to start, not a promise of effortless results.
        </p>

        <h2 className="mt-10 text-xs font-semibold uppercase sm:mt-14 tracking-[0.2em] text-white/50">Choose an assessment</h2>
        <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="group grid gap-4 py-5 sm:py-7 transition hover:bg-white/[0.025] sm:grid-cols-[56px_1fr_auto] sm:items-center sm:px-2"
              >
                <span className={`flex size-12 items-center justify-center rounded-xl ${index === 0 ? "bg-cp-lime text-cp-dark" : "bg-white/8 text-cp-lime"}`}>
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <span className="block font-heading text-2xl font-semibold text-white sm:text-3xl">{tool.title}</span>
                  <span className="mt-1 block max-w-2xl text-sm leading-6 text-white/55">{tool.description}</span>
                  <span className="mt-2 block text-xs font-semibold uppercase tracking-[0.12em] text-cp-lime/75">{tool.meta}</span>
                </span>
                <span className="hidden size-11 items-center justify-center rounded-full border border-white/15 text-white transition group-hover:border-cp-lime group-hover:bg-cp-lime group-hover:text-cp-dark sm:flex">
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 max-w-2xl border-l-2 border-cp-lime pl-5">
          <h2 className="font-semibold text-white">Business AI Opportunity Benchmark</h2>
          <p className="mt-1 text-sm leading-6 text-white/55">
            In development. We’re collecting only permissioned, de-identified assessment metrics and will publish useful comparisons after the sample is large enough.
          </p>
        </div>
      </section>
    </ToolPageFrame>
  );
}
