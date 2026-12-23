'use client'

import { useEffect, useState, type ReactNode } from 'react'

/**
 * Colonne fixe du catalogue interactif (desktop, CDC T7) : reste visible sous l'en-tête pendant que
 * seuls les produits défilent ; contenu plus haut que l'écran : défilement interne. La hauteur de
 * l'en-tête varie (familles sur une ou deux lignes) : elle est mesurée plutôt que supposée.
 */
export function StickyColumn({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [top, setTop] = useState(16)
  useEffect(() => {
    const header = document.querySelector<HTMLElement>('body > header')
    if (!header) return
    const update = () => setTop(header.offsetHeight + 16)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(header)
    return () => observer.disconnect()
  }, [])
  return (
    <div
      className={`sticky overflow-y-auto overscroll-contain ${className}`}
      style={{ top, maxHeight: `calc(100dvh - ${top + 16}px)` }}
    >
      {children}
    </div>
  )
}
