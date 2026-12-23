import assert from 'node:assert/strict'
import test from 'node:test'

import {
  normalizeItems,
  parseRfq,
  RFQ_MAX_ITEMS,
  serializeRfq,
  withItem,
  withoutItem,
  withoutItems,
  withQuantity,
  type RfqItem,
} from './rfq.ts'

const a: RfqItem = { slug: 'cartes-de-visite', title: 'Cartes de visite', quantity: '' }

test('withItem : ajout en fin de liste, sans doublon ni slug invalide', () => {
  const one = withItem([], { slug: a.slug, title: a.title })
  assert.deepEqual(one, [a])
  assert.equal(withItem(one, { slug: a.slug, title: 'Autre nom' }), one)
  assert.deepEqual(withItem(one, { slug: 'Mauvais slug', title: 'X' }), one)
  assert.deepEqual(withItem(one, { slug: 'flyers', title: 'Flyers' }).map((item) => item.slug), ['cartes-de-visite', 'flyers'])
})

test(`withItem : ${RFQ_MAX_ITEMS} produits au plus`, () => {
  const full = Array.from({ length: RFQ_MAX_ITEMS }, (_, i) => ({ slug: `produit-${i}`, title: `P${i}`, quantity: '' }))
  assert.equal(withItem(full, { slug: 'un-de-plus', title: 'X' }), full)
})

test('withoutItem, withoutItems, withQuantity', () => {
  const list = [a, { slug: 'flyers', title: 'Flyers', quantity: '' }]
  assert.deepEqual(withoutItem(list, 'flyers'), [a])
  assert.deepEqual(withoutItems(list, ['flyers', 'cartes-de-visite']), [])
  const edited = withQuantity(list, 'flyers', `500 ex ${'x'.repeat(60)}`)
  assert.equal(edited[1].quantity.length, 40)
  assert.equal(edited[1].quantity.slice(0, 7), '500 ex ')
})

test('parseRfq : contenu illisible, autre version ou lignes invalides ignorés', () => {
  assert.deepEqual(parseRfq(null), [])
  assert.deepEqual(parseRfq('pas du json'), [])
  assert.deepEqual(parseRfq('{"v":2,"items":[{"slug":"flyers"}]}'), [])
  const raw = JSON.stringify({
    v: 1,
    items: [
      { slug: 'flyers', title: '  Flyers  ', quantity: ' 1 000 ' },
      { slug: 'flyers', title: 'Doublon' },
      { slug: '<script>', title: 'X' },
      null,
      { slug: 'affiches' },
    ],
  })
  assert.deepEqual(parseRfq(raw), [
    { slug: 'flyers', title: 'Flyers', quantity: '1 000' },
    { slug: 'affiches', title: 'affiches', quantity: '' },
  ])
})

test('serializeRfq puis parseRfq : aller-retour sans perte', () => {
  const list = [a, { slug: 'flyers', title: 'Flyers', quantity: '250' }]
  assert.deepEqual(parseRfq(serializeRfq(list)), list)
})

test('normalizeItems : tronque au maximum de lignes', () => {
  const many = Array.from({ length: RFQ_MAX_ITEMS + 5 }, (_, i) => ({ slug: `p-${i}`, title: 'P' }))
  assert.equal(normalizeItems(many).length, RFQ_MAX_ITEMS)
})
