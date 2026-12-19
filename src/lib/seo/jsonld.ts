/**
 * Contrat JSON-LD Schema.org (MOD-016 C, T14). Fonctions pures, sans dépendance :
 * le rendu dans les pages arrive en Phase 3/4, à partir de la même lecture publiée que le HTML.
 *
 * Règles :
 * - `@id` = URL canonique absolue (+ fragment pour une entité sans page propre), jamais un id de base
 *   (propre à chaque environnement). Les mêmes `@id` sont réutilisés d'une page à l'autre.
 * - Uniquement ce qui est visible et publié. Jamais Offer, prix, avis, note, zone desservie ni capacité :
 *   les « offres » commerciales des Collections ne sont pas des schema:Offer.
 * - Un produit Printcom est fabriqué sur devis : la page produit décrit un Service (impression) dont le
 *   résultat est un Product. Un Product sans offre ni avis n'est pas éligible aux extraits produit Google
 *   (choix à revérifier dans la documentation officielle en Phase 4).
 */

type Node = Record<string, unknown>

const base = (siteUrl: string): string => siteUrl.replace(/\/+$/, '')

export const ids = {
  organization: (siteUrl: string) => `${base(siteUrl)}/#organization`,
  website: (siteUrl: string) => `${base(siteUrl)}/#website`,
  service: (url: string) => `${url}#service`,
  product: (url: string) => `${url}#product`,
  termSet: (siteUrl: string, section: TermSection) => `${base(siteUrl)}/expertises#${section}`,
  term: (siteUrl: string, section: TermSection, slug: string) =>
    `${base(siteUrl)}/expertises#${section}-${slug}`,
}

/** Sections de la page Expertises qui portent les référentiels (T6). */
export type TermSection = 'supports' | 'finitions' | 'technologies'

/** Retire les propriétés vides : aucune valeur inventée ou vide n'est émise. */
const compact = (node: Node): Node =>
  Object.fromEntries(
    Object.entries(node).filter(
      ([, value]) =>
        value !== undefined &&
        value !== null &&
        value !== '' &&
        !(Array.isArray(value) && value.length === 0),
    ),
  )

export const organization = (args: {
  siteUrl: string
  name: string
  logoUrl?: string
  /** Profils officiels vérifiés uniquement. */
  sameAs?: string[]
}): Node =>
  compact({
    '@type': 'Organization',
    '@id': ids.organization(args.siteUrl),
    name: args.name,
    url: `${base(args.siteUrl)}/`,
    logo: args.logoUrl,
    sameAs: args.sameAs,
  })

export const website = (args: { siteUrl: string; name: string }): Node => ({
  '@type': 'WebSite',
  '@id': ids.website(args.siteUrl),
  name: args.name,
  url: `${base(args.siteUrl)}/`,
  inLanguage: 'fr',
  publisher: { '@id': ids.organization(args.siteUrl) },
})

export const breadcrumbList = (items: { name: string; url: string }[]): Node => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
})

export const productPage = (args: {
  siteUrl: string
  url: string
  name: string
  description?: string
  imageUrls?: string[]
  familyName?: string
  /** Supports validés et publiés pour ce produit uniquement. */
  materials?: string[]
}): Node =>
  compact({
    '@type': 'Service',
    '@id': ids.service(args.url),
    name: args.name,
    serviceType: args.name,
    description: args.description,
    category: args.familyName,
    url: args.url,
    provider: { '@id': ids.organization(args.siteUrl) },
    serviceOutput: compact({
      '@type': 'Product',
      '@id': ids.product(args.url),
      name: args.name,
      image: args.imageUrls,
      material: args.materials,
      category: args.familyName,
    }),
  })

/** Page de famille : liste HTML des produits publiés de la famille. */
export const collectionPage = (args: {
  url: string
  name: string
  description?: string
  itemUrls: string[]
}): Node =>
  compact({
    '@type': 'CollectionPage',
    '@id': args.url,
    url: args.url,
    name: args.name,
    description: args.description,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: args.itemUrls.map((url, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url,
      })),
    },
  })

/** Landing de Collection commerciale : mentionne les produits réellement présentés, sans Offer. */
export const campaignPage = (args: {
  url: string
  name: string
  description?: string
  productUrls: string[]
}): Node =>
  compact({
    '@type': 'CollectionPage',
    '@id': args.url,
    url: args.url,
    name: args.name,
    description: args.description,
    mentions: args.productUrls.map((url) => ({ '@id': ids.product(url) })),
  })

export const definedTerm = (args: {
  siteUrl: string
  section: TermSection
  slug: string
  name: string
  description?: string
}): Node =>
  compact({
    '@type': 'DefinedTerm',
    '@id': ids.term(args.siteUrl, args.section, args.slug),
    name: args.name,
    description: args.description,
    inDefinedTermSet: { '@id': ids.termSet(args.siteUrl, args.section) },
  })

export const graph = (...nodes: Node[]): Node => ({
  '@context': 'https://schema.org',
  '@graph': nodes,
})
