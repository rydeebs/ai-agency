import type { Metadata } from "next";
import { ServicePage } from "@/components/landing/ServicePage";
import { contractorEstimateFollowUpContent } from "@/content/landing/services";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  path: contractorEstimateFollowUpContent.path,
  ...contractorEstimateFollowUpContent.meta,
});

export default function ContractorEstimateFollowUpRoute() {
  return <ServicePage content={contractorEstimateFollowUpContent} />;
}
