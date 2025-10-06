/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizeFonts: true,
    serverActions: true,
  },
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      config.optimization.minimize = true;
    }
    return config;
  },
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "**.fincar.com.au",
      },
      // {
      //   protocol: "http",
      //   hostname: "**.fincar.local",
      // },
      {
        protocol: "https",
        hostname: "**.fincar.com.au",
      },
      {
        protocol: "https",
        hostname: "**.a0.anyrgb.com",
      },
      {
        protocol: "https",
        hostname: "s3-alpha-sig.figma.com",
        port: "",
        pathname: "/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",

  // Adding redirects configuration
  async redirects() {
    return [
      {
        source: '/novated-lease-calculator/admin/:path*',
        destination: '/crm/:path*',
        permanent: true, // 308 status code (permanent redirect)
      },
      {
        source: '/novated-lease-calculator/partner/:path*',
        destination: '/partner/:path*',
        permanent: true, // 308 status code (permanent redirect)
      },
    ];
  },
};

module.exports = nextConfig;
