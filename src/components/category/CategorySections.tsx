import Link from 'next/link'

import { MediaImage } from '@/components/MediaImage'
import { CardGrid, ProductCard } from '@/components/ProductCard'
import { BRAND_VALUE, type Paragraph } from '@/lib/category-content'
import type { ConfigImage } from '@/lib/configurator'
import type { Card } from '@/lib/data'
import { paths } from '@/lib/urls'

/**
 * Sections partagées des landing pages familles V5 (CDC MOD-002.A.R1). Composition visuelle
 * provisoire : composants et tokens existants, UI/UX définitive reportée. Server Components.
 */

const primary =
  'inline-flex min-h-48 items-center rounded-full bg-action px-24 text-17 text-on-action hover:bg-action-hover'
const secondary =
  'inline-flex min-h-48 items-center rounded-full border border-border-strong px-24 text-17 hover:bg-surface-alt'

/**
 * Texte éditorial avec liens contextuels natifs. Un lien n'est rendu que si sa cible est publiée
 * (`published` : URL des familles et produits publiés) ; sinon son texte reste affiché sans lien.
 */
export function EditorialText({ paragraph, published }: { paragraph: Paragraph; published: ReadonlySet<string> }) {
  return paragraph.map((segment, index) => {
    if (typeof segment === 'string') return segment
    const href = 'product' in segment ? paths.product(segment.product) : paths.category(segment.family)
    return published.has(href) ? (
      <Link key={index} href={href} className="text-text underline underline-offset-2">
        {segment.text}
      </Link>
    ) : (
      segment.text
    )
  })
}

/** 1. Hero : H1 descriptif, introduction, proposition de valeur, deux actions. */
export function CategoryHero({
  title,
  intro,
  value,
  image,
  published,
}: {
  title: string
  intro?: Paragraph | null
  value?: string | null
  image: ConfigImage | null
  published: ReadonlySet<string>
}) {
  return (
    <header className={`mt-24 ${image ? 'grid items-center gap-32 lg:grid-cols-2' : 'max-w-reading'}`}>
      <div>
        <h1 className="text-40 font-semibold md:text-48">{title}</h1>
        {intro && intro.length > 0 && (
          <p className="mt-16 text-19 text-muted">
            <EditorialText paragraph={intro} published={published} />
          </p>
        )}
        {value && <p className="mt-16 text-17 font-medium">{value}</p>}
        <div className="mt-24 flex flex-wrap gap-12">
          <a href="#produits" className={primary}>
            Découvrir les produits
          </a>
          <Link href={paths.quote()} className={secondary}>
            Demander un devis
          </Link>
        </div>
      </div>
      {image && (
        <div className="overflow-hidden rounded-xl bg-surface-alt">
          <MediaImage image={image} sizes="(min-width: 1069px) 560px, 100vw" priority />
        </div>
      )}
    </header>
  )
}

/** 2. Product Discovery : produits publiés de la famille (Payload), cartes sans prix. */
export function ProductShowcase({
  title,
  intro,
  products,
  published,
}: {
  title: string
  intro?: Paragraph | null
  products: Card[]
  published: ReadonlySet<string>
}) {
  return (
    <section id="produits" aria-labelledby="produits-titre" className="mt-64 scroll-mt-80">
      <h2 id="produits-titre" className="text-28 font-semibold">
        {title}
      </h2>
      {intro && intro.length > 0 && (
        <p className="mt-12 max-w-reading text-17 text-muted">
          <EditorialText paragraph={intro} published={published} />
        </p>
      )}
      <div className="mt-24">
        {products.length > 0 ? (
          <CardGrid>
            {products.map((card) => (
              <li key={card.slug}>
                <ProductCard card={card} />
              </li>
            ))}
          </CardGrid>
        ) : (
          <div className="rounded-lg bg-surface-alt p-24">
            <p>Aucun produit n’est encore présenté dans cette famille.</p>
            <Link href={paths.quote()} className="mt-12 inline-block underline">
              Faire une demande de devis
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

/** 3. Benefits & Business Applications : besoins, usages et liens contextuels. */
export function BusinessApplications({
  title,
  intro,
  items,
  published,
}: {
  title: string
  intro: Paragraph
  items: readonly { title: string; text: Paragraph }[]
  published: ReadonlySet<string>
}) {
  return (
    <section aria-labelledby="applications" className="mt-64">
      <h2 id="applications" className="text-28 font-semibold">
        {title}
      </h2>
      <p className="mt-12 max-w-reading text-17 text-muted">
        <EditorialText paragraph={intro} published={published} />
      </p>
      <div className="mt-24 grid gap-16 md:grid-cols-2 md:gap-24">
        {items.map((item) => (
          <article key={item.title} className="rounded-xl border border-border p-24">
            <h3 className="text-21 font-semibold">{item.title}</h3>
            <p className="mt-8 text-muted">
              <EditorialText paragraph={item.text} published={published} />
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

/** 4. Brand Value & Trust : texte partagé par les neuf familles. */
export function BrandValue() {
  return (
    <section aria-labelledby="marque" className="mt-64 rounded-xl bg-surface-alt p-24 md:p-40">
      <p className="text-14 font-medium text-muted">{BRAND_VALUE.positioning}</p>
      <h2 id="marque" className="mt-8 text-28 font-semibold">
        {BRAND_VALUE.title}
      </h2>
      <p className="mt-8 text-19 text-muted">{BRAND_VALUE.subtitle}</p>
      <ul className="mt-24 grid gap-24 md:grid-cols-3">
        {BRAND_VALUE.pillars.map((pillar) => (
          <li key={pillar.title}>
            <h3 className="text-17 font-semibold">{pillar.title}</h3>
            <p className="mt-4 text-muted">{pillar.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-24 text-14 text-muted">{BRAND_VALUE.values.join(' · ')}</p>
    </section>
  )
}

/** 5. Conversion CTA : vers le parcours de devis existant, avant la FAQ. */
export function CategoryCTA({ title, text }: { title: string; text: string }) {
  return (
    <section aria-labelledby="devis" className="mt-64 rounded-xl border border-border p-24 md:p-40">
      <h2 id="devis" className="text-28 font-semibold">
        {title}
      </h2>
      <p className="mt-8 max-w-reading text-17 text-muted">{text}</p>
      <Link href={paths.quote()} className={`${primary} mt-24`}>
        Demander un devis
      </Link>
    </section>
  )
}
