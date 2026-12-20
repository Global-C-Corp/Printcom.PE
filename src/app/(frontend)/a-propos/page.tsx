import type { Metadata } from 'next'

import { Breadcrumb } from '@/components/Breadcrumb'
import { Container } from '@/components/Container'
import { pageMetadata } from '@/lib/seo/metadata'
import { paths } from '@/lib/urls'

// Page encore vide : jamais indexée ni dans le sitemap tant que son contenu n'existe pas.
export const metadata: Metadata = pageMetadata({ title: 'À propos de nous', path: paths.about(), empty: true })

/**
 * « À propos de nous », Institutional Layer (MOD-002.B amendé, 20/12/2026). Elle remplace la page
 * Expertises. Structure éditoriale et contenus définis séparément par le propriétaire : shell statique,
 * sans lecture de base, comme la homepage.
 */
export default function AboutPage() {
  const crumbs = [
    { name: 'Accueil', href: paths.home() },
    { name: 'À propos de nous', href: paths.about() },
  ]
  return (
    <Container className="py-32">
      <Breadcrumb items={crumbs} />
      <h1 className="mt-24 text-40 font-semibold">À propos de nous</h1>
      <p className="mt-24 text-muted">Contenu en cours de préparation.</p>
    </Container>
  )
}
