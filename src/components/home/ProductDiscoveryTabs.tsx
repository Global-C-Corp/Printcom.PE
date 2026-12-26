'use client'

import { useState, type KeyboardEvent, type ReactNode } from 'react'

type Panel = { slug: string; title: string; content: ReactNode }

/** All panels are server-rendered children. Only visibility changes on interaction. */
export function ProductDiscoveryTabs({ panels }: { panels: readonly Panel[] }) {
  const [active, setActive] = useState(0)
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === 'ArrowDown' ? (index + 1) % panels.length
      : event.key === 'ArrowUp' ? (index + panels.length - 1) % panels.length
      : event.key === 'Home' ? 0 : event.key === 'End' ? panels.length - 1 : null
    if (next === null) return
    event.preventDefault()
    setActive(next)
    document.getElementById('discovery-tab-' + panels[next].slug)?.focus()
  }
  return (
    <div className="mt-24 grid gap-16 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-24">
      <div role="tablist" aria-label="Familles de produits et Expo" aria-orientation="vertical" className="flex flex-col gap-4">
        {panels.map((panel, index) => (
          <button
            key={panel.slug}
            id={'discovery-tab-' + panel.slug}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={'discovery-panel-' + panel.slug}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => navigate(event, index)}
            className={'min-h-44 rounded-lg px-16 py-12 text-left text-17 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 ' +
              (active === index ? 'bg-action text-on-action' : 'bg-surface-alt text-muted hover:underline') +
              (panel.slug === 'expo' ? ' mt-12 border border-border' : '')}
          >
            {panel.title}
          </button>
        ))}
      </div>
      <div className="grid min-w-0">
        {panels.map((panel, index) => (
          <div key={panel.slug} id={'discovery-panel-' + panel.slug} role="tabpanel"
            aria-labelledby={'discovery-tab-' + panel.slug} tabIndex={0}
            hidden={active !== index} className="min-w-0">
            {panel.content}
          </div>
        ))}
      </div>
    </div>
  )
}
