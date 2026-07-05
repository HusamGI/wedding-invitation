import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/wedding-invitation-build",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
