/**
 * Garde-fou « fail closed » des écritures automatisées (décision du propriétaire, 26/12/2026).
 *
 * Lancé avant `payload migrate`, la démo, `payload run`, le serveur de développement et toute
 * commande Payload du projet : `node src/scripts/db-guard.ts`. Sur Vercel, il précède donc chaque
 * build (`pnpm run ci`), production comme preview.
 *
 * 1. Contexte : production, preview ou développement Vercel, ou poste local. Contexte ambigu : arrêt.
 * 2. Adresses : DATABASE_URL et DATABASE_URL_UNPOOLED doivent désigner la même base ; la base de
 *    production est refusée hors production, avant toute connexion.
 * 3. Identité réelle : connexion en lecture seule à chaque adresse et lecture de l'identité que le
 *    serveur Neon déclare (`neon.project_id`, `neon.branch_id`, `neon.endpoint_id`). Identité
 *    absente, ambiguë ou incompatible avec le contexte : arrêt (code de sortie 1).
 *
 * N'initialise pas Payload (son initialisation hors production pousse le schéma) et n'écrit rien.
 * N'affiche jamais d'adresse ni de mot de passe : seulement des noms de variables et des
 * identifiants Neon, qui ne sont pas des secrets. Règles : src/lib/db-target.ts.
 */
import { createRequire } from 'node:module'
import { loadEnv } from 'payload/node'

import {
  checkDbServers,
  checkDbUrls,
  resolveDbContext,
  type DbServerIdentity,
  type DbVerdict,
} from '../lib/db-target.ts'

// Mêmes fichiers d'environnement que la CLI Payload, sans écraser les variables déjà définies.
loadEnv()

function stop(verdict: Extract<DbVerdict<unknown>, { ok: false }>): never {
  console.error(`Garde-fou base : ARRÊT [${verdict.code}] ${verdict.reason}.`)
  console.error('Aucune migration, démo ni écriture automatisée n’a été lancée.')
  process.exit(1)
}

const context = resolveDbContext(process.env)
if (!context.ok) stop(context)

const urls = checkDbUrls(context.value, {
  DATABASE_URL: process.env.DATABASE_URL,
  DATABASE_URL_UNPOOLED: process.env.DATABASE_URL_UNPOOLED,
})
if (!urls.ok) stop(urls)

// `pg` est déjà installé comme dépendance de l'adaptateur Payload : aucune dépendance ajoutée.
// Type minimal : les types de `pg` ne sont pas résolus depuis la racine du projet.
type PgClient = {
  connect(): Promise<void>
  query<R>(sql: string): Promise<{ rows: R[] }>
  end(): Promise<void>
}
type PgClientOptions = {
  connectionString: string
  connectionTimeoutMillis: number
  query_timeout: number
  application_name: string
}
const requireFromAdapter = createRequire(import.meta.resolve('@payloadcms/db-postgres'))
const { Client } = requireFromAdapter('pg') as { Client: new (options: PgClientOptions) => PgClient }

const IDENTITY_SQL = `select
  current_setting('neon.project_id', true) as project_id,
  current_setting('neon.branch_id', true) as branch_id,
  current_setting('neon.endpoint_id', true) as endpoint_id`

async function readIdentity(variable: string, connectionString: string): Promise<DbServerIdentity> {
  const client = new Client({
    connectionString,
    // Une base Neon en veille peut mettre quelques secondes à répondre.
    connectionTimeoutMillis: 20_000,
    query_timeout: 20_000,
    application_name: 'printcom-db-guard',
  })
  try {
    await client.connect()
    await client.query('begin transaction read only')
    const { rows } = await client.query<{
      project_id: string | null
      branch_id: string | null
      endpoint_id: string | null
    }>(IDENTITY_SQL)
    await client.query('commit')
    const row = rows[0]
    const clean = (value: string | null | undefined) => (value && value.trim() ? value.trim() : null)
    return {
      projectId: clean(row?.project_id),
      branchId: clean(row?.branch_id),
      endpointId: clean(row?.endpoint_id),
    }
  } catch (error) {
    const code = (error as { code?: string }).code
    return stop({
      ok: false,
      code: 'identite-absente',
      reason: `${variable} : identité du serveur illisible (connexion ou lecture impossible${code ? `, ${code}` : ''})`,
    })
  } finally {
    await client.end().catch(() => undefined)
  }
}

const identities: DbServerIdentity[] = []
for (const target of urls.value) {
  const value = process.env[target.variable]
  if (!value) stop({ ok: false, code: 'identite-absente', reason: `${target.variable} absente` })
  identities.push(await readIdentity(target.variable, value as string))
}

const verdict = checkDbServers(context.value, urls.value, identities)
if (!verdict.ok) stop(verdict)

const { branchId, endpointId } = verdict.value
console.log(
  branchId
    ? `Garde-fou base : contexte ${context.value}, branche Neon ${branchId}, point d'accès ${endpointId}, identité vérifiée.`
    : `Garde-fou base : contexte ${context.value}, base locale sans identité Neon, identité vérifiée.`,
)
