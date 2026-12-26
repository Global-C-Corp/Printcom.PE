import Link from 'next/link'

import { getNavigation } from '@/lib/data'
import { expoAvailable } from '@/lib/expo-content'
import { liveFeaturesEnabled } from '@/lib/launch'
import { paths } from '@/lib/urls'

import { AnnouncementBar } from './AnnouncementBar'
import { CategoryNav } from './CategoryNav'
import { MobileNav, type NavLink } from './MobileNav'
import { RfqCount } from './rfq/RfqStatus'
import { SearchForm } from './SearchForm'

export const LINKS: NavLink[] = [
  { label: 'Catalogue', href: paths.catalogue() },
  { label: 'Collections', href: paths.campaigns() },
  // Accès Expo de la barre globale (T7), seulement là où `/expo` est servie (src/lib/expo-content).
  ...(expoAvailable() ? [{ label: 'Expo', href: paths.expo() }] : []),
  { label: 'À propos de nous', href: paths.about() },
  // Page Contact V1 (décision du 25/12/2026) : accès dans la navigation globale.
  { label: 'Contact', href: paths.contact() },
]

/**
 * En-tête (T7) : bandeau d'annonce commerciale (23/12/2026), barre globale fixe (identité, accès Expo,
 * « À propos de nous », Contact), barre contextuelle Print, barre des familles
 * avec mega menu. CTA principal « Obtenir mon devis » (hiérarchie CTA du 22/12/2026), avec le nombre
 * de produits de « Ma demande ». Le bandeau suit l'interrupteur du devis : local et previews, en
 * production seulement après le lancement (src/lib/launch.ts).
 */
export async function SiteHeader() {
  const families = await getNavigation()
  return (
    <header className="sticky top-0 z-(--z-header) border-b border-border bg-surface">
      {liveFeaturesEnabled() && <AnnouncementBar />}
      <div className="mx-auto flex h-56 max-w-wide items-center gap-16 px-16 md:px-24">
        <Link href={paths.home()} className="text-19 font-semibold">
          Printcom
        </Link>
        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-4">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-44 items-center px-12 text-14 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-12">
          <div className="hidden w-360 lg:block">
            <SearchForm id="recherche" />
          </div>
          <Link
            href={paths.quote()}
            className="hidden min-h-44 shrink-0 items-center rounded-full bg-action px-20 text-14 text-on-action hover:bg-action-hover md:inline-flex"
          >
            Obtenir mon devis
            <RfqCount />
          </Link>
          <MobileNav links={LINKS} families={families} quoteHref={paths.quote()} />
        </div>
      </div>
      <CategoryNav families={families} />
    </header>
  )
}
