import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import { CATEGORY_CONTENTS } from '../category-content/index.ts'
import { expoAvailable } from '../expo-content/index.ts'
import { ABOUT, ABOUT_LINKS, destinationHref } from './index.ts'

const doc = (name: string) =>
  readFileSync(new URL(`../../../docs/a-propos/${name}`, import.meta.url), 'utf8')

/** Textes publics des sections 01 à 08 de l'Editorial V3, dans l'ordre, sans la syntaxe du document. */
const editorial = (): string[] => {
  const text = doc('editorial-v3.md')
  const body = text.slice(text.indexOf('## SECTION 01'), text.indexOf('## SECTION 09'))
  return body.split('\n').flatMap((raw): string[] => {
    const line = raw.trim()
    if (!line || line.startsWith('## SECTION') || line === '**LOGISTICS BANNER**') return []
    const label = line.match(
      /^(?:Eyebrow|H1|H2|H3|CTA|CTA principal|CTA secondaire|CTA des cartes) : (.+)$/,
    )
    if (label) return [label[1]]
    const step = line.match(/^### (\d\d) — (.+)$/)
    if (step) return [step[1], step[2]]
    const heading = line.match(/^### (.+)$/)
    if (heading) return [heading[1]]
    const model = line.match(/^ID (\d{3}) — (.+)$/)
    if (model) return [model[1], model[2]]
    const marquee = line.match(/^Logo Marquee : (.+)$/)
    if (marquee) return marquee[1].split(' · ')
    const item = line.match(/^- (.+)$/)
    if (item) return [item[1]]
    return [line]
  })
}

/** Textes du module, dans l'ordre de déclaration (univers, destinations, courriel et SEO exclus). */
const SKIP = new Set(['seo', 'universe', 'destination', 'email'])
const content = (): string[] => {
  const out: string[] = []
  const walk = (value: unknown): void => {
    if (typeof value === 'string') out.push(value)
    else if (Array.isArray(value)) value.forEach(walk)
    else if (value && typeof value === 'object')
      for (const [key, child] of Object.entries(value)) if (!SKIP.has(key)) walk(child)
  }
  walk(ABOUT)
  return out
}

test('À propos : textes identiques à l’Editorial V3, dans l’ordre, sans ajout ni omission', () => {
  assert.deepEqual(content(), editorial())
})

test('À propos : métadonnées et AboutPage du Technical SEO V1', () => {
  const seo = doc('technical-seo-v1.md')
  for (const [label, value] of [
    ['Title', ABOUT.seo.title],
    ['Description', ABOUT.seo.description],
    ['Canonical', ABOUT.seo.canonical],
    ['OG Title', ABOUT.seo.ogTitle],
    ['OG Description', ABOUT.seo.ogDescription],
  ])
    assert.ok(seo.includes(`- ${label} : ${value}\n`), label)
  assert.ok(seo.includes(`"name":"${ABOUT.seo.pageName}"`))
  assert.ok(seo.includes(`"description":"${ABOUT.seo.pageDescription}"`))
})

test('À propos : équilibre Print / Expo et volumes de l’Architecture V5', () => {
  const universes = ABOUT.expertise.items.map((item) => item.universe)
  assert.deepEqual(universes, ['print', 'print', 'print', 'expo', 'expo', 'expo'])
  assert.equal(ABOUT.industries.items.length, 12)
  assert.equal(ABOUT.approach.items.length, 6)
  assert.deepEqual(
    ABOUT.process.steps.map((step) => step.number),
    ['01', '02', '03', '04', '05', '06'],
  )
  assert.deepEqual(ABOUT.process.logistics.carriers, ['El Ghazala Trans', 'SDTM', 'SAT', 'SNTL'])
})

test('À propos : destinations existantes seulement, Expo seulement là où la landing est servie', () => {
  const families = CATEGORY_CONTENTS.map((c) => ({ slug: c.slug, href: `/catalogue/${c.slug}` }))
  const hrefs = ABOUT.expertise.items.map((item) => destinationHref(item.destination, families))
  const expo = expoAvailable() ? '/expo' : null
  assert.deepEqual(hrefs, ['/catalogue', '/catalogue/packaging', '/catalogue', expo, expo, expo])
  // Production avant validation des contenus Expo : CTA Expo sans lien.
  const previous = process.env.VERCEL_ENV
  try {
    process.env.VERCEL_ENV = 'production'
    assert.equal(destinationHref({ kind: 'deferred', route: '/expo' }, families), null)
  } finally {
    if (previous === undefined) delete process.env.VERCEL_ENV
    else process.env.VERCEL_ENV = previous
  }
  // Route absente : aucun lien.
  assert.equal(destinationHref({ kind: 'deferred', route: '/print' }, families), null)
  // Famille non publiée : aucun lien.
  assert.equal(destinationHref({ kind: 'family', slug: 'packaging' }, []), null)
  assert.equal(ABOUT_LINKS.quote, '/demande-de-devis')
  assert.equal(ABOUT_LINKS.contact, '/contact')
  assert.equal(ABOUT_LINKS.email, 'mailto:sales@printcom.ma')
  assert.ok(ABOUT.conversion.direct.endsWith(`${ABOUT.conversion.email}.`))
})
