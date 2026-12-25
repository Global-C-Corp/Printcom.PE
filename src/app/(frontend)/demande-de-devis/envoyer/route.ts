import config from '@payload-config'
import { getPayload } from 'payload'

import { getQuoteProducts } from '@/lib/data'
import { env } from '@/lib/env'
import { quotesOpen } from '@/lib/quote/open'
import { storedDay } from '@/lib/quote/qualification'
import { MAX_BODY_BYTES, validateQuote, type QuoteErrors } from '@/lib/quote/validate.ts'

/**
 * Enregistrement d'une demande de devis (CDC T9, T13), moteur unifié : produit présélectionné,
 * liste multiproduit ou demande générale, une demande et un lead par envoi. Chemin fixe, couvert par
 * la règle WAF (décision D6). Contrôles : origine du site, JSON, taille, champ piège, validation
 * stricte, lignes revalidées contre les produits publiés, idempotence par identifiant d'envoi,
 * enregistrement avant toute confirmation. Rien du contenu de la demande n'est écrit dans les logs.
 * Réponse jamais mise en cache.
 */

type Body = { reference?: string; errors?: QuoteErrors; unavailable?: string[] }

const reply = (status: number, body: Body) =>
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

  // Chaque ligne doit viser un produit publié ; les autres sont signalées pour être retirées.
  const published = new Map((await getQuoteProducts(input.items.map((item) => item.slug))).map((p) => [p.slug, p]))
  const unavailable = input.items.filter((item) => !published.has(item.slug)).map((item) => item.slug)
  if (unavailable.length > 0) {
    return reply(422, {
      unavailable,
      errors: {
        items:
          unavailable.length > 1
            ? 'Des produits de votre liste ne sont plus disponibles : ils en ont été retirés. Vérifiez votre demande, puis envoyez-la.'
            : 'Un produit de votre liste n’est plus disponible : il en a été retiré. Vérifiez votre demande, puis envoyez-la.',
      },
    })
  }
  const lines = input.items.map((item) => {
    const product = published.get(item.slug) as { id: number; title: string }
    return { product: product.id, title: product.title, quantity: item.quantity }
  })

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
        // Réponses facultatives du prospect ; canal attribué par la collection (formulaire du site).
        fileStatus: input.fileStatus,
        timing: input.timing,
        desiredDate: input.desiredDate ? storedDay(input.desiredDate) : null,
        items: lines,
        product: lines[0]?.product ?? null,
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
    return failure(500, 'L’envoi n’a pas abouti. Votre demande est conservée : réessayez dans un instant.')
  }
}
