import type { CollectionConfig } from 'payload'

import { seoField } from '../fields/seo'
import { slugField } from '../fields/slug'
import { synonymsField } from '../fields/synonyms'
import { contentHooks, drafts, editorialAccess, usedByProducts } from './shared'

/** Familles de produits (Partie III) : catégorie de premier niveau, sans sous-arbre. */
export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Famille', plural: 'Familles' },
  admin: {
    group: 'Catalogue',
    useAsTitle: 'title',
    defaultColumns: ['title', 'order', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'slug'],
    description: 'Les familles du catalogue. Goodies est une famille sans produit détaillé.',
  },
  defaultSort: 'order',
  access: editorialAccess,
  versions: drafts,
  hooks: contentHooks(usedByProducts('category')),
  fields: [
    { name: 'title', label: 'Nom', type: 'text', required: true },
    slugField(),
    {
      name: 'order',
      label: 'Ordre',
      type: 'number',
      admin: { position: 'sidebar', description: 'Ordre d’affichage (petit nombre = en premier).' },
    },
    { name: 'description', label: 'Description', type: 'textarea' },
    { name: 'image', label: 'Image', type: 'upload', relationTo: 'media' },
    synonymsField(),
    seoField(),
    {
      name: 'products',
      label: 'Produits de la famille',
      type: 'join',
      collection: 'products',
      on: 'category',
      admin: { defaultColumns: ['title', '_status'] },
    },
  ],
}
