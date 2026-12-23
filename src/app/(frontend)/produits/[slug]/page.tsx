import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Container } from '@/components/Container'
import { ProductView } from '@/components/views/ProductView'
import { getProduct, getPublishedSlugs, RESERVED_PARAM } from '@/lib/data'
import { getProductContent } from '@/lib/product-content'
import { pageMetadata } from '@/lib/seo/metadata'
import { SLUG_PATTERN } from '@/lib/slugify'
import { paths } from '@/lib/urls'

type Props = { params: Promise<{ slug: string }> }

/** Produits publiés (/produits/goodies redirige vers la famille Goodies). Voir RESERVED_PARAM. */
export async function generateStaticParams() {
  const slugs = await getPublishedSlugs('products')
  return (slugs.length ? slugs : [RESERVED_PARAM]).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  if (!SLUG_PATTERN.test(slug)) return {}
  const product = await getProduct(slug)
  if (!product) return {}
  // Title complet et meta description validés, définis dans Git (MOD-002.A.R2) ; image de partage et
  // exclusion des moteurs depuis Payload. Sans contenu dans Git : nom du produit, page non indexable.
  const content = getProductContent(product.slug)
  return pageMetadata({
    title: content?.seo.title ?? product.title,
    absoluteTitle: Boolean(content),
    description: content?.seo.description,
    path: paths.product(product.slug),
    image: product.seo.image ?? product.images[0],
    noindex: product.seo.noindex,
    empty: !content,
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
      <ProductView slug={slug} />
    </Container>
  )
}
