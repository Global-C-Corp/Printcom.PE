import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { StructureGate, StructureMarker } from '@/components/about/AboutStructure'
import { Container } from '@/components/Container'
import {
  ExpoBrandValue,
  ExpoConversion,
  ExpoCrossSelling,
  ExpoFaq,
  ExpoHero,
  ExpoPortfolio,
  ExpoServices,
  ExpoSolutions,
  ExpoUseCases,
} from '@/components/expo/ExpoSections'
import { ExpoStructureBanner } from '@/components/expo/ExpoStructure'
import { JsonLd } from '@/components/JsonLd'
import { structureModeAvailable } from '@/lib/about-content/structure'
import { getFamilyCards } from '@/lib/data'
import { env } from '@/lib/env'
import { EXPO, type ExpoProject, expoAvailable } from '@/lib/expo-content'
import { EXPO_STRUCTURE_SECTIONS } from '@/lib/expo-content/structure'
import { expoPage, graph } from '@/lib/seo/jsonld'
import { pageMetadata } from '@/lib/seo/metadata'
import { absoluteUrl, paths } from '@/lib/urls'

/**
 * Métadonnées de l'Editorial V2 (Technical SEO V1 actualisé) : title affiché tel quel, meta
 * description, Open Graph (title, description, type website, locale fr_MA), canonical de production
 * https://printcom.ma/expo (aussi en preview, comme « À propos »). Image Open Graph 1200 × 630 et carte
 * Twitter summary_large_image différées jusqu'aux médias réels. Robots : Launch Gate existant
 * (src/lib/launch.ts). Production : 404 avant autorisation d'ouverture.
 */
export async function generateMetadata(): Promise<Metadata> {
  if (!expoAvailable()) notFound()
  return pageMetadata({
    title: EXPO.seo.title,
    absoluteTitle: true,
    description: EXPO.seo.description,
    ogTitle: EXPO.seo.ogTitle,
    ogDescription: EXPO.seo.ogDescription,
    path: EXPO.seo.canonical,
  })
}

/**
 * Réalisations (section 06) : aucune réalisation documentée ni autorisée à ce jour ; aucune n'est
 * inventée. La section reste dans le code et n'apparaît dans le rendu public qu'avec des réalisations
 * documentées et autorisées (Editorial V2).
 */
const PROJECTS: readonly ExpoProject[] = []

type SearchParams = Promise<Record<string, string | string[] | undefined>>

/**
 * Landing Expo (`/expo`) : Architecture V5 et Editorial V2, baseline définitive du 25/12/2026. Dix
 * sections dans l'ordre verrouillé ; textes dans src/lib/expo-content ; familles publiées lues dans
 * Payload pour les seuls liens du cross-selling. Section 10 : pied de page global du layout. Graphe
 * JSON-LD : WebPage, Service et BreadcrumbList reliés aux entités Organization et WebSite du layout.
 *
 * Servie en local et sur les previews ; en production, 404 tant que l'ouverture n'est pas autorisée
 * (`EXPO_VALIDATED`). Mode de validation structurelle (`?validation=structure`) hors production
 * seulement : bandeau, repères des dix sections et Portfolio (masqué du rendu public sans réalisation).
 */
export default async function ExpoPage({ searchParams }: { searchParams: SearchParams }) {
  if (!expoAvailable()) notFound()
  const families = await getFamilyCards()
  const params = structureModeAvailable() ? searchParams : null
  const marker = (id: string) => (
    <StructureGate params={params}>
      <StructureMarker id={id} sections={EXPO_STRUCTURE_SECTIONS} />
    </StructureGate>
  )
  return (
    <Container className="py-32 md:py-64">
      <JsonLd
        data={graph(
          ...expoPage({
            url: EXPO.seo.canonical,
            siteUrl: env.siteUrl,
            homeUrl: absoluteUrl(env.siteUrl, paths.home()),
            name: EXPO.seo.title,
            description: EXPO.seo.description,
            serviceName: EXPO.hero.title.replace(/\.$/, ''),
          }),
        )}
      />
      <StructureGate params={params}>
        <ExpoStructureBanner />
      </StructureGate>
      {marker('01')}
      <ExpoHero />
      {marker('02')}
      <ExpoSolutions />
      {marker('03')}
      <ExpoServices />
      {marker('04')}
      <ExpoUseCases />
      {marker('05')}
      <ExpoBrandValue />
      {marker('06')}
      <ExpoPortfolio params={params} projects={PROJECTS} />
      {marker('07')}
      <ExpoCrossSelling families={families} />
      {marker('08')}
      <ExpoConversion />
      {marker('09')}
      <ExpoFaq />
      {marker('10')}
    </Container>
  )
}
