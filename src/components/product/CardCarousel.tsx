import { ProductCard } from '@/components/ProductCard'
import type { Card } from '@/lib/data'

/**
 * Carrousel de cartes (fiche V5.1, sections 5 et 6) : liste HTML de liens natifs, défilement
 * horizontal CSS (scroll-snap), sans JavaScript ; au clavier, chaque carte reçoit le focus et le
 * navigateur la fait défiler. Aucune liste : aucune section. Style définitif : phase UI/UX.
 */
export function CardCarousel({ id, title, cards }: { id: string; title: string; cards: Card[] }) {
  if (cards.length === 0) return null
  return (
    <section aria-labelledby={id} className="mt-64">
      <h2 id={id} className="text-28 font-semibold">
        {title}
      </h2>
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
    </section>
  )
}
