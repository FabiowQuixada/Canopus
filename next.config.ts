import type { NextConfig } from "next";

const BUCKET_URL = process.env.AWS_BUCKET_URL;
const BUCKET_HOSTNAME = BUCKET_URL ?
  new URL(BUCKET_URL).hostname :
  'canopus-br.s3.us-east-1.amazonaws.com';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: BUCKET_HOSTNAME,
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
