import { SLUG_PATTERN } from '../slugify.ts'

/**
 * Emplacements des visuels d'une landing Collection (champ « Visuels de la landing » de Payload) :
 * identifiants stables, en minuscules, chiffres et tirets, choisis par la landing codée dans Git,
 * jamais dérivés d'un titre éditorial. Un emplacement n'apparaît qu'une fois par collection.
 */
export type SlotError = { index: number; message: string }

export const checkVisualSlots = (rows: readonly { slot?: unknown }[]): SlotError[] => {
  const seen = new Set<string>()
  const errors: SlotError[] = []
  rows.forEach((row, index) => {
    const slot = typeof row.slot === 'string' ? row.slot.trim() : ''
    if (!SLUG_PATTERN.test(slot)) {
      errors.push({
        index,
        message: 'Emplacement : minuscules, chiffres et tirets (ex. : personnalisation).',
      })
    } else if (seen.has(slot)) {
      errors.push({ index, message: `Emplacement « ${slot} » déjà utilisé dans cette collection.` })
    }
    seen.add(slot)
  })
  return errors
}
