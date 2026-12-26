'use client'

import { ChevronDown, Menu02, SearchLg, XClose } from '@untitledui/icons'
import Form from 'next/form'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import { ANNOUNCEMENT } from '@/components/AnnouncementBar'
import { useConsentState } from '@/components/Consent'
import type { NavLink } from '@/components/MobileNav'
import { useHydrated, useRfqItems } from '@/components/rfq/store'
import { openConsent, setConsent } from '@/lib/analytics'
import type { NavFamily } from '@/lib/data'
import { countLabel } from '@/lib/rfq'

import { FamilyIcon } from './FamilyIcon'
import { container } from './primitives'
import { Badge } from './vendor/components/base/badges/badges'
import { Button, styles as buttonStyles } from './vendor/components/base/buttons/button'
import { Input } from './vendor/components/base/input/input'
import { cx } from './vendor/utils/cx'

/*
 * Parties interactives de l'en-tête, du pied de page et du consentement de l'essai Untitled UI (page
 * /essais/untitled-ui seulement). Mêmes textes, mêmes liens et même comportement que les composants du
 * site (AnnouncementBar, CategoryNav, MobileNav, SearchForm, RfqCount, Consent), dont la logique est
 * recopiée ici à l'identique pour que l'essai se retire en supprimant son dossier ; seule la couche
 * visuelle change : composants officiels Untitled UI (Button, Input, Badge) et compositions faites de
 * leurs tokens là où la version gratuite n'a pas de composant (mega menu, menu mobile, bannière).
 */

/** Lien de menu (composition) : mêmes tokens que les éléments de navigation Untitled UI. */
const menuLink =
  'flex min-h-11 items-center rounded-md px-3 py-2 text-md font-semibold text-secondary outline-focus-ring transition duration-100 ease-linear hover:bg-primary_hover hover:text-secondary_hover focus-visible:outline-2 focus-visible:outline-offset-2'

/**
 * Élément de la barre des familles (composition) : icône au-dessus du libellé, sur une seule rangée de
 * colonnes égales (demande du propriétaire du 26/12/2026) ; mêmes tokens que les éléments de navigation.
 */
const familyItem =
  'group flex h-full w-full cursor-pointer flex-col items-center gap-1.5 rounded-md px-2 py-2.5 text-center text-sm font-semibold text-balance text-secondary outline-focus-ring transition duration-100 ease-linear hover:bg-primary_hover hover:text-secondary_hover focus-visible:outline-2 focus-visible:-outline-offset-2 aria-expanded:bg-primary_hover aria-expanded:text-brand-secondary'
const familyIcon =
  'size-5 shrink-0 text-fg-quaternary transition duration-100 ease-linear group-hover:text-fg-brand-secondary group-aria-expanded:text-fg-brand-secondary'

/** Défilement minimal avant de masquer ou de réafficher le bandeau : évite les clignotements. */
const TOLERANCE = 6

/**
 * Bandeau d'annonce commerciale (texte et destination approuvés le 23/12/2026), même logique que
 * src/components/AnnouncementBar.tsx : visible à l'arrivée, masqué en descendant, réaffiché en
 * remontant ou au focus clavier ; variables `--pc-announce-h` et `data-announce` publiées sur <html>
 * (déplacement de l'en-tête : src/styles/experiments/untitled-ui/essai.css). Couleurs inversées
 * (demande du propriétaire du 26/12/2026) : fond de section de marque d'Untitled UI, texte blanc
 * « on-brand », bouton secondaire (blanc).
 */
export function UuiAnnouncement() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const bar = ref.current
    if (!bar) return
    const root = document.documentElement
    let height = bar.offsetHeight
    const measure = () => {
      height = bar.offsetHeight
      root.style.setProperty('--pc-announce-h', `${height}px`)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(bar)

    let hidden = false
    let last = Math.max(0, window.scrollY)
    let frame = 0
    const apply = (next: boolean) => {
      if (next === hidden) return
      hidden = next
      if (next) root.dataset.announce = 'hidden'
      else delete root.dataset.announce
    }
    const update = () => {
      frame = 0
      const y = Math.max(0, window.scrollY)
      if (y <= height) {
        apply(false)
        last = y
        return
      }
      if (y > document.documentElement.scrollHeight - window.innerHeight) return
      const delta = y - last
      if (Math.abs(delta) < TOLERANCE) return
      if (!bar.contains(document.activeElement)) apply(delta > 0)
      last = y
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onFocus = () => apply(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    bar.addEventListener('focusin', onFocus)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      bar.removeEventListener('focusin', onFocus)
      if (frame) cancelAnimationFrame(frame)
      delete root.dataset.announce
      root.style.removeProperty('--pc-announce-h')
    }
  }, [])

  return (
    <div ref={ref} className="bg-brand-section">
      <div className={cx(container, 'flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6')}>
        <p className="min-w-0 text-sm font-medium text-pretty text-primary_on-brand">{ANNOUNCEMENT.text}</p>
        <Button href={ANNOUNCEMENT.href} color="secondary" size="sm" className="shrink-0 self-start sm:self-auto">
          {ANNOUNCEMENT.cta}
          {/* Distingue ce lien e-mail du bouton d'envoi du formulaire de devis, de même libellé. */}
          <span className="sr-only"> par e-mail</span>
        </Button>
      </div>
    </div>
  )
}

/**
 * Recherche (formulaire GET vers le catalogue, sans JavaScript requis) : composant Input d'Untitled UI
 * (nom accessible) et bouton secondaire à icône seule, nommé « Rechercher » comme celui du site.
 */
export function UuiSearchForm({ id }: { id: string }) {
  return (
    <Form action="/catalogue" role="search" className="flex w-full items-start gap-3">
      <Input
        id={id}
        name="q"
        type="search"
        maxLength={80}
        aria-label="Rechercher un produit"
        placeholder="Rechercher un produit"
        className="min-w-0 flex-1"
      />
      <Button type="submit" color="secondary" size="md" aria-label="Rechercher" iconLeading={SearchLg} className="shrink-0" />
    </Form>
  )
}

/**
 * Nombre de produits de « Ma demande », dans le bouton « Obtenir mon devis » (Badge Untitled UI), passé
 * au bouton comme élément de fin pour rester hors du libellé.
 */
export function UuiRfqCount() {
  const items = useRfqItems()
  const hydrated = useHydrated()
  if (!hydrated || items.length === 0) return null
  return (
    <>
      <Badge type="pill-color" color="brand" size="sm">
        <span aria-hidden="true">{items.length}</span>
      </Badge>
      <span className="sr-only">, {countLabel(items.length)} dans ma demande</span>
    </>
  )
}

/** Retrait ou modification du consentement, depuis le pied de page (absent si la mesure est inactive). */
export function UuiConsentSettings() {
  const state = useConsentState()
  if (state === 'off') return null
  return (
    <Button color="link-gray" size="md" onPress={openConsent}>
      Mesure d’audience
    </Button>
  )
}

/**
 * Bannière de consentement (Consent Mode v2, mode Basic), même logique et même texte que
 * src/components/Consent.tsx : refuser est aussi simple qu'accepter (deux boutons identiques), aucun
 * choix présélectionné, la page reste utilisable. Composition : surface et ombre du thème.
 */
export function UuiConsentBanner() {
  const state = useConsentState()
  if (state !== 'ask') return null
  return (
    <section aria-label="Mesure d'audience" className="fixed inset-x-0 bottom-0 z-50 p-4 md:p-6">
      <div className="mx-auto flex max-w-container flex-col gap-4 rounded-xl bg-primary p-4 shadow-lg ring-1 ring-secondary_alt md:flex-row md:items-center md:justify-between md:p-5">
        <p className="text-sm text-pretty text-tertiary">
          [À VALIDER] Nous mesurons l’audience du site avec Google Analytics, uniquement avec votre accord. Votre
          choix est modifiable à tout moment depuis le pied de page.
        </p>
        <div className="flex shrink-0 gap-3">
          <Button color="secondary" size="md" onPress={() => setConsent('denied')}>
            Refuser
          </Button>
          <Button color="secondary" size="md" onPress={() => setConsent('granted')}>
            Accepter
          </Button>
        </div>
      </div>
    </section>
  )
}

/**
 * Barre des familles et mega menu desktop, même logique que src/components/CategoryNav.tsx :
 * ouverture au survol et au clic, Échap et clic extérieur referment, le focus revient au bouton ;
 * tous les liens dans le HTML, panneaux masqués par `hidden`. Une seule rangée de colonnes égales,
 * icône de la famille au-dessus de son nom (composition `familyItem`, la version gratuite n'a pas
 * d'élément de navigation d'en-tête) ; état ouvert signalé par `aria-expanded` (fond et couleur de
 * marque). Panneau en composition (surface, ombre et liens de navigation du thème), pleine largeur
 * sous la barre (ancêtre positionné : la bande de la barre des familles, dans UuiSiteChrome.tsx).
 */
export function UuiCategoryNav({ families }: { families: NavFamily[] }) {
  const [open, setOpen] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(null)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      document.getElementById(`menu-bouton-${open}`)?.focus()
      setOpen(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  useEffect(
    () => () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current)
    },
    [],
  )

  const hover = (slug: string | null) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current)
    hoverTimer.current = setTimeout(() => setOpen(slug), slug ? 120 : 200)
  }

  if (families.length === 0) return null

  return (
    <nav
      ref={navRef}
      aria-label="Familles de produits"
      className="min-w-0 flex-1"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(null)
      }}
    >
      <ul className="flex items-stretch">
        {families.map((family) => {
          const panelId = `menu-${family.slug}`
          const expanded = open === family.slug
          const label = (
            <>
              <FamilyIcon slug={family.slug} className={familyIcon} />
              {family.title}
            </>
          )
          if (family.products.length === 0) {
            return (
              <li key={family.slug} className="min-w-0 flex-1">
                <Link href={family.href} className={familyItem}>
                  {label}
                </Link>
              </li>
            )
          }
          return (
            <li
              key={family.slug}
              className="min-w-0 flex-1"
              onPointerEnter={(event) => event.pointerType === 'mouse' && hover(family.slug)}
              onPointerLeave={(event) => event.pointerType === 'mouse' && hover(null)}
            >
              <button
                type="button"
                id={`menu-bouton-${family.slug}`}
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : family.slug)}
                className={familyItem}
              >
                {label}
              </button>
              <div
                id={panelId}
                hidden={!expanded}
                className="absolute inset-x-0 top-full z-50 border-y border-secondary bg-primary shadow-lg"
                onClick={(event) => {
                  if ((event.target as HTMLElement).closest('a')) setOpen(null)
                }}
              >
                <div className={cx(container, 'py-8')}>
                  <Button href={family.href} color="link-color" size="lg">
                    Toute la famille {family.title}
                  </Button>
                  <ul className="-mx-3 mt-4 grid grid-cols-3 gap-x-8 gap-y-1 xl:grid-cols-4">
                    {family.products.map((product) => (
                      <li key={product.href}>
                        <Link href={product.href} className={cx(menuLink, 'font-medium text-tertiary hover:text-tertiary_hover')}>
                          {product.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/**
 * Navigation mobile, même logique que src/components/MobileNav.tsx : accordéons natifs <details>,
 * utilisables sans JavaScript, le script ne fait que refermer le menu après un choix. Déclencheur aux
 * styles du bouton secondaire d'Untitled UI (un <summary> ne peut pas être un composant Button).
 */
export function UuiMobileNav({
  links,
  families,
  quoteHref,
}: {
  links: NavLink[]
  families: NavFamily[]
  quoteHref: string
}) {
  const menu = useRef<HTMLDetailsElement>(null)
  const close = (event: React.MouseEvent | React.FormEvent) => {
    if (event.type === 'submit' || (event.target as HTMLElement).closest('a')) {
      if (menu.current) menu.current.open = false
    }
  }
  return (
    <details ref={menu} className="group xl:hidden">
      <summary
        className={cx(
          buttonStyles.common.root,
          buttonStyles.sizes.md.root,
          buttonStyles.colors.secondary.root,
          'list-none',
        )}
      >
        <Menu02 data-icon="leading" className="group-open:hidden" />
        <XClose data-icon="leading" className="hidden group-open:block" />
        <span data-text className="px-0.5 group-open:hidden">
          Menu
        </span>
        <span data-text className="hidden px-0.5 group-open:inline">
          Fermer
        </span>
      </summary>
      <div
        className="absolute inset-x-0 top-full max-h-below-header overflow-y-auto border-b border-secondary bg-primary px-4 pt-4 pb-8 shadow-lg md:px-8"
        onClick={close}
        onSubmit={close}
      >
        <UuiSearchForm id="recherche-mobile" />
        <nav aria-label="Print" className="mt-6">
          <ul className="-mx-3 flex flex-col gap-0.5">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={menuLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {families.length > 0 && (
          <nav aria-label="Familles de produits" className="mt-6 border-t border-secondary pt-6">
            <p className="text-sm font-semibold text-brand-secondary">Familles</p>
            <ul className="-mx-3 mt-2 flex flex-col gap-0.5">
              {families.map((family) => (
                <li key={family.slug}>
                  {family.products.length === 0 ? (
                    <Link href={family.href} className={cx(menuLink, 'gap-3')}>
                      <FamilyIcon slug={family.slug} className="size-5 shrink-0 text-fg-quaternary" />
                      <span className="text-pretty">{family.title}</span>
                    </Link>
                  ) : (
                    <details className="group/family">
                      <summary className={cx(menuLink, 'cursor-pointer list-none justify-between gap-3')}>
                        <span className="flex min-w-0 items-center gap-3">
                          <FamilyIcon slug={family.slug} className="size-5 shrink-0 text-fg-quaternary" />
                          <span className="text-pretty">{family.title}</span>
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className="size-5 shrink-0 text-fg-quaternary transition duration-100 ease-linear group-open/family:rotate-180"
                        />
                      </summary>
                      <ul className="mb-2 ml-3 flex flex-col border-l border-secondary pl-3">
                        <li>
                          <Link href={family.href} className={menuLink}>
                            Toute la famille
                          </Link>
                        </li>
                        {family.products.map((product) => (
                          <li key={product.href}>
                            <Link
                              href={product.href}
                              className={cx(menuLink, 'font-medium text-pretty text-tertiary hover:text-tertiary_hover')}
                            >
                              {product.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        )}
        <Button href={quoteHref} color="primary" size="xl" className="mt-8 w-full">
          Obtenir mon devis
        </Button>
      </div>
    </details>
  )
}
