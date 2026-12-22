import { notFound } from 'next/navigation'

import { Breadcrumb } from '@/components/Breadcrumb'
import {
  BrandValue,
  BusinessApplications,
  CategoryCTA,
  CategoryHero,
  ProductShowcase,
} from '@/components/category/CategorySections'
import { Faq } from '@/components/Faq'
import { JsonLd } from '@/components/JsonLd'
import { getCategoryContent } from '@/lib/category-content'
import { getFamily, getNavigation } from '@/lib/data'
import { env } from '@/lib/env'
import { breadcrumbList, collectionPage, graph } from '@/lib/seo/jsonld'
import { absoluteUrl, paths } from '@/lib/urls'

/**
 * Landing page famille V5 (CDC MOD-002.A.R1), template unique des neuf familles, sans exception :
 * Hero, Product Discovery, Benefits & Business Applications, Brand Value & Trust, Conversion CTA,
 * FAQ. Textes, FAQ et métadonnées dans src/lib/category-content ; produits publiés depuis Payload.
 * Une famille ajoutée dans l'admin sans contenu V5 garde le même template, réduit, et n'est pas
 * indexable (familyEmpty).
 */
export async function FamilyView({ slug }: { slug: string }) {
  const [family, navigation] = await Promise.all([getFamily(slug), getNavigation()])
  if (!family) notFound()
  const content = getCategoryContent(family.slug)
  // Cibles publiées des liens contextuels : lecture partagée et mise en cache avec la navigation.
  const published = new Set(navigation.flatMap((item) => [item.href, ...item.products.map((p) => p.href)]))
  const crumbs = [
    { name: 'Accueil', href: paths.home() },
    { name: 'Catalogue', href: paths.catalogue() },
    { name: family.title, href: paths.category(family.slug) },
  ]
  const url = absoluteUrl(env.siteUrl, paths.category(family.slug))
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbList(crumbs.map((c) => ({ name: c.name, url: absoluteUrl(env.siteUrl, c.href) }))),
          collectionPage({
            url,
            name: content?.hero.title ?? family.title,
            description: content?.seo.description ?? family.description ?? undefined,
            itemUrls: family.products.map((p) => absoluteUrl(env.siteUrl, p.href)),
          }),
        )}
      />
      <Breadcrumb items={crumbs} />
      <CategoryHero
        title={content?.hero.title ?? family.title}
        intro={content ? content.hero.intro : family.description ? [family.description] : null}
        value={content?.hero.value}
        image={family.image}
        published={published}
      />
      <ProductShowcase
        title={content?.discovery.title ?? 'Produits'}
        intro={content?.discovery.intro}
        products={family.products}
        published={published}
      />
      {content && (
        <BusinessApplications
          title={content.applications.title}
          intro={content.applications.intro}
          items={content.applications.items}
          published={published}
        />
      )}
      <BrandValue />
      <CategoryCTA
        title={content?.conversion.title ?? 'Parlons de votre projet'}
        text={
          content?.conversion.text ??
          'Décrivez votre besoin dans une demande de devis : nous l’étudions et revenons vers vous avec une proposition adaptée.'
        }
      />
      {content && <Faq id="faq" title={content.faq.title} items={content.faq.items} />}
    </>
  )
}
