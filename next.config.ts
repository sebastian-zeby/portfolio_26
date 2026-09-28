import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site (no API routes, no server actions) — export plain
  // HTML/CSS/JS so it can be deployed to Cloudflare Pages without a Workers
  // adapter. next/image's on-demand optimization needs a server, which a
  // static export doesn't have, so images are served as-is instead.
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
