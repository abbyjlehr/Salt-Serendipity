import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects() {
    return [
      { source: "/story", destination: "/about", permanent: true },
      { source: "/community", destination: "/about", permanent: true },
      { source: "/partners", destination: "/partner", permanent: true },
    ];
  },
};

export default nextConfig;
