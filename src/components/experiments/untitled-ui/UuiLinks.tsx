'use client'

import { ArrowRight } from '@untitledui/icons'
import type { ReactNode } from 'react'

import { FamilyIcon } from './FamilyIcon'
import { underlined } from './primitives'
import { UuiRfqCount } from './UuiChrome'
import { Button } from './vendor/components/base/buttons/button'
import { cx } from './vendor/utils/cx'

/*
 * Boutons d'Untitled UI à icône, créés côté client. Le composant Button n'affiche une icône passée en
 * élément que si `isValidElement` la reconnaît ; un élément créé dans un Server Component peut arriver
 * sous forme de référence différée (constaté sur la preview : la flèche d'un lien de collection
 * manquait), que le bouton ignore. Ces composants ne reçoivent donc que des valeurs simples et créent
 * l'icône eux-mêmes.
 */

/**
 * Lien fléché souligné : bouton « link-color », soulignement permanent (demande du propriétaire du
 * 26/12/2026 pour « Découvrir la catégorie », étendue aux autres liens fléchés) ; libellé replié s'il
 * dépasse sa colonne (le bouton l'interdit par défaut).
 */
export function ArrowLink({
  href,
  describedBy,
  className,
  children,
}: {
  href: string
  describedBy?: string
  className?: string
  children: ReactNode
}) {
  return (
    <Button
      href={href}
      color="link-color"
      size="lg"
      aria-describedby={describedBy}
      iconTrailing={<ArrowRight data-icon="trailing" />}
      className={cx(underlined, 'whitespace-normal text-left', className)}
    >
      {children}
    </Button>
  )
}

/** Lien de famille du pied de page : bouton « link-gray », icône de la famille, libellé replié. */
export function FamilyLink({ href, slug, children }: { href: string; slug: string; children: ReactNode }) {
  return (
    <Button
      href={href}
      color="link-gray"
      size="lg"
      iconLeading={<FamilyIcon slug={slug} data-icon="leading" />}
      className="whitespace-normal text-left"
    >
      {children}
    </Button>
  )
}

/** « Obtenir mon devis » de l'en-tête, avec le nombre de produits de « Ma demande ». */
export function QuoteButton({ href, label }: { href: string; label: string }) {
  return (
    <Button href={href} color="primary" size="md" iconTrailing={<UuiRfqCount />} className="hidden shrink-0 md:inline-flex">
      {label}
    </Button>
  )
}
