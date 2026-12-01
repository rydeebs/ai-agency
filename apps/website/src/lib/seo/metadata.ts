import type { Metadata } from "next";
import { buildMetadata } from ".";

/** Thin wrapper kept for the roofing pages; prefer `buildMetadata` from "@/lib/seo". */
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  // Content titles may carry a "| NewRevGen" suffix; the layout template adds it.
  return buildMetadata({ path, title: title.replace(/\s*\|\s*NewRevGen$/, ""), description });
}
