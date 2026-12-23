import type { ReactNode } from 'react'

import { ProductCard } from '@/components/ProductCard'
import type { Card } from '@/lib/data'

/**
 * Carrousel de cartes (fiche V5.1, sections 5 et 6) : liste HTML de liens natifs, défilement
 * horizontal CSS (scroll-snap), sans JavaScript ; au clavier, chaque carte reçoit le focus et le
 * navigateur la fait défiler. Aucune liste : aucune section. Style définitif : phase UI/UX.
 * Repris par le catalogue contextuel des landing pages Collections (introduction facultative).
 */
export function CardCarousel({
  id,
  title,
  cards,
  intro,
  footer,
}: {
  id: string
  title: string
  cards: Card[]
  intro?: ReactNode
  /** Contenu affiché sous le carrousel (lien d'action). */
  footer?: ReactNode
}) {
  if (cards.length === 0) return null
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className="mt-64 scroll-mt-80">
      <h2 id={`${id}-titre`} className="text-28 font-semibold">
        {title}
      </h2>
      {intro && <p className="mt-12 max-w-reading text-17 text-muted">{intro}</p>}
      <ul className="-mx-16 mt-24 flex snap-x snap-mandatory gap-16 overflow-x-auto scroll-px-16 px-16 pb-16 md:mx-0 md:scroll-px-0 md:px-0">
        {cards.map((card) => (
          <li
            key={card.href}
            className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-[calc((100%-48px)/4)]"
          >
            <ProductCard card={card} />
          </li>
        ))}
      </ul>
      {footer}
    </section>
  )
}
