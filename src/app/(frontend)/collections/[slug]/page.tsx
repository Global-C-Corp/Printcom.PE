import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Container } from '@/components/Container'
import { CampaignView } from '@/components/views/CampaignView'
import { getCampaign, getPublishedSlugs, RESERVED_PARAM } from '@/lib/data'
import { pageMetadata } from '@/lib/seo/metadata'
import { SLUG_PATTERN } from '@/lib/slugify'
import { paths } from '@/lib/urls'

type Props = { params: Promise<{ slug: string }> }

/** Collections publiées. Voir RESERVED_PARAM. */
export async function generateStaticParams() {
  const slugs = await getPublishedSlugs('campaigns')
  return (slugs.length ? slugs : [RESERVED_PARAM]).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const campaign = SLUG_PATTERN.test(slug) ? await getCampaign(slug) : null
  if (!campaign) return {}
  return pageMetadata({
    title: campaign.seo.title || campaign.title,
    description: campaign.seo.description,
    path: paths.campaign(campaign.slug),
    image: campaign.seo.image ?? campaign.image,
    noindex: campaign.seo.noindex,
  })
}

/** `params` lu hors Suspense : une collection inconnue répond une vraie 404 (T14). */
export default async function CampaignPage({ params }: Props) {
  const { slug } = await params
  if (!SLUG_PATTERN.test(slug)) notFound()
  return (
    <Container className="py-32">
      <CampaignView slug={slug} />
    </Container>
  )
}
