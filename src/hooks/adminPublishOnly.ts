import { APIError, type CollectionBeforeChangeHook } from 'payload'

import { canPublish } from '../lib/access'

/**
 * Décision propriétaire D3 : seul un administrateur publie.
 * Les éditeurs enregistrent des brouillons ; toute publication (fiche, action groupée, REST)
 * de leur part est refusée côté serveur. Les opérations système sans utilisateur
 * (migrations) ne sont pas concernées et créent des brouillons.
 */
export const adminPublishOnly: CollectionBeforeChangeHook = ({ data, req }) => {
  if (data?._status === 'published' && req.user && !canPublish(req.user)) {
    throw new APIError('Seul un administrateur peut publier.', 403, undefined, true)
  }
  return data
}
