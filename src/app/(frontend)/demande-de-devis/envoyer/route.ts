import config from '@payload-config'
import { getPayload } from 'payload'

import { summarize, validateSelection } from '@/lib/configurator/index.ts'
import { getProduct, getQuoteContext } from '@/lib/data'
import { env } from '@/lib/env'
import { quotesOpen } from '@/lib/quote/open'
import { MAX_BODY_BYTES, validateQuote, type QuoteErrors } from '@/lib/quote/validate.ts'

/**
 * Enregistrement d'une demande de devis (CDC T9, T13). Chemin fixe, couvert par la règle WAF
 * (décision D6). Contrôles : origine du site, JSON, taille, champ piège, validation stricte,
 * configuration revalidée contre le produit publié, idempotence par identifiant d'envoi.
 * Rien du contenu de la demande n'est écrit dans les logs. Réponse jamais mise en cache.
 */

const reply = (status: number, body: { reference?: string; errors?: QuoteErrors }) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

const failure = (status: number, form: string) => reply(status, { errors: { form } })

/** Référence d'un envoi déjà enregistré. Lecture système limitée à la référence : l'identifiant
 * d'envoi est un UUID aléatoire connu du seul navigateur qui l'a généré. */
const existingReference = async (submissionId: string): Promise<string | null> => {
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'quote-requests',
    overrideAccess: true,
    where: { submissionId: { equals: submissionId } },
    limit: 1,
    depth: 0,
    select: { reference: true },
  })
  return found.docs[0]?.reference ?? null
}

export async function POST(request: Request): Promise<Response> {
  if (!quotesOpen()) {
    return failure(503, 'Les demandes en ligne ne sont pas encore ouvertes. Merci de réessayer plus tard.')
  }

  const origin = request.headers.get('origin')
  if (!origin || !env.allowedOrigins.includes(origin)) return failure(403, 'Origine refusée.')

  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return failure(415, 'Format refusé.')
  }

  const declared = Number(request.headers.get('content-length') ?? 0)
  if (declared > MAX_BODY_BYTES) return failure(413, 'Demande trop volumineuse.')
  const raw = await request.text()
  if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return failure(413, 'Demande trop volumineuse.')

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return failure(400, 'Demande illisible.')
  }

  const checked = validateQuote(body)
  if (!checked.ok) return reply(checked.spam ? 400 : 422, { errors: checked.errors })
  const input = checked.value

  const already = await existingReference(input.submissionId)
  if (already) return reply(200, { reference: already })

  let product: Awaited<ReturnType<typeof getProduct>> = null
  if (input.productSlug) {
    product = await getProduct(input.productSlug)
    if (!product) return failure(422, 'Ce produit n’est plus disponible. Rechargez la page.')
    const valid = validateSelection(product.configurator, input.selection)
    if (!valid.ok) return failure(422, valid.message)
  }

  // Seuls les tags publiés des groupes fichier, quantité et délai sont acceptés.
  const allowed = new Set((await getQuoteContext()).map((tag) => tag.id))
  const context = input.context.filter((id) => allowed.has(id))

  const payload = await getPayload({ config })
  try {
    const created = await payload.create({
      collection: 'quote-requests',
      // Action d'un visiteur : règles d'accès appliquées, sans utilisateur.
      overrideAccess: false,
      user: null,
      data: {
        status: 'nouveau',
        submissionId: input.submissionId,
        name: input.name,
        company: input.company,
        email: input.email,
        phone: input.phone,
        message: input.message,
        context,
        product: product?.id ?? null,
        configuration: product
          ? {
              product: { slug: product.slug, title: product.title, updatedAt: product.updatedAt },
              choices: summarize(product.configurator, input.selection),
            }
          : null,
        source: input.source,
        entryPage: input.entryPage,
        referrerHost: input.referrerHost,
      },
      depth: 0,
      select: { reference: true },
    })
    return reply(201, { reference: created.reference as string })
  } catch (error) {
    // Double envoi simultané : la contrainte d'unicité a joué, on renvoie la référence existante.
    const raced = await existingReference(input.submissionId).catch(() => null)
    if (raced) return reply(200, { reference: raced })
    console.error('Demande de devis : enregistrement impossible', error instanceof Error ? error.name : 'inconnu')
    return failure(500, 'L’envoi n’a pas abouti. Vos choix sont conservés : réessayez dans un instant.')
  }
}
