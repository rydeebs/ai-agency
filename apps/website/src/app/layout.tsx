import type { Metadata, Viewport } from "next";
import { DM_Sans, Darker_Grotesque } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { JsonLd } from "@/components/JsonLd";
import { founderNode, graph, organizationNode, siteName, siteUrl, websiteNode } from "@/lib/seo";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const darkerGrotesque = Darker_Grotesque({
  variable: "--font-darker-grotesque",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default: "NewRevGen | Practical AI Systems for Service Businesses",
    template: "%s | NewRevGen",
  },
  description:
    "NewRevGen designs, deploys, and manages practical AI agents, automations, and integrations that help service businesses answer leads faster, follow up, and cut admin work.",
  alternates: {
    canonical: "/",
    types: { "text/markdown": "/index.md" },
  },
  authors: [{ name: "Ryan DeBerardinis", url: `${siteUrl}/about` }],
  creator: siteName,
  publisher: siteName,
  category: "Business services",
  keywords: [
    "AI automation agency",
    "AI for contractors",
    "AI for service businesses",
    "field service automation",
    "missed-call text-back",
    "estimate follow-up automation",
    "AI receptionist",
    "business workflow automation",
    "AI systems integration",
    "revenue operations automation",
  ],
  openGraph: {
    title: "NewRevGen | Practical AI Systems for Service Businesses",
    description:
      "Practical AI systems that connect your tools, automate busywork, and help service businesses book more of the work they already earn.",
    url: "/",
    siteName,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "NewRevGen | Practical AI Systems for Service Businesses",
    description:
      "Practical AI systems that connect your tools, automate busywork, and help service businesses book more of the work they already earn.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/seo/favicon.png", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#17181B",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${darkerGrotesque.variable}`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={graph(organizationNode(), websiteNode(), founderNode())} />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
