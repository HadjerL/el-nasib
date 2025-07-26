import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Add your configuration here.
    images: {
        unoptimized: true, // Example setting for disabling image optimization
    },
    output: "standalone", // Example setting for standalone builds
};

export default nextConfig;
