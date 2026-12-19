import { revalidateTag } from 'next/cache'
import {
  APIError,
  type GlobalAfterChangeHook,
  type GlobalBeforeChangeHook,
  type GlobalConfig,
} from 'payload'

import { canPublish, isStaff } from '../lib/access'
import { globalTag } from '../lib/cache-tags'

/** Décision D3 : seul un administrateur publie, y compris cette page. */
const adminPublishOnly: GlobalBeforeChangeHook = ({ data, req }) => {
  if (data?._status === 'published' && req.user && !canPublish(req.user)) {
    throw new APIError('Seul un administrateur peut publier.', 403, undefined, true)
  }
  return data
}

const revalidate: GlobalAfterChangeHook = ({ context, doc, global, req }) => {
  if (context.skipRevalidate) return doc
  try {
    revalidateTag(globalTag(global.slug), { expire: 0 })
  } catch {
    req.payload.logger.warn(`Invalidation du cache ignorée hors requête Next (global « ${global.slug} »).`)
  }
  return doc
}

const section = (name: string, label: string) => ({
  name,
  label,
  type: 'richText' as const,
})

/**
 * Page Expertises (CDC T6, MOD-002.B) : une seule page, cinq sections. Ici, les textes
 * d'introduction ; les supports, finitions et technologies publiés s'affichent depuis leurs fiches.
 */
export const Expertise: GlobalConfig = {
  slug: 'expertise',
  label: 'Page Expertises',
  admin: {
    group: 'Pages',
    description: 'Textes des cinq sections. Les listes viennent des référentiels publiés.',
  },
  access: {
    // Pages du site via l'API locale (version publiée) ; REST anonyme refusé.
    read: ({ req }) => isStaff({ req }) || req.payloadAPI === 'local',
    readVersions: isStaff,
    update: isStaff,
  },
  versions: { drafts: { autosave: false }, max: 20 },
  hooks: { beforeChange: [adminPublishOnly], afterChange: [revalidate] },
  fields: [
    section('solutions', 'Solutions'),
    section('services', 'Services'),
    section('supports', 'Supports'),
    section('finitions', 'Finitions'),
    section('technologies', 'Technologies'),
  ],
}
