import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Keep links to the old site's practice pages working.
  async redirects() {
    return [{ source: "/practice/:slug", destination: "/practice-areas/:slug", permanent: true }];
  },
};

export default nextConfig;
