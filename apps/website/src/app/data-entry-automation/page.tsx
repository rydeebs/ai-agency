import type { Metadata } from "next";
import { ServicePage } from "@/components/landing/ServicePage";
import { dataEntryAutomationContent } from "@/content/landing/service-lines";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  path: dataEntryAutomationContent.path,
  ...dataEntryAutomationContent.meta,
});

export default function DataEntryAutomationRoute() {
  return <ServicePage content={dataEntryAutomationContent} />;
}
