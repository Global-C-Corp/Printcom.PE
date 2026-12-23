import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Breadcrumb } from '@/components/Breadcrumb'
import { Faq } from '@/components/Faq'
import { JsonLd } from '@/components/JsonLd'
import { MediaImage } from '@/components/MediaImage'
import { CardCarousel } from '@/components/product/CardCarousel'
import { CommercialOffer } from '@/components/product/CommercialOffer'
import { TechnicalBento } from '@/components/product/TechnicalBento'
import { AddToRequest } from '@/components/rfq/AddToRequest'
import { TrackViewItem } from '@/components/TrackViewItem'
import { getProduct } from '@/lib/data'
import { env } from '@/lib/env'
import { getProductContent } from '@/lib/product-content'
import { isConditional, technicalCards } from '@/lib/product/technical'
import { breadcrumbList, graph, productPage } from '@/lib/seo/jsonld'
import { absoluteUrl, paths } from '@/lib/urls'

/**
 * Fiche produit V5.1 (CDC MOD-002.A.R2) : gabarit unique des 92 produits, architecture hybride du
 * 23/12/2026. Textes éditoriaux (introduction, description et applications, FAQ) depuis Git
 * (src/lib/product-content/), indexés par slug ; identité, taxonomie, caractéristiques techniques,
 * produits associés, collections et images depuis Payload (publiés seulement). Sections, dans cet
 * ordre ; une section optionnelle vide n'est pas rendue :
 * 1. Hero : nom, introduction, visuels, « Obtenir mon devis » (produit présélectionné) et
 *    « Ajouter à ma demande » (liste multiproduit) ;
 * 2. Description et applications, puis « Explorer le catalogue » ;
 * 3. Caractéristiques techniques : grille Bento des relations validées ;
 * 4. Offre commerciale partagée : Shared Commercial Offer, commun aux 92 fiches (distinct du Brand
 *    Value des familles) ;
 * 5. Produits associés publiés ; 6. Collections publiées qui citent le produit ;
 * 7. FAQ du produit, juste avant le pied de page global.
 * Server Components ; seuls les boutons de la liste « Ma demande » et la mesure existante sont clients.
 */
export async function ProductView({ slug }: { slug: string }) {
  const product = await getProduct(slug)
  if (!product) notFound()
  const content = getProductContent(product.slug)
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
            description: content?.seo.description,
            imageUrls: product.images.map((image) => new URL(image.url, env.siteUrl).toString()),
            familyName: product.family?.title,
            // Matières confirmées sans condition seulement : le JSON-LD ne sait pas exprimer une
            // condition (« selon modèle »…), qui reste affichée dans la grille technique.
            materials: product.materials
              .filter((term) => !isConditional(term))
              .map((term) => term.title),
          }),
        )}
      />
      <Breadcrumb items={crumbs} />

      {/* 1. Hero */}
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
            {content && <p className="mt-16 text-19 text-muted">{content.intro}</p>}
          </header>
          <TrackViewItem slug={product.slug} title={product.title} family={product.family?.title ?? null} />
          <div className="flex flex-col gap-16 rounded-xl border border-border p-16 md:p-24">
            <p className="text-17">
              Décrivez votre besoin : Printcom prend en charge la qualification technique de votre demande.
            </p>
            <div className="flex flex-wrap items-center gap-12">
              <Link
                href={paths.quote({ produit: product.slug })}
                className="inline-flex min-h-48 items-center justify-center rounded-full bg-action px-24 text-17 text-on-action hover:bg-action-hover"
              >
                Obtenir mon devis
              </Link>
              <AddToRequest slug={product.slug} title={product.title} variant="product" />
            </div>
            <p className="text-12 text-muted">Sans prix ni engagement d’achat.</p>
          </div>
        </div>
      </div>

      {/* 2. Description et applications */}
      {content && (
        <section aria-labelledby="description" className="mt-64">
          <h2 id="description" className="text-28 font-semibold">
            Description et applications
          </h2>
          <div className="prose-pc mt-16">
            {content.description.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <h3>{content.description.applications.title}</h3>
            <ul>
              {content.description.applications.items.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
          <Link
            href={paths.catalogue()}
            className="mt-32 inline-flex min-h-48 items-center rounded-full border border-border-strong px-24 text-17 hover:bg-surface-alt"
          >
            Explorer le catalogue
          </Link>
        </section>
      )}

      {/* 3. Caractéristiques techniques */}
      <TechnicalBento cards={technicalCards(product)} />

      {/* 4. Offre commerciale partagée */}
      <CommercialOffer slug={product.slug} />

      {/* 5 et 6. Produits associés, collections */}
      <CardCarousel id="associes" title="Produits associés" cards={product.related} />
      <CardCarousel id="collections" title="Collections" cards={product.collections} />

      {/* 7. FAQ, juste avant le pied de page global */}
      <Faq id="faq" title="Questions fréquentes" items={content?.faq ?? []} />
    </>
  )
}
