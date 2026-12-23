import assert from 'node:assert/strict'
import test from 'node:test'

import { checkTechnicalDetails } from './technical-details.ts'
import { bentoSpans, isConditional, technicalCards, termPrecision } from './technical.ts'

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
      ['Support', 'Supports rigides et objets', 'b'],
      ['Finition', 'Vernis', 'v'],
      ['Technologie', 'Technologies', 't'],
    ],
  )
})

test('termPrecision : variantes puis conditions mot pour mot, jamais retirées', () => {
  assert.equal(termPrecision([]), '')
  assert.equal(termPrecision([{ variant: null, conditions: ['selon_etude'] }]), ' (selon étude)')
  assert.equal(
    termPrecision([
      { variant: 'coton', conditions: ['selon_modele'] },
      { variant: 'polyester', conditions: ['selon_modele'] },
    ]),
    ' — coton, polyester (selon modèle)',
  )
  assert.equal(
    termPrecision([
      { variant: 'monomère', conditions: [] },
      { variant: 'polymère', conditions: [] },
    ]),
    ' — monomère, polymère',
  )
  assert.equal(
    termPrecision([
      { variant: null, conditions: ['adapte'] },
      { variant: 'aluminium', conditions: ['selon_structure'] },
    ]),
    ' (adapté) — aluminium (selon structure)',
  )
  assert.equal(
    termPrecision([
      { variant: null, conditions: ['adapte_contact_alimentaire', 'reserve_documentaire'] },
    ]),
    ' (adapté au contact alimentaire, sous réserve documentaire)',
  )
})

test('isConditional : une variante seule ne conditionne pas, une condition oui', () => {
  assert.equal(
    isConditional({ slug: 'v', title: 'Vinyle', details: [{ variant: 'coulé', conditions: [] }] }),
    false,
  )
  assert.equal(
    isConditional({ slug: 'b', title: 'Bois', details: [{ conditions: ['selon_etude'] }] }),
    true,
  )
  assert.equal(isConditional({ slug: 'o', title: 'Offset' }), false)
})

test('checkTechnicalDetails : terme relié, variante déclarée, liste fermée, sans doublon', () => {
  const linked = {
    materials: new Set(['1', '2']),
    finishes: new Set(['5']),
    technologies: new Set<string>(),
  }
  const variants = (relation: string, id: string) =>
    relation === 'materials' && id === '1' ? ['Coton', 'polyester'] : []
  assert.deepEqual(
    checkTechnicalDetails(
      [
        { relationTo: 'materials', id: 1, variant: 'coton', conditions: ['selon_modele'] },
        { relationTo: 'materials', id: 2, conditions: ['selon_etude'] },
      ],
      linked,
      variants,
    ),
    [],
  )
  const errors = checkTechnicalDetails(
    [
      { relationTo: 'technologies', id: 9, conditions: ['selon_modele'] },
      { relationTo: 'materials', id: 1, variant: 'lin', conditions: [] },
      { relationTo: 'materials', id: 2, conditions: [] },
      { relationTo: 'materials', id: 2, conditions: ['inventee'] },
      { relationTo: 'materials', id: 1, variant: 'Coton', conditions: [] },
      { relationTo: 'materials', id: 1, variant: 'coton', conditions: ['selon_modele'] },
    ],
    linked,
    variants,
  )
  assert.deepEqual(
    errors.map((error) => [error.index, error.field]),
    [
      [0, 'term'],
      [1, 'variant'],
      [2, 'variant'],
      [3, 'term'],
      [3, 'variant'],
      [5, 'variant'],
    ],
  )
})
