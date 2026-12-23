'use client'

import Link from 'next/link'
import { useRef } from 'react'

import { countLabel } from '@/lib/rfq'
import { paths } from '@/lib/urls'
import { WHATSAPP_NUMBER, whatsappHref } from '@/lib/whatsapp'

import { rfq, useHydrated, useRfqItems } from './store'

/**
 * Liste « Ma demande » (RFQBasket, CDC T7, T11) : produits sélectionnés, retrait explicite, puis
 * « Obtenir mon devis » / « Continuer sur WhatsApp » (décision du propriétaire, 23/12/2026 : remplace
 * « Continuer ma sélection »). Non transactionnelle : ni prix, ni quantité imposée, ni engagement
 * d'achat. Utilisée dans la colonne droite du catalogue et dans le panneau mobile. Après un retrait,
 * le focus passe au produit suivant, sinon au titre de la liste.
 */
export function RfqBasket({ headingId, previewNotes }: { headingId: string; previewNotes: boolean }) {
  const items = useRfqItems()
  const hydrated = useHydrated()
  const whatsapp = whatsappHref(WHATSAPP_NUMBER, hydrated ? items : [])
  const headingRef = useRef<HTMLHeadingElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const remove = (index: number, slug: string) => {
    rfq.remove(slug)
    requestAnimationFrame(() => {
      const buttons = listRef.current?.querySelectorAll<HTMLButtonElement>('button[data-remove]')
      const next = buttons?.[Math.min(index, (buttons?.length ?? 1) - 1)]
      ;(next ?? headingRef.current)?.focus()
    })
  }

  return (
    <div className="flex flex-col gap-16">
      <div className="flex items-baseline justify-between gap-8">
        <h2 id={headingId} ref={headingRef} tabIndex={-1} className="text-21 font-semibold focus:outline-none">
          Ma demande
        </h2>
        {hydrated && items.length > 0 && <span className="text-14 text-muted">{countLabel(items.length)}</span>}
      </div>

      {!hydrated ? (
        <p className="text-14 text-muted">Chargement de votre sélection…</p>
      ) : items.length === 0 ? (
        <p className="text-14 text-muted">
          Aucun produit sélectionné. Ajoutez des produits avec « Ajouter à ma demande », ou décrivez directement votre
          besoin.
        </p>
      ) : (
        <ul ref={listRef} className="flex flex-col divide-y divide-border border-y border-border">
          {items.map((item, index) => (
            <li key={item.slug} className="flex items-center justify-between gap-8 py-8">
              <Link href={paths.product(item.slug)} className="min-w-0 text-14 hover:underline">
                {item.title}
              </Link>
              <button
                type="button"
                data-remove
                onClick={() => remove(index, item.slug)}
                className="inline-flex min-h-44 shrink-0 items-center rounded-sm px-8 text-14 underline hover:bg-surface-alt"
              >
                Retirer<span className="sr-only"> {item.title} de ma demande</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-col gap-8">
        <Link
          href={paths.quote()}
          className="inline-flex min-h-48 items-center justify-center rounded-full bg-action px-24 text-17 text-on-action hover:bg-action-hover"
        >
          Obtenir mon devis
        </Link>
        {whatsapp ? (
          // Lien simple vers WhatsApp : le message prérempli reprend la liste (produits et quantités).
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-44 items-center justify-center rounded-full border border-border-strong px-20 text-14 hover:bg-surface-alt"
          >
            Continuer sur WhatsApp<span className="sr-only"> (nouvelle fenêtre)</span>
          </a>
        ) : (
          previewNotes && (
            <p className="rounded-full border border-dashed border-border-strong px-20 py-8 text-center text-12 text-muted">
              [À VALIDER] « Continuer sur WhatsApp » : numéro officiel à fournir
            </p>
          )
        )}
      </div>
      <p className="text-12 text-muted">Liste sans prix ni engagement d’achat.</p>
    </div>
  )
}
