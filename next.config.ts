import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tamamen statik çıktı: "next build" sonrasında site out/ klasöründedir.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  // İki dilin ayrı kök düzeni olduğu için 404 sayfası tek dosyadan (global-not-found) gelir.
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
