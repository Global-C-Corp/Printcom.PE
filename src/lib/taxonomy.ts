/**
 * Groupes des taxonomies techniques (Partie III §11), partagés par les collections Payload et le
 * rendu des fiches produits. Valeurs stockées en base : ne pas les renommer sans migration.
 */
export const MATERIAL_GROUPS = [
  { label: 'Papier', value: 'papier' },
  { label: 'Carton', value: 'carton' },
  { label: 'Supports souples', value: 'supports_souples' },
  { label: 'Supports rigides', value: 'supports_rigides' },
] as const

export const FINISH_GROUPS = [
  { label: 'Pelliculage', value: 'pelliculage' },
  { label: 'Vernis', value: 'vernis' },
  { label: 'Ennoblissement', value: 'ennoblissement' },
  { label: 'Découpe', value: 'decoupe' },
  { label: 'Reliure', value: 'reliure' },
] as const

type Group = { readonly label: string; readonly value: string }

/** Libellé d'un groupe ; valeur inconnue : rendue telle quelle. */
export const groupLabel = (groups: readonly Group[], value: string): string =>
  groups.find((group) => group.value === value)?.label ?? value
