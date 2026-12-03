import type { Metadata } from "next";
import { ServicePage } from "@/components/landing/ServicePage";
import { outboundAutomationContent } from "@/content/landing/service-lines";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  path: outboundAutomationContent.path,
  ...outboundAutomationContent.meta,
});

export default function OutboundAutomationRoute() {
  return <ServicePage content={outboundAutomationContent} />;
}
