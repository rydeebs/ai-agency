import { midSentence } from "@/lib/text";
import { getIndustry, industries } from "@/content/industries";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "NewRevGen industry page";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  return renderOgImage({
    eyebrow: industry ? `AI for ${midSentence(industry.name)}` : "Industries",
    title: industry?.h1 ?? "AI systems for service businesses",
  });
}
