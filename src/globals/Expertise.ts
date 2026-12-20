import { APIError, type GlobalBeforeChangeHook, type GlobalConfig } from 'payload'

import { canPublish, isStaff } from '../lib/access'

/** Décision D3 : seul un administrateur publie, y compris cette page. */
const adminPublishOnly: GlobalBeforeChangeHook = ({ data, req }) => {
  if (data?._status === 'published' && req.user && !canPublish(req.user)) {
    throw new APIError('Seul un administrateur peut publier.', 403, undefined, true)
  }
  return data
}

const section = (name: string, label: string) => ({
  name,
  label,
  type: 'richText' as const,
})

/**
 * Ancienne page Expertises, archivée le 20/12/2026 : remplacée par « À propos de nous » (MOD-002.B
 * amendé). Plus lue par le site. Le global reste déclaré pour conserver ses données (aucune suppression
 * sans accord du propriétaire) : le retirer ferait supprimer ses tables par la prochaine migration.
 */
export const Expertise: GlobalConfig = {
  slug: 'expertise',
  label: 'Page Expertises (archivée)',
  admin: {
    group: 'Archives',
    description:
      "Ancienne page Expertises, remplacée par « À propos de nous » le 20/12/2026. Elle n'est plus affichée sur le site ; son contenu est conservé.",
  },
  access: {
    // Plus aucune lecture publique : équipe seulement.
    read: isStaff,
    readVersions: isStaff,
    update: isStaff,
  },
  versions: { drafts: { autosave: false }, max: 20 },
  hooks: { beforeChange: [adminPublishOnly] },
  fields: [
    section('solutions', 'Solutions'),
    section('services', 'Services'),
    section('supports', 'Supports'),
    section('finitions', 'Finitions'),
    section('technologies', 'Technologies'),
  ],
}
