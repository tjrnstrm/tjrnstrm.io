import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // There is a stray package-lock.json higher up in the home folder; without
  // this Turbopack would guess the workspace root from it.
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
