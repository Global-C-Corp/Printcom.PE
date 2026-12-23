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
      label: 'Mention d’attribution (publique)',
      type: 'text',
      admin: {
        description:
          'Affichée sous le visuel sur le site quand elle est renseignée. Uniquement le texte exigé par la licence, affiché après « Crédit : » (ex. : Nom de l’auteur, CC BY 4.0). Laisser vide si aucune attribution n’est exigée. Jamais d’information interne : la placer dans « Droits et licence (interne) ».',
      },
    },
    {
      name: 'rightsNote',
      label: 'Droits et licence (interne)',
      type: 'textarea',
      // Lecture réservée à l'équipe, contrôlée côté serveur : absent des réponses publiques (API,
      // relations peuplées) ; le site ne le sélectionne jamais.
      access: { read: isStaff, create: isStaff, update: isStaff },
      admin: {
        description:
          'Jamais affiché sur le site. Source, licence, durée, territoire, justificatif, référence d’achat.',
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
