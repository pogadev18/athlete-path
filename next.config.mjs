import createNextDocsMDX from 'fumadocs-mdx/config'

const withMDX = createNextDocsMDX()

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    serverComponentsExternalPackages: ['@aws-sdk/s3-request-presigner']
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.googleusercontent.com',
        port: '',
        pathname: '**'
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '**'
      },
      {
        hostname: 'images.unsplash.com',
        protocol: 'https'
      },
      {
        hostname: 'plus.unsplash.com',
        protocol: 'https'
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
        port: '',
        pathname: '**'
      }
    ]
  }
}

export default withMDX(nextConfig)
