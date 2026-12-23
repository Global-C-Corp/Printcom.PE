import Link from 'next/link'

import { COMMERCIAL_OFFER } from '@/lib/product-content'
import { paths } from '@/lib/urls'

/**
 * 4. Offre commerciale partagée des 92 fiches produits (Shared Commercial Offer, CDC MOD-002.A.R2),
 * entre la grille technique et les produits associés. Texte unique défini dans Git ; seul le produit
 * présélectionné du devis change d'une fiche à l'autre. Server Component, liens natifs, aucune mesure.
 */
export function CommercialOffer({ slug }: { slug: string }) {
  const { title, intro, points, cta, email } = COMMERCIAL_OFFER
  return (
    <section aria-labelledby="offre" className="mt-64 rounded-xl bg-surface-alt p-24 md:p-40">
      <h2 id="offre" className="text-28 font-semibold">
        {title}
      </h2>
      <p className="mt-8 max-w-reading text-19 text-muted">{intro}</p>
      <ul className="mt-24 flex list-disc flex-col gap-8 pl-24 text-17 font-medium">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="mt-32 flex flex-wrap items-center gap-x-24 gap-y-16">
        <Link
          href={paths.quote({ produit: slug })}
          className="inline-flex min-h-48 items-center rounded-full bg-action px-24 text-17 text-on-action hover:bg-action-hover"
        >
          {cta}
        </Link>
        <div className="flex flex-wrap items-center gap-x-12 gap-y-8">
          <p className="text-17 text-muted">{email.question}</p>
          <a
            href={email.href}
            className="inline-flex min-h-48 items-center rounded-full border border-border-strong px-24 text-17 hover:bg-surface-alt"
          >
            {email.label}
          </a>
        </div>
      </div>
    </section>
  )
}
