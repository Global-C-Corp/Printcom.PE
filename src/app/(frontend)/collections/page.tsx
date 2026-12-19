import type { Metadata } from 'next'
import Link from 'next/link'

import { Breadcrumb } from '@/components/Breadcrumb'
import { Container } from '@/components/Container'
import { MediaImage } from '@/components/MediaImage'
import { getCampaigns } from '@/lib/data'
import { pageMetadata } from '@/lib/seo/metadata'
import { paths } from '@/lib/urls'

export async function generateMetadata(): Promise<Metadata> {
  const campaigns = await getCampaigns()
  return pageMetadata({ title: 'Collections', path: paths.campaigns(), empty: campaigns.length === 0 })
}

/** Hub des Collections commerciales publiées (T6, T10). */
export default async function CollectionsPage() {
  const campaigns = await getCampaigns()
  return (
    <Container className="py-32">
      <Breadcrumb
        items={[
          { name: 'Accueil', href: paths.home() },
          { name: 'Collections', href: paths.campaigns() },
        ]}
      />
      <h1 className="mt-24 text-40 font-semibold">Collections</h1>
      {campaigns.length > 0 ? (
        <ul className="mt-40 grid gap-24 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign) => (
            <li key={campaign.slug}>
              <article className="group relative overflow-hidden rounded-xl border border-border">
                <div className="relative aspect-[16/10] bg-surface-alt">
                  <MediaImage image={campaign.image} fill sizes="(min-width: 1069px) 380px, (min-width: 735px) 50vw, 100vw" />
                </div>
                <h2 className="p-16 text-21 font-semibold">
                  <Link href={campaign.href} className="after:absolute after:inset-0 after:content-[''] group-hover:underline">
                    {campaign.title}
                  </Link>
                </h2>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-24 text-muted">Aucune collection n’est publiée pour le moment.</p>
      )}
    </Container>
  )
}
