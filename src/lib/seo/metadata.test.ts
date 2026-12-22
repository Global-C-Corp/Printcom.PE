import assert from 'node:assert/strict'
import { test } from 'node:test'

import { familyEmpty, inSitemap, robotsFor } from './metadata.ts'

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

test('familyEmpty : mêmes règles pour les neuf familles, Goodies comprise (MOD-002.A.R1)', () => {
  assert.equal(familyEmpty({ hasProducts: false, editorial: true }), true)
  assert.equal(familyEmpty({ hasProducts: true, editorial: false }), true)
  assert.equal(familyEmpty({ hasProducts: false, editorial: false }), true)
  assert.equal(familyEmpty({ hasProducts: true, editorial: true }), false)
  // Après le lancement : au sitemap seulement avec produits publiés et contenu éditorial validé.
  assert.equal(inSitemap({ empty: familyEmpty({ hasProducts: true, editorial: true }) }), true)
  assert.equal(inSitemap({ empty: familyEmpty({ hasProducts: false, editorial: true }) }), false)
})
