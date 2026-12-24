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
 * Carrousel à défilement automatique (homepage V7, familles ; décision du propriétaire du 24/12/2026).
 * Amélioration progressive d'une liste rendue côté serveur : les cartes et leurs liens restent dans le
 * HTML initial ; sans script, la liste défile au toucher. Le script ajoute le défilement automatique
 * lent en boucle, les flèches, la pagination et le bouton d'arrêt.
 *
 * Accessibilité (WCAG 2.2.2, motif « carousel » de l'APG) : bouton d'arrêt et de reprise placé avant
 * les cartes ; pause au survol ; arrêt dès que le focus, le toucher, une flèche ou un point de
 * pagination est utilisé ; aucun défilement automatique si l'utilisateur a réduit les animations ;
 * pause hors écran et onglet masqué. Une carte qui reçoit le focus est amenée entièrement à l'écran.
 */

const INTERVAL = 6000

type Geometry = { ul: HTMLUListElement; items: HTMLElement[]; shown: number; positions: number[] }

const reducedQuery = '(prefers-reduced-motion: reduce)'
const subscribeReduced = (onChange: () => void) => {
  const query = window.matchMedia(reducedQuery)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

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
  const rotation = useRef<HTMLButtonElement>(null)
  const [page, setPage] = useState(0)
  const [choice, setChoice] = useState<boolean | null>(null)
  const [hovered, setHovered] = useState(false)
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

  const goTo = useCallback(
    (target: number) => {
      const g = geometry()
      if (!g) return
      const n = g.positions.length
      const p = ((target % n) + n) % n
      g.ul.scrollTo({
        left: g.positions[p],
        behavior: window.matchMedia(reducedQuery).matches ? 'auto' : 'smooth',
      })
    },
    [geometry],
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

  // Pause hors écran.
  useEffect(() => {
    const ul = list.current
    if (!ul) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.5,
    })
    observer.observe(ul)
    return () => observer.disconnect()
  }, [])

  const running = playing && !hovered && visible
  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      if (!document.hidden) goTo(current.current + 1)
    }, INTERVAL)
    return () => window.clearInterval(timer)
  }, [running, goTo])

  const navigate = (target: number) => {
    setChoice(false)
    goTo(target)
  }

  return (
    <div
      onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setHovered(false)}
      // Focus entré dans le carrousel (flèches, points, cartes) : arrêt, sauf sur le bouton d'arrêt lui-même.
      onFocus={(event) => (event.target as Element) !== rotation.current && setChoice(false)}
    >
      <div className="flex flex-wrap items-end justify-between gap-16">
        <div>{header}</div>
        <div className="flex gap-8">
          <button
            ref={rotation}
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
            onClick={() => navigate(page - 1)}
            className={control}
          >
            <Icon path="M15 5l-7 7 7 7" />
          </button>
          <button
            type="button"
            aria-controls={id}
            aria-label="Suivant"
            onClick={() => navigate(page + 1)}
            className={control}
          >
            <Icon path="M9 5l7 7-7 7" />
          </button>
        </div>
      </div>
      <ul
        id={id}
        ref={list}
        onPointerDown={(event) => event.pointerType !== 'mouse' && setChoice(false)}
        onFocus={(event) => {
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
              onClick={() => navigate(i)}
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
