import type { NextConfig } from "next";

/** STATIC_SITE=1 builds the copy used for plain file hosting (see scripts/export-static.mjs). */
const staticSite = process.env.STATIC_SITE === "1";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Plain file hosting can't run the image optimizer, so serve the original files there.
  images: { unoptimized: staticSite },
  env: { NEXT_PUBLIC_STATIC_SITE: staticSite ? "1" : "" },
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
