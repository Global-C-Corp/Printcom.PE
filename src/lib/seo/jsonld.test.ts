import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  breadcrumbList,
  campaignPage,
  collectionPage,
  expoPage,
  graph,
  ids,
  organization,
  productPage,
  website,
} from './jsonld.ts'

const SITE = 'https://printcom.ma/'
const PRODUCT_URL = 'https://printcom.ma/produits/flyers'

/** Clés et types qui ne doivent jamais apparaître (T14 : aucun Offer, prix, avis inventé). */
const FORBIDDEN = [
  'offers',
  'price',
  'priceCurrency',
  'priceRange',
  'aggregateRating',
  'review',
  'areaServed',
]

const collectKeys = (value: unknown, keys = new Set<string>(), types = new Set<string>()) => {
  if (Array.isArray(value)) value.forEach((item) => collectKeys(item, keys, types))
  else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      keys.add(key)
      if (key === '@type') types.add(String(child))
      collectKeys(child, keys, types)
    }
  }
  return { keys, types }
}

test('@id stables, absolus et dérivés de l’URL canonique', () => {
  assert.equal(ids.organization(SITE), 'https://printcom.ma/#organization')
  assert.equal(ids.organization('https://printcom.ma'), ids.organization(SITE))
  assert.equal(ids.product(PRODUCT_URL), 'https://printcom.ma/produits/flyers#product')
})

test('page produit : Service fourni par l’organisation, résultat Product, sans offre', () => {
  const node = productPage({
    siteUrl: SITE,
    url: PRODUCT_URL,
    name: 'Flyers',
    familyName: 'Supports marketing',
    materials: ['Couché mat'],
  })
  assert.equal(node['@type'], 'Service')
  assert.deepEqual(node.provider, { '@id': 'https://printcom.ma/#organization' })
  assert.equal((node.serviceOutput as Record<string, unknown>)['@id'], `${PRODUCT_URL}#product`)
  assert.equal(node.description, undefined, 'aucune description inventée')
})

test('aucune propriété commerciale interdite dans le graphe complet', () => {
  const doc = graph(
    organization({ siteUrl: SITE, name: 'Printcom' }),
    website({ siteUrl: SITE, name: 'Printcom' }),
    productPage({ siteUrl: SITE, url: PRODUCT_URL, name: 'Flyers' }),
    collectionPage({
      url: 'https://printcom.ma/catalogue/supports-marketing',
      name: 'Supports marketing',
      itemUrls: [PRODUCT_URL],
    }),
    campaignPage({
      url: 'https://printcom.ma/collections/ramadan',
      name: 'Ramadan',
      productUrls: [PRODUCT_URL],
    }),
    breadcrumbList([{ name: 'Accueil', url: 'https://printcom.ma/' }]),
  )
  const { keys, types } = collectKeys(doc)
  for (const key of FORBIDDEN) assert.ok(!keys.has(key), `clé interdite : ${key}`)
  assert.ok(!types.has('Offer') && !types.has('AggregateOffer'), 'type Offer interdit')
})

test('valeurs vides omises : sameAs seulement si fourni et vérifié', () => {
  assert.ok(!('sameAs' in organization({ siteUrl: SITE, name: 'Printcom', sameAs: [] })))
  assert.ok(!('logo' in organization({ siteUrl: SITE, name: 'Printcom' })))
})

test('collection commerciale : mentionne les mêmes @id produit que la page produit', () => {
  const node = campaignPage({
    url: 'https://printcom.ma/collections/ramadan',
    name: 'Ramadan',
    productUrls: [PRODUCT_URL],
  })
  assert.deepEqual(node.mentions, [{ '@id': ids.product(PRODUCT_URL) }])
})

test('fil d’Ariane : positions continues à partir de 1', () => {
  const node = breadcrumbList([
    { name: 'Catalogue', url: 'https://printcom.ma/catalogue' },
    { name: 'Flyers', url: PRODUCT_URL },
  ])
  assert.deepEqual(
    (node.itemListElement as { position: number }[]).map((item) => item.position),
    [1, 2],
  )
})

test('page famille : ItemList seulement si des produits sont visibles', () => {
  const url = 'https://printcom.ma/catalogue/goodies'
  assert.ok(!('mainEntity' in collectionPage({ url, name: 'Goodies', itemUrls: [] })))
  const node = collectionPage({ url, name: 'Goodies', itemUrls: [PRODUCT_URL] })
  assert.equal((node.mainEntity as { '@type': string })['@type'], 'ItemList')
})

test('landing Expo : WebPage, Service et BreadcrumbList reliés au graphe, sans Offer ni zone desservie', () => {
  const url = 'https://printcom.ma/expo'
  const nodes = expoPage({
    url,
    siteUrl: SITE,
    homeUrl: SITE,
    name: 'Expo',
    description: 'Description',
    serviceName: 'Service',
  })
  assert.deepEqual(
    nodes.map((node) => node['@type']),
    ['WebPage', 'Service', 'BreadcrumbList'],
  )
  const [page, service, breadcrumb] = nodes
  assert.deepEqual(page.isPartOf, { '@id': ids.website(SITE) })
  assert.deepEqual(page.about, { '@id': ids.service(url) })
  assert.deepEqual(page.breadcrumb, { '@id': breadcrumb['@id'] })
  assert.deepEqual(service.provider, { '@id': ids.organization(SITE) })
  const { keys, types } = collectKeys(graph(...nodes))
  for (const key of FORBIDDEN) assert.ok(!keys.has(key), key)
  for (const type of ['Offer', 'Organization', 'WebSite', 'FAQPage'])
    assert.ok(!types.has(type), type)
})
