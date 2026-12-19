import { normalizeLabel } from './slugify.ts'

/**
 * Recherche interne insensible à la casse, aux accents et à la ponctuation (T14, réserve Phase 03),
 * sans extension Postgres : le texte cherchable et la requête passent par la même normalisation.
 */

/** Texte cherchable d'un produit : nom et synonymes, normalisés (champ caché `searchText`). */
export const buildSearchText = (
  title: unknown,
  synonyms: unknown,
): string => {
  const values = Array.isArray(synonyms)
    ? synonyms.map((item) => (item && typeof item === 'object' ? (item as { value?: unknown }).value : null))
    : []
  return [title, ...values]
    .map(normalizeLabel)
    .filter(Boolean)
    .join(' ')
}

/** Mots de la requête visiteur, normalisés et bornés (8 mots au plus). Vide si rien d'utile. */
export const normalizeQuery = (query: string): string =>
  normalizeLabel(query).split(' ').filter(Boolean).slice(0, 8).join(' ')
