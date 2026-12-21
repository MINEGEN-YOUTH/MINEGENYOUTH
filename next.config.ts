import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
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
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  output: "export",
};

export default nextConfig;
