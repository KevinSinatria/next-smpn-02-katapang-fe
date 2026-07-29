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

  // Forces Node.js to load jsdom natively without Next.js bundling
  serverExternalPackages: [
    "jsdom",
    "html-encoding-sniffer",
    "@exodus/bytes",
    "whatwg-url",
  ],
};

export default nextConfig;
