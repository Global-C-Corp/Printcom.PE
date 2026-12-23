'use client'

import Link from 'next/link'
import { useRef } from 'react'

import type { NavFamily } from '@/lib/data'

import { SearchForm } from './SearchForm'

export type NavLink = { label: string; href: string }

/**
 * Navigation mobile (T7) : accès équivalent au desktop par accordéons natifs <details>,
 * utilisables sans JavaScript. Le script ne fait que refermer le menu après un choix.
 */
export function MobileNav({ links, families, quoteHref }: { links: NavLink[]; families: NavFamily[]; quoteHref: string }) {
  const menu = useRef<HTMLDetailsElement>(null)
  const close = (event: React.MouseEvent | React.FormEvent) => {
    if (event.type === 'submit' || (event.target as HTMLElement).closest('a')) {
      if (menu.current) menu.current.open = false
    }
  }
  return (
    <details ref={menu} className="group lg:hidden">
      <summary className="inline-flex min-h-44 list-none items-center rounded-full border border-border-strong px-16 text-14 [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Menu</span>
        <span className="hidden group-open:inline">Fermer</span>
      </summary>
      <div
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-56px-var(--pc-announce-h,0px)+var(--pc-announce-shift,0px))] overflow-y-auto border-b border-border bg-surface px-16 pb-32 pt-16 shadow-md"
        onClick={close}
        onSubmit={close}
      >
        <SearchForm id="recherche-mobile" />
        <nav aria-label="Print" className="mt-16">
          <ul className="divide-y divide-border">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="flex min-h-48 items-center text-17">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {families.length > 0 && (
          <nav aria-label="Familles de produits" className="mt-24">
            <p className="text-12 uppercase tracking-wide text-muted">Familles</p>
            <ul className="mt-8 divide-y divide-border">
              {families.map((family) => (
                <li key={family.slug}>
                  {family.products.length === 0 ? (
                    <Link href={family.href} className="flex min-h-48 items-center text-17">
                      {family.title}
                    </Link>
                  ) : (
                    <details className="group/family">
                      <summary className="flex min-h-48 list-none items-center justify-between text-17 [&::-webkit-details-marker]:hidden">
                        {family.title}
                        <span aria-hidden="true" className="text-14 text-muted group-open/family:rotate-180">
                          ▾
                        </span>
                      </summary>
                      <ul className="pb-12 pl-12">
                        <li>
                          <Link href={family.href} className="flex min-h-44 items-center text-14 font-medium">
                            Toute la famille
                          </Link>
                        </li>
                        {family.products.map((product) => (
                          <li key={product.href}>
                            <Link href={product.href} className="flex min-h-44 items-center text-14">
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
        <Link
          href={quoteHref}
          className="mt-24 flex min-h-48 items-center justify-center rounded-full bg-action px-24 text-17 text-on-action"
        >
          Obtenir mon devis
        </Link>
      </div>
    </details>
  )
}
