import { SLUG_PATTERN } from './slugify.ts'

/**
 * Liste « Ma demande » (CDC T7, T9, 22/12/2026) : sélection de produits non transactionnelle, sans
 * prix, compte, paiement ni commande. Gardée dans le navigateur (stockage local, clé `pc-rfq`) :
 * slugs, noms et quantités facultatives, aucune donnée personnelle. Le serveur revalide tout à
 * l'envoi : une ligne ne vaut que si le produit est publié. Fonctions pures, partagées par le
 * navigateur et le serveur.
 */

export const RFQ_KEY = 'pc-rfq'
export const RFQ_MAX_ITEMS = 30
export const QUANTITY_MAX_LENGTH = 40
const TITLE_MAX_LENGTH = 160

export type RfqItem = { slug: string; title: string; quantity: string }

export const isProductSlug = (value: unknown): value is string =>
  typeof value === 'string' && value.length <= 120 && SLUG_PATTERN.test(value)

const clean = (value: unknown, max: number): string =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : ''

/** Lignes valides seulement : slug produit, sans doublon, 30 au plus, textes bornés. */
export const normalizeItems = (value: unknown): RfqItem[] => {
  if (!Array.isArray(value)) return []
  const items: RfqItem[] = []
  for (const raw of value) {
    if (items.length >= RFQ_MAX_ITEMS) break
    if (!raw || typeof raw !== 'object') continue
    const { slug, title, quantity } = raw as Record<string, unknown>
    if (!isProductSlug(slug) || items.some((item) => item.slug === slug)) continue
    items.push({ slug, title: clean(title, TITLE_MAX_LENGTH) || slug, quantity: clean(quantity, QUANTITY_MAX_LENGTH) })
  }
  return items
}

/** Lecture tolérante : un contenu illisible ou d'une autre version donne une liste vide. */
export const parseRfq = (raw: string | null): RfqItem[] => {
  try {
    const data = JSON.parse(raw ?? 'null') as { v?: unknown; items?: unknown } | null
    return data && data.v === 1 ? normalizeItems(data.items) : []
  } catch {
    return []
  }
}

export const serializeRfq = (items: RfqItem[]): string => JSON.stringify({ v: 1, items })

export const hasItem = (items: RfqItem[], slug: string): boolean => items.some((item) => item.slug === slug)

export const isFull = (items: RfqItem[]): boolean => items.length >= RFQ_MAX_ITEMS

/** Ajout en fin de liste ; sans effet si le produit y est déjà ou si la liste est complète. */
export const withItem = (items: RfqItem[], product: { slug: string; title: string }): RfqItem[] =>
  !isProductSlug(product.slug) || hasItem(items, product.slug) || isFull(items)
    ? items
    : [...items, { slug: product.slug, title: clean(product.title, TITLE_MAX_LENGTH) || product.slug, quantity: '' }]

export const withoutItem = (items: RfqItem[], slug: string): RfqItem[] => items.filter((item) => item.slug !== slug)

export const withoutItems = (items: RfqItem[], slugs: string[]): RfqItem[] =>
  items.filter((item) => !slugs.includes(item.slug))

/** Saisie en cours : longueur bornée, espaces conservés (nettoyés à l'envoi). */
export const withQuantity = (items: RfqItem[], slug: string, quantity: string): RfqItem[] =>
  items.map((item) => (item.slug === slug ? { ...item, quantity: quantity.slice(0, QUANTITY_MAX_LENGTH) } : item))

export const countLabel = (count: number): string => `${count} produit${count > 1 ? 's' : ''}`
