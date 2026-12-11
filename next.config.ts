import type { NextConfig } from "next";

/**
 * Static export: works on Vercel and on any static host (GitHub Pages, etc.).
 * Set NEXT_PUBLIC_BASE_PATH only when the site is served from a sub-folder,
 * e.g. "/DeveloperNowWebSite" for https://melek-grl.github.io/DeveloperNowWebSite/.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    globalNotFound: true,
  },
  turbopack: {
    // Pin the project root (a stray lockfile in a parent folder would confuse it).
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
