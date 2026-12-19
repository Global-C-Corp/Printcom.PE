import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Container } from '@/components/Container'
import { FamilyView } from '@/components/views/FamilyView'
import { getFamily, getPublishedSlugs, RESERVED_PARAM } from '@/lib/data'
import { pageMetadata } from '@/lib/seo/metadata'
import { SLUG_PATTERN } from '@/lib/slugify'
import { GOODIES_SLUG, paths } from '@/lib/urls'

/** Route famille définitive (/catalogue/[categorie], validée par le propriétaire le 19/12/2026). */
type Props = { params: Promise<{ categorie: string }> }

/** Familles publiées, hors Goodies (redirigée vers /produits/goodies, D5). Voir RESERVED_PARAM. */
export async function generateStaticParams() {
  const slugs = (await getPublishedSlugs('categories')).filter((slug) => slug !== GOODIES_SLUG)
  return (slugs.length ? slugs : [RESERVED_PARAM]).map((categorie) => ({ categorie }))
}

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
    empty: family.products.length === 0,
  })
}

/** `params` lu hors Suspense : une famille inconnue répond une vraie 404 (T14). */
export default async function FamilyPage({ params }: Props) {
  const { categorie } = await params
  if (!SLUG_PATTERN.test(categorie)) notFound()
  return (
    <Container className="py-32">
      <FamilyView slug={categorie} />
    </Container>
  )
}
