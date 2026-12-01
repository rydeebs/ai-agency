import type { Metadata } from "next";
import { LandingPageTemplate } from "@/components/landing/LandingPageTemplate";
import { ai101Content } from "@/content/landing/101";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: ai101Content.meta.title,
  description: ai101Content.meta.description,
  path: "/101",
  image: { url: "/101/opengraph-image", alt: ai101Content.meta.title },
  ogTitle: ai101Content.meta.ogTitle,
  ogDescription: ai101Content.meta.ogDescription,
});

export default function AI101Page() {
  return <LandingPageTemplate content={ai101Content} />;
}
