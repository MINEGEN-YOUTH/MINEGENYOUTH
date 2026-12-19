import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tile.openstreetmap.org",
      },
      {
        protocol: "https",
        hostname: "**.tile.openstreetmap.org",
      },
      {
        protocol: "https",
        hostname: "a.tile.openstreetmap.org",
      },
      {
        protocol: "https",
        hostname: "b.tile.openstreetmap.org",
      },
      {
        protocol: "https",
        hostname: "c.tile.openstreetmap.org",
      },
    ],
  },
  // Allow any host header (sandbox gateway sends a different Host)
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  output: "standalone",
};

export default nextConfig;
