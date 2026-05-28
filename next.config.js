/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: false,
    remotePatterns: [],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // false keeps next/link href consistent between SSR and client (avoids hydration mismatch in Next 16).
  // /about/ still redirects to /about per Next.js default.
  trailingSlash: false,
  reactStrictMode: true,
}

module.exports = nextConfig

