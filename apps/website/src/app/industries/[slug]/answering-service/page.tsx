import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/landing/ServicePage";
import {
  getTradeAnsweringServicePage,
  tradeAnsweringServicePages,
} from "@/content/landing/trades";
import { pageMetadata } from "@/lib/seo/metadata";

interface AnsweringServiceRouteProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return tradeAnsweringServicePages.map((page) => ({
    slug: page.path.split("/")[2],
  }));
}

export async function generateMetadata({ params }: AnsweringServiceRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const content = getTradeAnsweringServicePage(slug);
  if (!content) return {};
  return pageMetadata({ path: content.path, ...content.meta });
}

export default async function AnsweringServiceRoute({ params }: AnsweringServiceRouteProps) {
  const { slug } = await params;
  const content = getTradeAnsweringServicePage(slug);
  if (!content) notFound();
  return <ServicePage content={content} />;
}
