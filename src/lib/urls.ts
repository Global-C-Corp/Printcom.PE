import type { LegalPageKey } from './legal'

/**
 * Adresses publiques (CDC T6), seule source des URL du site : pages, liens internes du texte riche,
 * fils d'Ariane et JSON-LD. Une seule URL canonique par entité.
 */

export const paths = {
  home: () => '/',
  catalogue: () => '/catalogue',
  category: (slug: string) => `/catalogue/${slug}`,
  product: (slug: string) => `/produits/${slug}`,
  campaigns: () => '/collections',
  campaign: (slug: string) => `/collections/${slug}`,
  /** « À propos de nous », Institutional Layer (MOD-002.B amendé, 20/12/2026). */
  about: () => '/a-propos',
  /** Landing Expo V5 (24/12/2026) : servie hors production tant que ses contenus ne sont pas validés. */
  expo: () => '/expo',
  /** Page Contact V1 (25/12/2026) : canaux de contact, aucun formulaire (option A). */
  contact: () => '/contact',
  /** Pages légales : la clé de la liste fermée est l'adresse (src/lib/legal.ts). */
  legal: (page: LegalPageKey) => `/${page}`,
  /**
   * `offre` : offre d'une collection (slug de son nom), avec `collection` seulement. `univers` :
   * contexte Expo de la demande (landing `/expo`), reconnu seulement là où `/expo` est servie.
   */
  quote: (params?: { produit?: string; collection?: string; offre?: string; univers?: 'expo' }) => {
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
