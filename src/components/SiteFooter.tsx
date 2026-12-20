import Link from 'next/link'

import { paths } from '@/lib/urls'

import { ConsentSettings } from './Consent'

/** Pied de page minimal : liens vers les pages existantes uniquement (textes légaux à valider). */
export function SiteFooter() {
  const links = [
    { label: 'Catalogue', href: paths.catalogue() },
    { label: 'Expertises', href: paths.expertises() },
    { label: 'Collections', href: paths.campaigns() },
    { label: 'Demande de devis', href: paths.quote() },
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
