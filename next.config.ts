import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/konoba-drazi-v5" : "",
  images: { unoptimized: true },
};

export default nextConfig;
