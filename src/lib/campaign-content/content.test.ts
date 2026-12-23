import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import { demoCollection } from './demo.ts'
import {
  CAMPAIGN_CONTENTS,
  CAMPAIGNS_HUB,
  getCampaignContent,
  hasCampaignContent,
} from './index.ts'
import type { CampaignContent, Paragraph } from './types.ts'

const read = (file: string) =>
  readFileSync(new URL(`../../migrations/${file}`, import.meta.url), 'utf8')
const seed = read('20261219_041546_phase02_seed_taxonomy.ts')

/** Collections seedées (§8, T6) : seules adresses admises pour un contenu. */
const COLLECTIONS = new Set(
  [...seed.slice(seed.indexOf('const CAMPAIGNS')).matchAll(/slug: '([a-z0-9-]+)'/g)]
    .slice(0, 4)
    .map((m) => m[1]),
)

/** Produits et familles de la Partie III (seed Phase 02 et Goodies du 22/12/2026). */
const catalogue = (() => {
  const start = seed.indexOf('const FAMILIES')
  const section = seed.slice(start, seed.indexOf('\n]\n', start))
  const slugs = (text: string) => [...text.matchAll(/\['([a-z0-9-]+)',/g)].map((m) => m[1])
  const families = new Set(
    section
      .split("slug: '")
      .slice(1)
      .map((block) => block.slice(0, block.indexOf("'"))),
  )
  const products = new Set([
    ...slugs(section),
    ...slugs(read('20261222_215729_phase05_goodies_products.ts')),
  ])
  families.add('goodies')
  return { families, products }
})()

const paragraphs = (content: CampaignContent): Paragraph[] => [
  content.hero.intro,
  ...content.opportunity.paragraphs,
  ...(content.offers?.intro ? [content.offers.intro] : []),
  ...(content.customization?.paragraphs ?? []),
  ...(content.reassurance?.intro ? [content.reassurance.intro] : []),
  ...(content.reassurance?.items.map((item) => item.text) ?? []),
  ...(content.products?.intro ? [content.products.intro] : []),
]
const strings = (value: unknown): string[] =>
  typeof value === 'string'
    ? [value]
    : Array.isArray(value)
      ? value.flatMap(strings)
      : value && typeof value === 'object'
        ? Object.values(value).flatMap(strings)
        : []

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

test('référence : quatre collections seedées, 9 familles et 92 produits', () => {
  assert.deepEqual([...COLLECTIONS].sort(), [
    'brand-activation',
    'coupe-du-monde',
    'nouvel-an-amazigh',
    'ramadan',
  ])
  assert.equal(catalogue.families.size, 9)
  assert.equal(catalogue.products.size, 92)
})

test('contenus validés : collections seedées seulement, une fois chacune', () => {
  const slugs = CAMPAIGN_CONTENTS.map((content) => content.slug)
  assert.equal(new Set(slugs).size, slugs.length)
  for (const slug of slugs) assert.ok(COLLECTIONS.has(slug), `collection inconnue ${slug}`)
})

test('contenu [DÉMO] : local et previews seulement, jamais en production', () => {
  assert.ok(!CAMPAIGN_CONTENTS.includes(demoCollection))
  withEnv('production', () => {
    assert.equal(hasCampaignContent(demoCollection.slug), false)
    assert.equal(getCampaignContent(demoCollection.slug), null)
  })
  withEnv('preview', () =>
    assert.equal(getCampaignContent(demoCollection.slug)?.slug, demoCollection.slug),
  )
  withEnv(undefined, () => assert.equal(hasCampaignContent(demoCollection.slug), true))
  for (const text of strings(demoCollection)) assert.match(text, /\[DÉMO\]|^[a-z0-9-]+$|^\.$/, text)
  assert.equal(getCampaignContent('collection-inconnue'), null)
})

test('sections obligatoires renseignées (01, 02, SEO) et FAQ en questions', () => {
  for (const content of [...CAMPAIGN_CONTENTS, demoCollection]) {
    const { slug } = content
    assert.ok(content.seo.title && content.seo.description, slug)
    assert.ok(content.hero.title && content.hero.intro.length, slug)
    assert.ok(content.opportunity.title && content.opportunity.paragraphs.length, slug)
    for (const item of content.reassurance?.items ?? [])
      assert.ok(item.title && item.text.length, slug)
    for (const item of content.faq?.items ?? [])
      assert.ok(item.question.endsWith('?') && item.answer, slug)
  }
})

test('liens contextuels : produits et familles du catalogue seulement', () => {
  for (const content of CAMPAIGN_CONTENTS) {
    for (const segment of paragraphs(content).flat()) {
      if (typeof segment === 'string') continue
      assert.ok(segment.text.trim(), `${content.slug} : lien sans texte`)
      if ('product' in segment)
        assert.ok(catalogue.products.has(segment.product), `${content.slug} : ${segment.product}`)
      else assert.ok(catalogue.families.has(segment.family), `${content.slug} : ${segment.family}`)
    }
  }
})

test('métadonnées propres à chaque collection et de longueur utile', () => {
  const unique = (values: string[]) => assert.equal(new Set(values).size, values.length)
  unique(CAMPAIGN_CONTENTS.map((content) => content.seo.title))
  unique(CAMPAIGN_CONTENTS.map((content) => content.seo.description))
  for (const { slug, seo } of CAMPAIGN_CONTENTS) {
    assert.ok(!seo.title.includes('|') && seo.title.length <= 60, `${slug} : title ${seo.title}`)
    assert.ok(seo.description.length <= 160, `${slug} : description ${seo.description.length}`)
  }
})

test('aucun prix, remise, délai, garantie, livraison ni superlatif non vérifiable', () => {
  const forbidden =
    /\b(prix|tarifs?|remises?|promo\w*|r[ée]ductions?|gratuite?s?|garanti\w*|d[ée]lais?|express|meilleure?s?|leader|n°\s?1|mad|dh|dirhams?)\b|\blivr(aison|é|er\b|ons\b|ez\b)|€|\b\d+\s?h\b|%/i
  for (const text of [
    ...strings(CAMPAIGN_CONTENTS),
    ...strings(CAMPAIGNS_HUB),
    ...strings(demoCollection),
  ]) {
    assert.doesNotMatch(text, forbidden, text)
  }
})
