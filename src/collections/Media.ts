import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '../lib/access'

/**
 * Médias éditoriaux publics (images du site). Stockés sur Vercel Blob en ligne,
 * sur disque local (dossier /media, ignoré par Git) en développement.
 * Les fichiers clients privés n'utiliseront jamais cette collection.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Média', plural: 'Médias' },
  admin: {
    group: 'Contenu',
  },
  access: {
    read: anyone,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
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
  ],
}
