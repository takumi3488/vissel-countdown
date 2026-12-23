/** @type {import('next').NextConfig} */
const nextConfig = {
  // cheerio 1.2 pulls in undici, whose syntax the webpack of this Next.js version cannot parse
  experimental: {
    serverComponentsExternalPackages: ['cheerio'],
  },
}

module.exports = nextConfig
