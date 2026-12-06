import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects() {
    return [
      { source: "/websites", destination: "/webdevelopment", permanent: true },
      { source: "/webshops", destination: "/webdevelopment", permanent: true },
      { source: "/launch", destination: "/kennismaken", permanent: true },
    ];
  },
};

export default nextConfig;
