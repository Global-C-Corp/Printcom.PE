import type { Metadata } from 'next'
import { Rubik } from 'next/font/google'
import type { ReactNode } from 'react'

import { Analytics } from '@/components/Analytics'
import { ConsentBanner } from '@/components/Consent'
import { JsonLd } from '@/components/JsonLd'
import { RfqAnnouncer } from '@/components/rfq/RfqStatus'
import { env } from '@/lib/env'
import { indexingEnabled, isProduction } from '@/lib/launch'
import { graph, organization, website } from '@/lib/seo/jsonld'
import { robotsFor } from '@/lib/seo/metadata'

import '../(frontend)/globals.css'

/** Rubik (T11), même chargement que la mise en page du site. */
const rubik = Rubik({ subsets: ['latin'], display: 'swap', variable: '--font-rubik' })

/** Mêmes métadonnées par défaut que la mise en page du site (src/app/(frontend)/layout.tsx). */
export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: { default: 'Printcom', template: '%s | Printcom' },
  robots: robotsFor({ launched: indexingEnabled(), empty: true }),
}

/**
 * Mise en page des pages d'essai de design system (demande du propriétaire du 26/12/2026) : elles
 * apportent leur propre en-tête et leur propre pied de page, sans modifier ceux du site, qui restent
 * servis par src/app/(frontend)/layout.tsx à toutes les autres pages. Même socle que la mise en page
 * du site : police, feuille de style, mesure et consentement (inchangés), entités JSON-LD, zone
 * d'annonce de « Ma demande ». Thème « light » de daisyUI sur tout le document.
 *
 * Production : les pages d'essai répondent 404 (décidé au build) ; aucun élément de l'essai n'est
 * servi, la page 404 est celle d'une adresse inconnue.
 */
export default function EssaisLayout({ children }: { children: ReactNode }) {
  if (isProduction()) {
    return (
      <html lang="fr-MA">
        <body>{children}</body>
      </html>
    )
  }
  return (
    <html lang="fr-MA" data-theme="light" className={rubik.variable}>
      <body className="flex min-h-dvh flex-col bg-base-100 font-sans text-base-content antialiased">
        <Analytics />
        <JsonLd
          data={graph(
            organization({ siteUrl: env.siteUrl, name: 'Printcom' }),
            website({ siteUrl: env.siteUrl, name: 'Printcom' }),
          )}
        />
        {children}
        <ConsentBanner />
        <RfqAnnouncer />
      </body>
    </html>
  )
}
