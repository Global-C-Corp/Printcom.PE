/**
 * Groupes des taxonomies techniques (Partie III §11), partagés par les collections Payload et le
 * rendu des fiches produits. Valeurs stockées en base : ne pas les renommer sans migration.
 */
export const MATERIAL_GROUPS = [
  { label: 'Papier', value: 'papier' },
  { label: 'Carton', value: 'carton' },
  { label: 'Supports souples', value: 'supports_souples' },
  // Libellé du référentiel technique V2 (23/12/2026) ; valeur stockée inchangée.
  { label: 'Supports rigides et objets', value: 'supports_rigides' },
] as const

export const FINISH_GROUPS = [
  { label: 'Pelliculage', value: 'pelliculage' },
  { label: 'Vernis', value: 'vernis' },
  { label: 'Ennoblissement', value: 'ennoblissement' },
  { label: 'Découpe', value: 'decoupe' },
  { label: 'Reliure', value: 'reliure' },
  // Référentiel technique V2 (23/12/2026) : opérations de façonnage (pliage, rainage, œillets…).
  { label: 'Façonnage', value: 'faconnage' },
] as const

/**
 * Conditions des précisions techniques (référentiel technique V2, liste fermée validée le
 * 23/12/2026) : reprises mot pour mot du fichier validé des 92 produits. Une condition reste
 * attachée au terme ou à la variante qu'elle qualifie et s'affiche avec lui ; elle n'est jamais
 * retirée. Valeurs stockées en base : ne pas les renommer sans migration.
 */
export const TECHNICAL_CONDITIONS = [
  { label: 'selon modèle', value: 'selon_modele' },
  { label: 'selon référence', value: 'selon_reference' },
  { label: 'selon étude', value: 'selon_etude' },
  { label: 'selon structure', value: 'selon_structure' },
  { label: 'selon usage', value: 'selon_usage' },
  { label: 'adapté', value: 'adapte' },
  { label: 'adapté au contact alimentaire', value: 'adapte_contact_alimentaire' },
  { label: 'à spécification validée', value: 'specification_validee' },
  { label: 'sous réserve documentaire', value: 'reserve_documentaire' },
  { label: 'impression des zones accessibles', value: 'zones_accessibles' },
] as const

export type TechnicalCondition = (typeof TECHNICAL_CONDITIONS)[number]['value']

type Group = { readonly label: string; readonly value: string }

/** Libellé d'un groupe ; valeur inconnue : rendue telle quelle. */
export const groupLabel = (groups: readonly Group[], value: string): string =>
  groups.find((group) => group.value === value)?.label ?? value
