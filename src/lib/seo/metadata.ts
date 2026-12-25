import type { Metadata } from 'next'

import type { ConfigImage } from '../configurator/index.ts'
import { indexingEnabled } from '../launch.ts'

export type RobotsInput = {
  /** Production lancée (src/lib/launch.ts). Avant : rien n'est indexable. */
  launched: boolean
  /** Exclusion éditoriale (champ admin `seo.noindex`). */
  noindex?: boolean | null
  /** Page sans contenu publié : catalogue ou famille vides, hub sans collection. */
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
 * Famille non éligible à l'index (T14, MOD-002.A.R1) : aucun produit publié, ou aucun contenu
 * éditorial V5 validé dans le code. Règle unique des neuf familles, sans exception.
 */
export const familyEmpty = (family: { hasProducts: boolean; editorial: boolean }): boolean =>
  !family.hasProducts || !family.editorial

/** Une page figure au sitemap si et seulement si elle serait indexable après le lancement. */
export const inSitemap = (input: Omit<RobotsInput, 'launched'>): boolean => robotsFor({ ...input, launched: true }).index

/**
 * Métadonnées d'une page, construites à partir de la même lecture publiée que le HTML (T14).
 * URL relatives résolues par metadataBase (layout) : canonical absolue.
 */
export const pageMetadata = (args: {
  title: string
  /** Title complet, affiché tel quel, sans le suffixe « | Printcom » du layout (familles V5). */
  absoluteTitle?: boolean
  description?: string | null
  /** Title et description Open Graph propres, quand le référentiel de la page les distingue (Expo). */
  ogTitle?: string
  ogDescription?: string
  path: string
  image?: ConfigImage | null
  noindex?: boolean | null
  empty?: boolean
  variant?: boolean
}): Metadata => ({
  title: args.absoluteTitle ? { absolute: args.title } : args.title,
  description: args.description || undefined,
  alternates: { canonical: args.path },
  openGraph: {
    type: 'website',
    locale: 'fr_MA',
    siteName: 'Printcom',
    title: args.ogTitle ?? args.title,
    description: args.ogDescription ?? (args.description || undefined),
    url: args.path,
    images: args.image
      ? [{ url: args.image.url, width: args.image.width, height: args.image.height, alt: args.image.alt }]
      : undefined,
  },
  robots: robotsFor({ launched: indexingEnabled(), noindex: args.noindex, empty: args.empty, variant: args.variant }),
})
