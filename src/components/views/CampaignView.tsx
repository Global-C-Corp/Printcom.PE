import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Breadcrumb } from '@/components/Breadcrumb'
import { JsonLd } from '@/components/JsonLd'
import { MediaImage } from '@/components/MediaImage'
import { CardGrid, ProductCard } from '@/components/ProductCard'
import { RichText } from '@/components/RichText'
import { getCampaign } from '@/lib/data'
import { env } from '@/lib/env'
import { breadcrumbList, campaignPage, graph } from '@/lib/seo/jsonld'
import { absoluteUrl, paths } from '@/lib/urls'

const formatDate = (value: string) =>
  new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Casablanca' }).format(
    new Date(value),
  )

/**
 * Landing de Collection (T10, MOD-009) : visuel, contenu, offres et bundles prédéfinis, produits,
 * FAQ, demande de devis. Aucun prix : une « offre » est un regroupement éditorial, jamais un tarif.
 */
export async function CampaignView({ slug }: { slug: string }) {
  const campaign = await getCampaign(slug)
  if (!campaign) notFound()
  const path = paths.campaign(campaign.slug)
  const crumbs = [
    { name: 'Accueil', href: paths.home() },
    { name: 'Collections', href: paths.campaigns() },
    { name: campaign.title, href: path },
  ]
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbList(crumbs.map((c) => ({ name: c.name, url: absoluteUrl(env.siteUrl, c.href) }))),
          campaignPage({
            url: absoluteUrl(env.siteUrl, path),
            name: campaign.title,
            description: campaign.seo.description ?? undefined,
            productUrls: campaign.products.map((p) => absoluteUrl(env.siteUrl, p.href)),
          }),
        )}
      />
      <Breadcrumb items={crumbs} />
      <header className="mt-24 grid items-center gap-32 lg:grid-cols-2">
        <div>
          <h1 className="text-48 font-semibold">{campaign.title}</h1>
          {(campaign.startDate || campaign.endDate) && (
            <p className="mt-12 text-17 text-muted">
              {campaign.startDate && <>Du {formatDate(campaign.startDate)} </>}
              {campaign.endDate && <>au {formatDate(campaign.endDate)}</>}
            </p>
          )}
          <Link
            href={paths.quote({ collection: campaign.slug })}
            className="mt-24 inline-flex min-h-48 items-center rounded-full bg-action px-24 text-17 text-on-action hover:bg-action-hover"
          >
            Demande de devis
          </Link>
        </div>
        {campaign.image && (
          <div className="overflow-hidden rounded-xl bg-surface-alt">
            <MediaImage image={campaign.image} sizes="(min-width: 1069px) 560px, 100vw" priority />
          </div>
        )}
      </header>

      {Boolean(campaign.content) && <RichText data={campaign.content} className="mt-48" />}

      {campaign.offers.length > 0 && (
        <section aria-labelledby="offres" className="mt-64">
          <h2 id="offres" className="text-28 font-semibold">
            Offres
          </h2>
          <div className="mt-24 flex flex-col gap-32">
            {campaign.offers.map((offer, index) => (
              <article key={`${offer.title}-${index}`} className="rounded-xl border border-border p-24">
                <h3 className="text-21 font-semibold">{offer.title}</h3>
                {offer.need && <p className="mt-8 text-muted">{offer.need}</p>}
                {offer.bundles.length > 0 && (
                  <ul className="mt-16 grid gap-16 md:grid-cols-2">
                    {offer.bundles.map((bundle, bundleIndex) => (
                      <li key={`${bundle.title}-${bundleIndex}`} className="rounded-lg bg-surface-alt p-16">
                        <h4 className="text-17 font-medium">{bundle.title}</h4>
                        {bundle.description && <p className="mt-4 text-14 text-muted">{bundle.description}</p>}
                        {bundle.items.length > 0 && (
                          <ul className="mt-12 flex flex-col gap-4 text-14">
                            {bundle.items.map((item, itemIndex) => (
                              <li key={`${item.product.slug}-${itemIndex}`}>
                                <Link href={item.product.href} className="underline underline-offset-2">
                                  {item.product.title}
                                </Link>
                                {item.note && <span className="text-muted"> : {item.note}</span>}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {campaign.products.length > 0 && (
        <section aria-labelledby="produits" className="mt-64">
          <h2 id="produits" className="text-28 font-semibold">
            Produits
          </h2>
          <div className="mt-24">
            <CardGrid>
              {campaign.products.map((card) => (
                <li key={card.slug}>
                  <ProductCard card={card} />
                </li>
              ))}
            </CardGrid>
          </div>
        </section>
      )}

      {campaign.faq.length > 0 && (
        <section aria-labelledby="faq" className="mt-64 max-w-reading">
          <h2 id="faq" className="text-28 font-semibold">
            Questions fréquentes
          </h2>
          <div className="mt-16 divide-y divide-border border-y border-border">
            {campaign.faq.map((item, index) => (
              <details key={`${item.question}-${index}`} className="group py-16">
                <summary className="flex list-none items-center justify-between gap-16 text-17 font-medium [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span aria-hidden="true" className="text-muted group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-8 whitespace-pre-line text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
