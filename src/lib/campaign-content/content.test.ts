import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import { offerSlug } from '../campaign/landing.ts'
import { SLUG_PATTERN } from '../slugify.ts'
import { demoCollection } from './demo.ts'
import {
  CAMPAIGN_CONTENTS,
  CAMPAIGNS_HUB,
  getCampaignContent,
  hasCampaignContent,
} from './index.ts'
import { COLLECTION_PROPOSALS } from './proposals.ts'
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
  ...(content.opportunity?.intro ? [content.opportunity.intro] : []),
  ...(content.opportunity?.benefits.map((item) => item.text) ?? []),
  ...(content.offers?.intro ? [content.offers.intro] : []),
  ...(content.catalogue?.intro ? [content.catalogue.intro] : []),
  ...(content.customization ? [content.customization.text] : []),
  ...(content.process?.intro ? [content.process.intro] : []),
  ...(content.process?.steps.map((item) => item.text) ?? []),
  ...(content.process?.reassurance?.map((item) => item.text) ?? []),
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

test('hero et SEO renseignés ; sections facultatives complètes quand elles existent', () => {
  for (const content of [...CAMPAIGN_CONTENTS, demoCollection]) {
    const { slug } = content
    assert.ok(content.seo.title && content.seo.description, slug)
    assert.ok(content.hero.title && content.hero.intro.length, slug)
    const blocks = [
      ...(content.opportunity?.benefits ?? []),
      ...(content.process?.steps ?? []),
      ...(content.process?.reassurance ?? []),
    ]
    for (const block of blocks)
      assert.ok(block.title && block.text.length, `${slug} ${block.title}`)
    if (content.opportunity)
      assert.ok(content.opportunity.title && content.opportunity.benefits.length, slug)
    if (content.customization)
      assert.ok(content.customization.title && content.customization.text.length, slug)
    if (content.process) assert.ok(content.process.title && content.process.steps.length, slug)
    for (const item of content.faq?.items ?? [])
      assert.ok(item.question.endsWith('?') && item.answer, slug)
  }
})

test('accroches d’offre et emplacements de visuels : identifiants stables au format slug', () => {
  for (const content of [...CAMPAIGN_CONTENTS, demoCollection]) {
    for (const [key, card] of Object.entries(content.offers?.cards ?? {})) {
      assert.match(key, SLUG_PATTERN, `${content.slug} : clé ${key}`)
      assert.ok(
        Object.values(card).every((text) => text?.trim()),
        `${content.slug} : carte ${key} vide`,
      )
    }
    const slots = [
      ...(content.opportunity?.benefits.map((benefit) => benefit.visual) ?? []),
      content.customization?.visual,
      content.process?.visual,
    ].filter((slot): slot is string => slot !== undefined)
    for (const slot of slots)
      assert.match(slot, SLUG_PATTERN, `${content.slug} : emplacement ${slot}`)
  }
  assert.ok(
    demoCollection.offers?.cards?.[offerSlug('[DÉMO] Offre A')],
    'clé de l’offre [DÉMO] du seed',
  )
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
    // Title des briefs validés, affiché tel quel : marque en suffixe seulement (« | Printcom »).
    assert.ok(
      seo.title.endsWith(' | Printcom') && seo.title.indexOf('|') === seo.title.length - 10,
      `${slug} : title ${seo.title}`,
    )
    assert.ok(seo.title.length <= 65, `${slug} : title ${seo.title.length}`)
    assert.ok(seo.description.length <= 160, `${slug} : description ${seo.description.length}`)
  }
})

test('aucun prix, remise, délai, garantie, livraison ni superlatif non vérifiable', () => {
  // « promotions » (celles du client), « sans prix prédéfini » et « délais seront étudiés » (sans
  // engagement) : textes des briefs du 23/12/2026 ; une promo, un prix ou un délai annoncé restent
  // refusés.
  const forbidden =
    /(?<!sans )\bprix\b|\b(tarifs?|remises?|promos?|r[ée]ductions?|gratuite?s?|garanti\w*|express|meilleure?s?|leader|n°\s?1|mad|dh|dirhams?)\b|\bd[ée]lais?\b(?! seront étudiés)|\blivr(aison|é|er\b|ons\b|ez\b)|€|\b\d+\s?h\b|%/i
  for (const text of [
    ...strings(CAMPAIGN_CONTENTS),
    ...strings(CAMPAIGNS_HUB),
    ...strings(demoCollection),
  ]) {
    assert.doesNotMatch(text, forbidden, text)
  }
})

test('compositions proposées : une par collection rédigée, produits canoniques sans doublon', () => {
  assert.deepEqual(
    Object.keys(COLLECTION_PROPOSALS).sort(),
    CAMPAIGN_CONTENTS.map((content) => content.slug).sort(),
  )
  for (const [slug, proposal] of Object.entries(COLLECTION_PROPOSALS)) {
    assert.ok(COLLECTIONS.has(slug), slug)
    const titles = proposal.offers.map((offer) => offerSlug(offer.title))
    assert.equal(new Set(titles).size, titles.length, `${slug} : offres en double`)
    assert.ok(proposal.offers.length <= 6, `${slug} : grille 3 × 2 au plus`)
    for (const product of proposal.featured)
      assert.ok(catalogue.products.has(product), `${slug} : ${product}`)
    for (const offer of proposal.offers)
      for (const bundle of offer.bundles) {
        assert.ok(bundle.products.length > 0, `${slug} : ${bundle.title} vide`)
        assert.equal(
          new Set(bundle.products).size,
          bundle.products.length,
          `${slug} : ${bundle.title}`,
        )
        for (const product of bundle.products)
          assert.ok(catalogue.products.has(product), `${slug} : ${offer.title} / ${product}`)
      }
  }
})

test('cartes d’offre (Git) : une par offre proposée, clé = slug du nom de l’offre', () => {
  for (const content of CAMPAIGN_CONTENTS) {
    const proposal = COLLECTION_PROPOSALS[content.slug]
    assert.deepEqual(
      Object.keys(content.offers?.cards ?? {}),
      proposal.offers.map((offer) => offerSlug(offer.title)),
      content.slug,
    )
  }
})
