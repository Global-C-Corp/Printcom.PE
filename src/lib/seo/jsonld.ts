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
}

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
  inLanguage: 'fr-MA',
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
    // ItemList seulement si une liste réelle est visible (MOD-002.A.R1).
    mainEntity: args.itemUrls.length
      ? {
          '@type': 'ItemList',
          itemListElement: args.itemUrls.map((url, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url,
          })),
        }
      : undefined,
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

/**
 * Page « À propos » (Technical SEO V1) : AboutPage reliée au graphe du layout, dont elle réutilise les
 * `@id` Organization et WebSite réels, sans entité concurrente ni propriété non vérifiée
 * (parentOrganization, legalName, logo, sameAs, contactPoint seulement après confirmation).
 */
export const aboutPage = (args: {
  url: string
  siteUrl: string
  name: string
  description: string
}): Node => ({
  '@type': 'AboutPage',
  '@id': `${args.url}#webpage`,
  url: args.url,
  name: args.name,
  description: args.description,
  inLanguage: 'fr-MA',
  isPartOf: { '@id': ids.website(args.siteUrl) },
  mainEntity: { '@id': ids.organization(args.siteUrl) },
})

/**
 * Landing Expo V5 (24/12/2026) : WebPage, Service et BreadcrumbList, reliés aux `@id` Organization et
 * WebSite du layout, sans entité concurrente. Service : intitulé du H1 (provisoire), prestataire
 * Printcom ; jamais Offer, prix, zone desservie, avis ni capacité.
 */
export const expoPage = (args: {
  url: string
  siteUrl: string
  homeUrl: string
  name: string
  description: string
  serviceName: string
}): Node[] => [
  {
    '@type': 'WebPage',
    '@id': `${args.url}#webpage`,
    url: args.url,
    name: args.name,
    description: args.description,
    inLanguage: 'fr-MA',
    isPartOf: { '@id': ids.website(args.siteUrl) },
    about: { '@id': ids.service(args.url) },
    breadcrumb: { '@id': `${args.url}#breadcrumb` },
  },
  {
    '@type': 'Service',
    '@id': ids.service(args.url),
    name: args.serviceName,
    serviceType: args.serviceName,
    url: args.url,
    provider: { '@id': ids.organization(args.siteUrl) },
  },
  {
    '@id': `${args.url}#breadcrumb`,
    ...breadcrumbList([
      { name: 'Accueil', url: args.homeUrl },
      { name: 'Expo', url: args.url },
    ]),
  },
]

/**
 * Page Contact V1 (25/12/2026) : ContactPage et BreadcrumbList, reliés aux `@id` Organization et
 * WebSite du layout, sans entité concurrente. Aucun contactPoint, téléphone, adresse ni LocalBusiness
 * (Technical SEO V1 : aucune donnée de contact non validée, aucune duplication d'entité).
 */
export const contactPage = (args: {
  url: string
  siteUrl: string
  homeUrl: string
  name: string
  description: string
}): Node[] => [
  {
    '@type': 'ContactPage',
    '@id': `${args.url}#webpage`,
    url: args.url,
    name: args.name,
    description: args.description,
    inLanguage: 'fr-MA',
    isPartOf: { '@id': ids.website(args.siteUrl) },
    about: { '@id': ids.organization(args.siteUrl) },
    breadcrumb: { '@id': `${args.url}#breadcrumb` },
  },
  {
    '@id': `${args.url}#breadcrumb`,
    ...breadcrumbList([
      { name: 'Accueil', url: args.homeUrl },
      { name: 'Contact', url: args.url },
    ]),
  },
]

export const graph = (...nodes: Node[]): Node => ({
  '@context': 'https://schema.org',
  '@graph': nodes,
})
