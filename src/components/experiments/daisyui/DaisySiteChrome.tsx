import Link from 'next/link'

import { LINKS } from '@/components/SiteHeader'
import { getLegalPages, getNavigation } from '@/lib/data'
import { liveFeaturesEnabled } from '@/lib/launch'
import { paths } from '@/lib/urls'

import {
  DaisyAnnouncement,
  DaisyCategoryNav,
  DaisyConsentSettings,
  DaisyMobileNav,
  DaisyRfqCount,
  DaisySearchForm,
} from './DaisyChrome'
import { pageWidth } from './primitives'

/**
 * En-tête de l'essai daisyUI (demande du propriétaire du 26/12/2026, page /essais/daisyui seulement) :
 * même structure, mêmes textes et mêmes liens que l'en-tête du site (src/components/SiteHeader.tsx,
 * T7), qui reste inchangé pour toutes les autres pages. Bandeau d'annonce (local et previews), barre
 * globale fixe en `navbar` daisyUI (identité, navigation principale, recherche, CTA principal
 * « Obtenir mon devis » avec le nombre de produits de « Ma demande », menu mobile), barre des familles
 * avec mega menu. Conteneur aligné sur les sections de la page (primitives).
 */
export async function DaisyHeader() {
  const families = await getNavigation()
  return (
    <header className="sticky top-0 z-(--z-header) border-b border-base-300 bg-base-100">
      {liveFeaturesEnabled() && <DaisyAnnouncement />}
      <div className={`d-navbar ${pageWidth} min-h-64 gap-16 py-12`}>
        <Link
          href={paths.home()}
          className="d-btn d-btn-ghost -ml-13 px-12 text-dx-xl font-semibold"
        >
          Printcom
        </Link>
        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-4">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="d-btn d-btn-ghost px-12 font-medium whitespace-nowrap"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex min-w-0 items-center gap-12">
          <div className="hidden w-360 min-w-0 lg:block">
            <DaisySearchForm id="recherche" />
          </div>
          <Link href={paths.quote()} className="d-btn d-btn-primary hidden shrink-0 md:inline-flex">
            Obtenir mon devis
            <DaisyRfqCount />
          </Link>
          <DaisyMobileNav links={LINKS} families={families} quoteHref={paths.quote()} />
        </div>
      </div>
      <DaisyCategoryNav families={families} />
    </header>
  )
}

/**
 * Pied de page de l'essai daisyUI : mêmes liens que le pied de page du site
 * (src/components/SiteFooter.tsx, pages légales publiées seulement), composant `footer` de daisyUI,
 * une colonne sur mobile, deux à partir de `md`.
 */
export async function DaisyFooter() {
  const legal = await getLegalPages()
  const links = [
    { label: 'Catalogue', href: paths.catalogue() },
    { label: 'Collections', href: paths.campaigns() },
    { label: 'À propos de nous', href: paths.about() },
    { label: 'Demande de devis', href: paths.quote() },
    ...legal.map((page) => ({ label: page.title, href: page.href })),
  ]
  return (
    <footer className="mt-64 border-t border-base-300 bg-base-200 md:mt-96">
      <div
        className={`d-footer ${pageWidth} gap-y-16 py-40 md:grid-flow-col md:items-center md:justify-between`}
      >
        <p className="text-dx-base font-semibold">Printcom</p>
        <nav aria-label="Pied de page">
          <ul className="flex flex-wrap gap-x-24 gap-y-8 text-dx-sm text-base-content/70">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="d-link d-link-hover">
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="empty:hidden">
              <DaisyConsentSettings />
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
