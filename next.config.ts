import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve the original files, so photos keep their full quality.
    unoptimized: true,
  },
};

export default nextConfig;
