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
 * Onglets verticaux de Product Discovery V3 (homepage, section 02). Tous les panneaux sont rendus côté serveur
 * dans le HTML initial ; seule leur visibilité change. Aucune URL par onglet (une seule canonical).
 * Desktop : liste verticale (3 colonnes sur 12) ; mobile : rangée horizontale défilante. Clavier :
 * flèches dans les deux axes, Début et Fin ; activation automatique (APG Tabs).
 */
export function ProductDiscoveryTabs({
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
    const tab = document.getElementById('discovery-tab-' + panels[next].slug)
    tab?.focus()
    tab?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }

  return (
    <div className="mt-32 md:grid md:grid-cols-12 md:gap-x-24 lg:gap-x-32">
      <div
        role="tablist"
        aria-label={label}
        aria-orientation={orientation}
        className="-mx-16 flex gap-x-24 overflow-x-auto border-b border-border px-16 [scrollbar-width:none] md:col-span-4 md:mx-0 md:flex-col md:self-start md:overflow-visible md:border-b-0 md:px-0 lg:col-span-3"
      >
        {panels.map((panel, index) => {
          const selected = active === index
          return (
            <button
              key={panel.slug}
              id={'discovery-tab-' + panel.slug}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={'discovery-panel-' + panel.slug}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => navigate(event, index)}
              className={
                'group -mb-px flex min-h-48 shrink-0 items-baseline gap-12 whitespace-nowrap border-b-2 py-12 text-left text-17 md:mb-0 md:whitespace-normal md:border-b-0 md:border-l-2 md:py-10 md:pl-20 ' +
                (selected
                  ? 'border-text font-medium text-text'
                  : 'border-transparent text-muted hover:text-text md:border-border') +
                (panel.index === null ? ' md:mt-32' : '')
              }
            >
              {panel.index && (
                <span
                  aria-hidden="true"
                  className={'text-12 tabular-nums ' + (selected ? 'text-text' : 'text-muted')}
                >
                  {panel.index}
                </span>
              )}
              <span className="group-hover:underline group-hover:underline-offset-4 md:group-hover:no-underline">
                {panel.title}
              </span>
            </button>
          )
        })}
      </div>
      <div className="mt-40 min-w-0 md:col-span-8 md:mt-0 lg:col-span-9">
        {panels.map((panel, index) => (
          <div
            key={panel.slug}
            id={'discovery-panel-' + panel.slug}
            role="tabpanel"
            aria-labelledby={'discovery-tab-' + panel.slug}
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
