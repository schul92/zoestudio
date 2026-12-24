/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    formats: ['image/avif', 'image/webp'],
    domains: [],
    minimumCacheTTL: 60,
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96],
  },
  reactStrictMode: true,
  swcMinify: true,
  compress: true,
  poweredByHeader: false,
  compiler: {
    // Keep console.error/warn in production: server errors (e.g. LEAD_NOT_SENT during a mail outage) must reach the
    // Vercel logs. Stripping them hid the Sept 2026 contact-form outage.
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  experimental: {
    scrollRestoration: true,
    optimizePackageImports: ['lucide-react'],
  },
  modularizeImports: {
    'lucide-react': {
      transform: 'lucide-react/dist/esm/icons/{{member}}',
    },
  },
  async rewrites() {
    return [
      // /llms.txt is served by the static public/llms.txt file (single source of
      // truth, fresh on every deploy). No rewrite needed.
      // Markdown twins of blog posts for AI assistants (src/app/md). The middleware
      // skips *.md, so these resolve here.
      { source: '/blog/:slug([a-z0-9-]+)\\.md', destination: '/md/en/:slug' },
      { source: '/ko/blog/:slug([a-z0-9-]+)\\.md', destination: '/md/ko/:slug' },
    ]
  },
  async redirects() {
    return [
      // Text-card covers replaced by rendered ones (2026-12-24): keep the old .png addresses working in shared links.
      ...Object.keys(require('./scripts/blog/covers/covers.json')).filter((slug) => require('fs').existsSync(`./public/blog/${slug}.jpg`)).map((slug) => ({
        source: `/blog/${slug}.png`,
        destination: `/blog/${slug}.jpg`,
        permanent: true,
      })),
      // The AI guide for small shops became the AI consulting service page (2026-12-24).
      ...['', '/en', '/ko'].map((l) => ({ source: `${l}/ai-consulting-korean-business`, destination: `${l === '/ko' ? l : ''}/ai-consulting`, permanent: true })),
      // Recover truncated link traffic (analytics showed 1+ visitor/mo to this 404)
      {
        source: '/blog/kakaotalk-channel-us-kor',
        destination: '/blog/kakaotalk-channel-us-korean-business',
        permanent: true,
      },
      {
        source: '/ko/blog/kakaotalk-channel-us-kor',
        destination: '/ko/blog/kakaotalk-channel-us-korean-business',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      // Allow iframe for voxel lightbulb
      {
        source: '/voxel-lightbulb.html',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Content-Type',
            value: 'text/html',
          },
        ],
      },
      // Advertise each blog post's Markdown twin (src/app/md) to agents that read headers.
      // The twin itself sends Vary: Accept; Next owns Vary on the HTML page.
      {
        source: '/blog/:slug([a-z0-9-]+)',
        headers: [
          { key: 'Link', value: '</blog/:slug.md>; rel="alternate"; type="text/markdown"' },
        ],
      },
      {
        source: '/ko/blog/:slug([a-z0-9-]+)',
        headers: [
          { key: 'Link', value: '</ko/blog/:slug.md>; rel="alternate"; type="text/markdown"' },
        ],
      },
      // Default headers for all routes
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      // HTML pages - shorter cache
      {
        source: '/',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, s-maxage=3600, stale-while-revalidate=59',
          },
        ],
      },
      {
        source: '/:locale(en|ko)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, s-maxage=3600, stale-while-revalidate=59',
          },
        ],
      },
      // API routes - no cache
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, max-age=0',
          },
        ],
      },
      // Static assets - long cache
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // Hero image sequences live in content-hashed folders, so they can be cached forever.
      {
        source: '/hero/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:all*(mp4|webm|ogg)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:all*(svg|jpg|jpeg|png|gif|ico|webp|avif)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // CSS files
      {
        source: '/:all*.css',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // JS files
      {
        source: '/:all*.js',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig