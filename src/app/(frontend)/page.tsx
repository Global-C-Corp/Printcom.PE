import type { Metadata } from 'next'

import {
  BrandValueHome,
  CollectionCards,
  ProductDiscovery,
  HomeConversion,
  HomeFaq,
  HomeHero,
  Universes,
} from '@/components/home/HomeSections'
import { hasCampaignContent } from '@/lib/campaign-content'
import { getCampaigns, getDiscoveryProducts, getFamilyCards } from '@/lib/data'
import { HOME, HOME_MEDIA, homeCollections, homeFamilies } from '@/lib/home-content'
import { pageMetadata } from '@/lib/seo/metadata'
import { paths } from '@/lib/urls'

/**
 * Métadonnées V7 (docs/homepage-v7/technical-seo.md) : title affiché tel quel, meta description
 * reprise en Open Graph, titre Open Graph propre, canonical `/`. Aucune image Open Graph tant qu'aucun
 * média réel n'est validé. Indexable seulement après le lancement (src/lib/launch.ts).
 */
export async function generateMetadata(): Promise<Metadata> {
  const metadata = pageMetadata({
    title: HOME.seo.title,
    absoluteTitle: true,
    description: HOME.seo.description,
    path: paths.home(),
  })
  // Next.js écrit la canonical de la racine sans barre finale (https://printcom.ma) : même adresse que
  // https://printcom.ma/ (RFC 3986, §6.2.3), annoncée telle quelle dans le sitemap.
  return { ...metadata, openGraph: { ...metadata.openGraph, title: HOME.seo.ogTitle } }
}

/**
 * Homepage V8 (26/12/2026) : refonte visuelle de la homepage V7 (textes verrouillés dans
 * src/lib/home-content, inchangés), grille de 12 colonnes pleine largeur par section, hero pleine
 * largeur, Product Discovery V3 (tous les produits publiés par famille, depuis Payload). Familles et
 * collections publiées lues dans Payload. Barre d'annonce, navigation et pied de page globaux
 * (layout). Graphe JSON-LD Organization et WebSite du layout réutilisé, sans entité ajoutée.
 */
export default async function HomePage() {
  const [families, campaigns, products] = await Promise.all([
    getFamilyCards(),
    getCampaigns(),
    getDiscoveryProducts(),
  ])
  return (
    <>
      <HomeHero image={HOME_MEDIA.hero} />
      <ProductDiscovery families={homeFamilies(families)} products={products} />
      <BrandValueHome />
      <Universes />
      <CollectionCards collections={homeCollections(campaigns, hasCampaignContent)} />
      <HomeConversion />
      <HomeFaq />
    </>
  )
}
