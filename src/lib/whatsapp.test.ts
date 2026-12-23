import assert from 'node:assert/strict'
import test from 'node:test'

import { whatsappDigits, whatsappHref, whatsappMessage } from './whatsapp.ts'

test('whatsappDigits : format international seulement, jamais de numéro inventé', () => {
  assert.equal(whatsappDigits(null), null)
  assert.equal(whatsappDigits(''), null)
  assert.equal(whatsappDigits('+212 6 12 34 56 78'), '212612345678')
  assert.equal(whatsappDigits('00212-612-345-678'), '212612345678')
  assert.equal(whatsappDigits('0612345678'), null)
  assert.equal(whatsappDigits('abc'), null)
})

test('whatsappMessage : produits et quantités seulement, message neutre sans produit', () => {
  assert.equal(whatsappMessage([]), 'Bonjour Printcom, je souhaite un devis.')
  assert.equal(
    whatsappMessage([
      { title: 'Cartes de visite', quantity: '500' },
      { title: 'Flyers', quantity: '' },
    ]),
    'Bonjour Printcom, je souhaite un devis pour :\n- Cartes de visite (quantité : 500)\n- Flyers',
  )
})

test('whatsappHref : lien wa.me encodé, rien sans numéro valide', () => {
  assert.equal(whatsappHref(null, []), null)
  assert.equal(whatsappHref('+212 6 12 34 56 78', []), 'https://wa.me/212612345678?text=Bonjour%20Printcom%2C%20je%20souhaite%20un%20devis.')
  assert.ok(whatsappHref('+212612345678', [{ title: 'Kakémonos & roll-up', quantity: '' }])?.includes('Kak%C3%A9monos%20%26%20roll-up'))
})
