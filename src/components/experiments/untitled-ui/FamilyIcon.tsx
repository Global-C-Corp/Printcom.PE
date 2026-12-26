import {
  Announcement02,
  BookOpen01,
  File06,
  Gift01,
  Image03,
  LayoutGrid01,
  MarkerPin02,
  Package,
  Stand,
  StickerSquare,
} from '@untitledui/icons'
import { createElement } from 'react'

/**
 * Icône décorative de chaque famille (jeu gratuit d'Untitled UI, en attendant les icônes Streamline),
 * pour la barre des familles, le menu mobile et le pied de page de l'essai. Correspondance de
 * présentation seulement, par slug ; une famille inconnue reçoit une icône neutre.
 */
const ICONS = {
  'papeterie-d-entreprise': File06,
  'supports-marketing': Announcement02,
  'edition-et-documents': BookOpen01,
  packaging: Package,
  'etiquettes-et-stickers': StickerSquare,
  'plv-et-supports-de-vente': Stand,
  'affichage-et-grand-format': Image03,
  signaletique: MarkerPin02,
  goodies: Gift01,
} as const

export function FamilyIcon({ slug, className, ...rest }: { slug: string; className?: string; 'data-icon'?: string }) {
  const icon = ICONS[slug as keyof typeof ICONS] ?? LayoutGrid01
  return createElement(icon, { 'aria-hidden': true, className, ...rest })
}
