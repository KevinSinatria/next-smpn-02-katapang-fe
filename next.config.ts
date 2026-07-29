import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "drive.google.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  output: "standalone",
  // Transpiles ESM dependencies that use require()
  transpilePackages: ["@exodus/bytes", "html-encoding-sniffer", "jsdom"],

  // Forces Node.js to load jsdom natively without Next.js bundling
  serverExternalPackages: ["jsdom"],
};

export default nextConfig;
