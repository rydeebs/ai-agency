import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NewRevGen",
    short_name: "NewRevGen",
    description:
      "Practical AI systems and workflow automation for service businesses.",
    start_url: "/",
    display: "browser",
    background_color: "#EFEFEF",
    theme_color: "#17181B",
    icons: [
      { src: "/seo/favicon.png", type: "image/png", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
