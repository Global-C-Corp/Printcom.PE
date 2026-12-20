import Link from 'next/link'

import { getLegalPages } from '@/lib/data'
import { paths } from '@/lib/urls'

import { ConsentSettings } from './Consent'

/** Pied de page minimal : liens vers les pages existantes, pages légales publiées seulement. */
export async function SiteFooter() {
  const legal = await getLegalPages()
  const links = [
    { label: 'Catalogue', href: paths.catalogue() },
    { label: 'Collections', href: paths.campaigns() },
    { label: 'À propos de nous', href: paths.about() },
    { label: 'Demande de devis', href: paths.quote() },
    ...legal.map((page) => ({ label: page.title, href: page.href })),
  ]
  return (
    <footer className="mt-96 border-t border-border bg-surface-alt">
      <div className="mx-auto flex max-w-wide flex-col gap-16 px-16 py-40 md:flex-row md:items-center md:justify-between md:px-24">
        <p className="text-14 font-semibold">Printcom</p>
        <nav aria-label="Pied de page">
          <ul className="flex flex-wrap gap-x-24 gap-y-8 text-14 text-muted">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-text hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="empty:hidden">
              <ConsentSettings />
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
