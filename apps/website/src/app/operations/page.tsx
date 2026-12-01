import type { Metadata } from "next";
import { LandingPageTemplate } from "@/components/landing/LandingPageTemplate";
import { operationsContent } from "@/content/landing/operations";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: operationsContent.meta.title,
  description: operationsContent.meta.description,
  path: "/operations",
  image: {
    url: "/operations/opengraph-image",
    alt: operationsContent.meta.title,
  },
  ogTitle: operationsContent.meta.ogTitle,
  ogDescription: operationsContent.meta.ogDescription,
});

export default function OperationsPage() {
  return <LandingPageTemplate content={operationsContent} />;
}
