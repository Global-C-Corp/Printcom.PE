import type { CollectionConfig } from 'payload'

import { adminPublishOnly } from '../hooks/adminPublishOnly'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { LEGAL_PAGES } from '../lib/legal'
import { drafts, editorialAccess } from './shared'

/**
 * Pages légales (CDC T16) : une fiche par page de la liste fermée. Textes fournis et validés par le
 * juriste ; aucun texte légal fictif publié. Brouillon jusqu'à publication par l'admin (décision D3).
 * Non publiée : la page affiche « en préparation », reste hors index et hors pied de page.
 */
export const LegalPages: CollectionConfig = {
  slug: 'legal-pages',
  labels: { singular: 'Page légale', plural: 'Pages légales' },
  admin: {
    group: 'Pages',
    useAsTitle: 'title',
    defaultColumns: ['title', 'page', '_status', 'updatedAt'],
    description:
      'Mentions légales, confidentialité, cookies, conditions commerciales. Textes fournis et validés par le juriste avant publication.',
  },
  defaultSort: 'page',
  access: editorialAccess,
  versions: drafts,
  hooks: {
    beforeChange: [adminPublishOnly],
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  fields: [
    {
      name: 'page',
      label: 'Page du site',
      type: 'select',
      required: true,
      unique: true,
      options: LEGAL_PAGES.map(({ value, label }) => ({ value, label })),
      admin: {
        description:
          'Une seule fiche par page. Adresses : /mentions-legales, /confidentialite, /cookies, /conditions-commerciales.',
      },
    },
    { name: 'title', label: 'Titre affiché', type: 'text', required: true },
    { name: 'content', label: 'Texte', type: 'richText', required: true },
    {
      name: 'notice',
      label: 'Mention sous le formulaire de devis',
      type: 'textarea',
      maxLength: 600,
      admin: {
        condition: (data) => data?.page === 'confidentialite',
        description:
          'Texte court validé par le juriste, affiché sous le formulaire de devis et suivi d’un lien vers cette page.',
      },
    },
  ],
}
