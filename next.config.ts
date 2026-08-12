import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // AVIF first — meaningful weight saving on large editorial photography.
    formats: ['image/avif', 'image/webp'],
    /**
     * Required from Next 16, and an allowlist: a `quality` not in this array
     * throws at render time rather than degrading.
     *
     * 70  thumbnails and moodboard tiles
     * 78  section imagery in a mosaic or rail
     * 80  standard full-bleed section imagery
     * 82  hero and set-piece photography
     */
    qualities: [70, 78, 80, 82],
    deviceSizes: [420, 640, 828, 1080, 1280, 1600, 1920, 2560, 3200],
    imageSizes: [96, 128, 160, 200, 256, 320, 420],
  },
  experimental: {
    optimizePackageImports: ['framer-motion'],
  },
};

export default nextConfig;
