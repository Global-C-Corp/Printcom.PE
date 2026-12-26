'use client'

import { ChevronLeft, ChevronRight, PauseCircle, PlayCircle } from '@untitledui/icons'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

import { Button } from './vendor/components/base/buttons/button'
import { cx } from './vendor/utils/cx'

/**
 * Marquee des produits d'une famille, essai Untitled UI. Même logique que
 * src/components/home/ProductMarquee.tsx (Product Discovery V3, validée), recopiée ici pour que l'essai
 * se retire en supprimant son dossier :
 * - cartes rendues côté serveur dans le HTML initial (une seule liste, liens natifs) ; la copie qui
 *   assure la boucle n'est ajoutée qu'après l'hydratation, `aria-hidden` et `inert` ;
 * - modes `static` (défilement natif : HTML initial, mouvement réduit, rangée plus courte que la zone),
 *   `auto` (boucle lente et continue, en pause au survol) et `manual` (à la main, au toucher, au clavier
 *   ou par les boutons, sans saut visible) ; seul le bouton de reprise relance la boucle.
 *
 * Couche visuelle Untitled UI : animation officielle `animate-marquee` du thème (chaque liste glisse de
 * sa propre largeur), durée proportionnelle au nombre de cartes (vitesse constante, 9 s par carte comme
 * sur le site), barre de défilement masquée (`scrollbar-hide`), commandes en boutons secondaires.
 * Étude du carrousel Embla d'Untitled UI : défilement par diapositives, sans boucle continue, pause ni
 * mouvement réduit sans greffon supplémentaire ; non retenu (docs/design-system/essai-untitled-ui.md).
 */

type Mode = 'static' | 'auto' | 'manual'

/** Durée de passage d'une carte : même valeur que `--pc-marquee-item-duration` du site. */
const SECONDS_PER_ITEM = 9

const smooth = (): ScrollBehavior =>
  matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

export function UuiProductMarquee({
  label,
  count,
  children,
  footer,
}: {
  /** Nom accessible de la liste (famille). */
  label: string
  /** Nombre de cartes : durée de la boucle proportionnelle, vitesse constante. */
  count: number
  /** Éléments `<li>` des cartes, rendus côté serveur. */
  children: ReactNode
  /** Action de la famille, alignée avec les commandes. */
  footer: ReactNode
}) {
  const viewport = useRef<HTMLDivElement>(null)
  const group = useRef<HTMLUListElement>(null)
  const [mode, setMode] = useState<Mode>('static')
  const [overflow, setOverflow] = useState(false)
  const [progress, setProgress] = useState(0)
  const [hovered, setHovered] = useState(false)
  const modeRef = useRef<Mode>('static')
  const controlled = useRef(false)
  const pending = useRef<{
    scroll?: number
    step?: number
    behavior?: ScrollBehavior
    reveal?: HTMLElement
  }>({})

  useEffect(() => {
    modeRef.current = mode
  }, [mode])

  // Rangée plus large que la zone visible et mouvement autorisé : boucle ; sinon défilement natif.
  useEffect(() => {
    const view = viewport.current
    const list = group.current
    if (!view || !list) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      if (view.clientWidth === 0) return // panneau masqué : mesure au prochain affichage
      const last = list.lastElementChild?.getBoundingClientRect()
      const wide =
        Boolean(last) && last!.right - list.getBoundingClientRect().left > view.clientWidth + 1
      setOverflow(wide)
      setMode((current) =>
        !wide || motion.matches
          ? 'static'
          : current === 'static'
            ? controlled.current
              ? 'manual'
              : 'auto'
            : current,
      )
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(view)
    motion.addEventListener('change', update)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', update)
    }
  }, [])

  // Positions appliquées dans le même rendu que le changement de mode : aucun saut visible.
  useLayoutEffect(() => {
    const view = viewport.current
    if (!view) return
    const { scroll, step, behavior, reveal } = pending.current
    pending.current = {}
    if (scroll !== undefined) view.scrollLeft = scroll
    if (step) view.scrollBy({ left: step, behavior: behavior ?? 'auto' })
    if (reveal) show(view, reveal)
  }, [mode])

  /** L'utilisateur prend la main : l'animation s'arrête là où elle est. */
  function takeControl(next: typeof pending.current = {}) {
    controlled.current = true
    const view = viewport.current
    const moving = group.current
    if (modeRef.current !== 'auto' || !view || !moving) return false
    const offset = new DOMMatrixReadOnly(getComputedStyle(moving).transform).m41
    pending.current = { scroll: view.scrollLeft - offset, ...next }
    setMode('manual')
    return true
  }

  function resume() {
    const view = viewport.current
    const period = group.current?.offsetWidth ?? 0
    if (!view || !period) return
    controlled.current = false
    setProgress((((view.scrollLeft % period) + period) % period) / period)
    pending.current = { scroll: 0 }
    setMode('auto')
  }

  function step(direction: 1 | -1) {
    const view = viewport.current
    const list = group.current
    if (!view || !list) return
    const items = list.children
    const unit =
      items.length > 1
        ? (items[1] as HTMLElement).offsetLeft - (items[0] as HTMLElement).offsetLeft
        : view.clientWidth
    const amount = direction * Math.max(unit, Math.floor(view.clientWidth / unit) * unit)
    if (takeControl({ step: amount, behavior: smooth() })) return
    // Boucle aussi à la main quand la copie est présente.
    const period = list.offsetWidth
    if (modeRef.current === 'manual') {
      if (amount < 0 && view.scrollLeft + amount < 0) view.scrollLeft += period
      else if (
        amount > 0 &&
        view.scrollLeft + amount > view.scrollWidth - view.clientWidth &&
        view.scrollLeft >= period
      )
        view.scrollLeft -= period
    }
    view.scrollBy({ left: amount, behavior: smooth() })
  }

  // Défilement horizontal (pavé tactile, Maj + molette) pendant l'animation : prise de main.
  useEffect(() => {
    const view = viewport.current
    if (!view || mode !== 'auto') return
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      event.preventDefault()
      takeControl({ step: event.deltaX })
    }
    view.addEventListener('wheel', onWheel, { passive: false })
    return () => view.removeEventListener('wheel', onWheel)
  }, [mode])

  const loop = mode !== 'static'
  const duration = count * SECONDS_PER_ITEM
  // Boucle : animation officielle du thème, reprise à la position atteinte, en pause au survol.
  const listClass = cx('flex shrink-0 gap-6 pr-6', mode === 'auto' && 'animate-marquee motion-reduce:animate-none')
  const listStyle =
    mode === 'auto'
      ? {
          animationDuration: `${duration}s`,
          animationDelay: `${-progress * duration}s`,
          animationPlayState: hovered ? 'paused' : 'running',
        }
      : undefined

  return (
    <div data-marquee={mode} role="group" aria-label={label}>
      <div
        ref={viewport}
        className="overflow-x-auto overscroll-x-contain scrollbar-hide"
        onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onPointerDown={(event) => {
          if (event.pointerType !== 'mouse') takeControl()
        }}
        onFocus={(event) => {
          if (event.target === event.currentTarget) return
          const card = event.target as HTMLElement
          // Carte entière visible au focus clavier (le navigateur ne fait défiler qu'une carte cachée).
          if (!takeControl({ reveal: card }) && viewport.current) show(viewport.current, card)
        }}
      >
        <div className="flex w-max">
          <ul ref={group} className={listClass} style={listStyle}>
            {children}
          </ul>
          {loop && (
            <ul aria-hidden="true" inert className={listClass} style={listStyle}>
              {children}
            </ul>
          )}
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div>{footer}</div>
        {overflow && (
          <div role="group" aria-label={`Défilement — ${label}`} className="flex gap-3">
            <Button color="secondary" size="md" aria-label="Précédent" iconLeading={ChevronLeft} onPress={() => step(-1)} />
            {loop && (
              <Button
                color="secondary"
                size="md"
                aria-label={mode === 'auto' ? 'Mettre en pause le défilement' : 'Reprendre le défilement'}
                iconLeading={mode === 'auto' ? PauseCircle : PlayCircle}
                onPress={() => (mode === 'auto' ? takeControl() : resume())}
              />
            )}
            <Button color="secondary" size="md" aria-label="Suivant" iconLeading={ChevronRight} onPress={() => step(1)} />
          </div>
        )}
      </div>
    </div>
  )
}

/** Fait défiler la rangée juste assez pour montrer la carte entière. */
function show(view: HTMLElement, card: HTMLElement) {
  const item = card.getBoundingClientRect()
  const box = view.getBoundingClientRect()
  if (item.left < box.left) view.scrollLeft -= box.left - item.left
  else if (item.right > box.right) view.scrollLeft += item.right - box.right
}
