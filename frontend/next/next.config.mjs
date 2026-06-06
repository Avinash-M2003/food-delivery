/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@repo/utils', '@repo/types', '@repo/validators'],
  webpack: (config) => {
    config.resolve.extensionAlias = {
      '.js': ['.ts', '.tsx', '.js'],
      '.jsx': ['.tsx', '.jsx'],
    };
    return config;
  },
};

export default nextConfig;
