import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Container } from '@/components/Container'
import { FamilyView } from '@/components/views/FamilyView'
import { ProductView } from '@/components/views/ProductView'
import { getFamily, getProduct, getPublishedSlugs, RESERVED_PARAM } from '@/lib/data'
import { pageMetadata } from '@/lib/seo/metadata'
import { SLUG_PATTERN } from '@/lib/slugify'
import { GOODIES_SLUG, paths } from '@/lib/urls'

type Props = { params: Promise<{ slug: string }> }

/** Produits publiés, plus Goodies si la famille est publiée (D5). Voir RESERVED_PARAM. */
export async function generateStaticParams() {
  const [products, families] = await Promise.all([getPublishedSlugs('products'), getPublishedSlugs('categories')])
  const slugs = [...products, ...(families.includes(GOODIES_SLUG) ? [GOODIES_SLUG] : [])]
  return (slugs.length ? slugs : [RESERVED_PARAM]).map((slug) => ({ slug }))
}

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
          empty: family.products.length === 0,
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

/**
 * `params` est lu hors Suspense : un slug inconnu répond une vraie 404 avant tout envoi (T14),
 * et un slug publié après le build est rendu à la demande puis mis en cache.
 */
export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  if (!SLUG_PATTERN.test(slug)) notFound()
  return (
    <Container className="py-32">
      {/* Goodies : famille simple servie à /produits/goodies (décisions D2, D5), jamais un produit. */}
      {slug === GOODIES_SLUG ? <FamilyView slug={slug} /> : <ProductView slug={slug} />}
    </Container>
  )
}
