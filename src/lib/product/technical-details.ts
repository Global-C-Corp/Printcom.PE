import { normalizeLabel } from '../slugify.ts'
import { TECHNICAL_CONDITIONS } from '../taxonomy.ts'

/** Référentiels techniques qu'une précision peut viser (supports, finitions, technologies). */
export const TECHNICAL_RELATIONS = ['materials', 'finishes', 'technologies'] as const
export type TechnicalRelation = (typeof TECHNICAL_RELATIONS)[number]

/** Précision technique d'une fiche, telle que saisie : terme, variante facultative, conditions. */
export type TechnicalDetailInput = {
  relationTo?: string | null
  id?: number | string | null
  variant?: string | null
  conditions?: readonly string[] | null
}

export type TechnicalDetailError = { index: number; field: 'term' | 'variant'; message: string }

const CONDITION_VALUES = new Set<string>(TECHNICAL_CONDITIONS.map((condition) => condition.value))

/**
 * Contrôle serveur des précisions techniques (référentiel technique V2) : le terme fait partie des
 * relations validées de la fiche, la variante est déclarée sur le terme, chaque condition appartient
 * à la liste fermée, une précision n'est pas saisie deux fois et apporte une variante ou une
 * condition. Aucune compatibilité n'est déduite : une précision ne crée jamais de relation.
 */
export const checkTechnicalDetails = (
  rows: readonly TechnicalDetailInput[],
  linked: Record<TechnicalRelation, ReadonlySet<string>>,
  variantsOf: (relationTo: TechnicalRelation, id: string) => readonly string[],
): TechnicalDetailError[] => {
  const errors: TechnicalDetailError[] = []
  const seen = new Set<string>()
  rows.forEach((row, index) => {
    const relationTo = row.relationTo as TechnicalRelation
    const id = row.id === null || row.id === undefined ? '' : String(row.id)
    if (!TECHNICAL_RELATIONS.includes(relationTo) || !id || !linked[relationTo].has(id)) {
      errors.push({
        index,
        field: 'term',
        message:
          'Le terme doit faire partie des supports, finitions ou technologies validés de ce produit.',
      })
      return
    }
    const variant = row.variant?.trim() ?? ''
    const conditions = row.conditions ?? []
    if (conditions.some((condition) => !CONDITION_VALUES.has(condition))) {
      errors.push({ index, field: 'term', message: 'Condition hors de la liste fermée.' })
    }
    if (!variant && conditions.length === 0) {
      errors.push({ index, field: 'variant', message: 'Préciser une variante ou une condition.' })
    }
    if (variant) {
      const declared = variantsOf(relationTo, id).map(normalizeLabel)
      if (!declared.includes(normalizeLabel(variant))) {
        errors.push({
          index,
          field: 'variant',
          message: 'Variante non déclarée sur ce terme (référentiel).',
        })
      }
    }
    const key = `${relationTo}:${id}:${normalizeLabel(variant)}`
    if (seen.has(key)) {
      errors.push({ index, field: 'variant', message: 'Précision déjà saisie pour ce terme.' })
    }
    seen.add(key)
  })
  return errors
}
