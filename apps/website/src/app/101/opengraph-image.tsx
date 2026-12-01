import { ai101Content } from "@/content/landing/101";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = ai101Content.meta.title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: ai101Content.schema.name,
    title: ai101Content.meta.ogTitle ?? ai101Content.meta.title,
  });
}
