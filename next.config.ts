import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // cacheComponents is not yet supported by @opennextjs/cloudflare (requests hang on Workers).
  // Re-enable once https://github.com/opennextjs/opennextjs-cloudflare/pull/1318 lands.
  cacheComponents: false,
  partialPrefetching: false, // requires cacheComponents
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
