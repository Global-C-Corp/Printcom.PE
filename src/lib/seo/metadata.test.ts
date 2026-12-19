import assert from 'node:assert/strict'
import { test } from 'node:test'

import { inSitemap, robotsFor } from './metadata.ts'

test('robotsFor : rien n’est indexable avant le lancement', () => {
  assert.deepEqual(robotsFor({ launched: false }), { index: false, follow: false })
  assert.deepEqual(robotsFor({ launched: false, noindex: false, empty: false, variant: false }), {
    index: false,
    follow: false,
  })
})

test('robotsFor : après le lancement, seule une page utile et non exclue est indexable', () => {
  assert.deepEqual(robotsFor({ launched: true }), { index: true, follow: true })
  for (const flag of ['noindex', 'empty', 'variant'] as const) {
    assert.deepEqual(robotsFor({ launched: true, [flag]: true }), { index: false, follow: true }, flag)
  }
})

test('inSitemap : mêmes règles que l’indexation après le lancement', () => {
  assert.equal(inSitemap({}), true)
  assert.equal(inSitemap({ noindex: true }), false)
  assert.equal(inSitemap({ empty: true }), false)
  assert.equal(inSitemap({ variant: true }), false)
})
