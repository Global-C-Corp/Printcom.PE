import Image from 'next/image'

import type { ConfigImage } from '@/lib/configurator/index.ts'

type Props = {
  image: ConfigImage | null
  /** Tailles affichées, pour le choix de la résolution (attribut sizes). */
  sizes: string
  /** Image principale de la page uniquement (LCP). */
  priority?: boolean
  /** Remplit un conteneur positionné au ratio fixe (cartes, vignettes). */
  fill?: boolean
  className?: string
}

/**
 * Image de la médiathèque (next/image, dimensions réelles du média). Sans image : aplat neutre
 * décoratif, jamais une fausse réalisation.
 */
export function MediaImage({ image, sizes, priority = false, fill = false, className = '' }: Props) {
  if (!image) {
    return <div aria-hidden="true" className={`bg-surface-strong ${fill ? 'absolute inset-0' : 'aspect-[4/3] w-full'} ${className}`} />
  }
  if (fill) {
    return (
      <Image
        src={image.url}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={priority}
        className={`object-cover ${className}`}
      />
    )
  }
  return (
    <Image
      src={image.url}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      preload={priority}
      className={`h-auto w-full ${className}`}
    />
  )
}
