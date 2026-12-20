import type { Metadata } from 'next'

import type { ConfigImage } from '../configurator/index.ts'
import { indexingEnabled } from '../launch.ts'
import { GOODIES_SLUG } from '../urls.ts'

export type RobotsInput = {
  /** Production lancée (src/lib/launch.ts). Avant : rien n'est indexable. */
  launched: boolean
  /** Exclusion éditoriale (champ admin `seo.noindex`). */
  noindex?: boolean | null
  /** Page sans contenu publié : catalogue ou famille vides, hub sans collection, accueil en shell. */
  empty?: boolean
  /** Variante non destinée à l'index : catalogue filtré ou recherché, page utilitaire. */
  variant?: boolean
}

export type Robots = { index: boolean; follow: boolean }

/**
 * Règle d'indexation (T14). Avant le lancement : `noindex, nofollow` partout. Ensuite : une page
 * exclue reste `follow`, crawlable, pour que le noindex soit lu et ses liens suivis.
 */
export const robotsFor = ({ launched, noindex, empty, variant }: RobotsInput): Robots => {
  if (!launched) return { index: false, follow: false }
  return { index: !(noindex || empty || variant), follow: true }
}

/**
 * Famille vide (T14) : aucun produit publié. Goodies, famille simple sans fiche produit par décision
 * (D2), est vide tant que son texte de présentation n'est pas publié.
 */
export const familyEmpty = (family: { slug: string; description?: string | null; hasProducts: boolean }): boolean =>
  family.slug === GOODIES_SLUG ? !family.description?.trim() : !family.hasProducts

/** Une page figure au sitemap si et seulement si elle serait indexable après le lancement. */
export const inSitemap = (input: Omit<RobotsInput, 'launched'>): boolean => robotsFor({ ...input, launched: true }).index

/**
 * Métadonnées d'une page, construites à partir de la même lecture publiée que le HTML (T14).
 * URL relatives résolues par metadataBase (layout) : canonical absolue.
 */
export const pageMetadata = (args: {
  title: string
  description?: string | null
  path: string
  image?: ConfigImage | null
  noindex?: boolean | null
  empty?: boolean
  variant?: boolean
}): Metadata => ({
  title: args.title,
  description: args.description || undefined,
  alternates: { canonical: args.path },
  openGraph: {
    type: 'website',
    locale: 'fr_MA',
    siteName: 'Printcom',
    title: args.title,
    description: args.description || undefined,
    url: args.path,
    images: args.image
      ? [{ url: args.image.url, width: args.image.width, height: args.image.height, alt: args.image.alt }]
      : undefined,
  },
  robots: robotsFor({ launched: indexingEnabled(), noindex: args.noindex, empty: args.empty, variant: args.variant }),
})
