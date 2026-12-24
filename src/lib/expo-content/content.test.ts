import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import { CATEGORY_CONTENTS } from '../category-content/index.ts'
import { paths } from '../urls.ts'
import { EXPO, EXPO_VALIDATED, expoAvailable, expoSectionComplete } from './index.ts'
import { EXPO_STRUCTURE_SECTIONS } from './structure.ts'

const doc = readFileSync(new URL('../../../docs/expo/landing-v5.md', import.meta.url), 'utf8')

/** Lignes d'un bloc « **NN — Section** » du périmètre éditorial. */
const block = (id: string): string[] => {
  const start = doc.indexOf(`**${id} — `)
  assert.ok(start >= 0, id)
  const rest = doc.slice(start).split('\n').slice(1)
  const end = rest.findIndex((line) => line.startsWith('**') || line.startsWith('## '))
  return rest.slice(0, end)
}

/** Puce du bloc, reprise sans son point final. */
const bullet = (id: string, text: string) =>
  assert.ok(block(id).includes(`- ${text}.`), `${id} : ${text}`)

/** Texte entre guillemets du bloc, ponctuation comprise. */
const quoted = (id: string, label: string, text: string) =>
  assert.ok(
    block(id).some((line) => line.startsWith(`- ${label} : « ${text} »`)),
    `${id} : ${text}`,
  )

test('Expo : textes recopiés à l’identique du mandat, section par section', () => {
  quoted('01', 'H1 provisoire', EXPO.hero.title)
  quoted('01', 'CTA principal', EXPO.hero.primaryCta)
  quoted('01', 'CTA secondaire', EXPO.hero.secondaryCta)
  for (const item of EXPO.solutions.items) bullet('02', item.title)
  for (const item of EXPO.services.items) bullet('03', item.title)
  for (const item of EXPO.useCases.items) bullet('04', item.title)
  quoted('05', 'H2', EXPO.brandValue.title ?? '')
  for (const item of EXPO.brandValue.items) bullet('05', item.title)
  quoted('06', 'H2', EXPO.portfolio.title ?? '')
  assert.ok(
    block('06').includes(
      `- ${EXPO.portfolio.fields.join(', ').replace(/, (?=[^,]*$)/, ' et ')} lorsque documentés.`,
    ),
  )
  quoted('07', 'H2', EXPO.crossSelling.title ?? '')
  for (const item of EXPO.crossSelling.items) bullet('07', item.title)
  quoted('08', 'H2', EXPO.conversion.title ?? '')
  quoted('08', 'CTA', EXPO.conversion.cta)
  assert.ok(block('08').includes(`- Alternative directe : ${EXPO.conversion.email}.`))
  for (const item of EXPO.faq.items) bullet('09', item.topic)
  // Volumes du mandat.
  assert.equal(EXPO.solutions.items.length, 4)
  assert.equal(EXPO.services.items.length, 6)
  assert.equal(EXPO.useCases.items.length, 4)
  assert.equal(EXPO.brandValue.items.length, 4)
  assert.equal(EXPO.portfolio.slots, 4)
  assert.equal(EXPO.crossSelling.items.length, 3)
  assert.equal(EXPO.faq.items.length, 5)
})

test('Expo : métadonnées du mandat (title, meta description, canonical)', () => {
  assert.ok(doc.includes(`- Title provisoire : « ${EXPO.seo.title} ».\n`))
  assert.ok(doc.includes(`- Meta description : « ${EXPO.seo.description} »\n`))
  assert.ok(doc.includes(`- Canonical : ${EXPO.seo.canonical}.\n`))
  assert.equal(EXPO.seo.canonical, `https://printcom.ma${paths.expo()}`)
})

test('Expo : textes manquants laissés vides, jamais rédigés', () => {
  assert.equal(EXPO.hero.valueProposition, null)
  for (const section of [EXPO.solutions, EXPO.services, EXPO.useCases, EXPO.faq])
    assert.equal(section.title, null)
  for (const section of [
    EXPO.solutions,
    EXPO.services,
    EXPO.useCases,
    EXPO.brandValue,
    EXPO.crossSelling,
  ])
    for (const item of section.items) assert.equal(item.text, null, item.title)
  assert.equal(EXPO.conversion.text, null)
  for (const item of EXPO.faq.items) {
    assert.equal(item.question, null)
    assert.equal(item.answer, null)
  }
})

test('Expo : rendu public limité aux sections complètes', () => {
  assert.equal(expoSectionComplete.solutions(), false)
  assert.equal(expoSectionComplete.services(), false)
  assert.equal(expoSectionComplete.useCases(), false)
  assert.equal(expoSectionComplete.brandValue(), true)
  assert.equal(expoSectionComplete.portfolio(0), false)
  assert.equal(expoSectionComplete.crossSelling(), true)
  assert.equal(expoSectionComplete.conversion(), true)
  assert.equal(expoSectionComplete.faq(), false)
})

test('Expo : familles du cross-selling existantes dans la taxonomie', () => {
  const slugs = new Set(CATEGORY_CONTENTS.map((content) => content.slug))
  for (const item of EXPO.crossSelling.items) assert.ok(slugs.has(item.slug), item.slug)
})

test('Expo : repères identiques au tableau de l’architecture, dix sections dans l’ordre', () => {
  const rows = doc
    .split('\n')
    .flatMap((line) => line.match(/^\| (\d\d) \| (.+) \| (.+) \|$/)?.slice(1, 4) ?? [])
  const table = []
  for (let index = 0; index < rows.length; index += 3)
    table.push({ id: rows[index], name: rows[index + 1], component: rows[index + 2] })
  assert.deepEqual(
    EXPO_STRUCTURE_SECTIONS.map(({ id, name, component }) => ({ id, name, component })),
    table,
  )
  assert.equal(table.length, 10)
  assert.ok(!EXPO_STRUCTURE_SECTIONS.some((entry) => /Project Process/.test(entry.name)))
})

test('Expo : route et liens jamais servis en production avant validation', () => {
  const previous = process.env.VERCEL_ENV
  try {
    process.env.VERCEL_ENV = 'production'
    assert.equal(expoAvailable(), EXPO_VALIDATED)
    process.env.VERCEL_ENV = 'preview'
    assert.equal(expoAvailable(), true)
    delete process.env.VERCEL_ENV
    assert.equal(expoAvailable(), true)
  } finally {
    if (previous === undefined) delete process.env.VERCEL_ENV
    else process.env.VERCEL_ENV = previous
  }
  assert.equal(EXPO_VALIDATED, false)
})
