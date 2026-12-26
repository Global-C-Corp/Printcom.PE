'use client'

import { useEffect, useState, type KeyboardEvent, type ReactNode } from 'react'

type Panel = {
  slug: string
  title: string
  /** Index affiché devant les familles Print (01 à 09) ; Expo n'en a pas : univers distinct. */
  index: string | null
  content: ReactNode
}

/**
 * Essai daisyUI : onglets de Product Discovery V3 rendus avec le composant `menu` de daisyUI (liste
 * verticale sur desktop, rangée horizontale défilante sur mobile, élément actif `menu-active`).
 * Même comportement que src/components/home/ProductDiscoveryTabs.tsx, qui reste inchangé : tous les
 * panneaux dans le HTML initial, seule leur visibilité change ; clavier : flèches dans les deux axes,
 * Début et Fin, activation automatique (APG Tabs). Les `li` sont neutralisés (`role="none"`) pour que
 * la liste d'onglets ne contienne que des onglets.
 */
export function DaisyDiscoveryTabs({
  panels,
  label,
}: {
  panels: readonly Panel[]
  label: string
}) {
  const [active, setActive] = useState(0)
  const [orientation, setOrientation] = useState<'vertical' | 'horizontal'>('vertical')

  useEffect(() => {
    const desktop = matchMedia('(min-width: 735px)')
    const update = () => setOrientation(desktop.matches ? 'vertical' : 'horizontal')
    update()
    desktop.addEventListener('change', update)
    return () => desktop.removeEventListener('change', update)
  }, [])

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = panels.length - 1
    const next =
      event.key === 'ArrowDown' || event.key === 'ArrowRight'
        ? index === last
          ? 0
          : index + 1
        : event.key === 'ArrowUp' || event.key === 'ArrowLeft'
          ? index === 0
            ? last
            : index - 1
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : null
    if (next === null) return
    event.preventDefault()
    setActive(next)
    const tab = document.getElementById('daisy-tab-' + panels[next].slug)
    tab?.focus()
    tab?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }

  return (
    <div className="mt-32 md:grid md:grid-cols-12 md:gap-x-24 lg:gap-x-32">
      <ul
        role="tablist"
        aria-label={label}
        aria-orientation={orientation}
        className="d-menu w-full flex-row flex-nowrap gap-4 overflow-x-auto rounded-box bg-base-200 [scrollbar-width:none] md:col-span-4 md:flex-col md:self-start md:overflow-visible lg:col-span-3"
      >
        {panels.map((panel, index) => {
          const selected = active === index
          return (
            <li key={panel.slug} role="none" className={panel.index === null ? 'md:mt-16' : ''}>
              <button
                id={'daisy-tab-' + panel.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={'daisy-panel-' + panel.slug}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => navigate(event, index)}
                className={
                  'min-h-44 whitespace-nowrap text-17 md:whitespace-normal' +
                  (selected ? ' d-menu-active' : '')
                }
              >
                {panel.index && (
                  <span aria-hidden="true" className="text-12 tabular-nums opacity-70">
                    {panel.index}
                  </span>
                )}
                <span>{panel.title}</span>
              </button>
            </li>
          )
        })}
      </ul>
      <div className="mt-32 min-w-0 md:col-span-8 md:mt-0 lg:col-span-9">
        {panels.map((panel, index) => (
          <div
            key={panel.slug}
            id={'daisy-panel-' + panel.slug}
            role="tabpanel"
            aria-labelledby={'daisy-tab-' + panel.slug}
            tabIndex={0}
            hidden={active !== index}
            className="min-w-0 focus-visible:outline-offset-8"
          >
            {panel.content}
          </div>
        ))}
      </div>
    </div>
  )
}
