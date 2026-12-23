import type { CollectionConfig } from 'payload'

import { seoField } from '../fields/seo'
import { slugField } from '../fields/slug'
import { validateVisualSlots } from './campaignVisuals'
import { contentHooks, drafts, editorialAccess } from './shared'

/**
 * Collections commerciales (MOD-008) : Collection → Offre → Bundle prédéfini → produits existants.
 * Slug interne « campaigns » pour éviter la confusion avec les collections Payload ;
 * la route publique reste /collections. Aucun prix, remise ni configurateur de campagne.
 * Architecture hybride (décisions C3 A et C4 A du 23/12/2026) : structure, textes et SEO des landing
 * pages dans le code (src/lib/campaign-content/) ; offres, bundles, produits, dates, médias et
 * statuts de publication ici. Les champs « Contenu » et « Questions fréquentes » restent sans effet.
 * Visuels (décision du 23/12/2026) : médiathèque existante seulement ; visuel de chaque offre et
 * visuels des blocs éditoriaux par emplacement stable, placés et mis en page par le code.
 */
const hooks = contentHooks([])

export const Campaigns: CollectionConfig = {
  slug: 'campaigns',
  labels: { singular: 'Collection', plural: 'Collections' },
  admin: {
    group: 'Commercial',
    useAsTitle: 'title',
    defaultColumns: ['title', 'startDate', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'slug'],
    description:
      'Campagnes vendues par bundles prédéfinis. Segments et compositions à faire valider.',
  },
  defaultSort: 'title',
  access: editorialAccess,
  versions: drafts,
  hooks: { ...hooks, beforeValidate: [...(hooks?.beforeValidate ?? []), validateVisualSlots] },
  fields: [
    { name: 'title', label: 'Nom', type: 'text', required: true },
    slugField(),
    {
      type: 'row',
      fields: [
        {
          name: 'startDate',
          label: 'Début',
          type: 'date',
          admin: { date: { pickerAppearance: 'dayOnly' }, description: 'Dates réelles validées.' },
        },
        {
          name: 'endDate',
          label: 'Fin',
          type: 'date',
          admin: { date: { pickerAppearance: 'dayOnly' } },
          validate: (value: unknown, { siblingData }: { siblingData: { startDate?: string } }) =>
            !value ||
            !siblingData?.startDate ||
            new Date(value as string) >= new Date(siblingData.startDate)
              ? true
              : 'La fin doit suivre le début.',
        },
      ],
    },
    { name: 'heroImage', label: 'Visuel principal', type: 'upload', relationTo: 'media' },
    {
      name: 'visuals',
      label: 'Visuels de la landing',
      labels: { singular: 'Visuel', plural: 'Visuels' },
      type: 'array',
      admin: {
        description:
          'Facultatif. Visuels des blocs éditoriaux, chacun lié à un emplacement prévu par la landing codée (liste dans la fiche de la collection, docs/preparation-collections.md). Un emplacement non prévu n’est pas affiché. Texte alternatif et crédit dans la médiathèque.',
      },
      fields: [
        {
          name: 'slot',
          label: 'Emplacement',
          type: 'text',
          required: true,
          admin: {
            description:
              'Identifiant stable en minuscules et tirets (ex. : personnalisation), jamais tiré d’un titre.',
          },
        },
        { name: 'image', label: 'Visuel', type: 'upload', relationTo: 'media', required: true },
      ],
    },
    {
      name: 'content',
      label: 'Contenu',
      type: 'richText',
      admin: {
        description:
          'Non affiché sur le site : les textes des landing pages Collections sont définis dans le code (src/lib/campaign-content/, CDC T10). Champ conservé, sans effet.',
      },
    },
    {
      name: 'products',
      label: 'Produits mis en avant',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
    },
    {
      name: 'offers',
      label: 'Offres',
      labels: { singular: 'Offre', plural: 'Offres' },
      type: 'array',
      admin: { description: 'Une offre répond à un besoin ou un segment validé.' },
      fields: [
        { name: 'title', label: 'Nom de l’offre', type: 'text', required: true },
        { name: 'need', label: 'Besoin ou segment', type: 'textarea' },
        {
          name: 'image',
          label: 'Visuel de l’offre',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description:
              'Facultatif. Visuel de la carte de l’offre sur la landing : format 4:3 conseillé, au moins 1200 × 900 px. Texte alternatif et crédit dans la médiathèque.',
          },
        },
        {
          name: 'bundles',
          label: 'Bundles prédéfinis',
          labels: { singular: 'Bundle', plural: 'Bundles' },
          type: 'array',
          fields: [
            { name: 'title', label: 'Nom du bundle', type: 'text', required: true },
            { name: 'description', label: 'Description', type: 'textarea' },
            {
              name: 'items',
              label: 'Composition',
              labels: { singular: 'Produit', plural: 'Produits' },
              type: 'array',
              fields: [
                {
                  name: 'product',
                  label: 'Produit',
                  type: 'relationship',
                  relationTo: 'products',
                  required: true,
                },
                { name: 'note', label: 'Précision', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'faq',
      label: 'Questions fréquentes',
      labels: { singular: 'Question', plural: 'Questions' },
      type: 'array',
      admin: {
        initCollapsed: true,
        description:
          'Non affiché sur le site : la FAQ des landing pages Collections est définie dans le code (src/lib/campaign-content/, CDC T10). Champ conservé, sans effet.',
      },
      fields: [
        { name: 'question', label: 'Question', type: 'text', required: true },
        { name: 'answer', label: 'Réponse', type: 'textarea', required: true },
      ],
    },
    seoField(),
  ],
}
