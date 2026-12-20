import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Breadcrumb } from '@/components/Breadcrumb'
import { JsonLd } from '@/components/JsonLd'
import { MediaImage } from '@/components/MediaImage'
import { CardGrid, ProductCard } from '@/components/ProductCard'
import { ProductQuote } from '@/components/ProductQuote'
import { TrackViewItem } from '@/components/TrackViewItem'
import { RichText } from '@/components/RichText'
import { getProduct, getQuoteContext, type Term } from '@/lib/data'
import { env } from '@/lib/env'
import { quotesOpen } from '@/lib/quote/open'
import { breadcrumbList, graph, productPage, type TermSection } from '@/lib/seo/jsonld'
import { absoluteUrl, paths } from '@/lib/urls'

const Specs = ({ label, section, terms }: { label: string; section: TermSection; terms: Term[] }) =>
  terms.length > 0 ? (
    <div className="flex flex-col gap-4 py-12 md:flex-row md:gap-16">
      <dt className="w-120 shrink-0 text-14 text-muted">{label}</dt>
      <dd>
        <ul className="flex flex-wrap gap-x-12 gap-y-4 text-14">
          {terms.map((term) => (
            <li key={term.slug}>
              <Link href={paths.term(section, term.slug)} className="underline underline-offset-2">
                {term.title}
              </Link>
            </li>
          ))}
        </ul>
      </dd>
    </div>
  ) : null

/** Fiche produit (T6, T9) : galerie, caractéristiques validées, configurateur, devis, associés. */
export async function ProductView({ slug }: { slug: string }) {
  const [product, contextOptions] = await Promise.all([getProduct(slug), getQuoteContext()])
  if (!product) notFound()
  const path = paths.product(product.slug)
  const crumbs = [
    { name: 'Accueil', href: paths.home() },
    { name: 'Catalogue', href: paths.catalogue() },
    ...(product.family ? [{ name: product.family.title, href: product.family.href }] : []),
    { name: product.title, href: path },
  ]
  const [main, ...others] = product.images
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbList(crumbs.map((c) => ({ name: c.name, url: absoluteUrl(env.siteUrl, c.href) }))),
          productPage({
            siteUrl: env.siteUrl,
            url: absoluteUrl(env.siteUrl, path),
            name: product.title,
            description: product.seo.description ?? undefined,
            imageUrls: product.images.map((image) => new URL(image.url, env.siteUrl).toString()),
            familyName: product.family?.title,
            materials: product.materials.map((term) => term.title),
          }),
        )}
      />
      <Breadcrumb items={crumbs} />
      <div className="mt-24 grid gap-32 lg:grid-cols-2 lg:gap-48">
        <div className="flex flex-col gap-12">
          <div className="overflow-hidden rounded-xl bg-surface-alt">
            <MediaImage image={main ?? null} sizes="(min-width: 1069px) 560px, 100vw" priority />
          </div>
          {others.length > 0 && (
            <ul className="grid grid-cols-3 gap-12">
              {others.map((image) => (
                <li key={image.url} className="overflow-hidden rounded-md bg-surface-alt">
                  <MediaImage image={image} sizes="(min-width: 1069px) 180px, 33vw" />
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex flex-col gap-24">
          <header>
            {product.family && (
              <Link href={product.family.href} className="text-14 text-muted hover:underline">
                {product.family.title}
              </Link>
            )}
            <h1 className="mt-4 text-40 font-semibold">{product.title}</h1>
          </header>
          {(product.materials.length > 0 || product.finishes.length > 0 || product.technologies.length > 0) && (
            <dl className="divide-y divide-border border-y border-border">
              <Specs label="Supports" section="supports" terms={product.materials} />
              <Specs label="Finitions" section="finitions" terms={product.finishes} />
              <Specs label="Technologies" section="technologies" terms={product.technologies} />
            </dl>
          )}
          <TrackViewItem slug={product.slug} title={product.title} family={product.family?.title ?? null} />
          <ProductQuote
            configurator={product.configurator}
            productSlug={product.slug}
            productTitle={product.title}
            quotesOpen={quotesOpen()}
            contextOptions={contextOptions}
            source={path}
          />
        </div>
      </div>
      {Boolean(product.content) && (
        <section aria-labelledby="description" className="mt-64">
          <h2 id="description" className="text-28 font-semibold">
            Description
          </h2>
          <RichText data={product.content} className="mt-16" />
        </section>
      )}
      {product.related.length > 0 && (
        <section aria-labelledby="associes" className="mt-64">
          <h2 id="associes" className="text-28 font-semibold">
            Produits associés
          </h2>
          <div className="mt-24">
            <CardGrid>
              {product.related.map((card) => (
                <li key={card.slug}>
                  <ProductCard card={card} />
                </li>
              ))}
            </CardGrid>
          </div>
        </section>
      )}
    </>
  )
}
