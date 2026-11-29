import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_SITE_URL: "https://ysk.vercel.app",
  },
  experimental: {
    globalNotFound: true,
  },
  async redirects() {
    return [
      { source: "/contact", destination: "/#classifieds", permanent: false },
      { source: "/about", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
