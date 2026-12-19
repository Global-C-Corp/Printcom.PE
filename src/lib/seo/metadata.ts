import type { Metadata } from 'next'

import type { ConfigImage } from '../configurator/index.ts'

/**
 * Métadonnées d'une page, construites à partir de la même lecture publiée que le HTML (T14).
 * URL relatives résolues par metadataBase (layout). Le noindex global reste actif jusqu'au gate.
 */
export const pageMetadata = (args: {
  title: string
  description?: string | null
  path: string
  image?: ConfigImage | null
  noindex?: boolean | null
}): Metadata => ({
  title: args.title,
  description: args.description || undefined,
  alternates: { canonical: args.path },
  openGraph: {
    type: 'website',
    title: args.title,
    description: args.description || undefined,
    url: args.path,
    images: args.image
      ? [{ url: args.image.url, width: args.image.width, height: args.image.height, alt: args.image.alt }]
      : undefined,
  },
  ...(args.noindex ? { robots: { index: false, follow: true } } : {}),
})
