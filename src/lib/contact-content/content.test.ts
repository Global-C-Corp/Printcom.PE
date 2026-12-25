import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import { CONTACT, CONTACT_QUOTE, mailto } from './index.ts'

const baseline = readFileSync(
  new URL('../../../docs/contact/contact-v1.md', import.meta.url),
  'utf8',
)

/** Libellés de l'Editorial V1 (« Eyebrow : », « CTA principal : »…), seuls sur leur ligne. */
const LABEL =
  /^(?:Eyebrow|H1|H2|H3|Introduction|Description|E-mail|CTA|CTA principal|Signature commerciale) :$/

/**
 * Textes des sections 01 à 03 de l'Editorial V1, dans l'ordre, sans la syntaxe du document :
 * repères de section et de carte exclus, libellés retirés, lien e-mail réduit à son texte,
 * destination réduite à sa valeur.
 */
const editorialTexts = (): string[] => {
  const body = baseline.slice(
    baseline.indexOf('### 01 — Contact Hero'),
    baseline.indexOf('### 04 — Global Footer'),
  )
  return body.split('\n').flatMap((raw): string[] => {
    const line = raw.trim()
    if (!line || /^#{3,4} /.test(line) || LABEL.test(line)) return []
    const destination = line.match(/^Destination : `([^`]+)`$/)
    if (destination) return [destination[1]]
    const link = line.match(/^\[([^\]]+)\]\(mailto\\?:[^)]+\)$/)
    if (link) return [link[1]]
    return [line]
  })
}

/** Textes et destinations du module, dans l'ordre de rendu. */
const moduleTexts = (): string[] => {
  const { hero, channels, conversion } = CONTACT
  return [
    hero.eyebrow,
    hero.title,
    hero.intro,
    channels.title,
    ...channels.items.flatMap((item) => [
      item.title,
      ...item.paragraphs,
      item.email,
      item.cta,
      mailto(item.email),
    ]),
    conversion.title,
    conversion.text,
    conversion.primaryCta,
    CONTACT_QUOTE,
    conversion.signature,
  ]
}

test('Contact : textes et destinations identiques à l’Editorial V1, dans l’ordre', () => {
  assert.deepEqual(moduleTexts(), editorialTexts())
})

test('Contact : métadonnées identiques au Technical SEO V1', () => {
  const meta = (label: string) => {
    const line = baseline.match(new RegExp(`^- ${label} : (.+)$`, 'm'))
    assert.ok(line, label)
    return line[1].replace(/^\[([^\]]+)\]\([^)]+\)$/, '$1')
  }
  assert.equal(CONTACT.seo.title, meta('Title'))
  assert.equal(CONTACT.seo.description, meta('Meta description'))
  assert.equal(CONTACT.seo.canonical, meta('Canonical'))
  assert.equal(CONTACT.seo.ogTitle, meta('OG Title'))
  assert.equal(CONTACT.seo.ogDescription, meta('OG Description'))
})

test('Contact : structure sémantique (1 H1, 2 H2, 2 H3) et destinations', () => {
  const { channels } = CONTACT
  // H2 : canaux et conversion ; H3 : une carte par canal.
  assert.equal([channels.title, CONTACT.conversion.title].length, 2)
  assert.equal(channels.items.length, 2)
  assert.equal(baseline.match(/^H3 :$/gm)?.length, 2)
  assert.equal(baseline.match(/^H2 :$/gm)?.length, 2)
  assert.equal(baseline.match(/^H1 :$/gm)?.length, 1)
  assert.equal(CONTACT_QUOTE, '/demande-de-devis')
  assert.deepEqual(
    channels.items.map((item) => mailto(item.email)),
    ['mailto:sales@printcom.ma', 'mailto:contact@printcom.ma'],
  )
})
