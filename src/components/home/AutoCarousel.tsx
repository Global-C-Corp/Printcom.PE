'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'

/**
 * Carrousel à défilement automatique (homepage V7, familles ; décisions du propriétaire du 24/12/2026).
 * Amélioration progressive d'une liste rendue côté serveur : les cartes et leurs liens restent dans le
 * HTML initial ; sans script, la liste défile au toucher. Le script ajoute le défilement automatique
 * lent en boucle, les flèches, la pagination et le bouton d'arrêt.
 *
 * Défilement : animation propre (requestAnimationFrame, aimantation suspendue pendant l'animation),
 * identique dans tous les navigateurs, plutôt que le défilement doux natif.
 *
 * Accessibilité (WCAG 2.2.2) : bouton d'arrêt et de reprise placé avant les cartes, seul arrêt
 * durable ; pauses temporaires pendant le survol des cartes à la souris, le toucher et le focus
 * clavier dans les cartes. Le survol ne compte que si la souris bouge au-dessus des cartes, sur un
 * appareil à pointeur fin : un curseur immobile sous lequel la page défile (molette) ou le survol
 * fictif laissé par un toucher sur mobile ne mettent pas le carrousel en pause ; flèches et points relancent le délai sans arrêter ; aucun défilement
 * automatique par défaut si l'utilisateur a réduit les animations (le bouton permet de le lancer) ;
 * pause hors écran et onglet masqué. Une carte qui reçoit le focus est amenée entièrement à l'écran.
 */

const INTERVAL = 6000

type Geometry = { ul: HTMLUListElement; items: HTMLElement[]; shown: number; positions: number[] }

const reducedQuery = '(prefers-reduced-motion: reduce)'
const hoverQuery = '(hover: hover) and (pointer: fine)'
const subscribeReduced = (onChange: () => void) => {
  const query = window.matchMedia(reducedQuery)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

const control =
  'inline-flex size-48 items-center justify-center rounded-full border border-border-strong hover:bg-surface-alt'

function Icon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  )
}

export function AutoCarousel({
  id,
  count,
  perView,
  header,
  children,
}: {
  /** Identifiant de la liste, cible des contrôles (`aria-controls`). */
  id: string
  count: number
  /** Cartes visibles sur mobile, tablette et desktop (largeurs fixées par les cartes) : nombre de points par largeur. */
  perView: readonly [number, number, number]
  /** En-tête de la section (titre et introduction), aligné avec les contrôles. */
  header: ReactNode
  /** Éléments `<li>` rendus côté serveur. */
  children: ReactNode
}) {
  const list = useRef<HTMLUListElement>(null)
  const current = useRef(0)
  const animation = useRef(0)
  const [page, setPage] = useState(0)
  const [choice, setChoice] = useState<boolean | null>(null)
  const [hovered, setHovered] = useState(false)
  const [touching, setTouching] = useState(false)
  const [focused, setFocused] = useState(false)
  const [visible, setVisible] = useState(false)
  // Côté serveur : aucune animation tant que la préférence n'est pas connue.
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(reducedQuery).matches,
    () => true,
  )
  const playing = choice ?? !reduced

  const geometry = useCallback((): Geometry | null => {
    const ul = list.current
    if (!ul) return null
    const items = [...ul.children] as HTMLElement[]
    if (items.length === 0) return null
    const origin = items[0].offsetLeft
    const step = items.length > 1 ? items[1].offsetLeft - origin : ul.clientWidth
    const shown = Math.max(1, Math.round(ul.clientWidth / step))
    const max = ul.scrollWidth - ul.clientWidth
    const positions = Array.from({ length: Math.ceil(items.length / shown) }, (_, p) =>
      Math.min(items[p * shown].offsetLeft - origin, max),
    )
    return { ul, items, shown, positions }
  }, [])

  const stopAnimation = useCallback(() => {
    if (!animation.current) return
    cancelAnimationFrame(animation.current)
    animation.current = 0
    if (list.current) list.current.style.scrollSnapType = ''
  }, [])

  const goTo = useCallback(
    (target: number) => {
      const g = geometry()
      if (!g) return
      const n = g.positions.length
      const left = g.positions[((target % n) + n) % n]
      stopAnimation()
      const start = g.ul.scrollLeft
      const delta = left - start
      if (Math.abs(delta) < 1) return
      if (window.matchMedia(reducedQuery).matches) {
        g.ul.scrollLeft = left
        return
      }
      // Aimantation suspendue pendant l'animation, rétablie sur la position finale (aucun saut).
      const duration = Math.min(1200, 600 + Math.abs(delta) * 0.1)
      const t0 = performance.now()
      g.ul.style.scrollSnapType = 'none'
      const frame = (now: number) => {
        const t = Math.min(1, (now - t0) / duration)
        g.ul.scrollLeft = start + delta * easeInOut(t)
        if (t < 1) animation.current = requestAnimationFrame(frame)
        else {
          animation.current = 0
          g.ul.style.scrollSnapType = ''
        }
      }
      animation.current = requestAnimationFrame(frame)
    },
    [geometry, stopAnimation],
  )

  // Page courante déduite de la position de défilement (flèches, toucher, clavier, défilement automatique).
  useEffect(() => {
    const ul = list.current
    if (!ul) return
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const g = geometry()
        if (!g) return
        const x = g.ul.scrollLeft
        let best = 0
        g.positions.forEach((position, i) => {
          if (Math.abs(position - x) < Math.abs(g.positions[best] - x)) best = i
        })
        current.current = best
        setPage(best)
      })
    }
    ul.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      cancelAnimationFrame(frame)
      ul.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [geometry])

  // Pause hors écran ; animation interrompue au démontage.
  useEffect(() => {
    const ul = list.current
    if (!ul) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.3,
    })
    observer.observe(ul)
    return () => {
      observer.disconnect()
      stopAnimation()
    }
  }, [stopAnimation])

  // Une page toutes les 6 secondes ; le délai repart à chaque changement de page (flèches, points, toucher).
  const running = playing && visible && !hovered && !touching && !focused
  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      if (!document.hidden) goTo(current.current + 1)
    }, INTERVAL)
    return () => window.clearInterval(timer)
  }, [running, page, goTo])

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-16">
        <div>{header}</div>
        <div className="flex gap-8">
          <button
            type="button"
            aria-controls={id}
            aria-label={
              playing ? 'Arrêter le défilement automatique' : 'Lancer le défilement automatique'
            }
            onClick={() => setChoice(!playing)}
            className={control}
          >
            <Icon path={playing ? 'M9 5v14M15 5v14' : 'M8 5l11 7-11 7z'} />
          </button>
          <button
            type="button"
            aria-controls={id}
            aria-label="Précédent"
            onClick={() => goTo(page - 1)}
            className={control}
          >
            <Icon path="M15 5l-7 7 7 7" />
          </button>
          <button
            type="button"
            aria-controls={id}
            aria-label="Suivant"
            onClick={() => goTo(page + 1)}
            className={control}
          >
            <Icon path="M9 5l7 7-7 7" />
          </button>
        </div>
      </div>
      <ul
        id={id}
        ref={list}
        onPointerMove={(event) => {
          if (
            !hovered &&
            event.pointerType === 'mouse' &&
            (event.movementX !== 0 || event.movementY !== 0) &&
            window.matchMedia(hoverQuery).matches
          )
            setHovered(true)
        }}
        onPointerLeave={() => setHovered(false)}
        onTouchStart={() => {
          stopAnimation()
          setTouching(true)
        }}
        onTouchEnd={() => setTouching(false)}
        onTouchCancel={() => setTouching(false)}
        onWheel={(event) => Math.abs(event.deltaX) > Math.abs(event.deltaY) && stopAnimation()}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
        }}
        onFocus={(event) => {
          setFocused(true)
          // Carte focalisée amenée entièrement à l'écran (le navigateur laisse une carte partiellement visible).
          const g = geometry()
          const li = (event.target as HTMLElement).closest('li')
          if (!g || !li) return
          const left = li.offsetLeft - g.items[0].offsetLeft
          const x = g.ul.scrollLeft
          if (left < x - 1 || left + li.offsetWidth > x + g.ul.clientWidth + 1)
            goTo(Math.floor(g.items.indexOf(li) / g.shown))
        }}
        className="relative mt-24 flex snap-x snap-mandatory gap-16 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
      <div role="group" aria-label="Pages du carrousel" className="mt-16 flex justify-center gap-4">
        {Array.from({ length: count }, (_, i) => {
          // Points rendus côté serveur, masqués par largeur selon le nombre de pages (aucun décalage).
          const hidden =
            i >= Math.ceil(count / perView[1])
              ? 'md:hidden'
              : i >= Math.ceil(count / perView[2])
                ? 'lg:hidden'
                : ''
          return (
            <button
              key={i}
              type="button"
              aria-controls={id}
              aria-label={`Afficher la page ${i + 1}`}
              aria-current={page === i ? 'true' : undefined}
              onClick={() => goTo(i)}
              className={`inline-flex size-24 items-center justify-center ${i >= Math.ceil(count / perView[0]) ? 'hidden' : ''} ${hidden}`}
            >
              <span
                className={`block size-8 rounded-full ${page === i ? 'bg-action' : 'bg-border-strong'}`}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}
