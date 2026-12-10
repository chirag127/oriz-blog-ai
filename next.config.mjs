import { createMDX } from 'fumadocs-mdx/next';

export const BASE_PATH = '/blog/ai';

const withMDX = createMDX({
  macro: {
    include: ['lib/source.ts'],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: BASE_PATH,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ['radix-ui', 'lucide-react', 'fumadocs-ui', 'fumadocs-core'],
  },
};

export default withMDX(nextConfig);
