import { ValidationError, type CollectionBeforeValidateHook } from 'payload'

import { normalizeLabel } from '../lib/slugify'

type Term = {
  id?: number | string
  title?: string | null
  synonyms?: { value?: string | null }[] | null
}

/**
 * Détection des doublons (MOD-016 B) : un libellé ou synonyme ne peut désigner qu'un seul terme
 * de la collection, sans tenir compte de la casse, des accents ni de la ponctuation.
 * Les référentiels restent petits : comparaison en mémoire sur les derniers brouillons.
 */
export const uniqueTerm: CollectionBeforeValidateHook = async ({
  collection,
  data,
  originalDoc,
  req,
}) => {
  const title = data?.title ?? originalDoc?.title
  const synonyms: Term['synonyms'] = data?.synonyms ?? originalDoc?.synonyms ?? []
  const ownId = originalDoc?.id

  const { docs } = await req.payload.find({
    collection: collection.slug as 'categories',
    draft: true,
    depth: 0,
    pagination: false,
    overrideAccess: true,
    req,
    select: { title: true, synonyms: true } as never,
  })

  const taken = new Map<string, string>()
  for (const doc of docs as Term[]) {
    if (doc.id === ownId) continue
    for (const label of [doc.title, ...(doc.synonyms ?? []).map((s) => s.value)]) {
      if (label) taken.set(normalizeLabel(label), doc.title ?? '')
    }
  }

  const errors: { path: string; message: string }[] = []
  const titleKey = normalizeLabel(title)
  if (titleKey && taken.has(titleKey)) {
    errors.push({
      path: 'title',
      message: `Doublon : déjà utilisé par « ${taken.get(titleKey)} ».`,
    })
  }
  const seen = new Set([titleKey])
  synonyms?.forEach((synonym, index) => {
    const key = normalizeLabel(synonym?.value)
    if (!key) return
    if (seen.has(key) || taken.has(key)) {
      errors.push({
        path: `synonyms.${index}.value`,
        message: taken.has(key)
          ? `Doublon : déjà utilisé par « ${taken.get(key)} ».`
          : 'Doublon du titre ou d’un autre synonyme.',
      })
    }
    seen.add(key)
  })

  if (errors.length > 0) throw new ValidationError({ collection: collection.slug, errors, req })
  return data
}
