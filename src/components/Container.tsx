import type { ReactNode } from 'react'

const WIDTHS = {
  reading: 'max-w-reading',
  standard: 'max-w-standard',
  wide: 'max-w-wide',
  ultra: 'max-w-ultra',
} as const

/** Largeurs T11 et marges latérales communes à toutes les pages. */
export function Container({
  children,
  width = 'wide',
  className = '',
}: {
  children: ReactNode
  width?: keyof typeof WIDTHS
  className?: string
}) {
  return <div className={`mx-auto w-full px-16 md:px-24 ${WIDTHS[width]} ${className}`}>{children}</div>
}
