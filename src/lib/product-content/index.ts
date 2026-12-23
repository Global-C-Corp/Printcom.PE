import { affichageEtGrandFormat } from './affichage-et-grand-format.ts'
import { editionEtDocuments } from './edition-et-documents.ts'
import { etiquettesEtStickers } from './etiquettes-et-stickers.ts'
import { goodies } from './goodies.ts'
import { packaging } from './packaging.ts'
import { papeterieDEntreprise } from './papeterie-d-entreprise.ts'
import { plvEtSupportsDeVente } from './plv-et-supports-de-vente.ts'
import { signaletique } from './signaletique.ts'
import { supportsMarketing } from './supports-marketing.ts'
import type { ProductContent } from './types.ts'

export type { ProductContent } from './types.ts'
export { COMMERCIAL_OFFER } from './offer.ts'

/**
 * Contenus éditoriaux des 92 produits de la Partie III, par famille, dans l'ordre de la taxonomie
 * (MOD-002.A.R2). Un produit publié dans l'admin sans contenu ici reste affiché avec ses données
 * Payload, mais n'est pas indexable (même règle que les familles).
 */
export const PRODUCT_CONTENTS: readonly ProductContent[] = [
  ...papeterieDEntreprise,
  ...supportsMarketing,
  ...editionEtDocuments,
  ...packaging,
  ...etiquettesEtStickers,
  ...plvEtSupportsDeVente,
  ...affichageEtGrandFormat,
  ...signaletique,
  ...goodies,
]

const BY_SLUG = new Map(PRODUCT_CONTENTS.map((content) => [content.slug, content]))

export const getProductContent = (slug: string): ProductContent | null => BY_SLUG.get(slug) ?? null

export const hasProductContent = (slug: string): boolean => BY_SLUG.has(slug)
