import { createElement, type ComponentType } from 'react'

import { EditorialLanding } from '@/components/campaign/EditorialLanding'
import { ReferenceLanding, type LandingProps } from '@/components/campaign/ReferenceLanding'

/**
 * Landing pages dédiées, une par collection (CDC T10, 23/12/2026) : composant codé dans Git, qui
 * compose les blocs du socle (CampaignSections.tsx) selon sa structure et sa direction artistique,
 * à partir de son brief validé, indexé ici par le slug de la collection. Une collection absente de
 * cette liste utilise la composition de référence.
 *
 * Les quatre briefs éditoriaux du 23/12/2026 partagent la même structure (architecture V5.2, huit
 * blocs) et aucune direction artistique propre n'est encore définie (axe design system reporté) :
 * même composition éditoriale, textes propres à chaque collection. Une direction validée remplace
 * l'entrée de la collection par son propre composant.
 */
const DEDICATED: Readonly<Record<string, ComponentType<LandingProps>>> = {
  ramadan: EditorialLanding, // brief éditorial V7
  'nouvel-an-amazigh': EditorialLanding, // brief éditorial V1
  'brand-activation': EditorialLanding, // brief éditorial V1
  'coupe-du-monde': EditorialLanding, // brief éditorial V1
}

/** Point d'entrée unique : landing dédiée de la collection, sinon composition de référence. */
export function CollectionLanding(props: LandingProps) {
  return createElement(DEDICATED[props.campaign.slug] ?? ReferenceLanding, props)
}
