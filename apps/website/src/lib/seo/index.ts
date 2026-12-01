import type { Metadata } from "next";
import type { QA } from "@/content/types";
import { growthServiceLines } from "@/content/capabilities";

export const siteUrl = "https://newrevgen.com";
export const siteName = "NewRevGen";
export const organizationId = `${siteUrl}/#organization`;
export const websiteId = `${siteUrl}/#website`;
export const founderId = `${siteUrl}/about#ryan-deberardinis`;

/** The root app/opengraph-image route. */
const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "NewRevGen: practical AI systems for service businesses",
  type: "image/png",
};

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  if (path === "" || path === "/") return siteUrl;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

interface BuildMetadataInput {
  /** Page title without the "| NewRevGen" suffix (the root layout template adds it). */
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Set to true for pages that should not be indexed. */
  noIndex?: boolean;
  /** Use the title verbatim, bypassing the layout template. */
  absoluteTitle?: boolean;
  /** Path of this route's own opengraph-image route, e.g. "/operations/opengraph-image". */
  image?: { url: string; alt: string };
}

/**
 * Complete per-page metadata. Open Graph and Twitter blocks are always set so
 * sub-pages never inherit the homepage's og:url or og:title. Images come from
 * the colocated or inherited `opengraph-image` file convention.
 */
export function buildMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex,
  absoluteTitle,
  image,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image ? { ...defaultOgImage, ...image } : defaultOgImage;
  const socialTitle = ogTitle ?? title;
  const socialDescription = ogDescription ?? description;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      types: { "text/markdown": path === "/" || path === "" ? "/index.md" : `${path}.md` },
    },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url,
      siteName,
      locale: "en_US",
      type,
      ...(type === "article" && {
        publishedTime,
        modifiedTime,
        authors: ["Ryan DeBerardinis"],
      }),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [ogImage.url],
    },
    ...(noIndex && { robots: { index: false, follow: true } }),
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD builders                                                    */
/* ------------------------------------------------------------------ */

type JsonLdNode = Record<string, unknown>;

/** Strip Markdown links ([label](href) -> label) for plain-text schema fields. */
export function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
}

export const serviceLines = [
  "Workflow discovery and operational audits",
  "AI-assisted CRM and data systems",
  "Lead, contact, and account research and enrichment",
  "Email and inbox automation with human approval",
  "Quote, proposal, intake, routing, and follow-up workflows",
  "Internal knowledge search and AI assistants",
  "Reporting, dashboards, alerts, and operational metrics",
  "Systems integration across email, CRM, spreadsheets, calendars, and accounting",
  ...growthServiceLines,
  "Ongoing optimization based on measurable outcomes",
];

export function organizationNode(): JsonLdNode {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: siteName,
    alternateName: ["New Rev Gen", "NewRevGen AI"],
    description:
      "NewRevGen is an AI automation agency that designs, deploys, and manages practical AI systems and workflow automation for operationally intensive service businesses and growing teams, including marketing data systems, ad optimization, creative production, and custom builds.",
    url: `${siteUrl}/`,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/images/logo.png`,
      width: 1024,
      height: 182,
    },
    image: `${siteUrl}/opengraph-image`,
    email: "team@newrevgen.com",
    founder: { "@id": founderId },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales and customer support",
      email: "team@newrevgen.com",
      url: `${siteUrl}/contact`,
      availableLanguage: "English",
      areaServed: "US",
    },
    address: { "@type": "PostalAddress", addressCountry: "US" },
    areaServed: { "@type": "Country", name: "United States" },
    knowsAbout: [
      "AI automation",
      "Workflow automation",
      "Systems integration",
      "Revenue operations",
      "Field service operations",
      "AI for roofing contractors",
      "Missed-call follow-up",
      "Estimate follow-up automation",
      "AI receptionists",
      "CRM automation",
      "Business process improvement",
      "Marketing data pipelines",
      "Data warehousing",
      "Meta and social ad optimization",
      "Marketing video and image production",
      "Drone footage editing",
      "Custom software development",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI automation services",
      itemListElement: serviceLines.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, provider: { "@id": organizationId } },
      })),
    },
  };
}

export function websiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: `${siteUrl}/`,
    name: siteName,
    alternateName: "New Rev Gen",
    description: "Practical AI systems and workflow automation for growing service businesses.",
    inLanguage: "en-US",
    publisher: { "@id": organizationId },
  };
}

export function founderNode(): JsonLdNode {
  return {
    "@type": "Person",
    "@id": founderId,
    name: "Ryan DeBerardinis",
    jobTitle: "Founder",
    worksFor: { "@id": organizationId },
    url: `${siteUrl}/about`,
  };
}

export function webPageNode({
  path,
  name,
  description,
  type = "WebPage",
  extra,
}: {
  path: string;
  name: string;
  description: string;
  type?: string;
  extra?: JsonLdNode;
}): JsonLdNode {
  const url = absoluteUrl(path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
    ...extra,
  };
}

export function breadcrumbNode(items: Array<{ name: string; path: string }>): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqNode(qas: QA[], path: string): JsonLdNode {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: qas.map((qa) => ({
      "@type": "Question",
      name: plainText(qa.q),
      acceptedAnswer: { "@type": "Answer", text: plainText(qa.a) },
    })),
  };
}

export function serviceNode({
  path,
  name,
  description,
  serviceType,
  audience,
}: {
  path: string;
  name: string;
  description: string;
  serviceType: string;
  audience: string;
}): JsonLdNode {
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    description,
    serviceType,
    url: absoluteUrl(path),
    provider: { "@id": organizationId },
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "BusinessAudience", audienceType: audience },
  };
}

export function itemListNode(items: Array<{ name: string; path: string }>): JsonLdNode {
  return {
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function graph(...nodes: JsonLdNode[]): JsonLdNode {
  return { "@context": "https://schema.org", "@graph": nodes };
}
