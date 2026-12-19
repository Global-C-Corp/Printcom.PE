import type { CollectionConfig } from 'payload'

import { slugField } from '../fields/slug'
import { synonymsField } from '../fields/synonyms'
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
      options: [
        { label: 'Papier', value: 'papier' },
        { label: 'Carton', value: 'carton' },
        { label: 'Supports souples', value: 'supports_souples' },
        { label: 'Supports rigides', value: 'supports_rigides' },
      ],
    },
    { name: 'description', label: 'Description', type: 'textarea' },
    { name: 'image', label: 'Image', type: 'upload', relationTo: 'media' },
    synonymsField(),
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
