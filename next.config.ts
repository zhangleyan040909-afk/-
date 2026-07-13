import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const pagesBasePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = isGitHubPages
  ? {
      output: "export",
      basePath: pagesBasePath,
      trailingSlash: true,
      images: { unoptimized: true },
      // The primary Vinext build owns Cloudflare and Framer Motion typing.
      // Next's export checker cannot resolve those adapter-specific types.
      typescript: { ignoreBuildErrors: true },
    }
  : {};

export default nextConfig;
