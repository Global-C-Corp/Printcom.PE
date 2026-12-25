import { randomBytes } from 'node:crypto'

import {
  ValidationError,
  type CollectionBeforeChangeHook,
  type CollectionBeforeValidateHook,
  type CollectionConfig,
} from 'payload'

import { isAdmin, isStaff } from '../lib/access'
import {
  CHANNEL_OPTIONS,
  channelFor,
  DECLARED_SOURCE_OPTIONS,
  FILE_STATUS_OPTIONS,
  LOSS_REASON_OPTIONS,
  lossReasonProblem,
  selectOptions,
  TIMING_OPTIONS,
  TIMING_WITH_DATE,
} from '../lib/quote/qualification'

/**
 * Pipeline commercial manuel (CDC Partie I §5). Définitions et transitions documentées dans le guide
 * de traitement (`docs/rfq/guide-traitement.md`), sans workflow imposé par le logiciel.
 */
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

/**
 * Groupes de tags qui décrivent une demande (Partie III), jamais un produit. Depuis le 25/12/2026,
 * qualification interne de l'équipe : le formulaire public ne les propose plus.
 */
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

/**
 * À la création : référence attribuée par le serveur, statut initial imposé hors équipe, canal de
 * réception attribué (endpoint du site : formulaire ; équipe : e-mail). Ensuite, canal immuable.
 */
const assignReference: CollectionBeforeChangeHook = ({ data, operation, originalDoc, req }) => {
  const staff = isStaff({ req })
  if (operation === 'create') {
    data.reference = newReference()
    if (!staff) data.status = 'nouveau'
  }
  if (operation === 'create' || operation === 'update') {
    data.channel = channelFor({ operation, staff, previous: originalDoc?.channel })
  }
  return data
}

/**
 * Cause de perte obligatoire au statut « Perdu », contrôlée ici et non par le champ : Payload ne valide
 * pas un champ absent d'une modification partielle (API). Les données reçues sont déjà complétées par
 * le document existant. Hors de ce statut, la dernière cause est conservée (décision du 25/12/2026).
 * Création par l'endpoint : statut imposé à « Nouveau » ensuite, aucun contrôle nécessaire.
 */
const requireLossReason: CollectionBeforeValidateHook = ({ data, operation, originalDoc, req }) => {
  if (!data || (operation === 'create' && !isStaff({ req }))) return data
  const status = 'status' in data ? data.status : originalDoc?.status
  const reason = 'lossReason' in data ? data.lossReason : originalDoc?.lossReason
  const message = lossReasonProblem(status, reason)
  if (message)
    throw new ValidationError({
      collection: 'quote-requests',
      errors: [{ path: 'lossReason', label: 'Cause de perte', message }],
      req,
    })
  return data
}

/** Champs internes : lus et modifiés par l'équipe seulement, retirés d'un envoi du site. */
const staffOnly = { read: isStaff, create: isStaff, update: isStaff }

/**
 * Demandes de devis (CDC T8, T9). Données personnelles : lecture et suivi réservés à l'équipe,
 * jamais en cache, jamais exposées par REST. Un visiteur crée une demande uniquement par l'endpoint
 * contrôlé du site (API locale). Moteur de demande unifié (T9, 22/12/2026) : une demande, un lead,
 * avec zéro, un ou plusieurs produits ; chaque ligne garde le nom du produit au moment de l'envoi.
 * Les demandes antérieures gardent leur produit et leur configuration (champ historique).
 */
export const QuoteRequests: CollectionConfig = {
  slug: 'quote-requests',
  labels: { singular: 'Demande de devis', plural: 'Demandes de devis' },
  admin: {
    group: 'Commercial',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'company', 'product', 'status', 'channel', 'createdAt'],
    listSearchableFields: ['reference', 'company', 'name', 'email'],
    description:
      'Demandes reçues depuis le site ou saisies par l’équipe (demandes reçues par e-mail). Données personnelles : accès réservé à l’équipe. Aucun prix ni engagement de délai.',
  },
  defaultSort: '-createdAt',
  access: {
    read: isStaff,
    update: isStaff,
    delete: isAdmin,
    // Équipe (saisie manuelle) ou endpoint du site via l'API locale. REST anonyme refusé.
    create: ({ req }) => isStaff({ req }) || req.payloadAPI === 'local',
  },
  hooks: { beforeValidate: [requireLossReason], beforeChange: [assignReference] },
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
      admin: {
        position: 'sidebar',
        description:
          'Définitions et transitions : guide de traitement des demandes. « Gagné » = devis accepté, ni commande exécutée ni chiffre d’affaires réalisé.',
      },
    },
    {
      name: 'lossReason',
      label: 'Cause de perte',
      type: 'select',
      options: selectOptions(LOSS_REASON_OPTIONS),
      access: staffOnly,
      admin: {
        position: 'sidebar',
        condition: (data) => data?.status === 'perdu' || Boolean(data?.lossReason),
        description:
          'Obligatoire au statut Perdu. Conservée si le statut change : comptée comme perte seulement au statut Perdu.',
      },
    },
    {
      name: 'channel',
      label: 'Canal de réception',
      type: 'select',
      options: selectOptions(CHANNEL_OPTIONS),
      admin: {
        readOnly: true,
        position: 'sidebar',
        description:
          'Automatique : formulaire du site, ou e-mail pour une demande saisie par l’équipe. Vide : demande antérieure au 25/12/2026, origine non établie.',
      },
    },
    {
      name: 'declaredSource',
      label: 'Source déclarée',
      type: 'select',
      options: selectOptions(DECLARED_SOURCE_OPTIONS),
      access: staffOnly,
      admin: {
        position: 'sidebar',
        description:
          'Comment le prospect a connu Printcom, selon sa déclaration. « Inconnue » : question posée sans réponse ; vide : non renseignée.',
      },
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
      // Réponses facultatives du prospect (formulaire public, arbitrages du 25/12/2026).
      type: 'row',
      fields: [
        {
          name: 'fileStatus',
          label: 'Statut fichier',
          type: 'select',
          options: selectOptions(FILE_STATUS_OPTIONS),
        },
        {
          name: 'timing',
          label: 'Délai',
          type: 'select',
          options: selectOptions(TIMING_OPTIONS),
          admin: { description: 'Réponse du prospect. Ne constitue pas une promesse de délai.' },
        },
        {
          name: 'desiredDate',
          label: 'Date souhaitée',
          type: 'date',
          admin: {
            condition: (data) => data?.timing === TIMING_WITH_DATE || Boolean(data?.desiredDate),
            date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' },
          },
        },
      ],
    },
    {
      name: 'items',
      label: 'Produits demandés',
      labels: { singular: 'Produit demandé', plural: 'Produits demandés' },
      type: 'array',
      admin: {
        description:
          'Liste envoyée par le visiteur, dans son ordre. Le nom est celui de la fiche au moment de l’envoi. Vide : demande générale.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'product', label: 'Produit', type: 'relationship', relationTo: 'products' },
            { name: 'title', label: 'Nom au moment de l’envoi', type: 'text', admin: { readOnly: true } },
            { name: 'quantity', label: 'Quantité indiquée', type: 'text', maxLength: 40 },
          ],
        },
      ],
    },
    {
      name: 'context',
      label: 'Qualification interne (tags)',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true,
      filterOptions: { group: { in: [...QUOTE_CONTEXT_GROUPS] } },
      admin: {
        description:
          'Réservée à l’équipe : statut fichier, quantité et délai selon la taxonomie (Gabarit requis, BAT requis…). Ne constitue pas une promesse de délai.',
      },
    },
    {
      name: 'internalNotes',
      label: 'Notes internes',
      type: 'textarea',
      access: staffOnly,
      admin: {
        description:
          'Échanges, relances, objections (« date — initiales — note »). Réservé à l’équipe : seulement ce qui sert au traitement de la demande.',
      },
    },
    {
      // Historique : demandes envoyées avec l'ancien configurateur public (supprimé le 22/12/2026).
      name: 'configuration',
      label: 'Configuration demandée (historique)',
      type: 'json',
      admin: {
        readOnly: true,
        condition: (data) => Boolean(data?.configuration),
        description: 'Choix envoyés avec l’ancien configurateur, avant le 22/12/2026. Conservés tels quels.',
      },
    },
    {
      name: 'product',
      label: 'Produit',
      type: 'relationship',
      relationTo: 'products',
      admin: {
        position: 'sidebar',
        description: 'Premier produit de la demande (liste complète : « Produits demandés »).',
      },
    },
    // Attribution technique existante (automatique, demandes du site seulement ; vide pour un e-mail).
    {
      name: 'source',
      label: 'Page d’origine',
      type: 'text',
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: 'Attribution technique, automatique pour les demandes du site.',
      },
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
