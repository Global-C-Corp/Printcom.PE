import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import {
  DaisyBrandValue,
  DaisyCollections,
  DaisyConversion,
  DaisyDiscovery,
  DaisyFaq,
  DaisyHero,
  DaisyUniverses,
} from '@/components/experiments/daisyui/HomeDaisy'
import { hasCampaignContent } from '@/lib/campaign-content'
import { getCampaigns, getDiscoveryProducts, getFamilyCards } from '@/lib/data'
import { homeCollections, homeFamilies } from '@/lib/home-content'
import { isProduction } from '@/lib/launch'

/**
 * Page d'essai : homepage rendue avec le design system daisyUI (demande du propriétaire du
 * 26/12/2026). Local et previews seulement : 404 en production (décidé au build), jamais indexable,
 * absente du sitemap et de la navigation. La homepage `/` (V7 avec Product Discovery V3) reste la
 * référence validée et n'est pas modifiée. Retrait de l'essai : supprimer ce dossier,
 * src/components/experiments/daisyui, src/styles/experiments, le bloc `@plugin 'daisyui'` et l'import
 * des primitives dans globals.css, puis la dépendance.
 */
export async function generateMetadata(): Promise<Metadata> {
  if (isProduction()) notFound()
  return {
    title: 'Essai daisyUI — homepage',
    robots: { index: false, follow: false },
  }
}

export default async function DaisyHomeTrial() {
  if (isProduction()) notFound()
  const [families, campaigns, products] = await Promise.all([
    getFamilyCards(),
    getCampaigns(),
    getDiscoveryProducts(),
  ])
  return (
    <div data-theme="light" className="bg-base-100 text-base-content">
      <p
        role="note"
        className="border-b border-base-300 px-16 py-8 text-center text-dx-sm text-pretty md:px-24"
      >
        Essai de design system : daisyUI 5, thème « light ». Page de travail, hors production.
      </p>
      {/* Sections en bandes pleine largeur, chacune avec son conteneur de 1280 px (HomeDaisy). */}
      <DaisyHero />
      <DaisyDiscovery families={homeFamilies(families)} products={products} />
      <DaisyBrandValue />
      <DaisyUniverses />
      <DaisyCollections collections={homeCollections(campaigns, hasCampaignContent)} />
      <DaisyConversion />
      <DaisyFaq />
    </div>
  )
}
