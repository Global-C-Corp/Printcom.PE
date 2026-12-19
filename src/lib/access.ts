import type { Access, PayloadRequest } from 'payload'

/**
 * Règles d'accès communes. Appliquées par Payload sur toutes les interfaces
 * (admin, REST, API locale avec overrideAccess: false).
 */

export const ROLES = ['admin', 'editor'] as const
export type Role = (typeof ROLES)[number]

type MaybeUser = { role?: Role | null } | null | undefined

const hasRole = (user: MaybeUser, ...roles: Role[]): boolean =>
  Boolean(user?.role && roles.includes(user.role))

/** Contrôle booléen : utilisable pour les collections, les champs et l'accès à l'admin. */
type RoleCheck = (args: { req: PayloadRequest }) => boolean

/** Administrateur uniquement. */
export const isAdmin: RoleCheck = ({ req: { user } }) => hasRole(user, 'admin')

/** Équipe interne : administrateur ou éditeur. */
export const isStaff: RoleCheck = ({ req: { user } }) => hasRole(user, 'admin', 'editor')

/** Administrateur : tout. Autre utilisateur connecté : uniquement son propre compte. */
export const isAdminOrSelf: Access = ({ req: { user } }) => {
  if (hasRole(user, 'admin')) return true
  if (user) return { id: { equals: user.id } }
  return false
}

/** Lecture publique (contenus publics uniquement). */
export const anyone: Access = () => true

/**
 * Contenus publiables (brouillons natifs Payload).
 * - Équipe : tout, brouillons compris.
 * - Visiteur via l'API locale (pages rendues côté serveur, overrideAccess: false) : publiés seulement.
 * - Visiteur via REST : refusé. Les pages n'en ont pas besoin (MOD-016 A) et cela ferme
 *   l'aspiration de /api/* que le WAF du forfait Hobby (une seule règle) ne couvre pas.
 */
export const publishedOrStaff: Access = ({ req }) => {
  if (hasRole(req.user, 'admin', 'editor')) return true
  if (req.payloadAPI === 'local') return { _status: { equals: 'published' } }
  return false
}

/** Vrai si l'utilisateur peut publier (décision propriétaire D3 : administrateur seul). */
export const canPublish = (user: MaybeUser): boolean => hasRole(user, 'admin')
