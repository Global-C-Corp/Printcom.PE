import type { Metadata } from 'next'

import {
  AboutApproach,
  AboutConversion,
  AboutExpertise,
  AboutIndustries,
  AboutIntro,
  AboutPreferences,
  AboutProcess,
  AboutTestimonials,
  type SocialProof,
  type Testimonial,
} from '@/components/about/AboutSections'
import {
  AboutPreferencesStructure,
  AboutTestimonialsStructure,
  StructureBanner,
  StructureGate,
  StructureMarker,
} from '@/components/about/AboutStructure'
import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { ABOUT, destinationHref } from '@/lib/about-content'
import { structureModeAvailable } from '@/lib/about-content/structure'
import { getFamilyCards } from '@/lib/data'
import { env } from '@/lib/env'
import { aboutPage, graph } from '@/lib/seo/jsonld'
import { pageMetadata } from '@/lib/seo/metadata'

/**
 * Métadonnées du Technical SEO V1 (docs/a-propos/technical-seo-v1.md) : title affiché tel quel,
 * description, canonical de production https://printcom.ma/a-propos (spécifiée par le référentiel,
 * aussi en preview : écart documenté avec la convention des autres pages, construite sur SITE_URL),
 * Open Graph website fr_MA avec titre et description propres, carte Twitter summary_large_image ;
 * image Open Graph 1200 × 630 dans la phase médias. Robots : Launch Gate existant (src/lib/launch.ts).
 */
export async function generateMetadata(): Promise<Metadata> {
  const metadata = pageMetadata({
    title: ABOUT.seo.title,
    absoluteTitle: true,
    description: ABOUT.seo.description,
    path: ABOUT.seo.canonical,
  })
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      title: ABOUT.seo.ogTitle,
      description: ABOUT.seo.ogDescription,
    },
    twitter: {
      card: 'summary_large_image',
      title: ABOUT.seo.ogTitle,
      description: ABOUT.seo.ogDescription,
    },
  }
}

/**
 * Preuves sociales (section 05) et témoignages (section 07) : aucune source authentique à ce jour.
 * Payload ne contient ni note, ni ventes réelles, ni indicateur de popularité documenté, ni témoignage
 * autorisé, et aucune collection n'est créée sans accord (décision du 24/12/2026). Les deux sections
 * restent dans le code et sont masquées dans le rendu public tant que ces listes sont vides.
 */
const SOCIAL_PROOFS: readonly SocialProof[] = []
const TESTIMONIALS: readonly Testimonial[] = []

type SearchParams = Promise<Record<string, string | string[] | undefined>>

/**
 * « À propos » — Locked Baseline V5 (24/12/2026, MOD-002.B) : neuf sections de l'Architecture V5,
 * textes de l'Editorial V3 (src/lib/about-content), familles publiées lues dans Payload pour les seuls
 * liens. Section 09 : pied de page global du layout. Graphe JSON-LD : AboutPage reliée aux entités
 * Organization et WebSite du layout, sans doublon.
 *
 * Mode de validation structurelle (`?validation=structure`, src/lib/about-content/structure.ts) :
 * hors production seulement, il ajoute un bandeau, les repères des neuf sections et les modèles des
 * sections 05 et 07 en placeholders identifiés. En production, les paramètres d'URL ne sont jamais
 * lus : rendu public seul, page statique.
 */
export default async function AboutPage({ searchParams }: { searchParams: SearchParams }) {
  const families = await getFamilyCards()
  const hrefs = ABOUT.expertise.items.map((item) => destinationHref(item.destination, families))
  const params = structureModeAvailable() ? searchParams : null
  const marker = (id: string) => (
    <StructureGate params={params}>
      <StructureMarker id={id} />
    </StructureGate>
  )
  return (
    <Container className="py-32 md:py-64">
      <JsonLd
        data={graph(
          aboutPage({
            url: ABOUT.seo.canonical,
            siteUrl: env.siteUrl,
            name: ABOUT.seo.pageName,
            description: ABOUT.seo.pageDescription,
          }),
        )}
      />
      <StructureGate params={params}>
        <StructureBanner />
      </StructureGate>
      {marker('01')}
      <AboutIntro />
      {marker('02')}
      <AboutExpertise hrefs={hrefs} />
      {marker('03')}
      <AboutIndustries />
      {marker('04')}
      <AboutApproach />
      {marker('05')}
      <AboutPreferences items={SOCIAL_PROOFS} />
      {SOCIAL_PROOFS.length === 0 ? (
        <StructureGate params={params}>
          <AboutPreferencesStructure />
        </StructureGate>
      ) : null}
      {marker('06')}
      <AboutProcess />
      {marker('07')}
      <AboutTestimonials items={TESTIMONIALS} />
      {TESTIMONIALS.length === 0 ? (
        <StructureGate params={params}>
          <AboutTestimonialsStructure />
        </StructureGate>
      ) : null}
      {marker('08')}
      <AboutConversion />
      {marker('09')}
    </Container>
  )
}
