'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import type { NavFamily } from '@/lib/data'

/**
 * Barre des familles et mega menu desktop (T7) : ouverture au survol et au clic, Échap et clic
 * extérieur referment, le focus revient au bouton. Noms des produits uniquement (pas de prix,
 * photo ni description). Tous les liens sont présents dans le HTML, panneaux masqués par `hidden`.
 * Icônes Streamline : en attente de la licence et du jeu exact (registre iconKey à ajouter).
 */
export function CategoryNav({ families }: { families: NavFamily[] }) {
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

  useEffect(() => () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current)
  }, [])

  const hover = (slug: string | null) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current)
    hoverTimer.current = setTimeout(() => setOpen(slug), slug ? 120 : 200)
  }

  if (families.length === 0) return null

  return (
    <nav
      ref={navRef}
      aria-label="Familles de produits"
      className="relative hidden border-t border-border lg:block"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(null)
      }}
    >
      <ul className="mx-auto flex max-w-grid flex-wrap items-center gap-x-4 px-page">
        {families.map((family) => {
          const panelId = `menu-${family.slug}`
          const expanded = open === family.slug
          if (family.products.length === 0) {
            return (
              <li key={family.slug}>
                <Link href={family.href} className="inline-flex min-h-44 items-center px-12 text-14 hover:underline">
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
                className="inline-flex min-h-44 items-center gap-4 px-12 text-14 aria-expanded:font-medium"
              >
                {family.title}
                <span aria-hidden="true" className="text-12 text-muted">
                  {expanded ? '▴' : '▾'}
                </span>
              </button>
              <div
                id={panelId}
                hidden={!expanded}
                className="absolute inset-x-0 top-full z-(--z-menu) border-y border-border bg-surface shadow-md"
                onClick={(event) => {
                  if ((event.target as HTMLElement).closest('a')) setOpen(null)
                }}
              >
                <div className="mx-auto max-w-grid px-page py-32">
                  <Link href={family.href} className="text-17 font-medium hover:underline">
                    Toute la famille {family.title}
                  </Link>
                  <ul className="mt-16 columns-2 gap-32 md:columns-3 lg:columns-4">
                    {family.products.map((product) => (
                      <li key={product.href} className="break-inside-avoid">
                        <Link href={product.href} className="inline-block py-4 text-14 hover:underline">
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
