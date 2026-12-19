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
