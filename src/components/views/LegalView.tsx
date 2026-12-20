import type { Metadata } from 'next'

import { Breadcrumb } from '@/components/Breadcrumb'
import { Container } from '@/components/Container'
import { RichText } from '@/components/RichText'
import { getLegalPages } from '@/lib/data'
import { LEGAL_PAGES, type LegalPageKey } from '@/lib/legal'
import { pageMetadata } from '@/lib/seo/metadata'
import { paths } from '@/lib/urls'

const findPage = async (key: LegalPageKey) => (await getLegalPages()).find((p) => p.page === key) ?? null

const fallbackTitle = (key: LegalPageKey): string => LEGAL_PAGES.find((p) => p.value === key)?.label ?? key

/** Non publiée : noindex et hors sitemap (page vide). */
export async function legalMetadata(key: LegalPageKey): Promise<Metadata> {
  const page = await findPage(key)
  return pageMetadata({ title: page?.title ?? fallbackTitle(key), path: paths.legal(key), empty: !page })
}

/**
 * Page légale (CDC T16) : texte publié depuis l'admin, fourni par le juriste. Sans version publiée,
 * la page indique seulement « en préparation » : aucun texte légal fictif.
 */
export async function LegalView({ page: key }: { page: LegalPageKey }) {
  const page = await findPage(key)
  const title = page?.title ?? fallbackTitle(key)
  const crumbs = [
    { name: 'Accueil', href: paths.home() },
    { name: title, href: paths.legal(key) },
  ]
  return (
    <Container width="reading" className="py-32">
      <Breadcrumb items={crumbs} />
      <h1 className="mt-24 text-40 font-semibold">{title}</h1>
      {page ? (
        <RichText data={page.content} className="mt-24" />
      ) : (
        <p className="mt-24 text-muted">Contenu en cours de préparation.</p>
      )}
    </Container>
  )
}
