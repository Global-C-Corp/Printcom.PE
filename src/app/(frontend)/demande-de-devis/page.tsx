import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'

import { Breadcrumb } from '@/components/Breadcrumb'
import { Container } from '@/components/Container'
import { ProductQuote } from '@/components/ProductQuote'
import { QuoteForm } from '@/components/QuoteForm'
import { Skeleton } from '@/components/Skeleton'
import { getCampaign, getPrivacyNotice, getProduct, getQuoteContext } from '@/lib/data'
import { quotesOpen } from '@/lib/quote/open'
import { pageMetadata } from '@/lib/seo/metadata'
import { SLUG_PATTERN } from '@/lib/slugify'
import { GOODIES_SLUG, paths } from '@/lib/urls'

// Page utilitaire (formulaire, variantes ?produit= et ?collection=) : jamais indexée, liens suivis.
export const metadata: Metadata = pageMetadata({ title: 'Demande de devis', path: paths.quote(), variant: true })

type SearchParams = Promise<Record<string, string | string[] | undefined>>

const slugParam = (value: string | string[] | undefined): string | null => {
  const slug = Array.isArray(value) ? value[0] : value
  return slug && slug.length <= 120 && SLUG_PATTERN.test(slug) ? slug : null
}

/**
 * Contexte facultatif : ?produit= (configurateur du produit) ou ?collection= (page d'origine
 * enregistrée avec la demande). Sans contexte : devis général ou demande d'étude.
 */
async function Content({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const produit = slugParam(params.produit)
  const collection = slugParam(params.collection)
  const [product, campaign, contextOptions, notice] = await Promise.all([
    produit && produit !== GOODIES_SLUG ? getProduct(produit) : null,
    collection ? getCampaign(collection) : null,
    getQuoteContext(),
    getPrivacyNotice(),
  ])

  if (product) {
    return (
      <>
        <p className="mt-12 text-muted">
          Produit :{' '}
          <Link href={paths.product(product.slug)} className="underline">
            {product.title}
          </Link>
        </p>
        <div className="mt-32">
          <ProductQuote
            configurator={product.configurator}
            productSlug={product.slug}
            productTitle={product.title}
            quotesOpen={quotesOpen()}
            contextOptions={contextOptions}
            notice={notice}
            source={paths.quote()}
          />
        </div>
      </>
    )
  }

  return (
    <>
      {campaign && (
        <p className="mt-12 text-muted">
          Collection :{' '}
          <Link href={paths.campaign(campaign.slug)} className="underline">
            {campaign.title}
          </Link>
        </p>
      )}
      <div className="mt-32">
        <QuoteForm
          quotesOpen={quotesOpen()}
          contextOptions={contextOptions}
          notice={notice}
          source={campaign ? paths.campaign(campaign.slug) : paths.quote()}
        />
      </div>
    </>
  )
}

/** Capture commerciale (T6, T9) : devis général, demande d'étude ou devis d'un produit. */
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
      <Suspense fallback={<div className="mt-32"><Skeleton lines={5} /></div>}>
        <Content searchParams={searchParams} />
      </Suspense>
    </Container>
  )
}
