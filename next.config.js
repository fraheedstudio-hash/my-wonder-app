/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['storage.wonder.app'],
  },
  experimental: {
    serverActions: true,
  },
}

module.exports = nextConfig
