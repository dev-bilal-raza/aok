import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Photos use 90 because the originals are small and already compressed.
  images: { qualities: [75, 90] },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
