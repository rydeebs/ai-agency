import type { Metadata } from "next";
import { ServicePage } from "@/components/landing/ServicePage";
import { automatedMessagesContent } from "@/content/landing/service-lines";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  path: automatedMessagesContent.path,
  ...automatedMessagesContent.meta,
});

export default function AutomatedMessagesRoute() {
  return <ServicePage content={automatedMessagesContent} />;
}
