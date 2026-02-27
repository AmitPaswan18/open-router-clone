import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    transpilePackages: ['@repo/ui', '@repo/utils'],
    experimental: {
        // Enable React compiler in future
    },
};

export default nextConfig;
