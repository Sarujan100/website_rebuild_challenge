import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      {
        source: "/articles",
        destination: "/resources",
        permanent: false,
      },
      {
        source: "/nopub-logiciels",
        destination: "/software",
        permanent: false,
      },
      {
        source: "/nopub-logiciel-integration-systeme",
        destination: "/software#system",
        permanent: false,
      },
      {
        source: "/compatibilite-electromagnetique-introduction-a-la-cem",
        destination: "/resources/preventive-emc-early-system-design",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
