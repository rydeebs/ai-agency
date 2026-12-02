import type { Metadata } from "next";
import { ServicePage } from "@/components/landing/ServicePage";
import { contractorAnsweringServiceContent } from "@/content/landing/services";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  path: contractorAnsweringServiceContent.path,
  ...contractorAnsweringServiceContent.meta,
});

export default function ContractorAnsweringServiceRoute() {
  return <ServicePage content={contractorAnsweringServiceContent} />;
}
