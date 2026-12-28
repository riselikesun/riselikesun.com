/** @type {import('next').NextConfig} */

const nextConfig = {
  transpilePackages: ["@riselikesun/ui"],
  images: {
   remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.public.blob.vercel-storage.com',
        port: '',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/ajaia-walkthrough.mp4",
        destination:
          "https://ql38x5yvjggsnkzr.public.blob.vercel-storage.com/ajaia-walkthrough.mp4",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
