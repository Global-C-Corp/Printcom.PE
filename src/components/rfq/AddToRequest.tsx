'use client'

import Link from 'next/link'

import { countLabel } from '@/lib/rfq'
import { paths } from '@/lib/urls'

import { rfq, useHydrated, useRfqItems } from './store'

/**
 * Bouton « Ajouter à ma demande » (CDC T7, T9) : sélection immédiate, sans navigation ; une fois le
 * produit dans la liste, le même bouton devient « Retirer de ma demande » (le focus reste en place,
 * le changement est annoncé). Distinct des liens vers la fiche : aucun contrôle imbriqué. Sans
 * JavaScript, le formulaire mène à la demande de devis avec ce produit présélectionné.
 */
export function AddToRequest({
  slug,
  title,
  variant = 'card',
}: {
  slug: string
  title: string
  /** card : catalogue (badge sur la carte) ; product : fiche produit (état et lien vers la liste). */
  variant?: 'card' | 'product'
}) {
  const items = useRfqItems()
  const hydrated = useHydrated()
  const selected = items.some((item) => item.slug === slug)

  const button =
    variant === 'card'
      ? 'inline-flex min-h-44 w-full items-center justify-center rounded-full px-16 text-14'
      : 'inline-flex min-h-48 items-center justify-center rounded-full px-24 text-17'
  const style = selected
    ? 'border border-border-strong bg-surface hover:bg-surface-alt'
    : variant === 'card'
      ? 'bg-action text-on-action hover:bg-action-hover'
      : 'border border-border-strong bg-surface hover:bg-surface-alt'

  return (
    <>
      {variant === 'card' && selected && (
        <span className="absolute left-8 top-8 rounded-full bg-action px-12 py-4 text-12 font-medium text-on-action">
          <span aria-hidden="true">✓ </span>Dans ma demande
        </span>
      )}
      <form
        action={paths.quote()}
        method="get"
        onSubmit={(event) => {
          event.preventDefault()
          if (selected) rfq.remove(slug)
          else rfq.add({ slug, title })
        }}
        className={variant === 'product' ? 'contents' : undefined}
      >
        <input type="hidden" name="produit" value={slug} />
        <button type="submit" data-selected={selected || undefined} className={`${button} ${style}`}>
          {selected ? 'Retirer de ma demande' : 'Ajouter à ma demande'}
          {variant === 'card' && <span className="sr-only"> : {title}</span>}
        </button>
      </form>
      {variant === 'product' && hydrated && selected && (
        <p className="basis-full text-14">
          <span aria-hidden="true">✓ </span>Ce produit est dans votre demande ({countLabel(items.length)}).{' '}
          <Link href={paths.quote()} className="underline">
            Voir ma demande
          </Link>
        </p>
      )}
    </>
  )
}
