/**
 * Données techniques des produits (anciennes étapes du configurateur) et images publiques.
 * Le configurateur public est supprimé (CDC T9, 22/12/2026) : ces données restent saisissables et
 * conservées dans l'admin, sans affichage sur le site. Seuls subsistent ici les repères utilisés par
 * la validation de l'admin (src/fields/configuration.ts) et la conversion des médias publics.
 */

/** Dimensions possibles (CDC T9). Libellés par défaut affichés si l'étape n'a pas de libellé propre. */
export const DIMENSIONS = [
  { value: 'format', label: 'Format' },
  { value: 'orientation', label: 'Orientation' },
  { value: 'support', label: 'Support' },
  { value: 'grammage', label: 'Grammage ou épaisseur' },
  { value: 'impression', label: 'Impression recto-verso' },
  { value: 'finition', label: 'Finition' },
  { value: 'quantite', label: 'Quantité' },
  { value: 'option', label: 'Option spécifique' },
] as const

export type Dimension = (typeof DIMENSIONS)[number]['value']

/** Dimensions dont les options viennent des relations validées du produit (aucune ressaisie). */
export const RELATION_DIMENSIONS = { support: 'materials', finition: 'finishes' } as const

export const isRelationDimension = (
  dimension: unknown,
): dimension is keyof typeof RELATION_DIMENSIONS =>
  dimension === 'support' || dimension === 'finition'

export const dimensionLabel = (dimension: string): string =>
  DIMENSIONS.find((item) => item.value === dimension)?.label ?? dimension

export type ConfigImage = { url: string; alt: string; width: number; height: number }

export const KEY_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** Identifiant d'un choix, utilisé dans les combinaisons impossibles : « étape:option ». */
export const choiceId = (stepKey: string, optionKey: string): string => `${stepKey}:${optionKey}`

/**
 * Clé d'étape : la dimension, sauf pour une option spécifique, identifiée par son libellé
 * (un produit peut proposer plusieurs options spécifiques).
 */
export const stepKey = (dimension: string, slugifiedLabel: string): string =>
  dimension === 'option' ? `option-${slugifiedLabel}` : dimension

type MediaLike = { url?: string | null; alt?: string | null; width?: number | null; height?: number | null }

/** Image peuplée et publique uniquement (un identifiant non peuplé est ignoré). */
export const toImage = (value: unknown): ConfigImage | null => {
  const media = value as MediaLike | null
  if (!media || typeof media !== 'object' || !media.url || !media.width || !media.height) return null
  // Stockage disque (développement) : fichier servi par le site lui-même, chemin relatif.
  const url = media.url.replace(/^https?:\/\/[^/]+(?=\/api\/media\/file\/)/, '')
  return { url, alt: media.alt ?? '', width: media.width, height: media.height }
}
