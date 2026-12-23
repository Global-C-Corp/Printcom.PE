import assert from 'node:assert/strict'
import { test } from 'node:test'

import { validateQuote } from './validate.ts'

const valid = {
  submissionId: '3f2b8c1e-4d5a-4b6c-8d7e-9f0a1b2c3d4e',
  name: '  Test   Démo ',
  company: 'Entreprise démo',
  email: 'Demo@Example.com',
  phone: '+212 5 22 00 00 00',
  message: 'Ligne 1\r\nLigne 2',
  items: [
    { slug: 'cartes-de-visite', quantity: '  500  ex. ' },
    { slug: 'flyers' },
    { slug: 'cartes-de-visite', quantity: 'doublon' },
  ],
  context: [3, 3, 5],
  source: '/produits/cartes-de-visite',
  website: '',
}

test('validateQuote : normalise une demande valide', () => {
  const result = validateQuote(valid)
  assert.equal(result.ok, true)
  if (!result.ok) return
  assert.equal(result.value.name, 'Test Démo')
  assert.equal(result.value.email, 'demo@example.com')
  assert.equal(result.value.message, 'Ligne 1\nLigne 2')
  assert.deepEqual(result.value.context, [3, 5])
  assert.deepEqual(result.value.items, [
    { slug: 'cartes-de-visite', quantity: '500 ex.' },
    { slug: 'flyers', quantity: null },
  ])
})

test('validateQuote : produit unique, quantité facultative', () => {
  const result = validateQuote({ ...valid, items: [{ slug: 'flyers', quantity: '' }], message: '' })
  assert.equal(result.ok, true)
  if (result.ok) {
    assert.deepEqual(result.value.items, [{ slug: 'flyers', quantity: null }])
    assert.equal(result.value.message, null)
  }
})

test('validateQuote : demande générale sans produit ni téléphone, besoin obligatoire', () => {
  const general = validateQuote({
    ...valid,
    items: [],
    phone: '',
    message: 'Plusieurs supports pour un salon.',
  })
  assert.equal(general.ok, true)
  if (general.ok) {
    assert.equal(general.value.phone, null)
    assert.deepEqual(general.value.items, [])
  }
  for (const message of ['', 'court', '          ']) {
    const empty = validateQuote({ ...valid, items: [], message })
    assert.equal(empty.ok, false)
    if (!empty.ok) assert.ok(empty.errors.message)
  }
})

test('validateQuote : ancien champ productSlug accepté comme ligne unique', () => {
  const { items: _items, ...legacy } = valid
  const result = validateQuote({ ...legacy, productSlug: 'flyers', selection: { format: 'a4' } })
  assert.equal(result.ok, true)
  if (result.ok) assert.deepEqual(result.value.items, [{ slug: 'flyers', quantity: null }])
})

test('validateQuote : champs obligatoires et formats', () => {
  const result = validateQuote({ ...valid, name: 'a', company: '', email: 'x@', phone: 'abc' })
  assert.equal(result.ok, false)
  if (result.ok) return
  assert.deepEqual(Object.keys(result.errors).sort(), ['company', 'email', 'name', 'phone'])
})

test('validateQuote : rejette les entrées malformées ou excessives', () => {
  for (const body of [
    null,
    [],
    'texte',
    { ...valid, submissionId: '123' },
    { ...valid, items: [{ slug: '../admin' }] },
    { ...valid, items: ['flyers'] },
    { ...valid, items: { slug: 'flyers' } },
    { ...valid, items: [{ slug: 'flyers', quantity: 500 }] },
    { ...valid, items: [{ slug: 'flyers', quantity: 'x'.repeat(41) }] },
    { ...valid, items: Array.from({ length: 31 }, (_, i) => ({ slug: `produit-${i}` })) },
    { ...valid, context: ['1'] },
    { ...valid, context: Array.from({ length: 11 }, (_, i) => i + 1) },
    { ...valid, source: 'https://ailleurs.example' },
    { ...valid, message: 'x'.repeat(4001) },
  ]) {
    assert.equal(validateQuote(body).ok, false, JSON.stringify(body)?.slice(0, 60))
  }
})

test('validateQuote : champ piège rempli = robot', () => {
  const result = validateQuote({ ...valid, website: 'http://spam.example' })
  assert.equal(result.ok, false)
  if (!result.ok) assert.equal(result.spam, true)
})

test('validateQuote : page d’origine, ancre d’offre de collection acceptée, URL externe refusée', () => {
  const offer = validateQuote({
    ...valid,
    source: '/collections/demo-collection#offre-pack-entreprise',
  })
  assert.equal(offer.ok, true)
  if (offer.ok)
    assert.equal(offer.value.source, '/collections/demo-collection#offre-pack-entreprise')
  for (const source of [
    'https://ailleurs.example/x',
    '/collections/x?offre=y',
    '/collections/x#Offre A',
    '/a#',
  ]) {
    assert.equal(validateQuote({ ...valid, source }).ok, false, source)
  }
})

test('validateQuote : origine du lead conservée si valide, ignorée sinon, jamais bloquante', () => {
  const ok = validateQuote({
    ...valid,
    entryPage: '/catalogue/demo-famille',
    referrerHost: 'WWW.Example.com',
  })
  assert.equal(ok.ok, true)
  if (ok.ok) {
    assert.equal(ok.value.entryPage, '/catalogue/demo-famille')
    assert.equal(ok.value.referrerHost, 'www.example.com')
  }
  for (const origin of [
    { entryPage: 'https://ailleurs.example/x', referrerHost: 'https://example.com/page' },
    { entryPage: '/a?email=x@y.z', referrerHost: 'localhost' },
    { entryPage: 42, referrerHost: 'a'.repeat(300) + '.com' },
  ]) {
    const result = validateQuote({ ...valid, ...origin })
    assert.equal(result.ok, true)
    if (result.ok) {
      assert.equal(result.value.entryPage, null)
      assert.equal(result.value.referrerHost, null)
    }
  }
})
