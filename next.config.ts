import type { NextConfig } from "next";

// www and the bare domain are handled by Vercel's domain settings, not here.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Normalize trailing slashes ("/about/" -> "/about"). Root "/" is unaffected.
      {
        source: "/:path+/",
        destination: "/:path+",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
