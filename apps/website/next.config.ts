import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../.."
);

const nextConfig: NextConfig = {
  turbopack: {
    root: repoRoot,
  },
  // The PDF report reads its fonts and logo from disk at runtime.
  outputFileTracingIncludes: {
    "/api/tools/submit": ["./src/lib/report/fonts/*.woff", "./public/images/logo.png"],
    "/dev/reports/*": ["./src/lib/report/fonts/*.woff", "./public/images/logo.png"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.newrevgen.com" }],
        destination: "https://newrevgen.com/:path*",
        permanent: true,
      },
      // The field-to-CRM agent page moved to its keyword URL.
      { source: "/automationagent", destination: "/speed-to-lead", permanent: true },
    ];
  },
  async rewrites() {
    return [
      // Serve the self-contained Abacus Builders demo at a clean, extension-less URL.
      { source: "/abacusbuilders/demo", destination: "/abacusbuilders/demo.html" },
      // Speed-to-lead agent page: a self-contained page with its own lead form.
      { source: "/speed-to-lead", destination: "/speed-to-lead/index.html" },
    ];
  },
};

export default nextConfig;
