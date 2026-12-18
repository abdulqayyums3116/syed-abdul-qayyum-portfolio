import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      // The old single-page site used in-page anchors and a public /messages page.
      { source: '/messages', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
