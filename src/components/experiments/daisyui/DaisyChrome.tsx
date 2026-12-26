'use client'

import Form from 'next/form'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import { ANNOUNCEMENT } from '@/components/AnnouncementBar'
import { useConsentState } from '@/components/Consent'
import type { NavLink } from '@/components/MobileNav'
import { useHydrated, useRfqItems } from '@/components/rfq/store'
import { openConsent } from '@/lib/analytics'
import type { NavFamily } from '@/lib/data'
import { countLabel } from '@/lib/rfq'

import { pageWidth } from './primitives'

/*
 * Parties interactives de l'en-tête et du pied de page de l'essai daisyUI (page /essais/daisyui
 * seulement). Mêmes textes, mêmes liens et même comportement que les composants du site
 * (AnnouncementBar, CategoryNav, MobileNav, SearchForm, RfqCount, ConsentSettings), dont la logique
 * est recopiée ici à l'identique pour que l'essai se retire en supprimant son dossier ; seule la
 * couche visuelle change (classes daisyUI `d-` et primitives `dx-`).
 */

/** Défilement minimal avant de masquer ou de réafficher le bandeau : évite les clignotements. */
const TOLERANCE = 6

/**
 * Bandeau d'annonce commerciale (texte et destination approuvés le 23/12/2026), même logique que
 * src/components/AnnouncementBar.tsx : visible à l'arrivée, masqué en descendant, réaffiché en
 * remontant ou au focus clavier ; variables `--pc-announce-h` et `data-announce` publiées sur <html>.
 */
export function DaisyAnnouncement() {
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
    <div ref={ref} className="border-b border-base-300 bg-base-200">
      <div
        className={`${pageWidth} flex flex-wrap items-center justify-between gap-x-24 gap-y-8 py-8`}
      >
        <p className="min-w-0 flex-1 basis-448 text-dx-sm text-pretty">{ANNOUNCEMENT.text}</p>
        <a href={ANNOUNCEMENT.href} className="d-btn d-btn-sm d-btn-outline shrink-0">
          {ANNOUNCEMENT.cta}
          {/* Distingue ce lien e-mail du bouton d'envoi du formulaire de devis, de même libellé. */}
          <span className="sr-only"> par e-mail</span>
        </a>
      </div>
    </div>
  )
}

/** Recherche (formulaire GET vers le catalogue, sans JavaScript requis) : champ et bouton joints. */
export function DaisySearchForm({ id }: { id: string }) {
  return (
    <Form action="/catalogue" role="search" className="w-full">
      <label htmlFor={id} className="sr-only">
        Rechercher un produit
      </label>
      <div className="d-join w-full">
        <input
          id={id}
          name="q"
          type="search"
          maxLength={80}
          placeholder="Rechercher un produit"
          className="d-input d-join-item w-full min-w-0 flex-1"
        />
        <button type="submit" className="d-btn d-join-item shrink-0">
          Rechercher
        </button>
      </div>
    </Form>
  )
}

/** Nombre de produits de « Ma demande », dans le bouton « Obtenir mon devis ». */
export function DaisyRfqCount() {
  const items = useRfqItems()
  const hydrated = useHydrated()
  if (!hydrated || items.length === 0) return null
  return (
    <>
      <span aria-hidden="true" className="d-badge d-badge-sm">
        {items.length}
      </span>
      <span className="sr-only">, {countLabel(items.length)} dans ma demande</span>
    </>
  )
}

/** Retrait ou modification du consentement, depuis le pied de page (absent si la mesure est inactive). */
export function DaisyConsentSettings() {
  const state = useConsentState()
  if (state === 'off') return null
  return (
    <button type="button" onClick={openConsent} className="d-link d-link-hover">
      Mesure d’audience
    </button>
  )
}

const navItem = 'd-btn d-btn-ghost d-btn-sm px-12 text-dx-sm font-medium whitespace-nowrap'

/**
 * Barre des familles et mega menu desktop, même logique que src/components/CategoryNav.tsx :
 * ouverture au survol et au clic, Échap et clic extérieur referment, le focus revient au bouton ;
 * tous les liens dans le HTML, panneaux masqués par `hidden`. Boutons « ghost » de daisyUI, liste des
 * produits en menu daisyUI sur la grille de la page.
 */
export function DaisyCategoryNav({ families }: { families: NavFamily[] }) {
  const [open, setOpen] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({})
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(null)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      buttons.current[open]?.focus()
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
      className="relative hidden border-t border-base-300 lg:block"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(null)
      }}
    >
      {/* Texte du premier bouton de chaque rangée aligné sur le bord du contenu : marge négative égale
          au retrait (12 px) et à la bordure (1 px) des boutons. */}
      <div className={`${pageWidth} py-8`}>
        <ul className="-ml-13 flex flex-wrap items-center gap-4">
          {families.map((family) => {
            const panelId = `menu-${family.slug}`
            const expanded = open === family.slug
            if (family.products.length === 0) {
              return (
                <li key={family.slug}>
                  <Link href={family.href} className={navItem}>
                    {family.title}
                  </Link>
                </li>
              )
            }
            return (
              <li
                key={family.slug}
                onPointerEnter={(event) => event.pointerType === 'mouse' && hover(family.slug)}
                onPointerLeave={(event) => event.pointerType === 'mouse' && hover(null)}
              >
                <button
                  ref={(node) => {
                    buttons.current[family.slug] = node
                  }}
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpen(expanded ? null : family.slug)}
                  className={`${navItem} gap-4 ${expanded ? 'd-btn-active' : ''}`}
                >
                  {family.title}
                  <span aria-hidden="true" className="text-dx-xs text-base-content/70">
                    {expanded ? '▴' : '▾'}
                  </span>
                </button>
                <div
                  id={panelId}
                  hidden={!expanded}
                  className="absolute inset-x-0 top-full z-(--z-menu) border-y border-base-300 bg-base-100 shadow-lg"
                  onClick={(event) => {
                    if ((event.target as HTMLElement).closest('a')) setOpen(null)
                  }}
                >
                  <div className={`${pageWidth} py-32`}>
                    <Link
                      href={family.href}
                      className="d-link d-link-hover text-dx-lg font-semibold"
                    >
                      Toute la famille {family.title}
                    </Link>
                    <ul className="d-menu mt-16 -mx-12 grid w-auto grid-cols-3 gap-x-32 gap-y-4 p-0 text-dx-sm xl:grid-cols-4">
                      {family.products.map((product) => (
                        <li key={product.href}>
                          <Link href={product.href} className="wrap-break-word">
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
      </div>
    </nav>
  )
}

const mobileItem = 'min-h-48 content-center'

/**
 * Navigation mobile, même logique que src/components/MobileNav.tsx : accordéons natifs <details>,
 * utilisables sans JavaScript, le script ne fait que refermer le menu après un choix. Menu daisyUI
 * (sous-menus repliables du composant pour les familles).
 */
export function DaisyMobileNav({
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
    <details ref={menu} className="group lg:hidden">
      <summary className="d-btn d-btn-outline list-none [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Menu</span>
        <span className="hidden group-open:inline">Fermer</span>
      </summary>
      <div
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-64px-var(--pc-announce-h,0px)+var(--pc-announce-shift,0px))] overflow-y-auto border-b border-base-300 bg-base-100 px-16 pb-32 pt-16 shadow-lg md:px-24"
        onClick={close}
        onSubmit={close}
      >
        <DaisySearchForm id="recherche-mobile" />
        <nav aria-label="Print" className="mt-16">
          <ul className="d-menu w-full p-0 text-dx-base">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={mobileItem}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {families.length > 0 && (
          <nav aria-label="Familles de produits" className="mt-24">
            <p className="px-12 text-dx-xs font-semibold uppercase tracking-dx-wide text-base-content/70">
              Familles
            </p>
            <ul className="d-menu mt-8 w-full p-0 text-dx-base">
              {families.map((family) => (
                <li key={family.slug}>
                  {family.products.length === 0 ? (
                    <Link href={family.href} className={mobileItem}>
                      {family.title}
                    </Link>
                  ) : (
                    <details>
                      <summary className={mobileItem}>{family.title}</summary>
                      {/* Noms longs repliés sur plusieurs lignes (le menu daisyUI les garde sur une ligne). */}
                      <ul className="whitespace-normal">
                        <li>
                          <Link href={family.href} className="min-h-44 content-center font-medium">
                            Toute la famille
                          </Link>
                        </li>
                        {family.products.map((product) => (
                          <li key={product.href}>
                            <Link
                              href={product.href}
                              className="min-h-44 content-center text-dx-sm wrap-break-word"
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
        <Link href={quoteHref} className="d-btn d-btn-primary d-btn-lg mt-24 w-full">
          Obtenir mon devis
        </Link>
      </div>
    </details>
  )
}
