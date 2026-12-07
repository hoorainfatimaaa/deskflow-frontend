import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  experimental: { authInterrupts: true }, // enables forbidden() and forbidden.tsx
};

export default nextConfig;