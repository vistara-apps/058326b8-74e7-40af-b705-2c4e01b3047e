/** @type {import('next').NextConfig} */
const nextConfig = {
  // Remove appDir experimental flag as it's now standard in Next.js 15
  images: {
    domains: ['localhost', 'res.cloudinary.com', 'api.farcaster.xyz'],
  },
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
    };
    return config;
  },
};

export default nextConfig;

