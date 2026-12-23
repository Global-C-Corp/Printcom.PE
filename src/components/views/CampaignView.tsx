import { notFound } from 'next/navigation'

import { Breadcrumb } from '@/components/Breadcrumb'
import { CampaignOffers, TextSection } from '@/components/campaign/CampaignSections'
import {
  BusinessApplications,
  CategoryCTA,
  CategoryHero,
  ProductShowcase,
} from '@/components/category/CategorySections'
import { Faq } from '@/components/Faq'
import { JsonLd } from '@/components/JsonLd'
import { getCampaignContent } from '@/lib/campaign-content'
import { getCampaign, getNavigation } from '@/lib/data'
import { env } from '@/lib/env'
import { breadcrumbList, campaignPage, graph } from '@/lib/seo/jsonld'
import { absoluteUrl, paths } from '@/lib/urls'

const formatDate = (value: string) =>
  new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Africa/Casablanca',
  }).format(new Date(value))

const period = (start: string | null, end: string | null): string | null => {
  if (start && end) return `Du ${formatDate(start)} au ${formatDate(end)}`
  if (start) return `À partir du ${formatDate(start)}`
  if (end) return `Jusqu’au ${formatDate(end)}`
  return null
}

/**
 * Landing de Collection (CDC §8, T10 ; décisions C3 A et C4 A du 23/12/2026), gabarit unique en
 * huit sections ordonnées, une section vide étant omise : 01 Hero orienté résultat, 02 Opportunité,
 * 03 Offres et bundles, 04 Personnalisation sur étude, 05 Réassurance vérifiée, 06 Produits
 * (secondaire), 07 FAQ, 08 Appel au devis final. Textes, FAQ et métadonnées dans
 * src/lib/campaign-content ; offres, bundles, produits, dates, visuel et statut depuis Payload.
 * Une collection publiée sans contenu dans le code garde le même gabarit, réduit, et n'est pas
 * indexable. Aucun prix : une « offre » est un regroupement éditorial, jamais un tarif.
 */
export async function CampaignView({ slug }: { slug: string }) {
  const [campaign, navigation] = await Promise.all([getCampaign(slug), getNavigation()])
  if (!campaign) notFound()
  const content = getCampaignContent(campaign.slug)
  // Cibles publiées des liens contextuels : lecture partagée et mise en cache avec la navigation.
  const published = new Set(
    navigation.flatMap((item) => [item.href, ...item.products.map((p) => p.href)]),
  )
  const path = paths.campaign(campaign.slug)
  const quote = paths.quote({ collection: campaign.slug })
  const crumbs = [
    { name: 'Accueil', href: paths.home() },
    { name: 'Collections', href: paths.campaigns() },
    { name: campaign.title, href: path },
  ]
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbList(
            crumbs.map((c) => ({ name: c.name, url: absoluteUrl(env.siteUrl, c.href) })),
          ),
          campaignPage({
            url: absoluteUrl(env.siteUrl, path),
            name: content?.hero.title ?? campaign.title,
            description: content?.seo.description ?? campaign.seo.description ?? undefined,
            productUrls: campaign.products.map((p) => absoluteUrl(env.siteUrl, p.href)),
          }),
        )}
      />
      <Breadcrumb items={crumbs} />
      <CategoryHero
        title={content?.hero.title ?? campaign.title}
        intro={content?.hero.intro}
        note={period(campaign.startDate, campaign.endDate)}
        image={campaign.image}
        published={published}
        actions={[{ href: quote, label: 'Obtenir mon devis' }]}
      />
      {content && (
        <TextSection
          id="opportunite"
          title={content.opportunity.title}
          paragraphs={content.opportunity.paragraphs}
          published={published}
        />
      )}
      {campaign.offers.length > 0 && (
        <CampaignOffers
          title={content?.offers?.title ?? 'Offres'}
          intro={content?.offers?.intro}
          offers={campaign.offers}
          published={published}
        />
      )}
      {content?.customization && (
        <TextSection
          id="personnalisation"
          title={content.customization.title}
          paragraphs={content.customization.paragraphs}
          published={published}
        />
      )}
      {content?.reassurance && content.reassurance.items.length > 0 && (
        <BusinessApplications
          id="reassurance"
          title={content.reassurance.title}
          intro={content.reassurance.intro}
          items={content.reassurance.items}
          published={published}
        />
      )}
      {campaign.products.length > 0 && (
        <ProductShowcase
          title={content?.products?.title ?? 'Produits de la collection'}
          intro={content?.products?.intro}
          products={campaign.products}
          published={published}
        />
      )}
      {content?.faq && <Faq id="faq" title={content.faq.title} items={content.faq.items} />}
      <CategoryCTA
        title={content?.conversion?.title ?? 'Parlons de votre projet'}
        text={
          content?.conversion?.text ??
          'Décrivez votre besoin dans une demande de devis : nous l’étudions et revenons vers vous avec une proposition adaptée.'
        }
        href={quote}
      />
    </>
  )
}
