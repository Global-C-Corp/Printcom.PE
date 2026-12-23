'use client'

import { useSyncExternalStore } from 'react'

import { CONSENT_EVENT, consentState, openConsent, setConsent, type ConsentState } from '@/lib/analytics'

const subscribe = (onChange: () => void) => {
  window.addEventListener(CONSENT_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}
// Rendu serveur et production avant le lancement : rien n'est affiché.
const serverState = (): ConsentState => 'off'
export const useConsentState = () => useSyncExternalStore(subscribe, consentState, serverState)

const button =
  'inline-flex min-h-44 items-center rounded-full border border-border-strong bg-surface px-20 text-14 hover:bg-surface-alt'

/**
 * Bannière de consentement (Consent Mode v2, mode Basic) : refuser est aussi simple qu'accepter, aucun
 * choix présélectionné, la page reste utilisable. Texte provisoire, à valider avec les textes légaux
 * (Phase 05) ; n'atteint pas la production avant le lancement.
 */
export function ConsentBanner() {
  const state = useConsentState()
  if (state !== 'ask') return null
  return (
    <section
      aria-label="Mesure d'audience"
      className="fixed inset-x-0 bottom-0 z-(--z-header) border-t border-border bg-surface shadow-md"
    >
      <div className="mx-auto flex max-w-wide flex-col gap-12 px-16 py-16 md:flex-row md:items-center md:justify-between md:px-24">
        <p className="text-14">
          [À VALIDER] Nous mesurons l’audience du site avec Google Analytics, uniquement avec votre accord. Votre
          choix est modifiable à tout moment depuis le pied de page.
        </p>
        <div className="flex shrink-0 gap-12">
          <button type="button" className={button} onClick={() => setConsent('denied')}>
            Refuser
          </button>
          <button type="button" className={button} onClick={() => setConsent('granted')}>
            Accepter
          </button>
        </div>
      </div>
    </section>
  )
}

/** Retrait ou modification du consentement, depuis le pied de page. */
export function ConsentSettings() {
  const state = useConsentState()
  if (state === 'off') return null
  return (
    <button type="button" onClick={openConsent} className="hover:text-text hover:underline">
      Mesure d’audience
    </button>
  )
}
