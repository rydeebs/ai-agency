import { operationsContent } from "@/content/landing/operations";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = operationsContent.meta.title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: operationsContent.schema.name,
    title: operationsContent.meta.ogTitle ?? operationsContent.meta.title,
  });
}
