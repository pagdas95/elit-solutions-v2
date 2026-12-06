import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // One 404 for both root layouts (English and Greek)
  // The Lab is now called Work
  async redirects() {
    return [
      { source: "/lab", destination: "/work", permanent: true },
      { source: "/lab/:slug", destination: "/work/:slug", permanent: true },
      { source: "/el/lab", destination: "/el/work", permanent: true },
      { source: "/el/lab/:slug", destination: "/el/work/:slug", permanent: true },
    ];
  },
  experimental: {
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
