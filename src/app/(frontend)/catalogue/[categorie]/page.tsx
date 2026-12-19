import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { Container } from '@/components/Container'
import { Skeleton } from '@/components/Skeleton'
import { FamilyView } from '@/components/views/FamilyView'
import { getFamily } from '@/lib/data'
import { pageMetadata } from '@/lib/seo/metadata'
import { SLUG_PATTERN } from '@/lib/slugify'
import { paths } from '@/lib/urls'

/** Route famille définitive (/catalogue/[categorie], validée par le propriétaire le 19/12/2026). */
type Props = { params: Promise<{ categorie: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categorie } = await params
  const family = SLUG_PATTERN.test(categorie) ? await getFamily(categorie) : null
  if (!family) return {}
  return pageMetadata({
    title: family.seo.title || family.title,
    description: family.seo.description || family.description,
    path: paths.category(family.slug),
    image: family.seo.image ?? family.image,
    noindex: family.seo.noindex,
  })
}

async function Content({ params }: Props) {
  const { categorie } = await params
  if (!SLUG_PATTERN.test(categorie)) notFound()
  return <FamilyView slug={categorie} />
}

export default function FamilyPage({ params }: Props) {
  return (
    <Container className="py-32">
      <Suspense fallback={<Skeleton />}>
        <Content params={params} />
      </Suspense>
    </Container>
  )
}
