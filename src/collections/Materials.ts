import type { CollectionConfig } from 'payload'

import { slugField } from '../fields/slug'
import { synonymsField } from '../fields/synonyms'
import { variantsField } from '../fields/variants'
import { MATERIAL_GROUPS } from '../lib/taxonomy'
import { contentHooks, drafts, referenceAccess, usedByProducts } from './shared'

/** Supports et matériaux (Partie III §11). Données CMS, pas de page publique autonome. */
export const Materials: CollectionConfig = {
  slug: 'materials',
  labels: { singular: 'Support ou matériau', plural: 'Supports et matériaux' },
  admin: {
    group: 'Référentiels',
    useAsTitle: 'title',
    defaultColumns: ['title', 'group', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'slug'],
    description: 'Référentiel géré par l’administrateur, appliqué dans les fiches produits.',
  },
  defaultSort: 'title',
  access: referenceAccess,
  versions: drafts,
  hooks: contentHooks(usedByProducts('materials')),
  fields: [
    { name: 'title', label: 'Nom', type: 'text', required: true },
    slugField(),
    {
      name: 'group',
      label: 'Groupe',
      type: 'select',
      required: true,
      index: true,
      admin: { position: 'sidebar' },
      options: MATERIAL_GROUPS.map(({ label, value }) => ({ label, value })),
    },
    { name: 'description', label: 'Description', type: 'textarea' },
    { name: 'image', label: 'Image', type: 'upload', relationTo: 'media' },
    synonymsField(),
    variantsField(),
    {
      name: 'products',
      label: 'Utilisé par',
      type: 'join',
      collection: 'products',
      on: 'materials',
      admin: { defaultColumns: ['title', '_status'] },
    },
  ],
}
