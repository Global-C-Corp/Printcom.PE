import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import {
  STRUCTURE_SECTIONS,
  structureModeActive,
  structureModeAvailable,
  structureModeHref,
} from './structure.ts'

const withEnv = (value: string | undefined, run: () => void) => {
  const previous = process.env.VERCEL_ENV
  if (value === undefined) delete process.env.VERCEL_ENV
  else process.env.VERCEL_ENV = value
  try {
    run()
  } finally {
    if (previous === undefined) delete process.env.VERCEL_ENV
    else process.env.VERCEL_ENV = previous
  }
}

test('mode de validation structurelle : jamais en production, seulement sur demande explicite', () => {
  const requested = { validation: 'structure' }
  withEnv('production', () => {
    assert.equal(structureModeAvailable(), false)
    assert.equal(structureModeActive(requested), false)
  })
  for (const env of ['preview', undefined]) {
    withEnv(env, () => {
      assert.equal(structureModeAvailable(), true)
      assert.equal(structureModeActive(requested), true)
      assert.equal(structureModeActive({}), false)
      assert.equal(structureModeActive({ validation: 'autre' }), false)
      assert.equal(structureModeActive({ validation: ['structure'] }), false)
    })
  }
  assert.equal(structureModeHref('/a-propos'), '/a-propos?validation=structure')
})

test('repères : neuf sections dans l’ordre, libellés du tableau de l’Architecture V5 à l’identique', () => {
  const doc = readFileSync(
    new URL('../../../docs/a-propos/architecture-v5.md', import.meta.url),
    'utf8',
  )
  const rows = doc
    .split('\n')
    .map((line) => line.match(/^\| (\d\d) \| (.+?) \| (.+?) \|$/))
    .filter((match): match is RegExpMatchArray => Boolean(match))
    .map(([, id, name, component]) => ({ id, name, component }))
  assert.equal(rows.length, 9)
  assert.deepEqual(
    STRUCTURE_SECTIONS.map(({ id, name, component }) => ({ id, name, component })),
    rows,
  )
  for (const entry of STRUCTURE_SECTIONS) assert.ok(entry.notes.length > 0, entry.id)
  // Sections conditionnelles : placeholders identifiés, jamais de donnée réelle annoncée.
  for (const id of ['05', '07']) {
    const notes = STRUCTURE_SECTIONS.find((entry) => entry.id === id)?.notes ?? []
    assert.ok(
      notes.some(([kind]) => kind === 'placeholder'),
      id,
    )
    assert.ok(!notes.some(([kind]) => kind === 'real'), id)
  }
})
