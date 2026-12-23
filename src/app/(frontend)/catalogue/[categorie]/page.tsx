import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Container } from '@/components/Container'
import { FamilyView } from '@/components/views/FamilyView'
import { getCategoryContent } from '@/lib/category-content'
import { getFamily, getPublishedSlugs, RESERVED_PARAM } from '@/lib/data'
import { familyEmpty, pageMetadata } from '@/lib/seo/metadata'
import { SLUG_PATTERN } from '@/lib/slugify'
import { paths } from '@/lib/urls'

/** Route famille définitive (/catalogue/[categorie], validée par le propriétaire le 19/12/2026). */
type Props = { params: Promise<{ categorie: string }> }

/** Familles publiées, les neuf familles selon les mêmes règles. Voir RESERVED_PARAM. */
export async function generateStaticParams() {
  const slugs = await getPublishedSlugs('categories')
  return (slugs.length ? slugs : [RESERVED_PARAM]).map((categorie) => ({ categorie }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categorie } = await params
  const family = SLUG_PATTERN.test(categorie) ? await getFamily(categorie) : null
  if (!family) return {}
  // Landing V5 : title complet et description propres à la famille, approuvés et définis dans le code
  // (MOD-002.A.R1), affichés tels quels ; les autres familles gardent le suffixe du site.
  const content = getCategoryContent(family.slug)
  return pageMetadata({
    title: content?.seo.title || family.seo.title || family.title,
    absoluteTitle: Boolean(content),
    description: content?.seo.description || family.seo.description || family.description,
    path: paths.category(family.slug),
    image: family.seo.image ?? family.image,
    noindex: family.seo.noindex,
    empty: familyEmpty({ hasProducts: family.products.length > 0, editorial: Boolean(content) }),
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
