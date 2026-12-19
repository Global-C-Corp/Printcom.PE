import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

import { indexingEnabled } from './src/lib/launch'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

/**
 * CSP en mode observation (Report-Only) : les violations s'affichent dans la console
 * du navigateur sans rien bloquer. Passage en mode bloquant après tests admin + médias (Phase 4).
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.public.blob.vercel-storage.com",
  "font-src 'self' data:",
  "connect-src 'self' https://vercel.com/api/blob https://*.blob.vercel-storage.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join('; ')

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
  { key: 'Content-Security-Policy-Report-Only', value: contentSecurityPolicy },
]

// Aucune indexation tant que l'interrupteur de lancement (src/lib/launch.ts) n'est pas activé.
const noindex = { key: 'X-Robots-Tag', value: 'noindex, nofollow' }

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Cache Components : lectures publiées mises en cache par 'use cache' + cacheTag,
  // invalidées par les hooks Payload (src/hooks/revalidate.ts). Supporté par Payload 3.97.
  cacheComponents: true,
  // partialPrefetching retiré (Phase 04) : avec cette option, une URL non prérendue reçoit d'abord le
  // shell statique en 200, donc un slug inconnu devenait une soft 404 (T14). Sans elle, les pages
  // dynamiques lisent leurs paramètres avant tout envoi et notFound() répond une vraie 404.
  images: {
    localPatterns: [{ pathname: '/api/media/file/**' }],
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
  },
  // Décision D5 : Goodies est servie à /produits/goodies, une seule URL canonique.
  async redirects() {
    return [{ source: '/catalogue/goodies', destination: '/produits/goodies', permanent: true }]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: indexingEnabled() ? securityHeaders : [...securityHeaders, noindex],
      },
      // Admin et API : jamais indexés, même après le lancement.
      { source: '/admin/:path*', headers: [noindex] },
      { source: '/api/:path*', headers: [noindex] },
    ]
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
