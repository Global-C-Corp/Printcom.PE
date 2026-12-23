import Link from 'next/link'

import { EditorialText } from '@/components/category/CategorySections'
import type { Paragraph } from '@/lib/campaign-content/types'
import type { CampaignPage } from '@/lib/data'

/**
 * Sections propres aux landing pages Collections (CDC T10). Les autres sections reprennent les
 * composants des familles (src/components/category/CategorySections.tsx). Server Components.
 */

/** Section de texte éditorial (02 Opportunité, 04 Personnalisation sur étude) : H2 et paragraphes. */
export function TextSection({
  id,
  title,
  paragraphs,
  published,
}: {
  id: string
  title: string
  paragraphs: readonly Paragraph[]
  published: ReadonlySet<string>
}) {
  return (
    <section aria-labelledby={id} className="mt-64">
      <h2 id={id} className="text-28 font-semibold">
        {title}
      </h2>
      <div className="mt-12 flex max-w-reading flex-col gap-12 text-17 text-muted">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>
            <EditorialText paragraph={paragraph} published={published} />
          </p>
        ))}
      </div>
    </section>
  )
}

/**
 * 03. Offres et bundles prédéfinis (Payload). Une « offre » est un regroupement éditorial par
 * besoin ou segment approuvé, jamais un tarif : aucun prix, remise ni quantité.
 */
export function CampaignOffers({
  title,
  intro,
  offers,
  published,
}: {
  title: string
  intro?: Paragraph | null
  offers: CampaignPage['offers']
  published: ReadonlySet<string>
}) {
  return (
    <section id="offres" aria-labelledby="offres-titre" className="mt-64 scroll-mt-80">
      <h2 id="offres-titre" className="text-28 font-semibold">
        {title}
      </h2>
      {intro && intro.length > 0 && (
        <p className="mt-12 max-w-reading text-17 text-muted">
          <EditorialText paragraph={intro} published={published} />
        </p>
      )}
      <div className="mt-24 flex flex-col gap-32">
        {offers.map((offer, index) => (
          <article key={`${offer.title}-${index}`} className="rounded-xl border border-border p-24">
            <h3 className="text-21 font-semibold">{offer.title}</h3>
            {offer.need && <p className="mt-8 text-muted">{offer.need}</p>}
            {offer.bundles.length > 0 && (
              <ul className="mt-16 grid gap-16 md:grid-cols-2">
                {offer.bundles.map((bundle, bundleIndex) => (
                  <li
                    key={`${bundle.title}-${bundleIndex}`}
                    className="rounded-lg bg-surface-alt p-16"
                  >
                    <h4 className="text-17 font-medium">{bundle.title}</h4>
                    {bundle.description && (
                      <p className="mt-4 text-14 text-muted">{bundle.description}</p>
                    )}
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
  )
}
