import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

import { indexingEnabled } from './src/lib/launch'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

/**
 * CSP bloquante depuis la Phase 04, après tests du site public et de l'admin (connexion, édition,
 * upload Blob, champ JSON, médias). 'unsafe-inline' reste nécessaire aux scripts en ligne de
 * Next.js sans nonce (pages statiques). Toute nouvelle origine doit être ajoutée ici et testée.
 */
// Previews seulement : barre d'outils Vercel (commentaires de validation), origines de la doc Vercel.
const previewToolbar = process.env.VERCEL_ENV === 'preview'
const toolbar = (sources: string) => (previewToolbar ? ` ${sources}` : '')

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${toolbar('https://vercel.live')}`,
  `style-src 'self' 'unsafe-inline'${toolbar('https://vercel.live')}`,
  `img-src 'self' data: blob: https://*.public.blob.vercel-storage.com${toolbar('https://vercel.live https://vercel.com')}`,
  `font-src 'self' data:${toolbar('https://vercel.live https://assets.vercel.com')}`,
  // Upload direct de l'admin vers Blob : `/` final obligatoire, le navigateur appelle /api/blob/?… et /api/blob/mpu.
  `connect-src 'self' https://vercel.com/api/blob/ https://*.blob.vercel-storage.com${toolbar('https://vercel.live wss://ws-us3.pusher.com')}`,
  ...(previewToolbar ? ['frame-src https://vercel.live'] : []),
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join('; ')

/**
 * Admin seulement : le champ JSON de Payload (éditeur Monaco) se charge depuis le CDN jsDelivr.
 * Origine limitée à /admin ; le site public garde la politique stricte ci-dessus.
 */
const adminContentSecurityPolicy = contentSecurityPolicy
  .replace("script-src 'self'", "script-src 'self' https://cdn.jsdelivr.net")
  .replace("style-src 'self'", "style-src 'self' https://cdn.jsdelivr.net")
  .replace("font-src 'self'", "font-src 'self' https://cdn.jsdelivr.net")
  .concat("; worker-src 'self' blob:")

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
]

// Aucune indexation tant que l'interrupteur de lancement (src/lib/launch.ts) n'est pas activé.
const noindex = { key: 'X-Robots-Tag', value: 'noindex, nofollow' }

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Cache Components : lectures publiées mises en cache par 'use cache' + cacheTag,
  // invalidées par les hooks Payload (src/hooks/revalidate.ts). Supporté par Payload 3.97.
  cacheComponents: true,
  // partialPrefetching désactivé (Phase 04) : activé, une URL non prérendue reçoit d'abord le shell
  // statique en 200, donc un slug inconnu devenait une soft 404 (T14). Désactivé, les pages
  // dynamiques lisent leurs paramètres avant tout envoi et notFound() répond une vraie 404.
  partialPrefetching: false,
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
      // Admin et API : jamais indexés, même après le lancement. La règle la plus tardive l'emporte.
      {
        source: '/admin/:path*',
        headers: [noindex, { key: 'Content-Security-Policy', value: adminContentSecurityPolicy }],
      },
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
