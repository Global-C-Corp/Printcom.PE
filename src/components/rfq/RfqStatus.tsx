'use client'

import { countLabel } from '@/lib/rfq'

import { useHydrated, useRfqAnnouncement, useRfqItems } from './store'

/** Nombre de produits de « Ma demande », à côté de « Obtenir mon devis » dans l'en-tête. */
export function RfqCount() {
  const items = useRfqItems()
  const hydrated = useHydrated()
  if (!hydrated || items.length === 0) return null
  return (
    <>
      <span aria-hidden="true" className="ml-8 rounded-full bg-surface px-8 text-12 font-medium text-text">
        {items.length}
      </span>
      <span className="sr-only">, {countLabel(items.length)} dans ma demande</span>
    </>
  )
}

/** Zone de statut unique du site : ajout, retrait, liste complète (annonce polie). */
export function RfqAnnouncer() {
  const message = useRfqAnnouncement()
  return (
    <p role="status" aria-live="polite" className="sr-only">
      {message}
    </p>
  )
}
