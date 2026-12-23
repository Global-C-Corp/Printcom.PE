import type { CollectionConfig } from 'payload'

import { slugField } from '../fields/slug'
import { synonymsField } from '../fields/synonyms'
import { variantsField } from '../fields/variants'
import { contentHooks, drafts, referenceAccess, usedByProducts } from './shared'

/** Technologies d'impression (Partie III §11). Données CMS, pas de page publique autonome. */
export const Technologies: CollectionConfig = {
  slug: 'technologies',
  labels: { singular: 'Technologie', plural: 'Technologies' },
  admin: {
    group: 'Référentiels',
    useAsTitle: 'title',
    defaultColumns: ['title', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'slug'],
    description: 'Référentiel géré par l’administrateur, appliqué dans les fiches produits.',
  },
  defaultSort: 'title',
  access: referenceAccess,
  versions: drafts,
  hooks: contentHooks(usedByProducts('technologies')),
  fields: [
    { name: 'title', label: 'Nom', type: 'text', required: true },
    slugField(),
    { name: 'description', label: 'Description', type: 'textarea' },
    synonymsField(),
    variantsField(),
    {
      name: 'products',
      label: 'Utilisée par',
      type: 'join',
      collection: 'products',
      on: 'technologies',
      admin: { defaultColumns: ['title', '_status'] },
    },
  ],
}
