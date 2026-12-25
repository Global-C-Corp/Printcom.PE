import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  CHANNEL_OPTIONS,
  channelFor,
  DECLARED_SOURCE_OPTIONS,
  desiredDateBounds,
  desiredDateProblem,
  FILE_STATUS_OPTIONS,
  isCalendarDay,
  LOSS_REASON_OPTIONS,
  LOSS_REASON_REQUIRED,
  lossReasonProblem,
  readOption,
  storedDay,
  TIMING_OPTIONS,
} from './qualification.ts'

const labels = (options: readonly { label: string }[]) => options.map((option) => option.label)

test('qualification : listes fermées identiques aux arbitrages du 25/12/2026, dans l’ordre', () => {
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
  assert.deepEqual(labels(LOSS_REASON_OPTIONS), [
    'Prix',
    'Délai',
    'Faisabilité technique',
    'Concurrent retenu',
    'Conditions commerciales',
    'Projet abandonné',
    'Absence de réponse',
    'Autre',
    'Inconnue',
  ])
  assert.deepEqual(labels(DECLARED_SOURCE_OPTIONS), [
    'Google',
    'LinkedIn',
    'Prospection directe',
    'Recommandation',
    'Client existant',
    'Autre',
    'Inconnue',
  ])
  assert.deepEqual(labels(CHANNEL_OPTIONS), ['Formulaire du site', 'E-mail'])
  // Valeurs stockées stables, uniques dans chaque liste.
  for (const options of [
    FILE_STATUS_OPTIONS,
    TIMING_OPTIONS,
    LOSS_REASON_OPTIONS,
    DECLARED_SOURCE_OPTIONS,
    CHANNEL_OPTIONS,
  ]) {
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

test('qualification : canal attribué à la création, immuable ensuite', () => {
  assert.equal(channelFor({ operation: 'create', staff: false }), 'site')
  assert.equal(channelFor({ operation: 'create', staff: true }), 'email')
  assert.equal(channelFor({ operation: 'update', staff: true, previous: 'site' }), 'site')
  assert.equal(channelFor({ operation: 'update', staff: true, previous: 'email' }), 'email')
  // Demande antérieure, origine non établie : reste non renseignée.
  assert.equal(channelFor({ operation: 'update', staff: true, previous: null }), null)
  assert.equal(channelFor({ operation: 'update', staff: true, previous: undefined }), null)
  assert.equal(channelFor({ operation: 'update', staff: true, previous: 'telephone' }), null)
})

test('qualification : cause obligatoire au statut Perdu, conservée hors de ce statut', () => {
  assert.equal(lossReasonProblem('perdu', null), LOSS_REASON_REQUIRED)
  assert.equal(lossReasonProblem('perdu', ''), LOSS_REASON_REQUIRED)
  assert.equal(lossReasonProblem('perdu', 'prix'), null)
  // Hors « Perdu » : aucune exigence, et la dernière cause renseignée n'est pas refusée.
  for (const status of ['nouveau', 'negociation', 'differe', 'gagne']) {
    assert.equal(lossReasonProblem(status, null), null)
    assert.equal(lossReasonProblem(status, 'prix'), null)
  }
})
