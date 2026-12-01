import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "NewRevGen: practical AI systems for service businesses";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "AI automation agency",
    title: "Automate the busywork. Book more of the work you already earn.",
  });
}
