'use client'

import type { ReactNode } from 'react'

import { Tab, TabList, TabPanel, Tabs } from './vendor/components/application/tabs/tabs'

type Panel = {
  slug: string
  title: string
  /** Index affiché devant les familles Print (01 à 09) ; Expo n'en a pas : univers distinct. */
  index: string | null
  content: ReactNode
}

/**
 * Onglets de Product Discovery V3, essai Untitled UI : composant Tabs officiel (React Aria),
 * orientation verticale, type « button-gray », activation automatique au clavier (flèches haut et bas,
 * Début et Fin, comme la version validée src/components/home/ProductDiscoveryTabs.tsx). Liste en une
 * colonne sur mobile, deux colonnes sur tablette, colonne de 288 px à côté du panneau à partir de `lg` ;
 * Expo, univers distinct, sur sa propre ligne, séparé des familles.
 *
 * Tous les panneaux restent dans le HTML initial (`shouldForceMount`) : les inactifs sont `inert` et
 * masqués, seule leur visibilité change, comme dans la version validée.
 */
export function UuiDiscoveryTabs({ panels, label }: { panels: readonly Panel[]; label: string }) {
  return (
    <Tabs
      orientation="vertical"
      keyboardActivation="automatic"
      defaultSelectedKey={panels[0]?.slug}
      className="mt-12 gap-10 lg:flex-row lg:gap-16"
    >
      <TabList
        aria-label={label}
        type="button-gray"
        size="md"
        className="w-full gap-1 md:grid md:grid-cols-2 lg:flex lg:w-72 lg:shrink-0 lg:self-start"
      >
        {panels.map((panel) => (
          <Tab
            key={panel.slug}
            id={panel.slug}
            className={
              'w-full justify-start text-left whitespace-normal' +
              (panel.index === null ? ' mt-4 md:col-span-2 lg:col-span-1' : '')
            }
          >
            {panel.index && (
              <span aria-hidden="true" className="text-sm font-medium tabular-nums text-quaternary">
                {panel.index}
              </span>
            )}
            <span>{panel.title}</span>
          </Tab>
        ))}
      </TabList>
      <div className="min-w-0 flex-1">
        {panels.map((panel) => (
          <TabPanel key={panel.slug} id={panel.slug} shouldForceMount className="inert:hidden">
            {panel.content}
          </TabPanel>
        ))}
      </div>
    </Tabs>
  )
}
