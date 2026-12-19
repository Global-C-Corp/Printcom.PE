import type { TermSection } from './seo/jsonld'

/**
 * Adresses publiques (CDC T6), seule source des URL du site : pages, liens internes du texte riche,
 * fils d'Ariane et JSON-LD. Une seule URL canonique par entité.
 */

/** Goodies : famille simple servie à /produits/goodies (décisions D2 et D5). */
export const GOODIES_SLUG = 'goodies'

export const paths = {
  home: () => '/',
  catalogue: () => '/catalogue',
  category: (slug: string) =>
    slug === GOODIES_SLUG ? `/produits/${GOODIES_SLUG}` : `/catalogue/${slug}`,
  product: (slug: string) => `/produits/${slug}`,
  campaigns: () => '/collections',
  campaign: (slug: string) => `/collections/${slug}`,
  expertises: (section?: string) => (section ? `/expertises#${section}` : '/expertises'),
  term: (section: TermSection, slug: string) => `/expertises#${section}-${slug}`,
  quote: (params?: { produit?: string; collection?: string }) => {
    const query = new URLSearchParams(
      Object.entries(params ?? {}).filter((entry): entry is [string, string] => Boolean(entry[1])),
    ).toString()
    return query ? `/demande-de-devis?${query}` : '/demande-de-devis'
  },
}

/** URL absolue à partir de l'URL publique du site (canonical, JSON-LD). */
export const absoluteUrl = (siteUrl: string, path: string): string =>
  `${siteUrl.replace(/\/+$/, '')}${path}`

/** Lien interne du texte riche : collection et slug du document lié (publié). */
export const docPath = (relationTo: string, slug: string): string | null => {
  if (relationTo === 'products') return paths.product(slug)
  if (relationTo === 'categories') return paths.category(slug)
  if (relationTo === 'campaigns') return paths.campaign(slug)
  return null
}
