import type { Metadata } from 'next'
import { Rubik } from 'next/font/google'
import type { ReactNode } from 'react'

import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { env } from '@/lib/env'

import './globals.css'

/** Rubik (T11), auto-hébergée au build, sous-ensemble latin (français, €), repli système. */
const rubik = Rubik({ subsets: ['latin'], display: 'swap', variable: '--font-rubik' })

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: { default: 'Printcom', template: '%s | Printcom' },
  // Aucune indexation avant le gate de lancement (T18 phase 4).
  robots: { index: false, follow: false },
}

export default function FrontendLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={rubik.variable}>
      <body className="flex min-h-dvh flex-col bg-surface font-sans text-text antialiased">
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
      </body>
    </html>
  )
}
