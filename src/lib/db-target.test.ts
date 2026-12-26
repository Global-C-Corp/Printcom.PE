import assert from 'node:assert/strict'
import test from 'node:test'

import {
  NEON_PROJECT_ID,
  PRODUCTION_BRANCH_ID,
  PRODUCTION_ENDPOINT_ID,
  checkDbServers,
  checkDbUrls,
  parseDbUrl,
  resolveDbContext,
  type DbServerIdentity,
  type DbUrlTarget,
} from './db-target.ts'

// Adresses fictives : aucun mot de passe réel, aucune connexion. Les noms d'hôte reprennent
// seulement la forme des adresses Neon (préfixe du point d'accès, suffixe -pooler).
const neon = (endpoint: string, pooled: boolean, database = 'neondb') =>
  `postgresql://role:x@${endpoint}${pooled ? '-pooler' : ''}.c-2.eu-central-1.aws.neon.tech/${database}?sslmode=require`
const PROD_POOLED = neon(PRODUCTION_ENDPOINT_ID, true)
const PROD_DIRECT = neon(PRODUCTION_ENDPOINT_ID, false)
const PREVIEW_ENDPOINT = 'ep-hidden-hill-bgyuinba'
const PREVIEW_BRANCH = 'br-super-hall-bgb06qmz'
const PREVIEW_POOLED = neon(PREVIEW_ENDPOINT, true)
const PREVIEW_DIRECT = neon(PREVIEW_ENDPOINT, false)
const LOCAL = 'postgresql://postgres:x@localhost:5432/printcom'

const identity = (branchId: string | null, endpointId: string | null, projectId: string | null = NEON_PROJECT_ID) => ({
  projectId,
  branchId,
  endpointId,
})
const PROD_IDENTITY = identity(PRODUCTION_BRANCH_ID, PRODUCTION_ENDPOINT_ID)
const PREVIEW_IDENTITY = identity(PREVIEW_BRANCH, PREVIEW_ENDPOINT)
const NO_IDENTITY: DbServerIdentity = { projectId: null, branchId: null, endpointId: null }

const targets = (context: Parameters<typeof checkDbUrls>[0], a: string, b?: string): DbUrlTarget[] => {
  const result = checkDbUrls(context, { DATABASE_URL: a, DATABASE_URL_UNPOOLED: b })
  assert.equal(result.ok, true, result.ok ? '' : result.reason)
  return result.ok ? result.value : []
}
const code = (result: { ok: boolean; code?: string }) => (result.ok ? 'ok' : result.code)

test('contexte : local hors Vercel, VERCEL_ENV reconnu, sinon arrêt', () => {
  assert.deepEqual(resolveDbContext({}), { ok: true, value: 'local' })
  assert.deepEqual(resolveDbContext({ VERCEL: '1', VERCEL_ENV: 'production' }), { ok: true, value: 'production' })
  assert.deepEqual(resolveDbContext({ VERCEL: '1', VERCEL_ENV: 'preview' }), { ok: true, value: 'preview' })
  assert.deepEqual(resolveDbContext({ VERCEL: '1', VERCEL_ENV: 'development' }), { ok: true, value: 'development' })
  assert.equal(code(resolveDbContext({ VERCEL: '1' })), 'contexte-ambigu')
  assert.equal(code(resolveDbContext({ VERCEL: '1', VERCEL_ENV: 'staging' })), 'contexte-ambigu')
})

test('adresse : point d’accès Neon lu sans le suffixe -pooler, base locale reconnue', () => {
  const pooled = parseDbUrl('DATABASE_URL', PROD_POOLED)
  const direct = parseDbUrl('DATABASE_URL_UNPOOLED', PROD_DIRECT)
  assert.ok(pooled.ok && direct.ok)
  assert.equal(pooled.value.endpointId, PRODUCTION_ENDPOINT_ID)
  assert.equal(direct.value.endpointId, PRODUCTION_ENDPOINT_ID)
  assert.equal(pooled.value.neon, true)
  const local = parseDbUrl('DATABASE_URL', LOCAL)
  assert.ok(local.ok)
  assert.equal(local.value.loopback, true)
  assert.equal(local.value.endpointId, null)
  assert.equal(code(parseDbUrl('DATABASE_URL', 'pas une adresse')), 'adresse-illisible')
  assert.equal(code(parseDbUrl('DATABASE_URL', 'https://example.com/db')), 'adresse-illisible')
})

test('preview : la base de production est refusée avant toute connexion (repli sur les accès de production)', () => {
  assert.equal(code(checkDbUrls('preview', { DATABASE_URL: PROD_POOLED, DATABASE_URL_UNPOOLED: PROD_DIRECT })), 'production-interdite')
  assert.equal(code(checkDbUrls('preview', { DATABASE_URL: PROD_POOLED })), 'production-interdite')
  assert.equal(code(checkDbUrls('development', { DATABASE_URL: PROD_POOLED })), 'production-interdite')
  assert.equal(code(checkDbUrls('local', { DATABASE_URL: LOCAL, DATABASE_URL_UNPOOLED: PROD_DIRECT })), 'identite-ambigue')
  assert.equal(code(checkDbUrls('local', { DATABASE_URL: PROD_POOLED, DATABASE_URL_UNPOOLED: PROD_DIRECT })), 'production-interdite')
})

test('adresses : absente, divergente ou non identifiable, arrêt', () => {
  assert.equal(code(checkDbUrls('preview', {})), 'identite-absente')
  assert.equal(code(checkDbUrls('preview', { DATABASE_URL_UNPOOLED: PREVIEW_DIRECT })), 'identite-absente')
  assert.equal(code(checkDbUrls('preview', { DATABASE_URL: PREVIEW_POOLED, DATABASE_URL_UNPOOLED: neon('ep-autre-point-123', false) })), 'identite-ambigue')
  assert.equal(code(checkDbUrls('preview', { DATABASE_URL: PREVIEW_POOLED, DATABASE_URL_UNPOOLED: neon(PREVIEW_ENDPOINT, false, 'autre') })), 'identite-ambigue')
  assert.equal(code(checkDbUrls('preview', { DATABASE_URL: 'postgresql://u:x@db.example.com/printcom' })), 'identite-absente')
  assert.equal(code(checkDbUrls('preview', { DATABASE_URL: LOCAL })), 'identite-incompatible')
})

test('production : seule la base de production est acceptée', () => {
  assert.equal(code(checkDbUrls('production', { DATABASE_URL: PROD_POOLED, DATABASE_URL_UNPOOLED: PROD_DIRECT })), 'ok')
  assert.equal(code(checkDbUrls('production', { DATABASE_URL: PREVIEW_POOLED, DATABASE_URL_UNPOOLED: PREVIEW_DIRECT })), 'identite-incompatible')
  assert.equal(code(checkDbUrls('production', { DATABASE_URL: LOCAL })), 'identite-incompatible')
})

test('identité réelle : preview sur sa branche acceptée', () => {
  const t = targets('preview', PREVIEW_POOLED, PREVIEW_DIRECT)
  const result = checkDbServers('preview', t, [PREVIEW_IDENTITY, PREVIEW_IDENTITY])
  assert.deepEqual(result, { ok: true, value: { branchId: PREVIEW_BRANCH, endpointId: PREVIEW_ENDPOINT } })
})

test('identité réelle : serveur de production derrière une adresse de preview, arrêt', () => {
  const t = targets('preview', PREVIEW_POOLED, PREVIEW_DIRECT)
  // Adresse de preview mais serveur déclarant la branche de production : point d'accès différent.
  assert.equal(code(checkDbServers('preview', t, [PROD_IDENTITY, PROD_IDENTITY])), 'identite-ambigue')
  // Même point d'accès déclaré mais branche de production : interdit.
  const prodBranchSameEndpoint = identity(PRODUCTION_BRANCH_ID, PREVIEW_ENDPOINT)
  assert.equal(code(checkDbServers('preview', t, [prodBranchSameEndpoint, prodBranchSameEndpoint])), 'production-interdite')
})

test('identité réelle : absente, incomplète, autre projet ou branches divergentes, arrêt', () => {
  const t = targets('preview', PREVIEW_POOLED, PREVIEW_DIRECT)
  assert.equal(code(checkDbServers('preview', t, [NO_IDENTITY, NO_IDENTITY])), 'identite-absente')
  assert.equal(code(checkDbServers('preview', t, [identity(null, PREVIEW_ENDPOINT), PREVIEW_IDENTITY])), 'identite-absente')
  assert.equal(code(checkDbServers('preview', t, [PREVIEW_IDENTITY])), 'identite-absente')
  assert.equal(code(checkDbServers('preview', t, [])), 'identite-absente')
  const otherProject = identity(PREVIEW_BRANCH, PREVIEW_ENDPOINT, 'autre-projet-123')
  assert.equal(code(checkDbServers('preview', t, [otherProject, otherProject])), 'identite-incompatible')
  assert.equal(code(checkDbServers('preview', t, [PREVIEW_IDENTITY, identity('br-autre-branche', PREVIEW_ENDPOINT)])), 'identite-ambigue')
})

test('identité réelle : production acceptée seulement sur la branche de production', () => {
  const t = targets('production', PROD_POOLED, PROD_DIRECT)
  assert.equal(code(checkDbServers('production', t, [PROD_IDENTITY, PROD_IDENTITY])), 'ok')
  const otherBranch = identity('br-autre-branche', PRODUCTION_ENDPOINT_ID)
  assert.equal(code(checkDbServers('production', t, [otherBranch, otherBranch])), 'identite-incompatible')
  assert.equal(code(checkDbServers('production', t, [NO_IDENTITY, NO_IDENTITY])), 'identite-absente')
})

test('base locale : acceptée sans identité Neon, refusée si elle en déclare une', () => {
  const t = targets('local', LOCAL)
  assert.deepEqual(checkDbServers('local', t, [NO_IDENTITY]), { ok: true, value: { branchId: null, endpointId: null } })
  assert.equal(code(checkDbServers('local', t, [PROD_IDENTITY])), 'production-interdite')
  assert.equal(code(checkDbServers('local', t, [PREVIEW_IDENTITY])), 'identite-ambigue')
})

test('poste local sur une branche Neon hors production : accepté après lecture de son identité', () => {
  const t = targets('local', PREVIEW_POOLED, PREVIEW_DIRECT)
  assert.equal(code(checkDbServers('local', t, [PREVIEW_IDENTITY, PREVIEW_IDENTITY])), 'ok')
  assert.equal(code(checkDbServers('local', t, [NO_IDENTITY, NO_IDENTITY])), 'identite-absente')
})
