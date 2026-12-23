import { ValidationError, type CollectionBeforeValidateHook, type CollectionConfig } from 'payload'

import { configurationField, validateConfiguration } from '../fields/configuration'
import { buildSearchText } from '../lib/search'
import { seoField } from '../fields/seo'
import { slugField } from '../fields/slug'
import { synonymsField } from '../fields/synonyms'
import { technicalDetailsField, validateTechnicalDetails } from '../fields/technicalDetails'
import { contentHooks, drafts, editorialAccess } from './shared'

type RelationValue = number | string | { id: number | string } | null | undefined

const relationId = (value: RelationValue) => (typeof value === 'object' && value ? value.id : value)

/** Un produit ne peut pas être associé à lui-même (vérifié aussi pour les brouillons). */
const preventSelfRelation: CollectionBeforeValidateHook = ({ data, originalDoc, req }) => {
  const ownId = originalDoc?.id
  const related: RelationValue[] = data?.relatedProducts ?? []
  if (ownId !== undefined && related.some((value) => relationId(value) === ownId)) {
    throw new ValidationError({
      collection: 'products',
      errors: [
        { path: 'relatedProducts', message: 'Un produit ne peut pas être associé à lui-même.' },
      ],
      req,
    })
  }
  return data
}

const hooks = contentHooks([
  { collection: 'products', path: 'relatedProducts', label: 'produit(s) associé(s)' },
  { collection: 'campaigns', path: 'products', label: 'collection(s)' },
  {
    collection: 'campaigns',
    path: 'offers.bundles.items.product',
    label: 'bundle(s) de collection',
  },
])

/**
 * Produits du catalogue (Partie III). Les relations techniques (supports, finitions, technologies)
 * ne contiennent que des compatibilités validées produit par produit (référentiel technique V2,
 * docs/proposition-taxonomie-technique-v2.md) : aucune compatibilité déduite. Les précisions
 * techniques (variantes, conditions) qualifient ces relations sans en créer.
 * Fiche produit V5.1 (CDC MOD-002.A.R2), architecture hybride du 23/12/2026 : Payload fournit
 * l'identité, la famille, les caractéristiques validées (section 3), les produits associés
 * (section 5), les images et l'image de partage. Les textes éditoriaux (introduction, description et
 * applications, FAQ, title et meta description) sont définis dans src/lib/product-content/ : les
 * champs Payload correspondants sont conservés, sans effet sur le site.
 */
export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Produit', plural: 'Produits' },
  admin: {
    group: 'Catalogue',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'slug'],
    description: 'Fiches produits. Aucun prix, délai ni capacité non validés.',
  },
  defaultSort: 'order',
  access: editorialAccess,
  versions: drafts,
  hooks: {
    ...hooks,
    beforeValidate: [
      ...(hooks?.beforeValidate ?? []),
      preventSelfRelation,
      validateConfiguration,
      validateTechnicalDetails,
    ],
  },
  fields: [
    { name: 'title', label: 'Nom', type: 'text', required: true },
    // « goodies » : /produits/goodies redirige vers la famille /catalogue/goodies ; jamais un produit.
    slugField({ reserved: ['goodies'] }),
    {
      name: 'order',
      label: 'Ordre',
      type: 'number',
      admin: { position: 'sidebar', description: 'Ordre d’affichage (petit nombre = en premier).' },
    },
    {
      name: 'category',
      label: 'Famille',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      index: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'intro',
      label: 'Introduction',
      type: 'textarea',
      admin: {
        description:
          'Non affiché sur le site : l’introduction des fiches produits est définie dans le code (src/lib/product-content/, CDC MOD-002.A.R2). Champ conservé, sans effet.',
      },
    },
    {
      name: 'images',
      label: 'Images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'content',
      label: 'Description et applications',
      type: 'richText',
      admin: {
        description:
          'Non affiché sur le site : la description et les applications des fiches produits sont définies dans le code (src/lib/product-content/, CDC MOD-002.A.R2). Champ conservé, sans effet.',
      },
    },
    {
      type: 'collapsible',
      label: 'Caractéristiques validées',
      admin: {
        description: 'Ne renseigner que des combinaisons confirmées pour ce produit.',
      },
      fields: [
        {
          name: 'materials',
          label: 'Supports et matériaux',
          type: 'relationship',
          relationTo: 'materials',
          hasMany: true,
        },
        {
          name: 'finishes',
          label: 'Finitions',
          type: 'relationship',
          relationTo: 'finishes',
          hasMany: true,
        },
        {
          name: 'technologies',
          label: 'Technologies',
          type: 'relationship',
          relationTo: 'technologies',
          hasMany: true,
        },
        {
          name: 'tags',
          label: 'Tags (objectif, contexte)',
          type: 'relationship',
          relationTo: 'tags',
          hasMany: true,
          // Les tags de statut fichier, quantité et délai décrivent une demande, pas un produit.
          filterOptions: { group: { in: ['objectif', 'contexte'] } },
        },
        technicalDetailsField(),
      ],
    },
    {
      name: 'relatedProducts',
      label: 'Produits associés',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
    },
    {
      name: 'faq',
      label: 'Questions fréquentes',
      labels: { singular: 'Question', plural: 'Questions' },
      type: 'array',
      admin: {
        initCollapsed: true,
        description:
          'Non affiché sur le site : la FAQ des fiches produits est définie dans le code (src/lib/product-content/, CDC MOD-002.A.R2). Champ conservé, sans effet.',
      },
      fields: [
        { name: 'question', label: 'Question', type: 'text', required: true },
        { name: 'answer', label: 'Réponse', type: 'textarea', required: true },
      ],
    },
    configurationField(),
    synonymsField(),
    seoField(
      'Titre et description SEO non affichés sur le site : ceux des fiches produits sont définis dans le code (src/lib/product-content/, CDC MOD-002.A.R2). Image de partage et exclusion des moteurs : utilisées.',
    ),
    {
      // Recherche du catalogue sans accents ni casse (T14) : recalculé à chaque enregistrement.
      name: 'searchText',
      type: 'text',
      admin: { hidden: true },
      hooks: {
        beforeChange: [
          ({ data, originalDoc }) =>
            buildSearchText(data?.title ?? originalDoc?.title, data?.synonyms ?? originalDoc?.synonyms),
        ],
      },
    },
  ],
}
