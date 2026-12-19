import assert from 'node:assert/strict'
import { test } from 'node:test'

import { blockersOf, choose, fromProduct, summarize, toImage, validateSelection } from './index.ts'

const media = (name: string) => ({ url: `/m/${name}.png`, alt: name, width: 800, height: 600 })

// Fiche publiée telle que lue par l'API locale : un terme en brouillon arrive non peuplé (id seul).
const product = {
  materials: [
    { slug: 'support-a', title: 'Support A', image: media('sa') },
    7, // brouillon : ignoré
  ],
  finishes: [
    { slug: 'finition-a', title: 'Finition A', image: null },
    { slug: 'finition-b', title: 'Finition B', image: media('fb') },
  ],
  configurationSteps: [
    {
      dimension: 'format',
      label: '',
      image: media('format'),
      options: [
        { key: 'format-1', label: 'Format 1', image: media('f1') },
        { key: 'format-2', label: 'Format 2', image: 12 },
      ],
    },
    { dimension: 'support', label: null, image: null, options: [] },
    { dimension: 'finition', label: 'Finition', image: null, options: null },
    { dimension: 'option', label: 'Coins arrondis', options: [{ key: 'oui', label: 'Oui' }] },
    { dimension: 'quantite', label: 'Quantité', options: [] }, // sans choix : omise
    { dimension: 'inconnue', label: 'X', options: [{ key: 'a', label: 'A' }] }, // ignorée
  ],
  configurationExclusions: [
    { first: 'finition:finition-b', second: 'support:support-a' },
    { first: 'format:format-2', second: 'support:support-inexistant' }, // ignorée
  ],
}

const config = fromProduct(product)

test('fromProduct : étapes valides, relations publiées seulement, images référencées', () => {
  assert.deepEqual(
    config.steps.map((s) => s.key),
    ['format', 'support', 'finition', 'option-coins-arrondis'],
  )
  assert.equal(config.steps[0].label, 'Format')
  assert.deepEqual(config.steps[0].image, media('format'))
  assert.equal(config.steps[0].options[1].image, null)
  assert.deepEqual(config.steps[1].options, [
    { key: 'support-a', label: 'Support A', image: media('sa') },
  ])
  assert.deepEqual(config.exclusions, [['finition:finition-b', 'support:support-a']])
})

test('fromProduct : fiche sans configurateur → aucune étape (demande d’étude)', () => {
  assert.deepEqual(fromProduct({}), { steps: [], exclusions: [] })
})

test('choose : un choix incompatible retire l’autre avec une explication', () => {
  const first = choose(config, {}, 'support', 'support-a')
  assert.deepEqual(first.selection, { support: 'support-a' })
  assert.deepEqual(blockersOf(config, first.selection, 'finition', 'finition-b'), [
    'Support : Support A',
  ])

  const second = choose(config, first.selection, 'finition', 'finition-b')
  assert.deepEqual(second.selection, { finition: 'finition-b' })
  assert.equal(second.resets.length, 1)
  assert.equal(second.resets[0].step, 'support')
  assert.match(second.resets[0].message, /Support A.*incompatible.*Finition B/)

  assert.deepEqual(choose(config, second.selection, 'finition', null).selection, {})
})

test('validateSelection : rejette étape, option ou combinaison invalides', () => {
  assert.deepEqual(validateSelection(config, { format: 'format-1', support: 'support-a' }), {
    ok: true,
  })
  assert.equal(validateSelection(config, {}).ok, true)
  assert.equal(validateSelection(config, { inconnue: 'a' }).ok, false)
  assert.equal(validateSelection(config, { format: 'format-9' }).ok, false)
  const conflict = validateSelection(config, { support: 'support-a', finition: 'finition-b' })
  assert.equal(conflict.ok, false)
})

test('summarize : libellés serveur, étape non choisie = à préciser (null)', () => {
  assert.deepEqual(summarize(config, { format: 'format-2' }).slice(0, 2), [
    { step: 'format', stepLabel: 'Format', option: 'format-2', optionLabel: 'Format 2' },
    { step: 'support', stepLabel: 'Support', option: null, optionLabel: null },
  ])
})

test('toImage : média peuplé seulement, fichier local servi en chemin relatif', () => {
  assert.equal(toImage(12), null)
  assert.equal(toImage({ url: null, width: 1, height: 1 }), null)
  const local = toImage({ url: 'http://localhost:3000/api/media/file/a.png', alt: 'A', width: 4, height: 3 })
  assert.equal(local?.url, '/api/media/file/a.png')
  const blob = 'https://x.public.blob.vercel-storage.com/a.png'
  assert.equal(toImage({ url: blob, alt: '', width: 4, height: 3 })?.url, blob)
})
