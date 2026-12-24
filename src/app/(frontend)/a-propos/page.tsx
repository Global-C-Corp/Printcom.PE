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
import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { ABOUT, destinationHref } from '@/lib/about-content'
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

/**
 * « À propos » — Locked Baseline V5 (24/12/2026, MOD-002.B) : neuf sections de l'Architecture V5,
 * textes de l'Editorial V3 (src/lib/about-content), familles publiées lues dans Payload pour les seuls
 * liens. Section 09 : pied de page global du layout. Graphe JSON-LD : AboutPage reliée aux entités
 * Organization et WebSite du layout, sans doublon.
 */
export default async function AboutPage() {
  const families = await getFamilyCards()
  const hrefs = ABOUT.expertise.items.map((item) => destinationHref(item.destination, families))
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
      <AboutIntro />
      <AboutExpertise hrefs={hrefs} />
      <AboutIndustries />
      <AboutApproach />
      <AboutPreferences items={SOCIAL_PROOFS} />
      <AboutProcess />
      <AboutTestimonials items={TESTIMONIALS} />
      <AboutConversion />
    </Container>
  )
}
