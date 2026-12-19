import Link from 'next/link'

import type { Card } from '@/lib/data'

import { MediaImage } from './MediaImage'

/** Carte produit (T7) : image, nom, lien, action, jamais de prix. Toute la carte est cliquable. */
export function ProductCard({
  card,
  headingLevel = 'h3',
  priority = false,
}: {
  card: Card
  headingLevel?: 'h2' | 'h3'
  /** Image LCP seulement (première carte visible sans défilement). */
  priority?: boolean
}) {
  const Heading = headingLevel
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-surface">
      <div className="relative aspect-[4/3] bg-surface-alt">
        <MediaImage
          image={card.image}
          fill
          priority={priority}
          sizes="(min-width: 1069px) 280px, (min-width: 735px) 33vw, 50vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-8 p-16">
        <Heading className="text-17 font-medium">
          <Link href={card.href} className="after:absolute after:inset-0 after:content-['']">
            {card.title}
          </Link>
        </Heading>
        <span aria-hidden="true" className="mt-auto text-14 text-muted group-hover:underline">
          Voir le produit
        </span>
      </div>
    </article>
  )
}

/** Grille de cartes : 2 colonnes mobile, 3 tablette, 4 desktop (T7). */
export function CardGrid({ children }: { children: React.ReactNode }) {
  return <ul className="grid grid-cols-2 gap-12 md:grid-cols-3 md:gap-16 lg:grid-cols-4 lg:gap-24">{children}</ul>
}
