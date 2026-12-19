import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { Container } from '@/components/Container'
import { Skeleton } from '@/components/Skeleton'
import { FamilyView } from '@/components/views/FamilyView'
import { ProductView } from '@/components/views/ProductView'
import { getFamily, getProduct } from '@/lib/data'
import { pageMetadata } from '@/lib/seo/metadata'
import { SLUG_PATTERN } from '@/lib/slugify'
import { GOODIES_SLUG, paths } from '@/lib/urls'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  if (!SLUG_PATTERN.test(slug)) return {}
  if (slug === GOODIES_SLUG) {
    const family = await getFamily(slug)
    return family
      ? pageMetadata({
          title: family.seo.title || family.title,
          description: family.seo.description || family.description,
          path: paths.category(family.slug),
          image: family.seo.image ?? family.image,
          noindex: family.seo.noindex,
        })
      : {}
  }
  const product = await getProduct(slug)
  if (!product) return {}
  return pageMetadata({
    title: product.seo.title || product.title,
    description: product.seo.description,
    path: paths.product(product.slug),
    image: product.seo.image ?? product.images[0],
    noindex: product.seo.noindex,
  })
}

async function Content({ params }: Props) {
  const { slug } = await params
  if (!SLUG_PATTERN.test(slug)) notFound()
  // Goodies : famille simple servie à /produits/goodies (décisions D2, D5), jamais un produit.
  return slug === GOODIES_SLUG ? <FamilyView slug={slug} /> : <ProductView slug={slug} />
}

export default function ProductPage({ params }: Props) {
  return (
    <Container className="py-32">
      <Suspense fallback={<Skeleton lines={6} />}>
        <Content params={params} />
      </Suspense>
    </Container>
  )
}
