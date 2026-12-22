import { affichageEtGrandFormat } from './affichage-et-grand-format.ts'
import { editionEtDocuments } from './edition-et-documents.ts'
import { etiquettesEtStickers } from './etiquettes-et-stickers.ts'
import { goodies } from './goodies.ts'
import { packaging } from './packaging.ts'
import { papeterieDEntreprise } from './papeterie-d-entreprise.ts'
import { plvEtSupportsDeVente } from './plv-et-supports-de-vente.ts'
import { signaletique } from './signaletique.ts'
import { supportsMarketing } from './supports-marketing.ts'
import type { CategoryContent, Inline } from './types.ts'

export { BRAND_VALUE } from './brand.ts'
export type { CategoryContent, FaqItem, Inline, Paragraph } from './types.ts'

/**
 * Contenus V5 des neuf familles de la Partie III (MOD-002.A.R1), dans l'ordre de la taxonomie.
 * Une famille ajoutée dans l'admin sans contenu ici reste affichée, mais n'est pas indexable.
 */
export const CATEGORY_CONTENTS: readonly CategoryContent[] = [
  papeterieDEntreprise,
  supportsMarketing,
  editionEtDocuments,
  packaging,
  etiquettesEtStickers,
  plvEtSupportsDeVente,
  affichageEtGrandFormat,
  signaletique,
  goodies,
]

const BY_SLUG = new Map(CATEGORY_CONTENTS.map((content) => [content.slug, content]))

export const getCategoryContent = (slug: string): CategoryContent | null => BY_SLUG.get(slug) ?? null

export const hasCategoryContent = (slug: string): boolean => BY_SLUG.has(slug)

/** Texte brut d'un segment (sans lien). */
export const inlineText = (segment: Inline): string => (typeof segment === 'string' ? segment : segment.text)
