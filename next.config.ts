import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  turbopack: {
    // Set workspace root explicitly to silence multi-lockfile warning.
    root: __dirname,
  },
};

export default nextConfig;
