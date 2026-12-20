import assert from 'node:assert/strict'
import test from 'node:test'

import { cookieDomains, eventMessages, track, viewItemEcommerce } from './analytics.ts'

test('eventMessages : product_slug toujours présent, vide pour une demande générale', () => {
  const [lead] = eventMessages('generate_lead', null)
  assert.ok('product_slug' in lead)
  assert.equal(lead.product_slug, undefined)
  assert.deepEqual(eventMessages('quote_started', 'kakemono'), [{ event: 'quote_started', product_slug: 'kakemono' }])
})

test('eventMessages : view_item vide d’abord l’objet ecommerce', () => {
  const messages = eventMessages('view_item', 'kakemono', viewItemEcommerce({ slug: 'kakemono', title: 'Kakémono', family: 'PLV' }))
  assert.deepEqual(messages, [
    { ecommerce: null },
    {
      event: 'view_item',
      product_slug: 'kakemono',
      ecommerce: { items: [{ item_id: 'kakemono', item_name: 'Kakémono', item_category: 'PLV' }] },
    },
  ])
})

test('viewItemEcommerce : ni prix, ni valeur, ni devise ; famille facultative', () => {
  const payload = JSON.stringify(viewItemEcommerce({ slug: 'a', title: 'A', family: null }))
  assert.equal(payload, '{"ecommerce":{"items":[{"item_id":"a","item_name":"A"}]}}')
  assert.doesNotMatch(payload, /price|value|currency/)
})

test('cookieDomains : hôte et parents, sans l’extension seule', () => {
  assert.deepEqual(cookieDomains('www.printcom.ma'), ['www.printcom.ma', 'printcom.ma'])
  assert.deepEqual(cookieDomains('localhost'), [])
})

test('track : sans script d’initialisation (serveur, production avant lancement), aucun effet', () => {
  assert.doesNotThrow(() => track('generate_lead', 'a'))
})
