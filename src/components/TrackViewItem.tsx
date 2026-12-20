'use client'

import { useEffect } from 'react'

import { track, viewItemEcommerce } from '@/lib/analytics'

let shown: string | null = null

/**
 * `view_item` (contrat Analytics) : une vue par affichage de la fiche, navigations internes comprises.
 * Le double montage du mode strict de React (développement) n'envoie pas deux vues.
 */
export function TrackViewItem({ slug, title, family }: { slug: string; title: string; family: string | null }) {
  useEffect(() => {
    if (shown === slug) return
    shown = slug
    track('view_item', slug, viewItemEcommerce({ slug, title, family }))
    return () => {
      setTimeout(() => {
        if (shown === slug) shown = null
      }, 0)
    }
  }, [slug, title, family])
  return null
}
