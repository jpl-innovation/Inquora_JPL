import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export', // plain files, so any free host can serve them
  trailingSlash: true, // folder/index.html works on every static host
  turbopack: {
    root: import.meta.dirname,
    rules: { '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' } },
  },
};

export default nextConfig;
