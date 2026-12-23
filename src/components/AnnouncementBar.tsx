'use client'

import { useEffect, useRef } from 'react'

/** Texte et destination approuvés par le propriétaire (23/12/2026, CDC Partie V). */
export const ANNOUNCEMENT = {
  text: 'Vous n’avez ni le temps ni la tête à configurer vos impressions ? On vous facilite la tâche. Envoyez-nous simplement vos besoins par e-mail.',
  cta: 'Envoyer ma demande',
  href: 'mailto:sales@printcom.ma',
} as const

/** Défilement minimal avant de masquer ou de réafficher le bandeau : évite les clignotements. */
const TOLERANCE = 6

/**
 * Bandeau d'annonce commerciale, au-dessus de la navigation (décision du 23/12/2026). Rendu côté
 * serveur dans l'en-tête fixe : sa hauteur fait partie de la mise en page dès l'affichage, sans
 * décalage. Visible à l'arrivée ; masqué en descendant, réaffiché en remontant. Le masquage déplace
 * l'en-tête entier vers le haut de la hauteur du bandeau (`translate`, sans recalcul de la mise en
 * page) : navigation principale et barre des familles restent fixes et visibles.
 *
 * Variables publiées sur <html> pour les éléments qui se placent sous l'en-tête (colonnes fixes du
 * catalogue, menu mobile) : `--pc-announce-h` (hauteur du bandeau) et, quand il est masqué,
 * `data-announce="hidden"`, qui donne `--pc-announce-shift` (globals.css).
 *
 * Un focus clavier dans le bandeau le réaffiche (WCAG 2.4.11). Lien e-mail simple : aucune demande
 * créée dans l'admin, aucun événement de mesure.
 */
export function AnnouncementBar() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const bar = ref.current
    if (!bar) return
    const root = document.documentElement
    let height = bar.offsetHeight
    const measure = () => {
      height = bar.offsetHeight
      root.style.setProperty('--pc-announce-h', `${height}px`)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(bar)

    let hidden = false
    let last = Math.max(0, window.scrollY)
    let frame = 0
    const apply = (next: boolean) => {
      if (next === hidden) return
      hidden = next
      if (next) root.dataset.announce = 'hidden'
      else delete root.dataset.announce
    }
    const update = () => {
      frame = 0
      const y = Math.max(0, window.scrollY)
      // En haut de page, le bandeau est à sa place : toujours visible (aucun vide sous l'en-tête).
      if (y <= height) {
        apply(false)
        last = y
        return
      }
      // Rebond élastique en bas de page (iOS) : ignoré.
      if (y > document.documentElement.scrollHeight - window.innerHeight) return
      const delta = y - last
      if (Math.abs(delta) < TOLERANCE) return
      if (!bar.contains(document.activeElement)) apply(delta > 0)
      last = y
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onFocus = () => apply(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    bar.addEventListener('focusin', onFocus)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      bar.removeEventListener('focusin', onFocus)
      if (frame) cancelAnimationFrame(frame)
      delete root.dataset.announce
      root.style.removeProperty('--pc-announce-h')
    }
  }, [])

  return (
    <div ref={ref} className="border-b border-border bg-surface-alt">
      <div className="mx-auto flex max-w-wide flex-wrap items-center justify-between gap-x-24 gap-y-8 px-16 py-8 md:px-24">
        <p className="min-w-0 flex-1 basis-448 text-14">{ANNOUNCEMENT.text}</p>
        <a
          href={ANNOUNCEMENT.href}
          className="inline-flex min-h-36 shrink-0 items-center rounded-full border border-border-strong bg-surface px-16 text-14 font-medium hover:bg-surface-strong"
        >
          {ANNOUNCEMENT.cta}
          {/* Distingue ce lien e-mail du bouton d'envoi du formulaire de devis, de même libellé. */}
          <span className="sr-only"> par e-mail</span>
        </a>
      </div>
    </div>
  )
}
