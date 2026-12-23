import Link from 'next/link'

import type { Card } from '@/lib/data'

import { MediaImage } from './MediaImage'
import { AddToRequest } from './rfq/AddToRequest'

/**
 * Carte produit (T7) : image, nom, lien, action, jamais de prix.
 * - `link` (pages famille, associés, collections) : toute la carte mène à la fiche.
 * - `select` (catalogue interactif) : action principale « Ajouter à ma demande », sans navigation ;
 *   le nom et « Découvrir le produit » restent des liens HTML natifs, distincts du bouton (aucun
 *   contrôle imbriqué). Produit sélectionné : badge et contour.
 */
export function ProductCard({
  card,
  headingLevel = 'h3',
  priority = false,
  variant = 'link',
}: {
  card: Card
  headingLevel?: 'h2' | 'h3'
  /** Image LCP seulement (première carte visible sans défilement). */
  priority?: boolean
  variant?: 'link' | 'select'
}) {
  const Heading = headingLevel
  const select = variant === 'select'
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface ${
        select ? 'has-[[data-selected]]:border-action has-[[data-selected]]:ring-1 has-[[data-selected]]:ring-action' : ''
      }`}
    >
      <div className="relative aspect-[4/3] bg-surface-alt">
        <MediaImage
          image={card.image}
          fill
          priority={priority}
          sizes={
            select
              ? '(min-width: 1069px) 260px, (min-width: 735px) 33vw, 50vw'
              : '(min-width: 1069px) 280px, (min-width: 735px) 33vw, 50vw'
          }
        />
      </div>
      <div className="flex flex-1 flex-col gap-8 p-12 md:p-16">
        <Heading className="text-17 font-medium">
          <Link
            href={card.href}
            className={select ? 'hover:underline' : "after:absolute after:inset-0 after:content-['']"}
          >
            {card.title}
          </Link>
        </Heading>
        {select ? (
          <div className="mt-auto flex flex-col gap-8">
            <Link href={card.href} className="inline-flex min-h-44 items-center text-14 underline">
              Découvrir le produit<span className="sr-only"> : {card.title}</span>
            </Link>
            <AddToRequest slug={card.slug} title={card.title} />
          </div>
        ) : (
          <span aria-hidden="true" className="mt-auto text-14 text-muted group-hover:underline">
            Voir le produit
          </span>
        )}
      </div>
    </article>
  )
}

/** Grille de cartes : 2 colonnes mobile, 3 tablette, 4 desktop (T7). */
export function CardGrid({ children }: { children: React.ReactNode }) {
  return <ul className="grid grid-cols-2 gap-12 md:grid-cols-3 md:gap-16 lg:grid-cols-4 lg:gap-24">{children}</ul>
}

/**
 * Grille du catalogue interactif : largeur de la zone produits (requête de conteneur), 2 colonnes
 * sur mobile, 3 dès que la zone le permet.
 */
export function SelectGrid({ children }: { children: React.ReactNode }) {
  return <ul className="grid grid-cols-2 gap-12 @min-[620px]:grid-cols-3 @min-[620px]:gap-16">{children}</ul>
}
