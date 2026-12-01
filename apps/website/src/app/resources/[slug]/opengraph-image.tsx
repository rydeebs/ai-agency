import { getResource, resources } from "@/content/resources";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "NewRevGen guide";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return resources.map((resource) => ({ slug: resource.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = getResource(slug);
  return renderOgImage({ eyebrow: resource?.category ?? "Guide", title: resource?.title ?? "NewRevGen guide" });
}
