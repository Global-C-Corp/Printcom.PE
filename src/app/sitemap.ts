import type { MetadataRoute } from 'next'

import { getSitemapSource } from '@/lib/data'
import { env } from '@/lib/env'
import { inSitemap } from '@/lib/seo/metadata'
import { absoluteUrl, paths } from '@/lib/urls'

const latest = (dates: string[]): Date | undefined =>
  dates.length ? new Date(Math.max(...dates.map((d) => Date.parse(d)))) : undefined

/**
 * Sitemap (T14) : uniquement les URL canoniques des pages publiées qui seraient indexables après le
 * lancement (mêmes règles que la meta robots, src/lib/seo/metadata.ts). Jamais de filtre, recherche,
 * brouillon ni page vide. Lecture mise en cache, invalidée par les hooks de publication.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const source = await getSitemapSource()
  const url = (path: string) => absoluteUrl(env.siteUrl, path)
  const products = source.products.filter((p) => inSitemap(p))
  const families = source.families.filter((f) => inSitemap(f))
  const campaigns = source.campaigns.filter((c) => inSitemap(c))
  const entries: MetadataRoute.Sitemap = []
  if (inSitemap({ empty: source.products.length === 0 })) {
    entries.push({ url: url(paths.catalogue()), lastModified: latest(source.products.map((p) => p.updatedAt)) })
  }
  entries.push(
    ...families.map((f) => ({ url: url(paths.category(f.slug)), lastModified: new Date(f.updatedAt) })),
    ...products.map((p) => ({ url: url(paths.product(p.slug)), lastModified: new Date(p.updatedAt) })),
  )
  if (inSitemap({ empty: source.campaigns.length === 0 })) {
    entries.push({ url: url(paths.campaigns()), lastModified: latest(source.campaigns.map((c) => c.updatedAt)) })
  }
  entries.push(...campaigns.map((c) => ({ url: url(paths.campaign(c.slug)), lastModified: new Date(c.updatedAt) })))
  if (inSitemap({ empty: source.expertise.empty })) {
    entries.push({
      url: url(paths.expertises()),
      lastModified: source.expertise.updatedAt ? new Date(source.expertise.updatedAt) : undefined,
    })
  }
  return entries
}
