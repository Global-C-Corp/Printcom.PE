import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import { BRAND_VALUE, CATEGORY_CONTENTS, getCategoryContent, hasCategoryContent, inlineText } from './index.ts'
import type { CategoryContent, Paragraph } from './types.ts'

/** Taxonomie Partie III telle que seedée : familles et produits (seed Phase 02 + Goodies du 22/12/2026). */
const taxonomy = (() => {
  const read = (file: string) => readFileSync(new URL(`../../migrations/${file}`, import.meta.url), 'utf8')
  const seed = read('20261219_041546_phase02_seed_taxonomy.ts')
  const start = seed.indexOf('const FAMILIES')
  const section = seed.slice(start, seed.indexOf('\n]\n', start))
  const productSlugs = (text: string) => new Set([...text.matchAll(/\['([a-z0-9-]+)',/g)].map((match) => match[1]))
  const families = new Map<string, Set<string>>()
  for (const block of section.split("slug: '").slice(1)) families.set(block.slice(0, block.indexOf("'")), productSlugs(block))
  families.set('goodies', productSlugs(read('20261222_215729_phase05_goodies_products.ts')))
  return families
})()

const links = (paragraph: Paragraph) => paragraph.filter((segment) => typeof segment !== 'string')
const paragraphs = (content: CategoryContent): Paragraph[] => [
  content.hero.intro,
  content.discovery.intro,
  content.applications.intro,
  ...content.applications.items.map((item) => item.text),
]
const strings = (value: unknown): string[] =>
  typeof value === 'string'
    ? [value]
    : Array.isArray(value)
      ? value.flatMap(strings)
      : value && typeof value === 'object'
        ? Object.values(value).flatMap(strings)
        : []

test('taxonomie de référence : 9 familles, 92 produits', () => {
  assert.equal(taxonomy.size, 9)
  assert.equal([...taxonomy.values()].reduce((sum, products) => sum + products.size, 0), 92)
  assert.equal(taxonomy.get('goodies')?.size, 13)
})

test('un contenu V5 par famille de la Partie III, sans famille inventée', () => {
  assert.deepEqual(CATEGORY_CONTENTS.map((content) => content.slug).sort(), [...taxonomy.keys()].sort())
  for (const slug of taxonomy.keys()) {
    assert.equal(hasCategoryContent(slug), true, slug)
    assert.equal(getCategoryContent(slug)?.slug, slug)
  }
  assert.equal(getCategoryContent('famille-inconnue'), null)
})

test('six sections renseignées pour chaque famille', () => {
  for (const content of CATEGORY_CONTENTS) {
    const { slug } = content
    assert.ok(content.hero.title && content.hero.intro.length, slug)
    assert.ok(content.discovery.title && content.discovery.intro.length, slug)
    assert.ok(content.applications.title && content.applications.items.length >= 3, slug)
    for (const item of content.applications.items) assert.ok(item.title && item.text.length, `${slug} ${item.title}`)
    assert.ok(content.conversion.title && content.conversion.text, slug)
    assert.ok(content.faq.title && content.faq.items.length >= 4, slug)
    for (const item of content.faq.items) assert.ok(item.question.endsWith('?') && item.answer, `${slug} ${item.question}`)
  }
})

// La gamme complète est présentée par la liste dynamique des produits publiés (section 2) ; les liens
// contextuels des textes approuvés n'en citent qu'une partie.
test('liens contextuels : produits de la famille seulement, familles existantes', () => {
  for (const content of CATEGORY_CONTENTS) {
    const products = taxonomy.get(content.slug) ?? new Set<string>()
    for (const segment of paragraphs(content).flatMap(links)) {
      if (typeof segment === 'string') continue
      assert.ok(segment.text.trim(), `${content.slug} : lien sans texte`)
      if ('product' in segment) {
        assert.ok(products.has(segment.product), `${content.slug} : produit hors famille ${segment.product}`)
      } else {
        assert.ok(taxonomy.has(segment.family) && segment.family !== content.slug, `${content.slug} : famille ${segment.family}`)
      }
    }
  }
})

test('métadonnées propres à chaque famille et de longueur utile', () => {
  const unique = (values: string[]) => assert.equal(new Set(values).size, values.length)
  unique(CATEGORY_CONTENTS.map((content) => content.seo.title))
  unique(CATEGORY_CONTENTS.map((content) => content.seo.description))
  unique(CATEGORY_CONTENTS.map((content) => content.hero.title))
  unique(CATEGORY_CONTENTS.flatMap((content) => content.faq.items.map((item) => item.question)))
  for (const { slug, seo } of CATEGORY_CONTENTS) {
    // Title complet, affiché tel quel (absolute) : « … – Printcom », sans second suffixe.
    assert.ok(seo.title.endsWith(' – Printcom') && !seo.title.includes('|'), `${slug} : title ${seo.title}`)
    assert.ok(seo.title.length <= 60, `${slug} : title ${seo.title.length}`)
    assert.ok(seo.description.length >= 120 && seo.description.length <= 160, `${slug} : description ${seo.description.length}`)
  }
})

test('aucun prix, délai, garantie, livraison ni superlatif non vérifiable', () => {
  const forbidden =
    /\b(prix|tarifs?|gratuite?s?|garanti\w*|d[ée]lais?|express|meilleure?s?|leader|n°\s?1|mad|dh|dirhams?)\b|\blivr(aison|é|er\b|ons\b|ez\b)|€|\b\d+\s?h\b|%/i
  for (const text of [...strings(CATEGORY_CONTENTS), ...strings(BRAND_VALUE)]) {
    assert.doesNotMatch(text, forbidden, text)
  }
})

test('segments : texte brut restitué sans perte', () => {
  assert.equal(inlineText('a'), 'a')
  assert.equal(inlineText({ product: 'flyers', text: 'Flyers' }), 'Flyers')
  assert.equal(inlineText({ family: 'packaging', text: 'packaging' }), 'packaging')
})
