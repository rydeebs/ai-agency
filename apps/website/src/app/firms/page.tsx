import type { Metadata } from "next";
import { LandingPageTemplate } from "@/components/landing/LandingPageTemplate";
import { firmsContent } from "@/content/landing/firms";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: firmsContent.meta.title,
  description: firmsContent.meta.description,
  path: "/firms",
  image: { url: "/firms/opengraph-image", alt: firmsContent.meta.title },
  ogTitle: firmsContent.meta.ogTitle,
  ogDescription: firmsContent.meta.ogDescription,
});

export default function FirmsPage() {
  return <LandingPageTemplate content={firmsContent} />;
}
