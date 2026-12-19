import type { ArrayField } from 'payload'

/**
 * Synonymes rattachés au terme canonique (MOD-016 B) : recherche interne et maillage.
 * Vides au départ : aucun synonyme n'est fourni par le CDC.
 */
export const synonymsField = (): ArrayField => ({
  name: 'synonyms',
  label: 'Synonymes',
  labels: { singular: 'Synonyme', plural: 'Synonymes' },
  type: 'array',
  admin: {
    description: 'Autres façons de nommer ce terme. Ne crée aucune page.',
    initCollapsed: true,
  },
  fields: [{ name: 'value', label: 'Synonyme', type: 'text', required: true }],
})
