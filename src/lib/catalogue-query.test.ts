import assert from 'node:assert/strict'
import test from 'node:test'

import {
  catalogueHref,
  DEFAULT_CATALOGUE_QUERY,
  fromStateSegments,
  isCatalogueVariant,
  isDefaultCatalogueQuery,
  normalizeSearch,
  parseCatalogueSearch,
  toStateSegments,
  type CatalogueQuery,
} from './catalogue-query.ts'

const parse = (search: string) => parseCatalogueSearch(new URLSearchParams(search))
const query = (overrides: Partial<CatalogueQuery>): CatalogueQuery => ({ ...DEFAULT_CATALOGUE_QUERY, ...overrides })

test('page : absente, vide ou valide', () => {
  assert.deepEqual(parse(''), DEFAULT_CATALOGUE_QUERY)
  assert.equal(parse('page=')?.page, 1)
  assert.equal(parse('page=1')?.page, 1)
  assert.equal(parse('page=4')?.page, 4)
  assert.equal(parse('page=999')?.page, 999)
})

test('page invalide : réponse 404 (null), sans redirection', () => {
  for (const value of ['0', '-1', 'abc', '1.5', '01', '1e2', ' 2', '1000', '2abc']) {
    assert.equal(parse(`page=${encodeURIComponent(value)}`), null, value)
  }
  assert.equal(parse('page=2&page=3'), null)
  assert.equal(parse('page=2&page=2'), null)
})

test('valeurs vides et paramètres inconnus : état par défaut', () => {
  const parsed = parse('q=&famille=&utm_source=x&_rsc=abc&gclid=1')
  assert.ok(parsed)
  assert.ok(isDefaultCatalogueQuery(parsed))
})

test('filtres : slugs valides, sans doublon, triés, 20 au plus ; famille invalide ignorée', () => {
  const parsed = parse('support=pvc&support=kraft&support=pvc&support=Mauvais&finition=vernis&famille=NON%20valide')
  assert.deepEqual(parsed?.supports, ['kraft', 'pvc'])
  assert.deepEqual(parsed?.finitions, ['vernis'])
  assert.equal(parsed?.famille, '')
  const many = Array.from({ length: 30 }, (_, index) => `usage=u${String(index).padStart(2, '0')}`).join('&')
  assert.equal(parse(many)?.usages.length, 20)
})

test('recherche : espaces réduits, 80 caractères et 180 octets au plus', () => {
  assert.equal(normalizeSearch('  carte   de visite '), 'carte de visite')
  assert.equal(normalizeSearch('a'.repeat(100)).length, 80)
  const long = normalizeSearch('漢'.repeat(80))
  assert.ok(Buffer.byteLength(long, 'utf8') <= 180)
  assert.equal(long, '漢'.repeat(60))
})

test('variante et état par défaut', () => {
  assert.equal(isCatalogueVariant(query({ page: 3 })), false)
  assert.equal(isDefaultCatalogueQuery(query({ page: 3 })), false)
  assert.equal(isCatalogueVariant(query({ q: 'carte' })), true)
  assert.equal(isCatalogueVariant(query({ usages: ['evenement'] })), true)
})

test('URL publique : filtres conservés, page 1 sans paramètre', () => {
  assert.equal(catalogueHref(DEFAULT_CATALOGUE_QUERY, 1), '/catalogue')
  assert.equal(catalogueHref(DEFAULT_CATALOGUE_QUERY, 3), '/catalogue?page=3')
  assert.equal(
    catalogueHref(query({ q: 'carte visite', famille: 'packaging', supports: ['kraft', 'pvc'] }), 2),
    '/catalogue?q=carte+visite&famille=packaging&support=kraft&support=pvc&page=2',
  )
})

test('segments internes : aller-retour, caractères sûrs uniquement', () => {
  const states = [
    query({ page: 2 }),
    query({ q: 'étiquette / adhésive & co', famille: 'packaging', supports: ['kraft'], finitions: ['vernis'], usages: ['salon'], page: 3 }),
    query({ q: 'كتيب' }),
    query({ famille: 'goodies' }),
  ]
  for (const state of states) {
    const segments = toStateSegments(state)
    assert.ok(segments.every((segment) => /^[A-Za-z0-9_-]+$/.test(segment) && segment.length < 255), segments.join('/'))
    assert.deepEqual(fromStateSegments(segments), state)
  }
  assert.deepEqual(toStateSegments(DEFAULT_CATALOGUE_QUERY), [])
})

test('segments internes : seule la forme canonique est acceptée', () => {
  for (const segments of [
    [],
    ['invalide'],
    ['page', '1'],
    ['page', '01'],
    ['page', '2', 'famille', 'packaging'],
    ['support', 'pvc', 'support', 'kraft'],
    ['support', 'pvc', 'support', 'pvc'],
    ['famille', 'Packaging'],
    ['inconnu', 'x'],
    ['page', '2', 'page', '3'],
    ['q', Buffer.from('  carte ').toString('base64url')],
  ]) {
    assert.equal(fromStateSegments(segments), null, segments.join('/'))
  }
})

test('proxy et route interne : la requête lue depuis l’URL publique se retrouve à l’identique', () => {
  const parsed = parse('famille=packaging&support=pvc&support=kraft&q=bo%C3%AEte&page=2')
  assert.ok(parsed)
  assert.deepEqual(fromStateSegments(toStateSegments(parsed)), parsed)
})
