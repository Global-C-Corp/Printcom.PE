import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import type { ReactNode } from 'react'

import { Analytics } from '@/components/Analytics'
import { documentBody } from '@/components/experiments/untitled-ui/primitives'
import { UuiConsentBanner } from '@/components/experiments/untitled-ui/UuiChrome'
import { JsonLd } from '@/components/JsonLd'
import { RfqAnnouncer } from '@/components/rfq/RfqStatus'
import { env } from '@/lib/env'
import { indexingEnabled, isProduction } from '@/lib/launch'
import { graph, organization, website } from '@/lib/seo/jsonld'
import { robotsFor } from '@/lib/seo/metadata'

import '../../styles/experiments/untitled-ui/globals.css'

/** Inter, police des fondations Untitled UI (variable `--font-inter`, lue par `--font-body`). */
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })

/** Mêmes métadonnées par défaut que la mise en page du site (src/app/(frontend)/layout.tsx). */
export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: { default: 'Printcom', template: '%s | Printcom' },
  robots: robotsFor({ launched: indexingEnabled(), empty: true }),
}

/**
 * Mise en page de l'essai Untitled UI (demande du propriétaire du 26/12/2026) : mise en page racine
 * distincte, avec sa propre feuille de style (fondations Untitled UI seulement) ; la feuille du site,
 * ses tokens et ceux de l'essai daisyUI n'y sont pas chargés, et cette feuille n'atteint ni les autres
 * pages ni l'administration. Même socle que la mise en page du site : mesure et consentement
 * (logique inchangée, bannière aux composants de l'essai), entités JSON-LD, zone d'annonce de
 * « Ma demande ».
 *
 * Production : la page d'essai répond 404 (décidé au build), avec le même texte qu'une adresse
 * inconnue et aucun contenu de l'essai ; seule sa feuille de style reste référencée par la réponse
 * (import de module de la mise en page, inclus par Next.js dès que la route existe).
 */
export default function UntitledUiLayout({ children }: { children: ReactNode }) {
  if (isProduction()) {
    return (
      <html lang="fr-MA">
        <body>{children}</body>
      </html>
    )
  }
  return (
    <html lang="fr-MA" className={inter.variable}>
      <body className={documentBody}>
        <Analytics />
        <JsonLd
          data={graph(
            organization({ siteUrl: env.siteUrl, name: 'Printcom' }),
            website({ siteUrl: env.siteUrl, name: 'Printcom' }),
          )}
        />
        {children}
        <UuiConsentBanner />
        <RfqAnnouncer />
      </body>
    </html>
  )
}
