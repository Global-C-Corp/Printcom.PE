'use client'

import { useSyncExternalStore } from 'react'

import {
  countLabel,
  hasItem,
  isFull,
  parseRfq,
  RFQ_KEY,
  RFQ_MAX_ITEMS,
  serializeRfq,
  withItem,
  withoutItem,
  withoutItems,
  withQuantity,
  type RfqItem,
} from '@/lib/rfq'

/**
 * État partagé de la liste « Ma demande » (CDC T7, T9) : une seule source, gardée dans le stockage
 * local, synchronisée entre les onglets. La sélection survit aux filtres, à la pagination et à la
 * navigation. Rendu serveur : liste vide, puis état réel après hydratation (aucune URL indexable).
 * Chaque changement est annoncé par la zone de statut unique (RfqAnnouncer).
 */

const EMPTY: RfqItem[] = []
let items: RfqItem[] | null = null
let announcement = ''
const listeners = new Set<() => void>()

const read = (): RfqItem[] => {
  if (items === null) {
    try {
      items = parseRfq(localStorage.getItem(RFQ_KEY))
    } catch {
      items = EMPTY
    }
  }
  return items
}

const emit = () => listeners.forEach((listener) => listener())

const save = (next: RfqItem[], message?: string) => {
  items = next
  try {
    localStorage.setItem(RFQ_KEY, serializeRfq(next))
  } catch {
    // Stockage indisponible (navigation privée stricte) : la liste vaut pour cette page seulement.
  }
  if (message) announcement = message
  emit()
}

const announce = (message: string) => {
  announcement = message
  emit()
}

const onStorage = (event: StorageEvent) => {
  if (event.key !== RFQ_KEY && event.key !== null) return
  items = null
  emit()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  if (listeners.size === 1) window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener('storage', onStorage)
  }
}

const left = (next: RfqItem[]) => (next.length ? `${countLabel(next.length)} dans ma demande.` : 'Ma demande est vide.')

export const rfq = {
  add(product: { slug: string; title: string }, { silent = false } = {}) {
    const current = read()
    if (hasItem(current, product.slug)) return
    if (isFull(current)) {
      announce(`Liste complète : ${RFQ_MAX_ITEMS} produits au maximum.`)
      return
    }
    const next = withItem(current, product)
    save(next, silent ? undefined : `${product.title} ajouté à ma demande. ${left(next)}`)
  },
  remove(slug: string) {
    const current = read()
    const removed = current.find((item) => item.slug === slug)
    if (!removed) return
    const next = withoutItem(current, slug)
    save(next, `${removed.title} retiré de ma demande. ${left(next)}`)
  },
  /** Produits refusés par le serveur (dépubliés depuis la sélection). */
  removeMany(slugs: string[]) {
    save(withoutItems(read(), slugs))
  },
  setQuantity(slug: string, quantity: string) {
    save(withQuantity(read(), slug, quantity))
  },
  clear() {
    save(EMPTY)
  },
}

export const useRfqItems = (): RfqItem[] => useSyncExternalStore(subscribe, read, () => EMPTY)

export const useRfqAnnouncement = (): string => useSyncExternalStore(subscribe, () => announcement, () => '')

const noop = () => () => {}

/** Vrai après hydratation : avant, la liste réelle n'est pas encore lue. */
export const useHydrated = (): boolean => useSyncExternalStore(noop, () => true, () => false)
