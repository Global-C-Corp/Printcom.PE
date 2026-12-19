import { KEY_PATTERN, type Selection } from '../configurator/index.ts'
import { SLUG_PATTERN } from '../slugify.ts'

/**
 * Validation stricte d'une demande de devis reçue du navigateur (CDC T9, T13), sans dépendance.
 * Seules les coordonnées utiles sont demandées (Partie I §5). Tout champ inconnu est ignoré.
 */

export const MAX_BODY_BYTES = 16 * 1024

export type QuoteInput = {
  submissionId: string
  name: string
  company: string
  email: string
  phone: string | null
  message: string | null
  productSlug: string | null
  selection: Selection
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
const HOST = /^(?=.{1,253}$)[a-z0-9-]+(?:\.[a-z0-9-]+)+$/

const text = (value: unknown): string =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : ''

const multiline = (value: unknown): string =>
  typeof value === 'string' ? value.replace(/\r\n?/g, '\n').trim() : ''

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

  const message = multiline(raw.message)
  if (message.length > 4000) errors.message = 'Message trop long (4 000 caractères au maximum).'

  const productSlug = text(raw.productSlug)
  if (productSlug && (productSlug.length > 120 || !SLUG_PATTERN.test(productSlug))) {
    errors.form = 'Produit invalide.'
  }

  const selection: Selection = {}
  const rawSelection = raw.selection ?? {}
  if (typeof rawSelection !== 'object' || Array.isArray(rawSelection)) {
    errors.form = 'Configuration invalide.'
  } else {
    const entries = Object.entries(rawSelection as Record<string, unknown>)
    if (entries.length > 20) errors.form = 'Configuration invalide.'
    for (const [step, option] of entries.slice(0, 20)) {
      if (
        typeof option !== 'string' ||
        step.length > 80 ||
        option.length > 120 ||
        !KEY_PATTERN.test(step) ||
        !KEY_PATTERN.test(option)
      ) {
        errors.form = 'Configuration invalide.'
        break
      }
      selection[step] = option
    }
  }
  if (!productSlug && Object.keys(selection).length > 0) errors.form = 'Configuration invalide.'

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
  if (source && !PATH.test(source)) errors.form = 'Envoi invalide. Rechargez la page.'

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
      productSlug: productSlug || null,
      selection,
      context,
      source: source || null,
      entryPage: PATH.test(entryPage) ? entryPage : null,
      referrerHost: HOST.test(referrerHost) ? referrerHost : null,
    },
  }
}
