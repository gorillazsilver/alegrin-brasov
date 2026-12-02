import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /* Required from Next 16: the only qualities the optimizer will serve. */
    qualities: [70, 85],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
