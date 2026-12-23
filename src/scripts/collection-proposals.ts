/**
 * Chargement des compositions commerciales PROPOSÉES par les briefs des collections
 * (src/lib/campaign-content/proposals.ts), en attente de validation : offres, packs, produits et
 * produits mis en avant, dans le BROUILLON de chaque collection. Appelé par la démo
 * (src/scripts/demo-seed.ts) : en local et sur les previews seulement, jamais en production.
 *
 * Idempotent et prudent : une collection absente, déjà dotée d'offres ou de produits (saisie de
 * l'admin conservée), ou citant un produit introuvable, est laissée telle quelle. Ne crée aucun
 * produit, ne publie rien, ne touche ni au nom, ni aux dates, ni aux visuels, ni au statut.
 */
import type { Payload } from 'payload'

import { COLLECTION_PROPOSALS } from '../lib/campaign-content/proposals.ts'

const system = () => ({ overrideAccess: true, context: { skipRevalidate: true } }) as const

export async function loadCollectionProposals(payload: Payload): Promise<void> {
  for (const [slug, proposal] of Object.entries(COLLECTION_PROPOSALS)) {
    const found = await payload.find({
      collection: 'campaigns',
      where: { slug: { equals: slug } },
      draft: true,
      limit: 1,
      depth: 0,
      ...system(),
    })
    const campaign = found.docs[0]
    if (!campaign) {
      console.log(`Proposition ${slug} : collection absente, ignorée.`)
      continue
    }
    if ((campaign.offers?.length ?? 0) > 0 || (campaign.products?.length ?? 0) > 0) {
      console.log(`Proposition ${slug} : collection déjà renseignée, laissée telle quelle.`)
      continue
    }
    const slugs = [
      ...new Set([
        ...proposal.featured,
        ...proposal.offers.flatMap((offer) => offer.bundles.flatMap((bundle) => bundle.products)),
      ]),
    ]
    const products = await payload.find({
      collection: 'products',
      where: { slug: { in: slugs } },
      limit: slugs.length,
      depth: 0,
      select: { slug: true },
      ...system(),
    })
    const ids = new Map(products.docs.map((product) => [product.slug, product.id]))
    const missing = slugs.filter((value) => !ids.has(value))
    if (missing.length > 0) {
      console.log(`Proposition ${slug} : produits introuvables (${missing.join(', ')}), ignorée.`)
      continue
    }
    const id = (value: string) => ids.get(value) as number
    await payload.update({
      collection: 'campaigns',
      id: campaign.id,
      draft: true,
      data: {
        products: proposal.featured.map(id),
        offers: proposal.offers.map((offer) => ({
          title: offer.title,
          bundles: offer.bundles.map((bundle) => ({
            title: bundle.title,
            items: bundle.products.map((product) => ({ product: id(product) })),
          })),
        })),
      },
      ...system(),
    })
    console.log(
      `Proposition ${slug} : ${proposal.offers.length} offres chargées en brouillon (non publiées).`,
    )
  }
}
