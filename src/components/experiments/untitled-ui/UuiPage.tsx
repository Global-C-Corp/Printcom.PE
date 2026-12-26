import { hasCampaignContent } from '@/lib/campaign-content'
import { getCampaigns, getDiscoveryProducts, getFamilyCards } from '@/lib/data'
import { homeCollections, homeFamilies } from '@/lib/home-content'

import {
  UuiCollections,
  UuiConversion,
  UuiDiscovery,
  UuiFaq,
  UuiHero,
  UuiUniverses,
} from './HomeUntitled'
import { UuiFooter, UuiHeader } from './UuiSiteChrome'

/**
 * Contenu de la page d'essai /essais/untitled-ui (route : src/app/(essai-untitled-ui)). Placé dans le
 * dossier de l'essai, seul lu par sa feuille de style : ses classes y sont compilées. Mêmes données
 * que la homepage (familles, collections, produits publiés) ; section Brand Value retirée de l'essai à
 * la demande du propriétaire (26/12/2026).
 */
export async function UntitledHomeTrial() {
  const [families, campaigns, products] = await Promise.all([
    getFamilyCards(),
    getCampaigns(),
    getDiscoveryProducts(),
  ])
  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-50 rounded-lg bg-brand-solid px-4 py-3 text-md font-semibold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Aller au contenu
      </a>
      <UuiHeader />
      <main id="contenu" tabIndex={-1} className="flex-1 focus:outline-none">
        <p role="note" className="border-b border-secondary bg-primary px-4 py-3 text-center text-sm text-pretty text-tertiary md:px-8">
          Essai de design system : Untitled UI React (version gratuite, licence MIT), police Inter et palette native.
          Page de travail, hors production.
        </p>
        <UuiHero />
        <UuiDiscovery families={homeFamilies(families)} products={products} />
        <UuiUniverses />
        <UuiCollections collections={homeCollections(campaigns, hasCampaignContent)} />
        <UuiConversion />
        <UuiFaq />
      </main>
      <UuiFooter />
    </>
  )
}
