/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Production optimizations for low resources
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  // Static export for cPanel deployment
  output: 'export',
  trailingSlash: true,
  // Skip not-found page during static export to avoid build errors
  // The .htaccess file will handle 404 errors
  skipTrailingSlashRedirect: true,
  // Handle environment variables
  env: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'https://safrplus.dev',
  },
}

export default nextConfig
