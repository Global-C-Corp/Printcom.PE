import type { CollectionConfig } from 'payload'

import { preventReferencedDelete, type Reference } from '../hooks/preventReferencedDelete'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { anyone, isStaff } from '../lib/access'

/** Champs image des fiches : une image référencée ne peut pas être supprimée. */
const usages: Reference[] = [
  { collection: 'categories', path: 'image', label: 'famille(s)' },
  { collection: 'categories', path: 'seo.image', label: 'famille(s) (partage)' },
  { collection: 'products', path: 'images', label: 'produit(s)' },
  { collection: 'products', path: 'seo.image', label: 'produit(s) (partage)' },
  { collection: 'products', path: 'configurationSteps.image', label: 'étape(s) de configurateur' },
  {
    collection: 'products',
    path: 'configurationSteps.options.image',
    label: 'choix de configurateur',
  },
  { collection: 'materials', path: 'image', label: 'support(s)' },
  { collection: 'finishes', path: 'image', label: 'finition(s)' },
  { collection: 'campaigns', path: 'heroImage', label: 'collection(s)' },
  { collection: 'campaigns', path: 'seo.image', label: 'collection(s) (partage)' },
  { collection: 'campaigns', path: 'visuals.image', label: 'collection(s) (visuel de bloc)' },
  { collection: 'campaigns', path: 'offers.image', label: 'collection(s) (visuel d’offre)' },
]

/**
 * Médias éditoriaux publics (images du site). Stockés sur Vercel Blob en ligne,
 * sur disque local (dossier /media, ignoré par Git) en développement.
 * Les fichiers clients privés n'utiliseront jamais cette collection.
 * Un fichier est référencé par les fiches, jamais dupliqué (MOD-016 A/B).
 */
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Média', plural: 'Médias' },
  admin: {
    group: 'Contenu',
    defaultColumns: ['filename', 'alt', 'illustrative', 'updatedAt'],
  },
  access: {
    read: anyone,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  hooks: {
    afterChange: [revalidateAfterChange],
    beforeDelete: [preventReferencedDelete(usages)],
    afterDelete: [revalidateAfterDelete],
  },
  upload: {
    // SVG exclu (risque de script embarqué).
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
  },
  fields: [
    {
      name: 'alt',
      label: 'Texte alternatif',
      type: 'text',
      required: true,
      admin: {
        description: "Décrit l'image pour les personnes malvoyantes et les moteurs de recherche.",
      },
    },
    {
      name: 'credit',
      label: 'Crédit et droits',
      type: 'text',
      admin: {
        description:
          'Auteur, source ou licence, si applicable. Affiché publiquement avec le visuel sur les landing pages Collections : y inscrire la mention d’attribution exigée par la licence, jamais une information interne (prix, facture, contact).',
      },
    },
    {
      name: 'illustrative',
      label: 'Visuel illustratif',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'À cocher si l’image illustre sans montrer une réalisation Printcom réelle.',
      },
    },
  ],
}
