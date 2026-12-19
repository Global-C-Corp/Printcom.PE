/**
 * Slug ASCII stable à partir d'un libellé français.
 * « Thèses et mémoires » → « theses-et-memoires », « Papier d’emballage » → « papier-d-emballage ».
 * (Le slugify natif de Payload supprime les lettres accentuées au lieu de les translittérer.)
 */
export const slugify = (value: unknown): string =>
  typeof value === 'string'
    ? value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[œŒ]/g, 'oe')
        .replace(/[æÆ]/g, 'ae')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
    : ''

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** Forme comparable d'un libellé : sans casse, accents ni ponctuation (détection des doublons). */
export const normalizeLabel = (value: unknown): string => slugify(value).replace(/-/g, ' ')
