import type { GroupField } from 'payload'

import { isAdmin } from '../lib/access'

/**
 * Métadonnées SEO éditoriales (T14 : Payload possède titres, descriptions et images OG).
 * Canonical, robots, sitemap et JSON-LD restent calculés par le code, jamais saisis.
 */
export const seoField = (
  description = 'Vide : des valeurs par défaut sont calculées depuis la fiche.',
): GroupField => ({
  name: 'seo',
  label: 'Référencement',
  type: 'group',
  admin: { description },
  fields: [
    {
      name: 'title',
      label: 'Titre SEO',
      type: 'text',
      maxLength: 70,
      admin: { description: 'Environ 60 caractères. Unique et descriptif.' },
    },
    {
      name: 'description',
      label: 'Description SEO',
      type: 'textarea',
      maxLength: 200,
      admin: { description: 'Environ 155 caractères. Résume l’utilité de la page.' },
    },
    {
      name: 'image',
      label: 'Image de partage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'noindex',
      label: 'Exclure des moteurs de recherche',
      type: 'checkbox',
      defaultValue: false,
      access: { create: isAdmin, update: isAdmin },
      admin: { description: 'Réservé à l’administrateur.' },
    },
  ],
})
