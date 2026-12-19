/**
 * Tags de cache Next.js des contenus publiés.
 * Une page qui lit une liste de documents d'une collection pose `collectionTag(slug)` ;
 * une page qui lit un document précis pose aussi `documentTag(slug, docSlug)`.
 * Les hooks Payload invalident ces tags à chaque publication, modification publiée,
 * dépublication ou suppression (src/hooks/revalidate.ts).
 */
export const collectionTag = (collection: string): string => collection

export const documentTag = (collection: string, slug: string): string => `${collection}:${slug}`

export const globalTag = (global: string): string => `global:${global}`
