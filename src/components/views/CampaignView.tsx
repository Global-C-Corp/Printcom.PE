import { notFound } from 'next/navigation'

import { Breadcrumb } from '@/components/Breadcrumb'
import { CollectionLanding } from '@/components/campaign/CollectionLanding'
import { JsonLd } from '@/components/JsonLd'
import {
  collectionProducts,
  offerSlug,
  salesEmail,
  salesEmailWithSubject,
} from '@/lib/campaign/landing'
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
 * Landing de Collection (CDC §8, T10 ; architecture de référence du 23/12/2026). Partie commune à
 * toutes les landings : lecture publiée, fil d'Ariane, JSON-LD conforme au contenu visible, devis
 * avec la collection (et l'offre), courriel commercial. La composition vient de la landing dédiée de
 * la collection, ou de la composition de référence (src/components/campaign/). Textes, FAQ et
 * métadonnées dans src/lib/campaign-content ; offres, packs, produits, dates, visuel et statut depuis
 * Payload. Sans texte dans Git, la landing est réduite et non indexable. Aucun prix ni offre tarifée.
 */
export async function CampaignView({ slug }: { slug: string }) {
  const [campaign, navigation] = await Promise.all([getCampaign(slug), getNavigation()])
  if (!campaign) notFound()
  const content = getCampaignContent(campaign.slug)
  // Cibles publiées des liens contextuels : lecture partagée et mise en cache avec la navigation.
  const published = new Set(
    navigation.flatMap((item) => [item.href, ...item.products.map((p) => p.href)]),
  )
  const products = collectionProducts(campaign)
  const path = paths.campaign(campaign.slug)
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
            productUrls: products.map((p) => absoluteUrl(env.siteUrl, p.href)),
          }),
        )}
      />
      <Breadcrumb items={crumbs} />
      <CollectionLanding
        campaign={campaign}
        content={content}
        products={products}
        period={period(campaign.startDate, campaign.endDate)}
        quote={paths.quote({ collection: campaign.slug })}
        offerQuote={(offer) => paths.quote({ collection: campaign.slug, offre: offerSlug(offer) })}
        email={
          content?.emailSubject
            ? salesEmailWithSubject(content.emailSubject)
            : salesEmail(campaign.title)
        }
        published={published}
      />
    </>
  )
}
