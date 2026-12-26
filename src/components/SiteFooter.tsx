import Link from 'next/link'

import { getLegalPages } from '@/lib/data'
import { paths } from '@/lib/urls'

import { ConsentSettings } from './Consent'

/**
 * Pied de page global, grille V8 (26/12/2026) : conteneur de 1600 px, 12 colonnes. Destinations
 * inchangées : pages existantes, pages légales publiées seulement, réglage de la mesure d'audience
 * quand elle est active.
 */
export async function SiteFooter() {
  const legal = await getLegalPages()
  const links = [
    { label: 'Catalogue', href: paths.catalogue() },
    { label: 'Collections', href: paths.campaigns() },
    { label: 'À propos de nous', href: paths.about() },
    { label: 'Demande de devis', href: paths.quote() },
  ]
  const link = 'inline-flex min-h-32 items-center hover:underline hover:underline-offset-4'
  return (
    <footer className="mt-96 border-t border-border bg-surface-alt">
      <div className="mx-auto grid w-full max-w-grid gap-y-40 px-page py-64 md:grid-cols-12 md:gap-x-gutter md:py-96">
        <p className="text-28 font-medium tracking-tight md:col-span-4">Printcom</p>
        <nav aria-label="Pied de page" className="md:col-span-8 lg:col-span-7 lg:col-start-6">
          <ul className="grid grid-cols-2 gap-x-gutter gap-y-8 text-17">
            {[...links, ...legal.map((page) => ({ label: page.title, href: page.href }))].map(
              (item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
            <li className="text-muted empty:hidden [&>button]:min-h-32">
              <ConsentSettings />
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
