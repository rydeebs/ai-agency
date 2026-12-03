import type { Metadata } from "next";
import { ServicePage } from "@/components/landing/ServicePage";
import { customSoftwareContent } from "@/content/landing/service-lines";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  path: customSoftwareContent.path,
  ...customSoftwareContent.meta,
});

export default function CustomSoftwareRoute() {
  return <ServicePage content={customSoftwareContent} />;
}
