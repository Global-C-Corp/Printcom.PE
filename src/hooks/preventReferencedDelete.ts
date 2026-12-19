import { APIError, type CollectionBeforeDeleteHook, type CollectionSlug, type Where } from 'payload'

export type Reference = {
  collection: CollectionSlug
  /** Chemin du champ relation, notation pointée pour les tableaux imbriqués. */
  path: string
  label: string
}

/**
 * Contrôle des références avant suppression (MOD-016 B).
 * Sans ce garde-fou, PostgreSQL supprimerait en silence les liens (cascade / set null)
 * et casserait le graphe produit–famille–support–finition–technologie–collection.
 * Vérifie la version publiée et le dernier brouillon de chaque fiche.
 */
export const preventReferencedDelete =
  (references: Reference[]): CollectionBeforeDeleteHook =>
  async ({ id, req }) => {
    const used: string[] = []
    for (const { collection, path, label } of references) {
      const where: Where = { [path]: { equals: id } }
      const [published, latest] = await Promise.all([
        req.payload.count({ collection, where, req, overrideAccess: true }),
        req.payload.find({
          collection,
          where,
          req,
          draft: true,
          depth: 0,
          limit: 1,
          overrideAccess: true,
          select: {},
        }),
      ])
      const total = Math.max(published.totalDocs, latest.totalDocs)
      if (total > 0) used.push(`${total} ${label}`)
    }
    if (used.length > 0) {
      throw new APIError(
        `Suppression impossible : élément encore utilisé par ${used.join(', ')}. Retirez-le d’abord de ces fiches, ou dépubliez-le.`,
        409,
        undefined,
        true,
      )
    }
  }
