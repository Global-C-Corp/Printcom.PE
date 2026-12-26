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
import { DaisyFooter, DaisyHeader } from '@/components/experiments/daisyui/DaisySiteChrome'
import { hasCampaignContent } from '@/lib/campaign-content'
import { getCampaigns, getDiscoveryProducts, getFamilyCards } from '@/lib/data'
import { homeCollections, homeFamilies } from '@/lib/home-content'
import { isProduction } from '@/lib/launch'

/**
 * Page d'essai : homepage rendue avec le design system daisyUI (demande du propriétaire du
 * 26/12/2026), avec son propre en-tête et son propre pied de page en composants daisyUI (mise en page
 * du groupe `(essais)`). Local et previews seulement : 404 en production (décidé au build), jamais
 * indexable, absente du sitemap et de la navigation. La homepage `/` (V7 avec Product Discovery V3),
 * l'en-tête et le pied de page du site restent la référence validée et ne sont pas modifiés. Retrait de
 * l'essai : supprimer le dossier src/app/(essais), src/components/experiments/daisyui,
 * src/styles/experiments, le bloc `@plugin 'daisyui'` et l'import des primitives dans globals.css,
 * l'export de `LINKS` dans SiteHeader.tsx si rien d'autre ne l'emploie, puis la dépendance.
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
    <>
      <a
        href="#contenu"
        className="sr-only z-(--z-menu) rounded-field bg-primary px-16 py-8 text-primary-content focus:not-sr-only focus:fixed focus:left-16 focus:top-16"
      >
        Aller au contenu
      </a>
      <DaisyHeader />
      <main id="contenu" tabIndex={-1} className="flex-1 focus:outline-none">
        <p
          role="note"
          className="border-b border-base-300 px-16 py-8 text-center text-dx-sm text-pretty md:px-24"
        >
          Essai de design system : daisyUI 5, thème « light ». Page de travail, hors production.
        </p>
        {/* Sections en bandes pleine largeur, chacune avec le conteneur de page (primitives). */}
        <DaisyHero />
        <DaisyDiscovery families={homeFamilies(families)} products={products} />
        <DaisyBrandValue />
        <DaisyUniverses />
        <DaisyCollections collections={homeCollections(campaigns, hasCampaignContent)} />
        <DaisyConversion />
        <DaisyFaq />
      </main>
      <DaisyFooter />
    </>
  )
}
