import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import { CAMPAIGN_CONTENTS } from '../campaign-content/index.ts'
import { CATEGORY_CONTENTS } from '../category-content/index.ts'
import { EXPO, expoAvailable } from '../expo-content/index.ts'
import {
  HOME,
  HOME_LINKS,
  HOME_MEDIA,
  HOME_V8,
  discoveryGroups,
  homeCollections,
  homeFamilies,
} from './index.ts'

const doc = (name: string) =>
  readFileSync(new URL(`../../../docs/homepage-v7/${name}`, import.meta.url), 'utf8')

/** Titres techniques du document : pas des titres publics (Technical SEO V7). */
const TECHNICAL = new Set(['Hero', 'Brand Value', 'Collections'])

/** Textes publics des sections 01 à 07 du document, dans l'ordre, sans la syntaxe Markdown. */
const editorial = (): string[] => {
  const text = doc('editorial.md')
  const body = text.slice(text.indexOf('## 01'), text.indexOf('## 08'))
  return body.split('\n').flatMap((raw): string[] => {
    const line = raw.trim()
    if (!line) return []
    const section = line.match(/^## \d\d — (.+)$/)
    if (section) return TECHNICAL.has(section[1]) ? [] : [section[1]]
    const heading = line.match(/^#{1,3} (.+)$/)
    if (heading) return [heading[1]]
    const eyebrow = line.match(/^\*\*Eyebrow :\*\* (.+)$/)
    if (eyebrow) return [eyebrow[1]]
    const indicator = line.match(/^\*\*(.+)\*\* — (.+)$/)
    if (indicator) return [indicator[1], indicator[2]]
    const cta = line.match(/^CTA(?: global)? : (.+)$/)
    if (cta) return cta[1].split(' / ').flatMap((label) => label.split(' — '))
    const item = line.match(/^- (.+)$/)
    if (item) return [item[1]]
    return [line]
  })
}

/** Textes du module, dans l'ordre de déclaration (slugs et métadonnées exclus). */
const content = (): string[] => {
  const out: string[] = []
  const walk = (value: unknown): void => {
    if (typeof value === 'string') out.push(value)
    else if (Array.isArray(value)) value.forEach(walk)
    else if (value && typeof value === 'object') {
      const record = value as Record<string, unknown>
      if ('value' in record && 'label' in record) {
        out.push(`${record.value} ${record.label}`, String(record.text))
        return
      }
      for (const [key, child] of Object.entries(record)) if (key !== 'slug') walk(child)
    }
  }
  const { seo: _seo, ...sections } = HOME
  walk(sections)
  return out
}

test('Homepage V7 : textes identiques au document verrouillé, dans l’ordre, sans ajout ni omission', () => {
  assert.deepEqual(content(), editorial())
})

test('Homepage V7 : title, meta description et titre Open Graph des spécifications SEO', () => {
  const seo = doc('technical-seo.md')
  assert.ok(seo.includes(`- Title : ${HOME.seo.title}\n`))
  assert.ok(seo.includes(`- Meta description : ${HOME.seo.description}\n`))
  assert.ok(seo.includes(`- Open Graph title : ${HOME.seo.ogTitle}\n`))
})

test('Homepage V7 : neuf familles et quatre collections de la taxonomie, aucun slug inventé', () => {
  assert.deepEqual(
    HOME.families.items.map((f) => f.slug),
    CATEGORY_CONTENTS.map((c) => c.slug),
  )
  const collections = new Set(CAMPAIGN_CONTENTS.map((c) => c.slug))
  assert.equal(HOME.collections.items.length, 4)
  for (const item of HOME.collections.items) assert.ok(collections.has(item.slug), item.slug)
})

test('Homepage V7 : destinations existantes, Expo seulement là où la landing est servie', () => {
  assert.equal(HOME_LINKS.quote, '/demande-de-devis')
  assert.equal(HOME_LINKS.catalogue, '/catalogue')
  assert.equal(HOME_LINKS.print, '/catalogue')
  assert.equal(HOME_LINKS.expo, expoAvailable() ? '/expo' : null)
  assert.equal(HOME_LINKS.email, 'mailto:sales@printcom.ma')
})

const entry = (slug: string) => ({ slug, href: `/x/${slug}`, image: null })

test('Familles : neuf cartes dans l’ordre du document, lien seulement si la famille est publiée', () => {
  const cards = homeFamilies([entry('packaging'), entry('inconnue')])
  assert.equal(cards.length, 9)
  assert.deepEqual(
    cards.filter((c) => c.href).map((c) => c.slug),
    ['packaging'],
  )
  assert.equal(
    homeFamilies([]).every((c) => c.href === null),
    true,
  )
})

test('Collections : de zéro à quatre publiées, ordre du document, complètes seulement', () => {
  const all = () => true
  assert.deepEqual(homeCollections([], all), [])
  assert.deepEqual(
    homeCollections([entry('coupe-du-monde')], all).map((c) => c.slug),
    ['coupe-du-monde'],
  )
  assert.deepEqual(
    homeCollections([entry('brand-activation'), entry('ramadan')], all).map((c) => c.slug),
    ['ramadan', 'brand-activation'],
  )
  assert.deepEqual(
    homeCollections(
      [entry('brand-activation'), entry('coupe-du-monde'), entry('nouvel-an-amazigh')],
      all,
    ).map((c) => c.slug),
    ['nouvel-an-amazigh', 'coupe-du-monde', 'brand-activation'],
  )
  const four = HOME.collections.items.map((c) => entry(c.slug))
  assert.equal(homeCollections(four, all).length, 4)
  // Publiée sans texte dans le document ([DÉMO] ou future collection) : non présentée.
  assert.deepEqual(homeCollections([entry('collection-demo')], all), [])
  // Publiée mais incomplète (aucun contenu de landing dans le code) : non présentée.
  assert.deepEqual(homeCollections(four, (slug) => slug !== 'ramadan').length, 3)
})

test('Homepage V8 : libellés du brief, solutions Expo de la landing, aucune image de hero inventée', () => {
  assert.equal(HOME_V8.discovery.categoryCta, 'Découvrir la catégorie')
  assert.equal(HOME_V8.discovery.expoCta, 'Découvrir Printcom Expo')
  assert.deepEqual(HOME_V8.discovery.expoSolutions, [
    'Stands sur mesure',
    'Stands modulaires',
    'Stands portables',
    'Espaces événementiels',
  ])
  assert.deepEqual(
    HOME_V8.discovery.expoSolutions,
    EXPO.solutions.items.map((item) => item.title),
  )
  assert.equal(HOME_V8.discovery.expoSolutionsHref, expoAvailable() ? '/expo#solutions' : null)
  assert.equal(HOME_MEDIA.hero, null)
})

test('Product Discovery V3 : tous les produits publiés par famille, ordre conservé, sans [DÉMO]', () => {
  const card = (title: string) => ({ title })
  const groups = discoveryGroups([
    { family: 'packaging', card: card('Boîtes') },
    { family: 'signaletique', card: card('Enseignes') },
    { family: 'packaging', card: card('Étuis') },
    { family: null, card: card('Sans famille publiée') },
    { family: 'packaging', card: card('[DÉMO] Produit') },
  ])
  assert.deepEqual(Object.keys(groups), ['packaging', 'signaletique'])
  assert.deepEqual(
    groups.packaging.map((c) => c.title),
    ['Boîtes', 'Étuis'],
  )
  assert.deepEqual(discoveryGroups([]), {})
})
