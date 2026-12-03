import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/advantage-chat",
        destination: "https://advantage-ai-solutions-api.vercel.app/chat",
      },
    ];
  },
};

export default nextConfig;
