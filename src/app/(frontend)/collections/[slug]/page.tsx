import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { Container } from '@/components/Container'
import { Skeleton } from '@/components/Skeleton'
import { CampaignView } from '@/components/views/CampaignView'
import { getCampaign } from '@/lib/data'
import { pageMetadata } from '@/lib/seo/metadata'
import { SLUG_PATTERN } from '@/lib/slugify'
import { paths } from '@/lib/urls'

type Props = { params: Promise<{ slug: string }> }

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

async function Content({ params }: Props) {
  const { slug } = await params
  if (!SLUG_PATTERN.test(slug)) notFound()
  return <CampaignView slug={slug} />
}

export default function CampaignPage({ params }: Props) {
  return (
    <Container className="py-32">
      <Suspense fallback={<Skeleton lines={6} />}>
        <Content params={params} />
      </Suspense>
    </Container>
  )
}
