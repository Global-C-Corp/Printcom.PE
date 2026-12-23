'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import { useConsentState } from '@/components/Consent'
import { countLabel } from '@/lib/rfq'
import { paths } from '@/lib/urls'

import { RfqBasket } from './RfqBasket'
import { useHydrated, useRfqItems } from './store'

/**
 * Colonne droite du catalogue interactif (desktop, CDC T7) : la liste reste visible sous l'en-tête
 * fixe pendant le défilement. La hauteur de l'en-tête varie (familles publiées sur une ou deux
 * lignes) : elle est mesurée plutôt que supposée.
 */
export function RfqDesktopPanel() {
  const [top, setTop] = useState(16)
  useEffect(() => {
    const header = document.querySelector<HTMLElement>('body > header')
    if (!header) return
    const update = () => setTop(header.offsetHeight + 16)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(header)
    return () => observer.disconnect()
  }, [])
  return (
    <aside aria-labelledby="ma-demande" className="hidden lg:block">
      <div
        className="sticky overflow-y-auto rounded-xl border border-border p-16"
        style={{ top, maxHeight: `calc(100dvh - ${top + 16}px)` }}
      >
        <RfqBasket headingId="ma-demande" />
      </div>
    </aside>
  )
}

/**
 * Barre « Ma demande » persistante (mobile et tablette, CDC T7) : nombre de produits, accès à la liste
 * dans un panneau modal natif (Échap, retour du focus) et « Obtenir mon devis ». Pendant que la
 * bannière de consentement occupe le bas de l'écran, la barre s'efface pour ne jamais masquer un
 * élément focalisé (WCAG 2.4.11) ; « Obtenir mon devis » et le compteur restent dans l'en-tête.
 */
export function RfqMobileBar() {
  const items = useRfqItems()
  const hydrated = useHydrated()
  const consent = useConsentState()
  const dialog = useRef<HTMLDialogElement>(null)
  const close = () => dialog.current?.close()
  return (
    <>
      <div data-rfq-bar hidden={consent === 'ask'} className="fixed inset-x-0 bottom-0 z-(--z-header) border-t border-border bg-surface shadow-md lg:hidden">
        <div className="mx-auto flex max-w-wide items-center gap-12 px-16 py-8 md:px-24">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
            className="inline-flex min-h-48 flex-1 items-center rounded-full border border-border-strong px-16 text-left text-14 hover:bg-surface-alt"
          >
            Ma demande
            <span className="ml-4 text-muted">· {hydrated ? countLabel(items.length) : '…'}</span>
          </button>
          <Link
            href={paths.quote()}
            className="inline-flex min-h-48 shrink-0 items-center rounded-full bg-action px-20 text-14 text-on-action hover:bg-action-hover"
          >
            Obtenir mon devis
          </Link>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="ma-demande-mobile"
        // Clic sur le fond (hors du panneau) : fermeture, comme Échap.
        onClick={(event) => {
          if (event.target === dialog.current) close()
        }}
        className="m-0 mt-auto max-h-[85dvh] w-full max-w-none rounded-t-xl bg-surface text-text backdrop:bg-text/40"
      >
        <div className="flex flex-col gap-8 p-16 md:px-24">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={close}
              className="inline-flex min-h-44 items-center rounded-full px-12 text-14 underline hover:bg-surface-alt"
            >
              Fermer
            </button>
          </div>
          <RfqBasket headingId="ma-demande-mobile" onContinue={close} />
        </div>
      </dialog>
    </>
  )
}
