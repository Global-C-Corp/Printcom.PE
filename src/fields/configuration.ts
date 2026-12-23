import { ValidationError, type CollectionBeforeValidateHook, type CollapsibleField } from 'payload'

import {
  DIMENSIONS,
  KEY_PATTERN,
  RELATION_DIMENSIONS,
  choiceId,
  dimensionLabel,
  isRelationDimension,
  stepKey,
} from '../lib/configurator'
import { slugify } from '../lib/slugify'

/**
 * Données techniques du produit (étapes de l'ancien configurateur, CDC T9). Le configurateur public
 * est supprimé depuis le 22/12/2026 : ces données ne sont plus affichées sur le site, mais restent
 * conservées et modifiables, sans aucune perte. Aucun changement de schéma.
 * Chaque étape et chaque option peut avoir sa propre image, choisie dans la médiathèque.
 * Support et finition reprennent les relations validées du produit. Aucune valeur n'est préremplie.
 * Champs de premier niveau dans un bloc repliable (et non un groupe) : une lecture qui ne les
 * demande pas ne charge pas leurs tables.
 */
export const configurationField = (): CollapsibleField => ({
  label: 'Configurateur (archivé)',
  type: 'collapsible',
  admin: {
    initCollapsed: true,
    description:
      'Configurateur public supprimé le 22/12/2026 : ces étapes ne sont plus affichées sur le site. Données conservées pour référence interne.',
  },
  fields: [
    {
      name: 'configurationSteps',
      label: 'Étapes',
      labels: { singular: 'Étape', plural: 'Étapes' },
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'dimension',
              label: 'Dimension',
              type: 'select',
              required: true,
              options: DIMENSIONS.map(({ value, label }) => ({ value, label })),
            },
            {
              name: 'label',
              label: 'Libellé affiché',
              type: 'text',
              admin: {
                description: 'Vide : nom de la dimension. Obligatoire pour une option spécifique.',
              },
            },
          ],
        },
        {
          name: 'image',
          label: 'Image de l’étape',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'options',
          label: 'Choix proposés',
          labels: { singular: 'Choix', plural: 'Choix' },
          type: 'array',
          admin: {
            condition: (_, siblingData) => !isRelationDimension(siblingData?.dimension),
            description: 'Uniquement les choix confirmés pour ce produit.',
          },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'label', label: 'Libellé', type: 'text', required: true },
                {
                  name: 'key',
                  label: 'Clé',
                  type: 'text',
                  admin: { readOnly: true, description: 'Générée depuis le libellé.' },
                  hooks: { beforeValidate: [({ siblingData }) => slugify(siblingData?.label)] },
                },
              ],
            },
            { name: 'image', label: 'Image du choix', type: 'upload', relationTo: 'media' },
          ],
        },
      ],
    },
    {
      name: 'configurationExclusions',
      label: 'Combinaisons impossibles',
      labels: { singular: 'Combinaison', plural: 'Combinaisons' },
      type: 'array',
      admin: {
        initCollapsed: true,
        description:
          'Deux choix qui ne peuvent pas aller ensemble, au format « étape:clé » (ex. finition:vernis-selectif). Les clés disponibles s’affichent en cas d’erreur.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'first', label: 'Choix 1', type: 'text', required: true },
            { name: 'second', label: 'Choix 2', type: 'text', required: true },
          ],
        },
      ],
    },
  ],
})

type StepData = {
  dimension?: string
  label?: string | null
  options?: { label?: string | null }[] | null
}

type RelationValue = number | string | { id: number | string } | null | undefined

const relationIds = (values: RelationValue[] | null | undefined) =>
  (values ?? [])
    .map((value) => (typeof value === 'object' && value ? value.id : value))
    .filter((id): id is number | string => id !== null && id !== undefined)

/**
 * Cohérence du configurateur, vérifiée à chaque enregistrement (brouillons compris) :
 * étapes et choix uniques, libellé des options spécifiques, combinaisons visant des choix existants.
 */
export const validateConfiguration: CollectionBeforeValidateHook = async ({
  data,
  originalDoc,
  req,
}) => {
  // Mise à jour partielle : les champs absents gardent leur valeur enregistrée.
  const steps: StepData[] = data?.configurationSteps ?? originalDoc?.configurationSteps ?? []
  const exclusions: { first?: string; second?: string }[] =
    data?.configurationExclusions ?? originalDoc?.configurationExclusions ?? []
  if (steps.length === 0 && exclusions.length === 0) return data

  const errors: { path: string; message: string }[] = []
  const ids = new Set<string>()
  const seenSteps = new Set<string>()

  for (const [index, step] of steps.entries()) {
    const dimension = step.dimension ?? ''
    const label = step.label?.trim() || dimensionLabel(dimension)
    if (dimension === 'option' && !step.label?.trim()) {
      errors.push({
        path: `configurationSteps.${index}.label`,
        message: 'Une option spécifique doit avoir un libellé.',
      })
      continue
    }
    const key = stepKey(dimension, slugify(label))
    if (seenSteps.has(key)) {
      errors.push({
        path: `configurationSteps.${index}.dimension`,
        message: `L’étape « ${label} » existe déjà.`,
      })
      continue
    }
    seenSteps.add(key)

    if (isRelationDimension(dimension)) {
      const collection = RELATION_DIMENSIONS[dimension]
      const relationIdsList = relationIds(data?.[collection] ?? originalDoc?.[collection])
      if (relationIdsList.length > 0) {
        const terms = await req.payload.find({
          collection,
          where: { id: { in: relationIdsList } },
          select: { slug: true },
          depth: 0,
          draft: true,
          limit: relationIdsList.length,
          pagination: false,
          req,
        })
        for (const term of terms.docs) if (term.slug) ids.add(choiceId(key, term.slug))
      }
      continue
    }

    const seenOptions = new Set<string>()
    for (const [optionIndex, option] of (step.options ?? []).entries()) {
      const optionKey = slugify(option.label)
      if (!KEY_PATTERN.test(optionKey)) continue
      if (seenOptions.has(optionKey)) {
        errors.push({
          path: `configurationSteps.${index}.options.${optionIndex}.label`,
          message: `Le choix « ${option.label} » est en double.`,
        })
      }
      seenOptions.add(optionKey)
      ids.add(choiceId(key, optionKey))
    }
  }

  const available = [...ids].join(', ') || 'aucune'
  for (const [index, exclusion] of exclusions.entries()) {
    for (const field of ['first', 'second'] as const) {
      const value = exclusion[field]?.trim() ?? ''
      if (!ids.has(value)) {
        errors.push({
          path: `configurationExclusions.${index}.${field}`,
          message: `« ${value} » ne correspond à aucun choix. Clés disponibles : ${available}.`,
        })
      }
    }
    if (exclusion.first?.trim() === exclusion.second?.trim()) {
      errors.push({
        path: `configurationExclusions.${index}.second`,
        message: 'Les deux choix doivent être différents.',
      })
    }
  }

  if (errors.length > 0) throw new ValidationError({ collection: 'products', errors, req })
  return data
}
