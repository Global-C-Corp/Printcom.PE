'use client'

import { useEffect, useState, type ReactNode } from 'react'

/**
 * Colonne fixe du catalogue interactif (desktop, CDC T7) : reste visible sous l'en-tête pendant que
 * seuls les produits défilent ; contenu plus haut que l'écran : défilement interne. La hauteur de
 * l'en-tête varie (familles sur une ou deux lignes) : elle est mesurée plutôt que supposée. Bandeau
 * d'annonce masqué : la colonne suit l'en-tête remonté (`--pc-announce-shift`, AnnouncementBar).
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
      className={`sticky overflow-y-auto overscroll-contain transition-[top,max-height] duration-200 ease-out ${className}`}
      style={{
        top: `calc(${top}px - var(--pc-announce-shift, 0px))`,
        maxHeight: `calc(100dvh - ${top + 16}px + var(--pc-announce-shift, 0px))`,
      }}
    >
      {children}
    </div>
  )
}
