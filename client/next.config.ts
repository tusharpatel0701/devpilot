import type { NextConfig } from "next";

// Set BACKEND_URL in Vercel (Project Settings > Environment Variables), e.g.
// https://devpilot-backend-kymc.onrender.com  (no trailing slash)
const BACKEND_URL =
  process.env.BACKEND_URL ?? "https://devpilot-backend-kymc.onrender.com";

const nextConfig: NextConfig = {
  //  devIndicators: {
  //    position: "bottom-right",
  //  },

  devIndicators: false,

  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // Send backend routes through the frontend domain so the session cookie
  // is first-party and works in every browser.
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${BACKEND_URL}/api/:path*` },
      {
        source: "/oauth2/:path*",
        destination: `${BACKEND_URL}/oauth2/:path*`,
      },
      {
        source: "/login/oauth2/:path*",
        destination: `${BACKEND_URL}/login/oauth2/:path*`,
      },
    ];
  },
};

export default nextConfig;