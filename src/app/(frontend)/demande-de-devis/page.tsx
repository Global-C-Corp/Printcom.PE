import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'

import { Breadcrumb } from '@/components/Breadcrumb'
import { Container } from '@/components/Container'
import { QuoteForm } from '@/components/QuoteForm'
import { Skeleton } from '@/components/Skeleton'
import { offerAnchor, offerSlug } from '@/lib/campaign/landing'
import { getCampaign, getPrivacyNotice, getProduct, getQuoteContext } from '@/lib/data'
import { expoAvailable } from '@/lib/expo-content'
import { quotesOpen } from '@/lib/quote/open'
import { pageMetadata } from '@/lib/seo/metadata'
import { SLUG_PATTERN } from '@/lib/slugify'
import { paths } from '@/lib/urls'

// Page utilitaire (formulaire, variantes ?produit=, ?collection=, ?offre= et ?univers=) : jamais indexée, liens suivis.
export const metadata: Metadata = pageMetadata({
  title: 'Demande de devis',
  path: paths.quote(),
  variant: true,
})

type SearchParams = Promise<Record<string, string | string[] | undefined>>

const slugParam = (value: string | string[] | undefined): string | null => {
  const slug = Array.isArray(value) ? value[0] : value
  return slug && slug.length <= 120 && SLUG_PATTERN.test(slug) ? slug : null
}

/**
 * Trois entrées (T9, 22/12/2026) : ?produit= (produit présélectionné, ajouté à « Ma demande »),
 * liste « Ma demande » construite dans le catalogue, ou demande générale sans produit. ?collection=
 * enregistre la collection d'origine avec la demande ; ?offre= (slug d'une offre publiée de cette
 * collection) y ajoute l'ancre de l'offre (page d'origine « /collections/…#offre-… »). ?univers=expo
 * (landing Expo, 24/12/2026) enregistre `/expo` comme page d'origine, seulement là où la landing est
 * servie : même formulaire, sans tunnel indépendant.
 */
async function Content({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const produit = slugParam(params.produit)
  const collection = slugParam(params.collection)
  const offre = slugParam(params.offre)
  const [product, campaign, contextOptions, notice] = await Promise.all([
    produit ? getProduct(produit) : null,
    collection ? getCampaign(collection) : null,
    getQuoteContext(),
    getPrivacyNotice(),
  ])
  // Offre reconnue seulement si elle figure dans la collection publiée (validation côté serveur).
  const offer =
    campaign && offre ? (campaign.offers.find((o) => offerSlug(o.title) === offre) ?? null) : null
  const campaignSource = campaign
    ? `${paths.campaign(campaign.slug)}${offer ? `#${offerAnchor(offer.title)}` : ''}`
    : null
  const expo = !campaign && params.univers === 'expo' && expoAvailable()

  return (
    <>
      {campaign && (
        <p className="mt-12 text-muted">
          Collection :{' '}
          <Link href={paths.campaign(campaign.slug)} className="underline">
            {campaign.title}
          </Link>
          {offer && <> · Offre : {offer.title}</>}
        </p>
      )}
      {expo && (
        <p className="mt-12 text-muted">
          Univers :{' '}
          <Link href={paths.expo()} className="underline">
            Expo
          </Link>
        </p>
      )}
      <div className="mt-32 min-h-screen">
        <QuoteForm
          quotesOpen={quotesOpen()}
          contextOptions={contextOptions}
          notice={notice}
          preselected={product ? { slug: product.slug, title: product.title } : null}
          source={
            product
              ? paths.product(product.slug)
              : (campaignSource ?? (expo ? paths.expo() : paths.quote()))
          }
        />
      </div>
    </>
  )
}

/** Demande de devis unifiée (T6, T9) : produit présélectionné, liste multiproduit ou demande générale. */
export default function QuotePage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Container width="standard" className="py-32">
      <Breadcrumb
        items={[
          { name: 'Accueil', href: paths.home() },
          { name: 'Demande de devis', href: paths.quote() },
        ]}
      />
      <h1 className="mt-24 text-40 font-semibold">Demande de devis</h1>
      <p className="mt-12 text-muted">
        Un ou plusieurs produits, ou simplement votre besoin : une seule demande, sans prix ni
        engagement d’achat.
      </p>
      {/* Hauteur minimale identique à l'attente et au formulaire : le pied de page reste sous la ligne de
          flottaison pendant le chargement (CLS mesuré sur la preview, comme pour le catalogue). */}
      <Suspense
        fallback={
          <div className="mt-32 min-h-screen">
            <Skeleton lines={5} />
          </div>
        }
      >
        <Content searchParams={searchParams} />
      </Suspense>
    </Container>
  )
}
