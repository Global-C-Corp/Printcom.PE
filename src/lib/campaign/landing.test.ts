import assert from 'node:assert/strict'
import { test } from 'node:test'

import type { Card } from '../data/index.ts'
import { collectionProducts, offerAnchor, offerSlug, salesEmail } from './landing.ts'
import { checkVisualSlots } from './slots.ts'

const card = (slug: string): Card => ({ slug, title: slug, href: `/produits/${slug}`, image: null })

test('offre : slug et ancre stables, sans accents ni espaces', () => {
  assert.equal(offerSlug('Pack Entreprise – Édition'), 'pack-entreprise-edition')
  assert.equal(offerAnchor('Pack Entreprise'), 'offre-pack-entreprise')
})

test('catalogue contextuel : produits mis en avant puis produits des packs, sans doublon', () => {
  const products = collectionProducts({
    products: [card('flyers'), card('affiches')],
    offers: [
      { bundles: [{ items: [{ product: card('affiches') }, { product: card('kakemonos') }] }] },
      {
        bundles: [
          { items: [{ product: card('flyers') }, { product: card('stylos') }] },
          { items: [] },
        ],
      },
    ],
  })
  assert.deepEqual(
    products.map((p) => p.slug),
    ['flyers', 'affiches', 'kakemonos', 'stylos'],
  )
  assert.deepEqual(collectionProducts({ products: [], offers: [] }), [])
})

test('courriel commercial : adresse approuvée, objet avec la collection et l’offre', () => {
  const plain = salesEmail('Ramadan')
  assert.equal(plain.label, 'Envoyer ma demande par e-mail')
  assert.equal(plain.href, 'mailto:sales@printcom.ma?subject=Collection%20Ramadan')
  assert.equal(
    salesEmail('Ramadan', 'Pack A').href,
    `mailto:sales@printcom.ma?subject=${encodeURIComponent('Collection Ramadan – Pack A')}`,
  )
})

test('emplacements de visuels : format stable exigé, doublons refusés', () => {
  assert.deepEqual(checkVisualSlots([{ slot: 'personnalisation' }, { slot: 'benefice-1' }]), [])
  assert.deepEqual(
    checkVisualSlots([
      { slot: 'Bénéfice A' },
      { slot: '' },
      { slot: 'hero' },
      { slot: 'hero' },
      {},
    ]).map((e) => e.index),
    [0, 1, 3, 4],
  )
  assert.match(checkVisualSlots([{ slot: 'a' }, { slot: 'a' }])[0].message, /déjà utilisé/)
})
