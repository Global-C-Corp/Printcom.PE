import { isProductSlug, QUANTITY_MAX_LENGTH, RFQ_MAX_ITEMS } from '../rfq.ts'

/**
 * Validation stricte d'une demande de devis reçue du navigateur (CDC T9, T13), sans dépendance.
 * Moteur unifié (22/12/2026) : zéro, un ou plusieurs produits, quantité facultative par ligne, aucun
 * choix technique imposé. Sans produit, le besoin décrit est obligatoire : c'est la demande.
 * Seules les coordonnées utiles sont demandées (Partie I §5). Tout champ inconnu est ignoré.
 */

export const MAX_BODY_BYTES = 16 * 1024

export const MESSAGE_MIN_WITHOUT_PRODUCT = 10

export type QuoteItemInput = { slug: string; quantity: string | null }

export type QuoteInput = {
  submissionId: string
  name: string
  company: string
  email: string
  phone: string | null
  message: string | null
  items: QuoteItemInput[]
  context: number[]
  source: string | null
  entryPage: string | null
  referrerHost: string | null
}

export type QuoteErrors = Partial<Record<keyof QuoteInput | 'form', string>>

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
// Volontairement simple : une adresse plausible, vérifiée ensuite par l'échange commercial.
const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/
const PHONE = /^[0-9+().\s-]{6,30}$/
const PATH = /^\/[a-z0-9\-/]{0,199}$/
/** Page d'origine : chemin, suivi au besoin de l'ancre d'une offre de collection (#offre-…). */
const SOURCE = /^\/[a-z0-9\-/]{0,199}(?:#[a-z0-9-]{1,120})?$/
const HOST = /^(?=.{1,253}$)[a-z0-9-]+(?:\.[a-z0-9-]+)+$/

const text = (value: unknown): string =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : ''

const multiline = (value: unknown): string =>
  typeof value === 'string' ? value.replace(/\r\n?/g, '\n').trim() : ''

/**
 * Lignes produits. Champ `items` ; à défaut, ancien champ `productSlug` (page ouverte avant la mise à
 * jour), traité comme une ligne unique. Doublons fusionnés, quantité bornée et nettoyée.
 */
const readItems = (raw: Record<string, unknown>): { items: QuoteItemInput[]; error?: string } => {
  const source = raw.items ?? (raw.productSlug ? [{ slug: raw.productSlug }] : [])
  if (!Array.isArray(source) || source.length > RFQ_MAX_ITEMS)
    return { items: [], error: 'Liste de produits invalide.' }
  const items: QuoteItemInput[] = []
  for (const line of source) {
    if (!line || typeof line !== 'object' || Array.isArray(line))
      return { items: [], error: 'Liste de produits invalide.' }
    const { slug, quantity } = line as Record<string, unknown>
    if (!isProductSlug(slug)) return { items: [], error: 'Liste de produits invalide.' }
    if (quantity !== undefined && quantity !== null && typeof quantity !== 'string') {
      return { items: [], error: 'Quantité invalide.' }
    }
    const cleaned = text(quantity)
    if (cleaned.length > QUANTITY_MAX_LENGTH) {
      return {
        items: [],
        error: `Quantité trop longue (${QUANTITY_MAX_LENGTH} caractères au maximum).`,
      }
    }
    if (!items.some((item) => item.slug === slug)) items.push({ slug, quantity: cleaned || null })
  }
  return { items }
}

export const validateQuote = (
  body: unknown,
): { ok: true; value: QuoteInput } | { ok: false; errors: QuoteErrors; spam?: true } => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, errors: { form: 'Demande illisible.' } }
  }
  const raw = body as Record<string, unknown>

  // Champ piège invisible : rempli uniquement par un robot.
  if (text(raw.website) !== '') return { ok: false, errors: { form: 'Envoi refusé.' }, spam: true }

  const errors: QuoteErrors = {}
  const submissionId = text(raw.submissionId)
  if (!UUID.test(submissionId)) errors.form = 'Envoi invalide. Rechargez la page.'

  const name = text(raw.name)
  if (name.length < 2 || name.length > 120) errors.name = 'Indiquez votre nom (2 à 120 caractères).'

  const company = text(raw.company)
  if (company.length < 2 || company.length > 160) {
    errors.company = 'Indiquez votre entreprise (2 à 160 caractères).'
  }

  const email = text(raw.email).toLowerCase()
  if (email.length > 254 || !EMAIL.test(email)) errors.email = 'Indiquez une adresse email valide.'

  const phone = text(raw.phone)
  if (phone && !PHONE.test(phone)) errors.phone = 'Numéro de téléphone invalide.'

  const { items, error: itemsError } = readItems(raw)
  if (itemsError) errors.items = itemsError

  const message = multiline(raw.message)
  if (message.length > 4000) errors.message = 'Message trop long (4 000 caractères au maximum).'
  else if (!itemsError && items.length === 0 && message.length < MESSAGE_MIN_WITHOUT_PRODUCT) {
    errors.message =
      'Décrivez votre besoin (10 caractères au moins) ou ajoutez un produit à votre demande.'
  }

  const rawContext = raw.context ?? []
  const context: number[] = []
  if (!Array.isArray(rawContext) || rawContext.length > 10) {
    errors.form = 'Contexte invalide.'
  } else {
    for (const id of rawContext) {
      if (!Number.isInteger(id) || (id as number) <= 0) {
        errors.form = 'Contexte invalide.'
        break
      }
      if (!context.includes(id as number)) context.push(id as number)
    }
  }

  const source = text(raw.source)
  if (source && !SOURCE.test(source)) errors.form = 'Envoi invalide. Rechargez la page.'

  // Origine du lead (décision D, Phase 04) : facultative, ignorée si malformée, jamais bloquante.
  const entryPage = text(raw.entryPage)
  const referrerHost = text(raw.referrerHost).toLowerCase()

  if (Object.keys(errors).length > 0) return { ok: false, errors }
  return {
    ok: true,
    value: {
      submissionId: submissionId.toLowerCase(),
      name,
      company,
      email,
      phone: phone || null,
      message: message || null,
      items,
      context,
      source: source || null,
      entryPage: PATH.test(entryPage) ? entryPage : null,
      referrerHost: HOST.test(referrerHost) ? referrerHost : null,
    },
  }
}
