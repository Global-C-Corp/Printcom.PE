import assert from 'node:assert/strict'
import test from 'node:test'

import { inUse, linkedIds } from './facets.ts'

test('linkedIds : identifiants reliés, relation peuplée ou non, valeurs vides ignorées', () => {
  const products = [
    { materials: [1, 2], tags: [] },
    { materials: [{ id: 2 }, { id: '7' }, null], tags: undefined },
    { materials: 'invalide' },
    {},
  ]
  assert.deepEqual([...linkedIds(products, 'materials')].sort(), ['1', '2', '7'])
  assert.equal(linkedIds(products, 'tags').size, 0)
  assert.equal(linkedIds([], 'materials').size, 0)
})

test('inUse : seuls les termes reliés à un produit, ordre conservé', () => {
  const terms = [
    { id: 3, slug: 'carton-kraft' },
    { id: 1, slug: 'bristol' },
    { id: 7, slug: 'vinyle' },
    { id: 2, slug: 'papier-offset' },
  ]
  const ids = linkedIds([{ materials: [2, 1] }, { materials: [{ id: 7 }] }], 'materials')
  assert.deepEqual(
    inUse(terms, ids).map((term) => term.slug),
    ['bristol', 'vinyle', 'papier-offset'],
  )
  assert.deepEqual(inUse(terms, new Set()), [])
})
