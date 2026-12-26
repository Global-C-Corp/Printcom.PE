'use client'

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'

/**
 * Marquee des produits d'une famille (Product Discovery V3, homepage, section 02). Une seule ligne, tous les
 * produits publiés. Les cartes sont rendues côté serveur dans le HTML initial (une seule liste, liens
 * natifs) ; la copie qui assure la boucle n'est ajoutée qu'après l'hydratation, `aria-hidden` et
 * `inert` : absente de l'arbre d'accessibilité, de la navigation au clavier et du HTML lu par les
 * moteurs.
 *
 * Trois modes :
 * - `static` : défilement horizontal natif (HTML initial, sans JavaScript, mouvement réduit, ou
 *   rangée plus courte que la zone visible) ;
 * - `auto` : animation CSS `transform` lente et continue (composée par le navigateur), en pause au
 *   survol (CSS) ;
 * - `manual` : défilement natif, à la main, au toucher ou par les boutons ; la position atteinte par
 *   l'animation est convertie en position de défilement, sans saut visible.
 * Le passage en `manual` se fait au toucher, au défilement horizontal, au focus clavier d'une carte,
 * aux boutons précédent et suivant ou au bouton de pause ; seul le bouton de reprise relance
 * l'animation, à l'endroit atteint.
 */

type Mode = 'static' | 'auto' | 'manual'

const smooth = (): ScrollBehavior =>
  matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

export function ProductMarquee({
  label,
  count,
  children,
  footer,
  buttonClassName,
}: {
  /** Nom accessible de la liste (famille). */
  label: string
  /** Nombre de cartes : durée de la boucle proportionnelle, vitesse constante. */
  count: number
  /** Éléments `<li>` des cartes, rendus côté serveur. */
  children: ReactNode
  /** Action de la famille, alignée avec les commandes. */
  footer: ReactNode
  /** Style des boutons de défilement ; par défaut celui de la homepage V7 (page d'essai daisyUI). */
  buttonClassName?: string
}) {
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const group = useRef<HTMLUListElement>(null)
  const [mode, setMode] = useState<Mode>('static')
  const [overflow, setOverflow] = useState(false)
  const [progress, setProgress] = useState(0)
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
    const moving = track.current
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
  const listClass = 'flex shrink-0 gap-24 pr-24'
  const button =
    buttonClassName ??
    'inline-flex size-48 items-center justify-center border border-border-strong text-text hover:border-text hover:bg-surface-alt'

  return (
    <div data-marquee={mode} role="group" aria-label={label}>
      <div
        ref={viewport}
        className="pc-marquee-viewport"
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
        <div
          ref={track}
          className="pc-marquee-track flex w-max"
          style={{ '--marquee-count': count, '--marquee-progress': progress } as CSSProperties}
        >
          <ul ref={group} className={listClass}>
            {children}
          </ul>
          {loop && (
            <ul aria-hidden="true" inert className={listClass}>
              {children}
            </ul>
          )}
        </div>
      </div>
      <div className="mt-32 flex flex-wrap items-center justify-between gap-16">
        <div>{footer}</div>
        {overflow && (
          <div role="group" aria-label={`Défilement — ${label}`} className="flex gap-8">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Précédent"
              className={button}
            >
              <Icon path="M15 6l-6 6 6 6" />
            </button>
            {loop && (
              <button
                type="button"
                onClick={() => (mode === 'auto' ? takeControl() : resume())}
                aria-label={
                  mode === 'auto' ? 'Mettre en pause le défilement' : 'Reprendre le défilement'
                }
                className={button}
              >
                <Icon path={mode === 'auto' ? 'M9 5v14M15 5v14' : 'M8 5l11 7-11 7z'} />
              </button>
            )}
            <button type="button" onClick={() => step(1)} aria-label="Suivant" className={button}>
              <Icon path="M9 6l6 6-6 6" />
            </button>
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

function Icon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
      strokeLinejoin="miter"
    >
      <path d={path} />
    </svg>
  )
}
