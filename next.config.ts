import type { NextConfig } from 'next';

const config: NextConfig = {
  async headers() {
    // File suara dan data guratan jarang berubah, jadi browser boleh menyimpannya selama sehari.
    return ['/audio/:path*', '/hanzi/:path*'].map((source) => ({
      source,
      headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
    }));
  },
};

export default config;
