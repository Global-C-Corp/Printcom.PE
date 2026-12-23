import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import { affichageEtGrandFormat } from './affichage-et-grand-format.ts'
import { editionEtDocuments } from './edition-et-documents.ts'
import { etiquettesEtStickers } from './etiquettes-et-stickers.ts'
import { goodies } from './goodies.ts'
import {
  COMMERCIAL_OFFER,
  getProductContent,
  hasProductContent,
  PRODUCT_CONTENTS,
} from './index.ts'
import { packaging } from './packaging.ts'
import { papeterieDEntreprise } from './papeterie-d-entreprise.ts'
import { plvEtSupportsDeVente } from './plv-et-supports-de-vente.ts'
import { signaletique } from './signaletique.ts'
import { supportsMarketing } from './supports-marketing.ts'

/** Taxonomie Partie III telle que seedée : produits par famille (seed Phase 02 + Goodies du 22/12/2026). */
const taxonomy = (() => {
  const read = (file: string) =>
    readFileSync(new URL(`../../migrations/${file}`, import.meta.url), 'utf8')
  const seed = read('20261219_041546_phase02_seed_taxonomy.ts')
  const start = seed.indexOf('const FAMILIES')
  const section = seed.slice(start, seed.indexOf('\n]\n', start))
  const productSlugs = (text: string) =>
    [...text.matchAll(/\['([a-z0-9-]+)',/g)].map((match) => match[1])
  const families = new Map<string, string[]>()
  for (const block of section.split("slug: '").slice(1))
    families.set(block.slice(0, block.indexOf("'")), productSlugs(block))
  families.set('goodies', productSlugs(read('20261222_215729_phase05_goodies_products.ts')))
  return families
})()

const BY_FAMILY = {
  'papeterie-d-entreprise': papeterieDEntreprise,
  'supports-marketing': supportsMarketing,
  'edition-et-documents': editionEtDocuments,
  packaging,
  'etiquettes-et-stickers': etiquettesEtStickers,
  'plv-et-supports-de-vente': plvEtSupportsDeVente,
  'affichage-et-grand-format': affichageEtGrandFormat,
  signaletique,
  goodies,
} as const

test('un contenu par produit de la Partie III, rangé dans sa famille, sans produit inventé', () => {
  assert.equal(PRODUCT_CONTENTS.length, 92)
  assert.deepEqual(Object.keys(BY_FAMILY).sort(), [...taxonomy.keys()].sort())
  for (const [family, contents] of Object.entries(BY_FAMILY)) {
    assert.deepEqual(
      contents.map((content) => content.slug),
      taxonomy.get(family),
      family,
    )
  }
  for (const content of PRODUCT_CONTENTS) {
    assert.equal(hasProductContent(content.slug), true)
    assert.equal(getProductContent(content.slug), content)
  }
  assert.equal(getProductContent('produit-inconnu'), null)
  assert.equal(hasProductContent('goodies'), false)
})

test('sections éditoriales renseignées pour chaque produit', () => {
  for (const { slug, intro, description, faq } of PRODUCT_CONTENTS) {
    assert.ok(intro.trim(), slug)
    assert.ok(
      description.paragraphs.length && description.paragraphs.every((text) => text.trim()),
      slug,
    )
    assert.ok(description.applications.title.trim() && description.applications.items.length, slug)
    assert.ok(
      description.applications.items.every((text) => text.trim()),
      slug,
    )
    assert.ok(faq.length, slug)
    for (const item of faq)
      assert.ok(item.question.endsWith('?') && item.answer.trim(), `${slug} ${item.question}`)
  }
})

test('métadonnées propres à chaque produit', () => {
  const unique = (values: string[]) => assert.equal(new Set(values).size, values.length)
  unique(PRODUCT_CONTENTS.map((content) => content.seo.title))
  unique(PRODUCT_CONTENTS.map((content) => content.seo.description))
  for (const { slug, seo } of PRODUCT_CONTENTS) {
    // Title complet, affiché tel quel (absolute) : « … – Printcom », sans second suffixe.
    assert.ok(
      seo.title.endsWith(' – Printcom') && !seo.title.includes('|'),
      `${slug} : title ${seo.title}`,
    )
    assert.ok(seo.title.length <= 60, `${slug} : title ${seo.title.length}`)
    assert.ok(seo.description.trim(), slug)
  }
})

test('aucun prix, montant, délai chiffré ni superlatif non vérifiable', () => {
  const forbidden =
    /€|%|\b(mad|dh|dirhams?|gratuite?s?|express|meilleure?s?|leader|n°\s?1)\b|\b\d+\s?(h|heures?|jours?|semaines?)\b/i
  for (const content of PRODUCT_CONTENTS) {
    for (const text of [
      content.seo.title,
      content.seo.description,
      content.intro,
      ...content.description.paragraphs,
      content.description.applications.title,
      ...content.description.applications.items,
      ...content.faq.flatMap((item) => [item.question, item.answer]),
    ]) {
      assert.doesNotMatch(text, forbidden, `${content.slug} : ${text}`)
    }
  }
  const { title, intro, points, cta, email } = COMMERCIAL_OFFER
  for (const text of [title, intro, ...points, cta, email.question, email.label])
    assert.doesNotMatch(text, forbidden, text)
})

test('offre commerciale partagée : trois engagements, CTA devis et courriel commercial', () => {
  assert.equal(COMMERCIAL_OFFER.points.length, 3)
  assert.equal(COMMERCIAL_OFFER.cta, 'Obtenir mon devis')
  assert.equal(COMMERCIAL_OFFER.email.href, 'mailto:sales@printcom.ma')
})
