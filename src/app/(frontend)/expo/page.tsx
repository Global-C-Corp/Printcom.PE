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
 * Métadonnées du mandat Expo V5 : title provisoire affiché tel quel, meta description, canonical de
 * production https://printcom.ma/expo (spécifiée par le mandat, aussi en preview, comme « À propos »).
 * Robots : Launch Gate existant (src/lib/launch.ts). Production : 404 avant validation des contenus.
 */
export async function generateMetadata(): Promise<Metadata> {
  if (!expoAvailable()) notFound()
  return pageMetadata({
    title: EXPO.seo.title,
    absoluteTitle: true,
    description: EXPO.seo.description,
    path: EXPO.seo.canonical,
  })
}

/**
 * Réalisations (section 06) : aucune réalisation documentée ni autorisée à ce jour ; aucune n'est
 * inventée. La section reste dans le code et n'apparaît dans le rendu public qu'avec des réalisations
 * documentées.
 */
const PROJECTS: readonly ExpoProject[] = []

type SearchParams = Promise<Record<string, string | string[] | undefined>>

/**
 * Landing Expo V5 (`/expo`, 24/12/2026) : dix sections de l'architecture verrouillée, dans l'ordre ;
 * textes du mandat (src/lib/expo-content), familles publiées lues dans Payload pour les seuls liens du
 * cross-selling. Section 10 : pied de page global du layout. Graphe JSON-LD : WebPage, Service et
 * BreadcrumbList reliés aux entités Organization et WebSite du layout.
 *
 * Servie en local et sur les previews ; en production, 404 tant que les contenus ne sont pas validés
 * (`EXPO_VALIDATED`). Mode de validation structurelle (`?validation=structure`) hors production
 * seulement : bandeau, repères des dix sections, sections incomplètes et textes à fournir identifiés.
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
      <ExpoHero params={params} />
      {marker('02')}
      <ExpoSolutions params={params} />
      {marker('03')}
      <ExpoServices params={params} />
      {marker('04')}
      <ExpoUseCases params={params} />
      {marker('05')}
      <ExpoBrandValue params={params} />
      {marker('06')}
      <ExpoPortfolio params={params} projects={PROJECTS} />
      {marker('07')}
      <ExpoCrossSelling params={params} families={families} />
      {marker('08')}
      <ExpoConversion params={params} />
      {marker('09')}
      <ExpoFaq params={params} />
      {marker('10')}
    </Container>
  )
}
