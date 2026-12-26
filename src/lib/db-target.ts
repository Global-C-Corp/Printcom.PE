/**
 * Identité de la base visée par une écriture automatisée : migrations, démo, commandes Payload,
 * serveur de développement (qui pousse le schéma) et script de vérification.
 *
 * Protection « fail closed », décidée par le propriétaire le 26/12/2026
 * (docs/lancement/verifications-techniques.md). Sur Vercel, l'intégration Neon remplace les accès
 * d'une preview par ceux de sa branche au moment du déploiement ; la valeur enregistrée pour les
 * previews est celle de la production. La décision ci-dessous refuse toute identité absente,
 * ambiguë ou incompatible avec l'environnement, avant toute écriture.
 *
 * Fonctions pures, sans accès réseau : le script src/scripts/db-guard.ts lit l'identité réelle
 * déclarée par le serveur Neon et appelle ces fonctions.
 */

/**
 * Identité Neon de la production, lue le 26/12/2026 sur la base de production en lecture seule
 * (`neon.project_id`, `neon.branch_id`, `neon.endpoint_id`). Identifiants techniques, pas des
 * secrets. Une restauration Neon conserve l'identifiant de branche et le point d'accès ; un
 * changement de branche de production dans l'intégration impose de mettre à jour ces valeurs
 * par une PR.
 */
export const NEON_PROJECT_ID = 'lively-forest-89989994'
export const PRODUCTION_BRANCH_ID = 'br-aged-mode-bgbqniiw'
export const PRODUCTION_ENDPOINT_ID = 'ep-little-wildflower-bgpsod4y'

export type DbContext = 'production' | 'preview' | 'development' | 'local'

export type DbUrlTarget = {
  /** Variable d'environnement d'origine, jamais sa valeur. */
  variable: string
  host: string
  port: string
  database: string
  /** Point d'accès Neon (`ep-…`) déduit du nom d'hôte, suffixe `-pooler` retiré. */
  endpointId: string | null
  neon: boolean
  loopback: boolean
}

/** Identité déclarée par le serveur (`current_setting('neon.…', true)`), `null` si absente. */
export type DbServerIdentity = {
  projectId: string | null
  branchId: string | null
  endpointId: string | null
}

export type DbVerdict<T = undefined> =
  | { ok: true; value: T }
  | { ok: false; code: DbRefusalCode; reason: string }

export type DbRefusalCode =
  | 'contexte-ambigu'
  | 'identite-absente'
  | 'adresse-illisible'
  | 'identite-ambigue'
  | 'production-interdite'
  | 'identite-incompatible'

const refuse = (code: DbRefusalCode, reason: string): DbVerdict<never> => ({ ok: false, code, reason })

const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]'])

type EnvLike = Record<string, string | undefined>

/** Contexte d'exécution. Sur Vercel, `VERCEL_ENV` absent ou inconnu est ambigu. */
export function resolveDbContext(env: EnvLike): DbVerdict<DbContext> {
  if (!env.VERCEL) return { ok: true, value: 'local' }
  const vercelEnv = env.VERCEL_ENV
  if (vercelEnv === 'production' || vercelEnv === 'preview' || vercelEnv === 'development') {
    return { ok: true, value: vercelEnv }
  }
  return refuse('contexte-ambigu', 'environnement Vercel sans VERCEL_ENV reconnu')
}

export function parseDbUrl(variable: string, value: string): DbVerdict<DbUrlTarget> {
  let url: URL
  try {
    url = new URL(value)
  } catch {
    return refuse('adresse-illisible', `${variable} n'est pas une adresse de base lisible`)
  }
  if (url.protocol !== 'postgres:' && url.protocol !== 'postgresql:') {
    return refuse('adresse-illisible', `${variable} n'est pas une adresse PostgreSQL`)
  }
  const host = url.hostname.toLowerCase()
  if (!host) return refuse('adresse-illisible', `${variable} ne désigne aucun serveur`)
  const database = decodeURIComponent(url.pathname.replace(/^\//, ''))
  const firstLabel = host.split('.')[0] ?? ''
  const endpoint = /^(ep-[a-z0-9-]+?)(?:-pooler)?$/.exec(firstLabel)
  return {
    ok: true,
    value: {
      variable,
      host,
      port: url.port || '5432',
      database,
      endpointId: endpoint ? endpoint[1] : null,
      neon: host.endsWith('.neon.tech'),
      loopback: LOOPBACK_HOSTS.has(host),
    },
  }
}

/** Clé d'identité d'une adresse : deux adresses doivent désigner la même base. */
const identityKey = (target: DbUrlTarget): string =>
  target.endpointId ? `${target.endpointId}/${target.database}` : `${target.host}:${target.port}/${target.database}`

/**
 * Contrôle des adresses, avant toute connexion : une adresse de la production hors du contexte
 * production est refusée sans qu'aucune connexion ne soit ouverte.
 */
export function checkDbUrls(
  context: DbContext,
  urls: { DATABASE_URL?: string; DATABASE_URL_UNPOOLED?: string },
): DbVerdict<DbUrlTarget[]> {
  if (!urls.DATABASE_URL) return refuse('identite-absente', 'DATABASE_URL absente')
  const targets: DbUrlTarget[] = []
  for (const variable of ['DATABASE_URL', 'DATABASE_URL_UNPOOLED'] as const) {
    const value = urls[variable]
    if (!value) continue
    const parsed = parseDbUrl(variable, value)
    if (!parsed.ok) return parsed
    targets.push(parsed.value)
  }
  if (new Set(targets.map(identityKey)).size > 1) {
    return refuse('identite-ambigue', 'DATABASE_URL et DATABASE_URL_UNPOOLED ne désignent pas la même base')
  }
  for (const target of targets) {
    const isProduction = target.endpointId === PRODUCTION_ENDPOINT_ID
    if (context === 'production') {
      if (!isProduction) {
        return refuse('identite-incompatible', `${target.variable} ne désigne pas la base de production`)
      }
      continue
    }
    if (isProduction) {
      return refuse('production-interdite', `${target.variable} désigne la base de production (contexte ${context})`)
    }
    if (target.loopback) {
      if (context === 'preview') {
        return refuse('identite-incompatible', `${target.variable} désigne une base locale dans une preview Vercel`)
      }
      continue
    }
    if (!target.neon || !target.endpointId) {
      return refuse('identite-absente', `${target.variable} ne désigne ni une base locale ni un point d'accès Neon identifiable`)
    }
  }
  return { ok: true, value: targets }
}

/**
 * Contrôle de l'identité réelle déclarée par chaque serveur, une identité par adresse,
 * dans le même ordre que `targets`.
 */
export function checkDbServers(
  context: DbContext,
  targets: DbUrlTarget[],
  identities: DbServerIdentity[],
): DbVerdict<{ branchId: string | null; endpointId: string | null }> {
  if (identities.length !== targets.length || targets.length === 0) {
    return refuse('identite-absente', "identité du serveur non lue pour chaque adresse")
  }
  const branches = new Set<string | null>()
  for (const [index, target] of targets.entries()) {
    const identity = identities[index]
    const claimsNeon = Boolean(identity.projectId || identity.branchId || identity.endpointId)
    if (target.loopback && context !== 'production' && context !== 'preview') {
      if (claimsNeon && identity.branchId === PRODUCTION_BRANCH_ID) {
        return refuse('production-interdite', `${target.variable} : le serveur se déclare base de production`)
      }
      if (claimsNeon) {
        return refuse('identite-ambigue', `${target.variable} : base locale déclarant une identité Neon`)
      }
      branches.add(null)
      continue
    }
    if (!identity.projectId || !identity.branchId || !identity.endpointId) {
      return refuse('identite-absente', `${target.variable} : le serveur ne déclare pas d'identité Neon complète`)
    }
    if (identity.projectId !== NEON_PROJECT_ID) {
      return refuse('identite-incompatible', `${target.variable} : projet Neon inattendu (${identity.projectId})`)
    }
    if (identity.endpointId !== target.endpointId) {
      return refuse(
        'identite-ambigue',
        `${target.variable} : l'adresse (${target.endpointId}) et le serveur (${identity.endpointId}) ne désignent pas le même point d'accès`,
      )
    }
    if (context === 'production' && identity.branchId !== PRODUCTION_BRANCH_ID) {
      return refuse('identite-incompatible', `${target.variable} : branche ${identity.branchId} au lieu de la production`)
    }
    if (context !== 'production' && identity.branchId === PRODUCTION_BRANCH_ID) {
      return refuse('production-interdite', `${target.variable} : le serveur est la branche de production (contexte ${context})`)
    }
    branches.add(identity.branchId)
  }
  if (branches.size > 1) {
    return refuse('identite-ambigue', 'les adresses aboutissent à des branches différentes')
  }
  const [branchId] = [...branches]
  const endpointId = identities[0].endpointId
  return { ok: true, value: { branchId: branchId ?? null, endpointId } }
}
