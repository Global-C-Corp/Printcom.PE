import Link from 'next/link'

import { LINKS } from '@/components/SiteHeader'
import { getLegalPages, getNavigation } from '@/lib/data'
import { liveFeaturesEnabled } from '@/lib/launch'
import { paths } from '@/lib/urls'

import { container } from './primitives'
import {
  UuiAnnouncement,
  UuiCategoryNav,
  UuiConsentSettings,
  UuiMobileNav,
  UuiRfqCount,
  UuiSearchForm,
} from './UuiChrome'
import { Button } from './vendor/components/base/buttons/button'
import { cx } from './vendor/utils/cx'

/**
 * En-tête de l'essai Untitled UI (page /essais/untitled-ui seulement) : même structure, mêmes textes et
 * mêmes liens que l'en-tête du site (src/components/SiteHeader.tsx, T7), qui reste inchangé pour toutes
 * les autres pages. Grammaire d'un en-tête marketing Untitled UI : barre de 72 px (identité, navigation
 * principale en boutons tertiaires, recherche, action principale « Obtenir mon devis » avec le nombre
 * de produits de « Ma demande »), puis bande des familles avec mega menu. Version complète à partir de
 * `xl` (1280 px) : en dessous, les neuf familles et la recherche ne tiennent pas sans quatre rangées ;
 * menu mobile jusque-là, comme le site, qui l'affiche lui aussi à 1024 px.
 */
export async function UuiHeader() {
  const families = await getNavigation()
  return (
    <header className="sticky top-0 z-40 border-b border-secondary bg-primary">
      {liveFeaturesEnabled() && <UuiAnnouncement />}
      <div className={cx(container, 'flex h-18 items-center gap-4 xl:gap-8')}>
        <Link
          href={paths.home()}
          className="rounded-sm text-xl font-semibold text-primary outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Printcom
        </Link>
        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Button href={link.href} color="tertiary" size="md">
                  {link.label}
                </Button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex min-w-0 items-center gap-3">
          <div className="hidden w-80 xl:block">
            <UuiSearchForm id="recherche" />
          </div>
          <Button
            href={paths.quote()}
            color="primary"
            size="md"
            iconTrailing={<UuiRfqCount />}
            className="hidden shrink-0 md:inline-flex"
          >
            Obtenir mon devis
          </Button>
          <UuiMobileNav links={LINKS} families={families} quoteHref={paths.quote()} />
        </div>
      </div>
      <div className="relative hidden border-t border-secondary xl:block">
        <div className={cx(container, 'py-3')}>
          <UuiCategoryNav families={families} />
        </div>
      </div>
    </header>
  )
}

/**
 * Pied de page de l'essai Untitled UI : mêmes liens que le pied de page du site
 * (src/components/SiteFooter.tsx, pages légales publiées seulement). Grammaire d'un pied de page
 * marketing Untitled UI : identité puis liens gris (boutons « link-gray »), séparés du contenu par
 * une bordure ; aucun texte ajouté.
 */
export async function UuiFooter() {
  const legal = await getLegalPages()
  const links = [
    { label: 'Catalogue', href: paths.catalogue() },
    { label: 'Collections', href: paths.campaigns() },
    { label: 'À propos de nous', href: paths.about() },
    { label: 'Demande de devis', href: paths.quote() },
    ...legal.map((page) => ({ label: page.title, href: page.href })),
  ]
  return (
    <footer className="border-t border-secondary bg-primary py-12 md:pt-16">
      <div className={container}>
        <p className="text-xl font-semibold text-primary">Printcom</p>
        <nav aria-label="Pied de page" className="mt-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Button href={link.href} color="link-gray" size="lg">
                  {link.label}
                </Button>
              </li>
            ))}
            <li className="empty:hidden">
              <UuiConsentSettings />
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
