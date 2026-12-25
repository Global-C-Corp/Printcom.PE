import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import { CATEGORY_CONTENTS } from '../category-content/index.ts'
import { paths } from '../urls.ts'
import { EXPO, EXPO_VALIDATED, expoAvailable, portfolioVisible } from './index.ts'
import { EXPO_STRUCTURE_SECTIONS } from './structure.ts'

const doc = (name: string) =>
  readFileSync(new URL(`../../../docs/expo/${name}`, import.meta.url), 'utf8')

const editorial = doc('editorial-v2.md')

/** Instruction de la section 06, non affichée (Editorial V2). */
const INSTRUCTIONS =
  /^(?:\*\*Informations par réalisation \(instructions, non affichées\) :\*\*|Masquer intégralement cette section)/

/**
 * Textes publics des sections 01 à 09 de l'Editorial V2, dans l'ordre, sans la syntaxe du document :
 * libellés (« Eyebrow : », « CTA : »…) retirés, repères numérotés et instructions non affichées exclus.
 */
const editorialTexts = (): string[] => {
  const body = editorial.slice(editorial.indexOf('## 01 — '), editorial.indexOf('## 10 — '))
  return body.split('\n').flatMap((raw): string[] => {
    const line = raw.trim()
    if (!line || /^## \d\d — /.test(line) || INSTRUCTIONS.test(line)) return []
    const label = line.match(/^\*\*[^*]+ :\*\* (.+)$/)
    if (label) return [label[1]]
    const heading = line.match(/^#{1,3} (.+)$/)
    if (heading) return [heading[1]]
    return [line]
  })
}

/** Textes du module, dans l'ordre de rendu des sections 01 à 09. */
const moduleTexts = (): string[] => {
  const {
    hero,
    solutions,
    services,
    useCases,
    brandValue,
    portfolio,
    crossSelling,
    conversion,
    faq,
  } = EXPO
  const items = (list: readonly { title: string; text: string }[]) =>
    list.flatMap((item) => [item.title, item.text])
  return [
    hero.eyebrow,
    hero.title,
    ...hero.paragraphs,
    hero.signature,
    hero.primaryCta,
    hero.secondaryCta,
    solutions.eyebrow,
    solutions.title,
    solutions.intro,
    ...items(solutions.items),
    services.eyebrow,
    services.title,
    services.intro,
    ...items(services.items),
    useCases.eyebrow,
    useCases.title,
    ...items(useCases.items),
    brandValue.eyebrow,
    brandValue.title,
    ...brandValue.paragraphs,
    ...items(brandValue.items),
    brandValue.signature,
    portfolio.eyebrow,
    portfolio.title,
    portfolio.intro,
    crossSelling.eyebrow,
    crossSelling.title,
    crossSelling.intro,
    ...crossSelling.items.flatMap((item) => [item.title, item.text, item.cta]),
    conversion.eyebrow,
    conversion.title,
    ...conversion.paragraphs,
    conversion.primaryCta,
    conversion.alternative.title,
    conversion.alternative.text,
    conversion.alternative.cta,
    conversion.email,
    faq.title,
    ...faq.items.flatMap((item) => [item.question, ...item.answer]),
  ]
}

test('Expo : textes recopiés à l’identique de l’Editorial V2, dans l’ordre', () => {
  assert.deepEqual(moduleTexts(), editorialTexts())
})

test('Expo : métadonnées de l’Editorial V2 (title, description, canonical, Open Graph)', () => {
  for (const [label, value] of [
    ['Title', EXPO.seo.title],
    ['Meta description', EXPO.seo.description],
    ['Canonical', EXPO.seo.canonical],
    ['Open Graph Title', EXPO.seo.ogTitle],
    ['Open Graph Description', EXPO.seo.ogDescription],
  ])
    assert.ok(editorial.includes(`- ${label} : ${value}\n`), label)
  assert.equal(EXPO.seo.canonical, `https://printcom.ma${paths.expo()}`)
})

test('Expo : volumes et hiérarchie de l’Editorial V2', () => {
  assert.equal(EXPO.solutions.items.length, 4)
  assert.equal(EXPO.services.items.length, 6)
  assert.equal(EXPO.useCases.items.length, 4)
  assert.equal(EXPO.brandValue.items.length, 4)
  assert.equal(EXPO.portfolio.slots, 4)
  assert.equal(EXPO.crossSelling.items.length, 3)
  assert.equal(EXPO.faq.items.length, 5)
  // Titres H3 du document (###) : 26 ; aucun dans la section 06 tant qu'elle est vide.
  const h3 = editorial.split('\n').filter((line) => line.startsWith('### ')).length
  assert.equal(h3, 26)
})

test('Expo : informations du Portfolio reprises de l’instruction, section masquée sans réalisation', () => {
  const instruction = editorial
    .split('\n')
    .find((line) => line.startsWith('**Informations par réalisation'))
  assert.ok(instruction?.endsWith(` ${EXPO.portfolio.fields.join(' ; ')}.`))
  assert.equal(portfolioVisible(0), false)
  assert.equal(portfolioVisible(1), true)
})

test('Expo : familles du cross-selling existantes dans la taxonomie', () => {
  const slugs = new Set(CATEGORY_CONTENTS.map((content) => content.slug))
  for (const item of EXPO.crossSelling.items) assert.ok(slugs.has(item.slug), item.slug)
})

test('Expo : repères identiques au tableau de l’Architecture V5, dix sections dans l’ordre', () => {
  const rows = doc('landing-v5.md')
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

test('Expo : route et liens jamais servis en production avant autorisation', () => {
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
