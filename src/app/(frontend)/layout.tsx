import type { Metadata } from 'next'
import { Rubik } from 'next/font/google'
import type { ReactNode } from 'react'

import { Analytics } from '@/components/Analytics'
import { ConsentBanner } from '@/components/Consent'
import { JsonLd } from '@/components/JsonLd'
import { RfqAnnouncer } from '@/components/rfq/RfqStatus'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { env } from '@/lib/env'
import { indexingEnabled } from '@/lib/launch'
import { graph, organization, website } from '@/lib/seo/jsonld'
import { robotsFor } from '@/lib/seo/metadata'

import './globals.css'

/** Rubik (T11), auto-hébergée au build, sous-ensemble latin (français, €), repli système. */
const rubik = Rubik({ subsets: ['latin'], display: 'swap', variable: '--font-rubik' })

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: { default: 'Printcom', template: '%s | Printcom' },
  // Par défaut non indexable : chaque page indexable l'active par pageMetadata (src/lib/seo/metadata.ts).
  // Avant le lancement (src/lib/launch.ts) : noindex, nofollow partout.
  robots: robotsFor({ launched: indexingEnabled(), empty: true }),
}

export default function FrontendLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr-MA" className={rubik.variable}>
      <body className="flex min-h-dvh flex-col bg-surface font-sans text-text antialiased">
        {/* Consentement et mesure en premier : initialisés avant tout événement de la page. */}
        <Analytics />
        {/* Entités du site (MOD-016 C), référencées par @id depuis les pages. Sans logo ni profils non vérifiés. */}
        <JsonLd
          data={graph(
            organization({ siteUrl: env.siteUrl, name: 'Printcom' }),
            website({ siteUrl: env.siteUrl, name: 'Printcom' }),
          )}
        />
        <a
          href="#contenu"
          className="sr-only z-(--z-menu) rounded-sm bg-action px-16 py-8 text-on-action focus:not-sr-only focus:fixed focus:left-16 focus:top-16"
        >
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="contenu" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter />
        <ConsentBanner />
        <RfqAnnouncer />
      </body>
    </html>
  )
}
