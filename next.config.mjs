/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    appDir: true,
    serverActions: {
      bodySizeLimit: "10mb"
    },
    typedRoutes: true
  }
};

export default nextConfig;

