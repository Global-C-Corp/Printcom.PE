import type { CollectionConfig } from 'payload'

import { slugField } from '../fields/slug'
import { synonymsField } from '../fields/synonyms'
import { contentHooks, drafts, referenceAccess, usedByProducts } from './shared'

/** Finitions (Partie III §11). Données CMS, pas de page publique autonome. */
export const Finishes: CollectionConfig = {
  slug: 'finishes',
  labels: { singular: 'Finition', plural: 'Finitions' },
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
  hooks: contentHooks(usedByProducts('finishes')),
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
        { label: 'Pelliculage', value: 'pelliculage' },
        { label: 'Vernis', value: 'vernis' },
        { label: 'Ennoblissement', value: 'ennoblissement' },
        { label: 'Découpe', value: 'decoupe' },
        { label: 'Reliure', value: 'reliure' },
      ],
    },
    { name: 'description', label: 'Description', type: 'textarea' },
    { name: 'image', label: 'Image', type: 'upload', relationTo: 'media' },
    synonymsField(),
    {
      name: 'products',
      label: 'Utilisée par',
      type: 'join',
      collection: 'products',
      on: 'finishes',
      admin: { defaultColumns: ['title', '_status'] },
    },
  ],
}
