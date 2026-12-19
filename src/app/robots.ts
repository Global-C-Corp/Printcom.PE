import type { MetadataRoute } from 'next'

import { env } from '@/lib/env'
import { indexingEnabled } from '@/lib/launch'
import { absoluteUrl } from '@/lib/urls'

/**
 * robots.txt (T14). Tout reste crawlable, pour que le noindex soit lu : robots.txt n'est pas une
 * protection d'accès. Admin et API sont exclus du crawl et portent aussi un en-tête noindex
 * (next.config.ts). Le sitemap n'est déclaré qu'après le lancement (src/lib/launch.ts).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
    ...(indexingEnabled() ? { sitemap: absoluteUrl(env.siteUrl, '/sitemap.xml') } : {}),
  }
}
