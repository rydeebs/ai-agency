import type { Metadata } from "next";
import { ServicePage } from "@/components/landing/ServicePage";
import { missedCallTextBackContent } from "@/content/landing/services";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  path: missedCallTextBackContent.path,
  ...missedCallTextBackContent.meta,
});

export default function MissedCallTextBackRoute() {
  return <ServicePage content={missedCallTextBackContent} />;
}
