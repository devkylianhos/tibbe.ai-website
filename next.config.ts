import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects() {
    return [
      // Werd alleen op previews gebruikt; Webdevelopment staat op de bestaande route /websites.
      { source: "/webdevelopment", destination: "/websites", permanent: true },
    ];
  },
};

export default nextConfig;
