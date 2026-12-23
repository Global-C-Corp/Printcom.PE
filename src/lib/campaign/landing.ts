import type { Card } from '../data/index.ts'
import { COMMERCIAL_OFFER } from '../product-content/offer.ts'
import { slugify } from '../slugify.ts'

/**
 * Règles communes des landing pages Collections (CDC T10) : identifiant d'une offre, produits de la
 * collection, courriel commercial contextualisé. Fonctions pures, sans lecture de données.
 */

/** Identifiant d'une offre : slug de son nom dans Payload (paramètre `offre` du devis). */
export const offerSlug = (title: string): string => slugify(title)

/** Ancre de la carte d'une offre sur la landing, reprise comme page d'origine de la demande. */
export const offerAnchor = (title: string): string => `offre-${offerSlug(title)}`

/**
 * Produits du catalogue contextuel : produits mis en avant, puis produits cités dans les packs, sans
 * doublon. Mêmes relations que la section « Collections » des fiches produits (maillage dans les
 * deux sens).
 */
export const collectionProducts = (campaign: {
  products: Card[]
  offers: { bundles: { items: { product: Card }[] }[] }[]
}): Card[] => {
  const seen = new Set<string>()
  const cards: Card[] = []
  const add = (card: Card) => {
    if (seen.has(card.slug)) return
    seen.add(card.slug)
    cards.push(card)
  }
  campaign.products.forEach(add)
  for (const offer of campaign.offers)
    for (const bundle of offer.bundles) for (const item of bundle.items) add(item.product)
  return cards
}

/**
 * Courriel commercial (libellé et adresse approuvés de l'offre commerciale partagée), avec l'objet
 * « Collection … » et, si besoin, l'offre : contexte transmis sans formulaire ni mesure.
 */
export const salesEmail = (collection: string, offer?: string) =>
  salesEmailWithSubject(offer ? `Collection ${collection} – ${offer}` : `Collection ${collection}`)

/** Même courriel avec un objet fixé par le brief validé de la collection. */
export const salesEmailWithSubject = (subject: string) => ({
  label: COMMERCIAL_OFFER.email.label,
  href: `${COMMERCIAL_OFFER.email.href}?subject=${encodeURIComponent(subject)}`,
})
