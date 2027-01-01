import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  async redirects() {
    return [{ source: "/control", destination: "/admin", permanent: false }];
  },
};
export default nextConfig;
