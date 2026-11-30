import type { NextConfig } from "next";
import legacyUrls from "./lib/legacy-redirects.json";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  async headers() {
    return [
      {
        source: "/apex-sw.js",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
      {
        source: "/web-apps/:file*.webmanifest",
        headers: [
          { key: "Content-Type", value: "application/manifest+json" },
          { key: "Cache-Control", value: "no-cache" },
        ],
      },
    ];
  },
  outputFileTracingIncludes: {
    "/api/journal/package/[id]": ["./docs/apex-journal-review/packages/*.zip","./docs/apex-journal-r02/packages/*.zip","./docs/apex-journal-r03/packages/*.zip"],
    "/api/atelier/**/*": [
      "./public/visualiser/double-pinch-gable-desktop.webp",
      "./public/atelier-products/forest-ks-white.webp",
      "./public/atelier-products/forest-cs-white.webp",
      "./public/atelier-images/*.webp",
      "./public/guides/colour-wheel.svg",
      "./public/fabrics/oslo/linen.jpg",
      "./public/headings/pencil-pleat.jpeg",
      "./public/headings/pinch-pleat.jpg",
      "./public/headings/wave-pleat.jpg",
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "apexcurtains.com" }],
        destination: "https://www.apexcurtains.com/:path*",
        permanent: true,
      },
      // Exact legacy paths only. Encode the former emoji slugs as browsers do.
      // Next preserves query parameters and its existing slash normalization.
      ...legacyUrls.redirects.map(({ source, destination }) => ({
        source: encodeURI(source),
        destination,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
