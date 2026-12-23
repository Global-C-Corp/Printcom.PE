import { createElement, type ComponentType } from 'react'

import { ReferenceLanding, type LandingProps } from '@/components/campaign/ReferenceLanding'

/**
 * Landing pages dédiées, une par collection (CDC T10, 23/12/2026) : composant codé dans Git, qui
 * compose les blocs du socle (CampaignSections.tsx) selon sa structure et sa direction artistique,
 * à partir de son brief commercial et UI/UX validé, indexé ici par le slug de la collection. Une
 * collection absente de cette liste utilise la composition de référence. Aucune landing dédiée avant
 * le brief de la landing Ramadan.
 */
const DEDICATED: Readonly<Record<string, ComponentType<LandingProps>>> = {}

/** Point d'entrée unique : landing dédiée de la collection, sinon composition de référence. */
export function CollectionLanding(props: LandingProps) {
  return createElement(DEDICATED[props.campaign.slug] ?? ReferenceLanding, props)
}
