import { allMarkdownPages } from "@/content/agent/markdown";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET(): Response {
  const body = allMarkdownPages()
    .map(([path, markdown]) => `<!-- Source: ${absoluteUrl(path)} -->\n\n${markdown.trim()}`)
    .join("\n\n---\n\n");
  return new Response(`${body}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
