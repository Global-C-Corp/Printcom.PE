import type { MetadataRoute } from 'next'

import { ABOUT } from '@/lib/about-content'
import { CONTACT } from '@/lib/contact-content'
import { getLegalPages, getSitemapSource } from '@/lib/data'
import { EXPO, expoAvailable } from '@/lib/expo-content'
import { env } from '@/lib/env'
import { indexingEnabled } from '@/lib/launch'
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
  const [source, legal] = await Promise.all([getSitemapSource(), getLegalPages()])
  const url = (path: string) => absoluteUrl(env.siteUrl, path)
  const products = source.products.filter((p) => inSitemap(p))
  const families = source.families.filter((f) => inSitemap(f))
  const campaigns = source.campaigns.filter((c) => inSitemap(c))
  // Homepage V7 (24/12/2026) : contenu éditorial dans le code, indexable après le lancement.
  const entries: MetadataRoute.Sitemap = [{ url: url(paths.home()) }]
  if (inSitemap({ empty: source.products.length === 0 })) {
    entries.push({
      url: url(paths.catalogue()),
      lastModified: latest(source.products.map((p) => p.updatedAt)),
    })
  }
  entries.push(
    ...families.map((f) => ({
      url: url(paths.category(f.slug)),
      lastModified: new Date(f.updatedAt),
    })),
    ...products.map((p) => ({
      url: url(paths.product(p.slug)),
      lastModified: new Date(p.updatedAt),
    })),
  )
  // Hub des Collections : indexable avec au moins une collection complète (décision C4 A).
  if (inSitemap({ empty: campaigns.length === 0 })) {
    entries.push({
      url: url(paths.campaigns()),
      lastModified: latest(source.campaigns.map((c) => c.updatedAt)),
    })
  }
  entries.push(
    ...campaigns.map((c) => ({
      url: url(paths.campaign(c.slug)),
      lastModified: new Date(c.updatedAt),
    })),
  )
  // « À propos » (Technical SEO V1) : hors sitemap en local, en preview et en production avant le
  // lancement ; ensuite, sa canonical de production.
  if (indexingEnabled()) entries.push({ url: ABOUT.seo.canonical })
  // Landing Expo : seulement en production après le lancement et la validation de ses contenus.
  if (indexingEnabled() && expoAvailable()) entries.push({ url: EXPO.seo.canonical })
  // Page Contact (Technical SEO V1) : hors sitemap avant le lancement global ; ensuite, sa canonical.
  if (indexingEnabled()) entries.push({ url: CONTACT.seo.canonical })
  entries.push(
    ...legal.map((page) => ({ url: url(page.href), lastModified: new Date(page.updatedAt) })),
  )
  return entries
}
