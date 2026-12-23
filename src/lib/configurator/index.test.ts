import assert from 'node:assert/strict'
import { test } from 'node:test'

import { choiceId, stepKey, toImage } from './index.ts'

test('toImage : média peuplé seulement, fichier local servi en chemin relatif', () => {
  assert.equal(toImage(12), null)
  assert.equal(toImage({ url: null, width: 1, height: 1 }), null)
  const local = toImage({ url: 'http://localhost:3000/api/media/file/a.png', alt: 'A', width: 4, height: 3 })
  assert.equal(local?.url, '/api/media/file/a.png')
  const blob = 'https://x.public.blob.vercel-storage.com/a.png'
  assert.equal(toImage({ url: blob, alt: '', width: 4, height: 3 })?.url, blob)
})

test('choiceId et stepKey : repères de validation de l’admin', () => {
  assert.equal(choiceId('format', 'a4'), 'format:a4')
  assert.equal(stepKey('format', 'ignore'), 'format')
  assert.equal(stepKey('option', 'coins-arrondis'), 'option-coins-arrondis')
})
