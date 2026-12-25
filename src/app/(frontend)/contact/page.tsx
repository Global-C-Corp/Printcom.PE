import type { Metadata } from 'next'

import {
  ContactChannels,
  ContactConversion,
  ContactHero,
} from '@/components/contact/ContactSections'
import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { CONTACT } from '@/lib/contact-content'
import { env } from '@/lib/env'
import { contactPage, graph } from '@/lib/seo/jsonld'
import { pageMetadata } from '@/lib/seo/metadata'
import { absoluteUrl, paths } from '@/lib/urls'

/**
 * Métadonnées du Technical SEO V1 (Contact V1) : title affiché tel quel, meta description, Open Graph
 * (title et description propres, type website, locale fr_MA), canonical de production
 * https://printcom.ma/contact (aussi en preview, comme « À propos » et Expo). Image Open Graph
 * différée au chantier médias. Robots : Launch Gate existant (src/lib/launch.ts).
 */
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: CONTACT.seo.title,
    absoluteTitle: true,
    description: CONTACT.seo.description,
    ogTitle: CONTACT.seo.ogTitle,
    ogDescription: CONTACT.seo.ogDescription,
    path: CONTACT.seo.canonical,
  })
}

/**
 * Page Contact (`/contact`) : Architecture V1, Editorial V1 et Technical SEO V1 du 25/12/2026. Trois
 * sections ; la section 04 est le pied de page global du layout. Aucun formulaire (option A) : liens
 * natifs vers les deux adresses confirmées et vers le devis unifié. Page statique, sans lecture de
 * Payload ni paramètre d'URL. Graphe JSON-LD : ContactPage et BreadcrumbList reliés aux entités
 * Organization et WebSite du layout, sans doublon ni coordonnée non validée.
 */
export default function ContactPage() {
  return (
    <Container className="py-32 md:py-64">
      <JsonLd
        data={graph(
          ...contactPage({
            url: CONTACT.seo.canonical,
            siteUrl: env.siteUrl,
            homeUrl: absoluteUrl(env.siteUrl, paths.home()),
            name: CONTACT.seo.title,
            description: CONTACT.seo.description,
          }),
        )}
      />
      <ContactHero />
      <ContactChannels />
      <ContactConversion />
    </Container>
  )
}
