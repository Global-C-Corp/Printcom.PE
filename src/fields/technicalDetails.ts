import { ValidationError, type ArrayField, type CollectionBeforeValidateHook } from 'payload'

import {
  checkTechnicalDetails,
  TECHNICAL_RELATIONS,
  type TechnicalRelation,
} from '../lib/product/technical-details'
import { TECHNICAL_CONDITIONS } from '../lib/taxonomy'

/**
 * Précisions techniques d'un produit (référentiel technique V2, validé le 23/12/2026) : une ligne
 * par terme ou variante qui demande une précision. Les relations (supports, finitions,
 * technologies) restent la référence ; une précision les qualifie sans les remplacer. Affichées
 * dans la grille technique de la fiche : « Terme — variantes (conditions) ».
 */
export const technicalDetailsField = (): ArrayField => ({
  name: 'technicalDetails',
  label: 'Précisions techniques',
  labels: { singular: 'Précision', plural: 'Précisions' },
  type: 'array',
  admin: {
    initCollapsed: true,
    description:
      'Variante citée pour ce produit et conditions du fichier validé (« selon modèle »…). Le terme doit déjà figurer dans les supports, finitions ou technologies ; une condition n’est jamais retirée.',
  },
  fields: [
    {
      name: 'term',
      label: 'Terme',
      type: 'relationship',
      relationTo: [...TECHNICAL_RELATIONS],
      required: true,
    },
    {
      name: 'variant',
      label: 'Variante',
      type: 'text',
      admin: { description: 'Facultative : une variante déclarée sur le terme.' },
    },
    {
      name: 'conditions',
      label: 'Conditions',
      type: 'select',
      hasMany: true,
      options: TECHNICAL_CONDITIONS.map(({ label, value }) => ({ label, value })),
    },
  ],
})

type Relation = number | string | { id: number | string } | null | undefined
type DetailRow = {
  term?: { relationTo?: string; value?: Relation } | null
  variant?: string | null
  conditions?: string[] | null
}

const idOf = (value: Relation): string =>
  typeof value === 'object' && value
    ? String(value.id)
    : value === null || value === undefined
      ? ''
      : String(value)

/** Contrôle serveur des précisions, brouillons compris (mise à jour partielle prise en compte). */
export const validateTechnicalDetails: CollectionBeforeValidateHook = async ({
  data,
  originalDoc,
  req,
}) => {
  const rows: DetailRow[] = data?.technicalDetails ?? originalDoc?.technicalDetails ?? []
  if (rows.length === 0) return data
  const linked = Object.fromEntries(
    TECHNICAL_RELATIONS.map((relation) => {
      const values: Relation[] = data?.[relation] ?? originalDoc?.[relation] ?? []
      return [relation, new Set(values.map(idOf).filter(Boolean))]
    }),
  ) as Record<TechnicalRelation, Set<string>>

  // Variantes déclarées des termes cités : une requête par référentiel.
  const variants = new Map<string, string[]>()
  for (const relation of TECHNICAL_RELATIONS) {
    const ids = rows
      .filter((row) => row.term?.relationTo === relation && row.variant?.trim())
      .map((row) => idOf(row.term?.value))
    if (ids.length === 0) continue
    const found = await req.payload.find({
      collection: relation,
      where: { id: { in: ids } },
      draft: true,
      depth: 0,
      pagination: false,
      overrideAccess: true,
      req,
      select: { variants: true },
    })
    for (const doc of found.docs as {
      id: number | string
      variants?: { value?: string | null }[] | null
    }[]) {
      variants.set(
        `${relation}:${doc.id}`,
        (doc.variants ?? []).map((variant) => variant.value ?? '').filter(Boolean),
      )
    }
  }

  const errors = checkTechnicalDetails(
    rows.map((row) => ({
      relationTo: row.term?.relationTo,
      id: idOf(row.term?.value),
      variant: row.variant,
      conditions: row.conditions,
    })),
    linked,
    (relation, id) => variants.get(`${relation}:${id}`) ?? [],
  )
  if (errors.length > 0) {
    throw new ValidationError({
      collection: 'products',
      errors: errors.map((error) => ({
        path: `technicalDetails.${error.index}.${error.field}`,
        message: error.message,
      })),
      req,
    })
  }
  return data
}
