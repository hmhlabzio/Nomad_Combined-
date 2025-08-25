import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   reactStrictMode: true,
  images: {
    domains: ['nomadsupabase.vercel.app'], // add your CMS host here
  },
};

export default nextConfig;
