import Link from 'next/link'

import { LINKS } from '@/components/SiteHeader'
import { hasCampaignContent } from '@/lib/campaign-content'
import { getCampaigns, getLegalPages, getNavigation } from '@/lib/data'
import { homeCollections } from '@/lib/home-content'
import { liveFeaturesEnabled } from '@/lib/launch'
import { paths } from '@/lib/urls'

import { FamilyIcon } from './FamilyIcon'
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
 * de produits de « Ma demande »), puis bande des familles avec mega menu, sur une seule rangée, icône
 * au-dessus de chaque nom (deuxième passe du 26/12/2026). Version complète à partir de `xl` (1280 px) :
 * en dessous, les neuf familles et la recherche ne tiennent pas ; menu mobile jusque-là.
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
          <div className="hidden w-64 xl:block 2xl:w-80">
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
        <div className={cx(container, 'py-1')}>
          <UuiCategoryNav families={families} />
        </div>
      </div>
    </header>
  )
}

/** Lien du pied de page : bouton « link-gray » d'Untitled UI, libellé replié s'il est long. */
const footerLink = 'whitespace-normal text-left'

/** Ligne de titre de groupe, de même hauteur pour les trois colonnes (listes alignées). */
const groupHead = 'flex h-8 items-center'

/** Titre de groupe du pied de page, lui-même lien (Printcom, Catalogue, Collections). */
const groupLink =
  'rounded-sm text-md font-semibold text-primary outline-focus-ring transition duration-100 ease-linear hover:text-brand-secondary focus-visible:outline-2 focus-visible:outline-offset-2'

/**
 * Pied de page de l'essai Untitled UI (deuxième passe du 26/12/2026, demande du propriétaire) :
 * grammaire d'un pied de page marketing Untitled UI à colonnes, sans aucun texte ajouté. Les titres de
 * groupe sont les liens existants : identité Printcom (Expo là où elle est servie, À propos de nous,
 * Contact, Demande de devis), Catalogue (les familles, avec leur icône) et Collections (les collections
 * publiées et complètes, comme sur la homepage) ; puis, sous une bordure, les pages légales publiées
 * et le réglage de la mesure d'audience. Liens : boutons « link-gray ».
 */
export async function UuiFooter() {
  const [legal, families, campaigns] = await Promise.all([getLegalPages(), getNavigation(), getCampaigns()])
  const collections = homeCollections(campaigns, hasCampaignContent)
  const company = [
    ...LINKS.filter((link) => link.href !== paths.catalogue() && link.href !== paths.campaigns()),
    { label: 'Demande de devis', href: paths.quote() },
  ]
  return (
    <footer className="border-t border-secondary bg-primary pt-16 pb-12 md:pt-20">
      <nav aria-label="Pied de page" className={container}>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <p className={groupHead}>
              <Link href={paths.home()} className={cx(groupLink, 'text-xl')}>
                Printcom
              </Link>
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {company.map((link) => (
                <li key={link.href}>
                  <Button href={link.href} color="link-gray" size="lg" className={footerLink}>
                    {link.label}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:col-span-2 lg:col-span-6">
            <p className={groupHead}>
              <Link href={paths.catalogue()} className={groupLink}>
                Catalogue
              </Link>
            </p>
            {families.length > 0 && (
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {families.map((family) => (
                  <li key={family.slug}>
                    <Button
                      href={family.href}
                      color="link-gray"
                      size="lg"
                      iconLeading={<FamilyIcon slug={family.slug} data-icon="leading" />}
                      className={footerLink}
                    >
                      {family.title}
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="sm:col-start-2 sm:row-start-1 lg:col-span-3 lg:col-start-auto lg:row-start-auto">
            <p className={groupHead}>
              <Link href={paths.campaigns()} className={groupLink}>
                Collections
              </Link>
            </p>
            {collections.length > 0 && (
              <ul className="mt-5 flex flex-col gap-3">
                {collections.map((collection) => (
                  <li key={collection.slug}>
                    <Button href={collection.href} color="link-gray" size="lg" className={footerLink}>
                      {collection.title}
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-secondary pt-8 md:mt-16">
          {legal.map((page) => (
            <li key={page.href}>
              <Button href={page.href} color="link-gray" size="md" className={footerLink}>
                {page.title}
              </Button>
            </li>
          ))}
          <li className="empty:hidden">
            <UuiConsentSettings />
          </li>
        </ul>
      </nav>
    </footer>
  )
}
