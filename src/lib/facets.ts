/**
 * Disponibilité des filtres du catalogue (T7) : un terme n'est proposé que s'il est relié à au moins
 * un produit affichable (lecture publique : produit publié). Calcul à partir des relations Payload,
 * sans liste d'exclusion : les termes, leurs statuts, identifiants et slugs ne sont pas modifiés.
 */

type Relation = number | string | { id?: number | string | null } | null | undefined

const idOf = (value: Relation): string | null => {
  if (value === null || value === undefined) return null
  if (typeof value === 'object')
    return value.id === null || value.id === undefined ? null : String(value.id)
  return String(value)
}

/** Identifiants reliés par au moins un document, pour une relation multiple (peuplée ou non). */
export const linkedIds = (docs: readonly object[], field: string): Set<string> => {
  const ids = new Set<string>()
  for (const doc of docs) {
    const values = (doc as Record<string, unknown>)[field]
    if (!Array.isArray(values)) continue
    for (const value of values as Relation[]) {
      const id = idOf(value)
      if (id) ids.add(id)
    }
  }
  return ids
}

/** Termes reliés à au moins un document, dans leur ordre d'origine. */
export const inUse = <T extends { id: number | string }>(
  terms: readonly T[],
  ids: ReadonlySet<string>,
): T[] => terms.filter((term) => ids.has(String(term.id)))
