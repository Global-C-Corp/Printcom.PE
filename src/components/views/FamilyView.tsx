import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Breadcrumb } from '@/components/Breadcrumb'
import { JsonLd } from '@/components/JsonLd'
import { CardGrid, ProductCard } from '@/components/ProductCard'
import { getFamily } from '@/lib/data'
import { env } from '@/lib/env'
import { breadcrumbList, collectionPage, graph } from '@/lib/seo/jsonld'
import { absoluteUrl, GOODIES_SLUG, paths } from '@/lib/urls'

/**
 * Page famille (T6) : produits publiés de la famille, rendus en HTML. Goodies, famille simple sans
 * fiche produit (D2), propose la demande sur étude, sans configurateur.
 */
export async function FamilyView({ slug }: { slug: string }) {
  const family = await getFamily(slug)
  if (!family) notFound()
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
            name: family.title,
            description: family.description ?? undefined,
            itemUrls: family.products.map((p) => absoluteUrl(env.siteUrl, p.href)),
          }),
        )}
      />
      <Breadcrumb items={crumbs} />
      <header className="mt-24 max-w-reading">
        <h1 className="text-40 font-semibold">{family.title}</h1>
        {family.description && <p className="mt-12 text-19 text-muted">{family.description}</p>}
      </header>
      <section aria-label="Produits" className="mt-40">
        {family.products.length > 0 ? (
          <CardGrid>
            {family.products.map((card) => (
              <li key={card.slug}>
                <ProductCard card={card} headingLevel="h2" />
              </li>
            ))}
          </CardGrid>
        ) : (
          <div className="rounded-lg bg-surface-alt p-24">
            {family.slug === GOODIES_SLUG ? (
              <Link href={paths.quote()} className="inline-block underline">
                Demander une étude
              </Link>
            ) : (
              <>
                <p>Aucun produit n’est encore présenté dans cette famille.</p>
                <Link href={paths.quote()} className="mt-12 inline-block underline">
                  Faire une demande de devis
                </Link>
              </>
            )}
          </div>
        )}
      </section>
    </>
  )
}
