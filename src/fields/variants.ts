import type { ArrayField } from 'payload'

/**
 * Variantes du terme (référentiel technique V2, 23/12/2026) : précisions d'un terme (type de
 * vinyle, fibre textile, montage…), jamais un terme, un filtre ni une page. Une fiche produit ne
 * peut citer qu'une variante déclarée ici (précisions techniques du produit), affichée seulement
 * sur cette fiche.
 */
export const variantsField = (): ArrayField => ({
  name: 'variants',
  label: 'Variantes',
  labels: { singular: 'Variante', plural: 'Variantes' },
  type: 'array',
  admin: {
    description:
      'Précisions de ce terme que les fiches produits peuvent citer. Ne crée ni terme, ni filtre, ni page.',
    initCollapsed: true,
  },
  fields: [{ name: 'value', label: 'Variante', type: 'text', required: true }],
})
