import type { CollectionConfig } from 'payload'

import { slugField } from '../fields/slug'
import { contentHooks, drafts, referenceAccess, usedByProducts } from './shared'

/**
 * Tags contrôlés (Partie III §11). Ne remplacent ni les familles, ni les supports, ni les finitions.
 * Création réservée à l'administrateur : aucune création libre depuis les fiches.
 * Statut fichier, quantité et délai décrivent une demande (devis, Phase 3), jamais une promesse.
 */
export const Tags: CollectionConfig = {
  slug: 'tags',
  labels: { singular: 'Tag contrôlé', plural: 'Tags contrôlés' },
  admin: {
    group: 'Référentiels',
    useAsTitle: 'title',
    defaultColumns: ['title', 'group', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'slug'],
    description: 'Intentions transversales. Seuils de quantité : à confirmer.',
  },
  defaultSort: 'title',
  access: referenceAccess,
  versions: drafts,
  hooks: contentHooks(usedByProducts('tags')),
  fields: [
    { name: 'title', label: 'Libellé', type: 'text', required: true },
    slugField(),
    {
      name: 'group',
      label: 'Type',
      type: 'select',
      required: true,
      index: true,
      admin: { position: 'sidebar' },
      options: [
        { label: 'Objectif', value: 'objectif' },
        { label: 'Contexte', value: 'contexte' },
        { label: 'Statut fichier', value: 'statut_fichier' },
        { label: 'Quantité', value: 'quantite' },
        { label: 'Délai', value: 'delai' },
      ],
    },
    { name: 'description', label: 'Description', type: 'textarea' },
    {
      name: 'products',
      label: 'Utilisé par',
      type: 'join',
      collection: 'products',
      on: 'tags',
      admin: { defaultColumns: ['title', '_status'] },
    },
  ],
}
