import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { UntitledHomeTrial } from '@/components/experiments/untitled-ui/UuiPage'
import { isProduction } from '@/lib/launch'

/**
 * Page d'essai : homepage rendue avec le design system open-source Untitled UI React (demande du
 * propriétaire du 26/12/2026, « Untitled UI Free Experiment V1 »), avec son propre en-tête et son
 * propre pied de page. Local et previews seulement : 404 en production (décidé au build), jamais
 * indexable, absente du sitemap et de la navigation. La homepage `/`, l'en-tête et le pied de page du
 * site restent la référence validée et ne sont pas modifiés. Retrait : docs/design-system/essai-untitled-ui.md.
 */
export async function generateMetadata(): Promise<Metadata> {
  if (isProduction()) notFound()
  return {
    title: 'Essai Untitled UI — homepage',
    robots: { index: false, follow: false },
  }
}

export default async function UntitledUiHomeTrial() {
  if (isProduction()) notFound()
  return <UntitledHomeTrial />
}
