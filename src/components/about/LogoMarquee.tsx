'use client'

import { useState } from 'react'

/**
 * Logo Marquee de la bannière logistique (À propos V5, section 06 ; Technical SEO V1, « Composants et
 * confiance »). Les noms sont rendus côté serveur dans le HTML initial (première liste, lue par les
 * technologies d'assistance) ; la copie qui assure la boucle est `aria-hidden`. Défilement par CSS
 * `transform`, sans dépendance ; hauteur fixe : aucun décalage. Bouton de pause accessible au clavier
 * (WCAG 2.2.2), état de pause prioritaire sur le raccourci `animation` ; mouvement réduit : liste
 * statique sur plusieurs lignes, ni copie ni bouton.
 *
 * Placeholders typographiques acceptés provisoirement (décision du 24/12/2026) : les logos officiels
 * remplaceront les noms après vérification des droits, dans la phase médias.
 */
export function LogoMarquee({ names }: { names: readonly string[] }) {
  const [paused, setPaused] = useState(false)
  const item = 'whitespace-nowrap text-21 font-semibold'
  const list = 'flex min-w-full shrink-0 items-center justify-around gap-48 px-24'
  return (
    <div className="flex min-w-0 items-center gap-12">
      <div className="min-w-0 flex-1 overflow-hidden">
        <div
          className={`flex motion-safe:w-max motion-safe:animate-[pc-marquee_40s_linear_infinite] ${paused ? '[animation-play-state:paused]!' : ''}`}
        >
          <ul
            className={`${list} min-h-48 motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-start motion-reduce:gap-y-8 motion-reduce:px-0`}
          >
            {names.map((name) => (
              <li key={name} className={item}>
                {name}
              </li>
            ))}
          </ul>
          <ul aria-hidden="true" className={`${list} motion-reduce:hidden`}>
            {names.map((name) => (
              <li key={name} className={item}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={
          paused
            ? 'Reprendre le défilement des transporteurs'
            : 'Mettre en pause le défilement des transporteurs'
        }
        className="inline-flex size-48 shrink-0 items-center justify-center rounded-full border border-border-strong hover:bg-surface-alt motion-reduce:hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={paused ? 'M8 5l11 7-11 7z' : 'M9 5v14M15 5v14'} />
        </svg>
      </button>
    </div>
  )
}
