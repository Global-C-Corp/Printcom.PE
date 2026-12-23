import { ValidationError, type CollectionBeforeValidateHook } from 'payload'

import { checkVisualSlots } from '../lib/campaign/slots'

/** Contrôle serveur des emplacements de visuels (format stable, aucun doublon), brouillons compris. */
export const validateVisualSlots: CollectionBeforeValidateHook = ({ data, originalDoc, req }) => {
  const rows: { slot?: unknown }[] = data?.visuals ?? originalDoc?.visuals ?? []
  const errors = checkVisualSlots(rows)
  if (errors.length > 0) {
    throw new ValidationError({
      collection: 'campaigns',
      errors: errors.map((error) => ({
        path: `visuals.${error.index}.slot`,
        message: error.message,
      })),
      req,
    })
  }
  return data
}
