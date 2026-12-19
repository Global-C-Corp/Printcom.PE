import type { CollectionConfig } from 'payload'

import { adminPublishOnly } from '../hooks/adminPublishOnly'
import { preventReferencedDelete, type Reference } from '../hooks/preventReferencedDelete'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { uniqueTerm } from '../hooks/uniqueTerm'
import { isAdmin, isStaff, publishedOrStaff } from '../lib/access'

/** Brouillons natifs Payload, sans autosave (une version par enregistrement). */
export const drafts: CollectionConfig['versions'] = { drafts: { autosave: false }, maxPerDoc: 20 }

/** Fiches éditoriales (familles, produits, collections) : l'équipe rédige, l'admin publie et supprime. */
export const editorialAccess: CollectionConfig['access'] = {
  read: publishedOrStaff,
  readVersions: isStaff,
  create: isStaff,
  update: isStaff,
  delete: isAdmin,
}

/** Référentiels (MOD-016 B) : gérés par l'administrateur, appliqués par l'équipe dans les fiches. */
export const referenceAccess: CollectionConfig['access'] = {
  read: publishedOrStaff,
  readVersions: isStaff,
  create: isAdmin,
  update: isAdmin,
  delete: isAdmin,
}

/** Hooks communs : doublons, publication réservée, invalidation ciblée, contrôle des références. */
export const contentHooks = (references: Reference[]): CollectionConfig['hooks'] => ({
  beforeValidate: [uniqueTerm],
  beforeChange: [adminPublishOnly],
  afterChange: [revalidateAfterChange],
  beforeDelete: [preventReferencedDelete(references)],
  afterDelete: [revalidateAfterDelete],
})

export const usedByProducts = (path: string): Reference[] => [
  { collection: 'products', path, label: 'produit(s)' },
]
