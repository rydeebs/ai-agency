import { firmsContent } from "@/content/landing/firms";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = firmsContent.meta.title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: firmsContent.schema.name,
    title: firmsContent.meta.ogTitle ?? firmsContent.meta.title,
  });
}
