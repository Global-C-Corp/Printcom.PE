import assert from 'node:assert/strict'
import test from 'node:test'

import { bentoSpans, technicalCards } from './technical.ts'

test('bentoSpans : lignes pleines sur 3 colonnes (desktop) et 2 colonnes (tablette)', () => {
  for (let count = 0; count <= 9; count++) {
    const spans = bentoSpans(count)
    assert.equal(spans.length, count)
    const lg = spans.reduce((sum, span) => sum + span.lg, 0)
    const md = spans.reduce((sum, span) => sum + span.md, 0)
    assert.equal(lg % 3, 0, `desktop, ${count} cartes`)
    assert.equal(md % 2, 0, `tablette, ${count} cartes`)
  }
  assert.deepEqual(
    bentoSpans(5).map((span) => span.lg),
    [2, 1, 1, 2, 3],
  )
  assert.deepEqual(bentoSpans(1), [{ lg: 3, md: 2 }])
})

test('technicalCards : groupes validés seulement, ordre de la taxonomie, aucune carte vide', () => {
  assert.deepEqual(technicalCards({ materials: [], finishes: [], technologies: [] }), [])
  const cards = technicalCards({
    materials: [
      { slug: 'b', title: 'B', group: 'supports_rigides' },
      { slug: 'a', title: 'A', group: 'papier' },
      { slug: 'c', title: 'C', group: 'papier' },
    ],
    finishes: [{ slug: 'v', title: 'V', group: 'vernis' }],
    technologies: [{ slug: 't', title: 'T' }],
  })
  assert.deepEqual(
    cards.map((card) => [card.kind, card.title, card.items.map((item) => item.slug).join(',')]),
    [
      ['Support', 'Papier', 'a,c'],
      ['Support', 'Supports rigides', 'b'],
      ['Finition', 'Vernis', 'v'],
      ['Technologie', 'Technologies', 't'],
    ],
  )
})
