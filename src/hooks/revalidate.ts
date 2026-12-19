import { revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, PayloadRequest } from 'payload'

import { collectionTag, documentTag } from '../lib/cache-tags'

type ContentDoc = { slug?: string | null }

const purge = (req: PayloadRequest, tags: string[]): void => {
  for (const tag of new Set(tags)) {
    try {
      // expire: 0 → le visiteur suivant reçoit la version à jour, jamais un contenu dépublié.
      revalidateTag(tag, { expire: 0 })
    } catch {
      req.payload.logger.warn(`Invalidation du cache ignorée hors requête Next (tag « ${tag} »).`)
    }
  }
}

const tagsFor = (collection: string, ...docs: (ContentDoc | null | undefined)[]): string[] => [
  collectionTag(collection),
  ...docs.flatMap((doc) => (doc?.slug ? [documentTag(collection, doc.slug)] : [])),
]

/**
 * Invalidation ciblée après tout enregistrement : publication, modification, dépublication,
 * brouillon. Invalider aussi sur un brouillon est volontaire : après un brouillon, Payload transmet
 * ce brouillon comme « version précédente » et une dépublication ultérieure ne serait plus détectée.
 * Sans risque : les pages ne relisent que le contenu publié. Ancien et nouveau slug sont invalidés.
 * Une page qui liste une collection pose le tag de collection : modifier un produit actualise donc
 * aussi sa famille, le catalogue et la navigation.
 */
export const revalidateAfterChange: CollectionAfterChangeHook = ({
  collection,
  context,
  doc,
  previousDoc,
  req,
}) => {
  if (!context.skipRevalidate) purge(req, tagsFor(collection.slug, doc, previousDoc))
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({
  collection,
  context,
  doc,
  req,
}) => {
  if (!context.skipRevalidate) purge(req, tagsFor(collection.slug, doc))
  return doc
}
