import assert from 'node:assert/strict'
import test from 'node:test'

import { buildSearchText, normalizeQuery } from './search.ts'

test('buildSearchText : nom et synonymes sans accents ni casse', () => {
  assert.equal(
    buildSearchText('Produit sur étude', [{ value: 'Création spéciale' }, { value: '' }, null]),
    'produit sur etude creation speciale',
  )
  assert.equal(buildSearchText('Œuvre d’art', undefined), 'oeuvre d art')
  assert.equal(buildSearchText(undefined, []), '')
})

test('normalizeQuery : même forme que le texte cherchable', () => {
  assert.equal(normalizeQuery('ÉTUDE'), 'etude')
  assert.equal(normalizeQuery('  cartes   de visite! '), 'cartes de visite')
  assert.equal(normalizeQuery('!!!'), '')
  assert.equal(normalizeQuery('a b c d e f g h i j').split(' ').length, 8)
})

test('une requête normalisée est contenue dans le texte cherchable correspondant', () => {
  const text = buildSearchText('Élément de démonstration', [{ value: 'Échantillon' }])
  for (const word of normalizeQuery('element ECHANTILLON').split(' ')) assert.ok(text.includes(word))
})
