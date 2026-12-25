import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Photos use 90: the sources are small, and compressing them again at 75 smooths away visible detail.
  images: { qualities: [75, 90] },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
