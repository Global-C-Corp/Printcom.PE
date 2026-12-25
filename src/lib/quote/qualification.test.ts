import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  desiredDateBounds,
  desiredDateProblem,
  FILE_STATUS_OPTIONS,
  isCalendarDay,
  readOption,
  storedDay,
  TIMING_OPTIONS,
} from './qualification.ts'

const labels = (options: readonly { label: string }[]) => options.map((option) => option.label)

test('qualification : listes fermées du formulaire identiques aux arbitrages du 25/12/2026, dans l’ordre', () => {
  assert.deepEqual(labels(FILE_STATUS_OPTIONS), [
    'Fichiers prêts',
    'En préparation',
    'Besoin d’accompagnement',
    'Indéterminé',
  ])
  assert.deepEqual(labels(TIMING_OPTIONS), [
    'Pas de date définie',
    'Dès que possible',
    'J’ai une date précise',
  ])
  // Valeurs stockées stables, uniques dans chaque liste.
  for (const options of [FILE_STATUS_OPTIONS, TIMING_OPTIONS]) {
    const values = options.map((option) => option.value)
    assert.equal(new Set(values).size, values.length)
    for (const value of values) assert.match(value, /^[a-z]+(?:-[a-z]+)*$/)
  }
})

test('qualification : lecture d’une liste fermée', () => {
  assert.equal(readOption(TIMING_OPTIONS, 'date-precise'), 'date-precise')
  for (const empty of [undefined, null, '']) assert.equal(readOption(TIMING_OPTIONS, empty), null)
  for (const invalid of ['urgent', 'Date-precise', 3, {}])
    assert.equal(readOption(TIMING_OPTIONS, invalid), undefined)
})

test('qualification : date souhaitée, calendrier, bornes et stockage', () => {
  assert.equal(isCalendarDay('2028-02-29'), true)
  for (const day of ['2027-02-29', '2027-02-30', '2027-13-01', '2027-1-01', ''])
    assert.equal(isCalendarDay(day), false, day)
  const now = new Date('2026-12-25T10:00:00Z')
  assert.deepEqual(desiredDateBounds(now), { min: '2026-12-25', max: '2029-12-25' })
  assert.equal(desiredDateProblem('2026-12-25', now), null)
  assert.equal(desiredDateProblem('2026-12-24', now), 'past')
  assert.equal(desiredDateProblem('2029-12-26', now), 'far')
  assert.equal(desiredDateProblem('demain', now), 'format')
  assert.equal(storedDay('2027-03-15'), '2027-03-15T12:00:00.000Z')
})
