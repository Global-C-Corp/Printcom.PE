import { randomBytes } from 'node:crypto'

import type { CollectionBeforeChangeHook, CollectionConfig } from 'payload'

import { isAdmin, isStaff } from '../lib/access'

/** Pipeline commercial manuel proposé par le CDC (Partie I §5). */
export const QUOTE_STATUSES = [
  { value: 'nouveau', label: 'Nouveau' },
  { value: 'qualifie', label: 'Qualifié' },
  { value: 'devis-envoye', label: 'Devis envoyé' },
  { value: 'negociation', label: 'Négociation' },
  { value: 'gagne', label: 'Gagné' },
  { value: 'perdu', label: 'Perdu' },
  { value: 'differe', label: 'Différé' },
  { value: 'non-qualifie', label: 'Non qualifié' },
  { value: 'annule', label: 'Annulé' },
] as const

/** Groupes de tags qui décrivent une demande (Partie III), jamais un produit. */
export const QUOTE_CONTEXT_GROUPS = ['statut_fichier', 'quantite', 'delai'] as const

const BASE32 = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

/** Référence lisible et non devinable : DV-AAAAMMJJ-XXXXXX (fuseau Africa/Casablanca). */
const newReference = (): string => {
  const date = new Intl.DateTimeFormat('fr-CA', {
    timeZone: 'Africa/Casablanca',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .format(new Date())
    .replace(/-/g, '')
  const suffix = Array.from(randomBytes(6), (byte) => BASE32[byte % BASE32.length]).join('')
  return `DV-${date}-${suffix}`
}

/** À la création : référence attribuée par le serveur, statut initial imposé hors équipe. */
const assignReference: CollectionBeforeChangeHook = ({ data, operation, req }) => {
  if (operation === 'create') {
    data.reference = newReference()
    if (!isStaff({ req })) data.status = 'nouveau'
  }
  return data
}

/**
 * Demandes de devis (CDC T8, T9). Données personnelles : lecture et suivi réservés à l'équipe,
 * jamais en cache, jamais exposées par REST. Un visiteur crée une demande uniquement par l'endpoint
 * contrôlé du site (API locale). Le snapshot conserve le contexte même si la fiche produit change.
 */
export const QuoteRequests: CollectionConfig = {
  slug: 'quote-requests',
  labels: { singular: 'Demande de devis', plural: 'Demandes de devis' },
  admin: {
    group: 'Commercial',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'company', 'product', 'status', 'createdAt'],
    listSearchableFields: ['reference', 'company', 'name', 'email'],
    description:
      'Demandes reçues depuis le site. Données personnelles : accès réservé à l’équipe. Aucun prix ni engagement de délai.',
  },
  defaultSort: '-createdAt',
  access: {
    read: isStaff,
    update: isStaff,
    delete: isAdmin,
    // Équipe (saisie manuelle) ou endpoint du site via l'API locale. REST anonyme refusé.
    create: ({ req }) => isStaff({ req }) || req.payloadAPI === 'local',
  },
  hooks: { beforeChange: [assignReference] },
  fields: [
    {
      name: 'reference',
      label: 'Référence',
      type: 'text',
      unique: true,
      index: true,
      admin: { readOnly: true, position: 'sidebar' },
    },
    {
      name: 'status',
      label: 'Statut',
      type: 'select',
      required: true,
      defaultValue: 'nouveau',
      options: QUOTE_STATUSES.map(({ value, label }) => ({ value, label })),
      admin: { position: 'sidebar' },
    },
    {
      // Identifiant d'envoi généré par le navigateur : un double clic ne crée pas de doublon.
      name: 'submissionId',
      type: 'text',
      unique: true,
      index: true,
      admin: { hidden: true },
    },
    {
      type: 'row',
      fields: [
        { name: 'name', label: 'Nom', type: 'text', required: true },
        { name: 'company', label: 'Entreprise', type: 'text', required: true },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'phone', label: 'Téléphone', type: 'text' },
      ],
    },
    { name: 'message', label: 'Message', type: 'textarea' },
    {
      name: 'context',
      label: 'Contexte (fichier, quantité, délai)',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true,
      filterOptions: { group: { in: [...QUOTE_CONTEXT_GROUPS] } },
      admin: { description: 'Décrit la demande. Ne constitue pas une promesse de délai.' },
    },
    {
      name: 'product',
      label: 'Produit',
      type: 'relationship',
      relationTo: 'products',
      admin: { position: 'sidebar' },
    },
    {
      name: 'configuration',
      label: 'Configuration demandée (instantané)',
      type: 'json',
      admin: {
        readOnly: true,
        description: 'Choix du visiteur au moment de l’envoi, avec la version de la fiche produit.',
      },
    },
    {
      name: 'source',
      label: 'Page d’origine',
      type: 'text',
      admin: { readOnly: true, position: 'sidebar' },
    },
    // Origine du lead (décision D, Phase 04) : premier chemin visité et domaine du site référent.
    {
      name: 'entryPage',
      label: 'Page d’arrivée sur le site',
      type: 'text',
      admin: { readOnly: true, position: 'sidebar' },
    },
    {
      name: 'referrerHost',
      label: 'Site d’origine',
      type: 'text',
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: 'Vide : accès direct ou origine non transmise par le navigateur.',
      },
    },
  ],
}
