/**
 * Contenus de démonstration « [DÉMO] » (autorisation du propriétaire, 19/12/2026) : en local et sur
 * les previews protégées uniquement, jamais en production. Exécuté par `pnpm run demo` (étape du
 * build Vercel, après les migrations). Idempotent : un document déjà présent (même slug) est
 * laissé tel quel, sauf les produits associés encore vides du produit configurable [DÉMO], complétés
 * une seule fois (fiche produit V5.1). Les textes des fiches produits viennent de Git
 * (src/lib/product-content/) : les fiches [DÉMO] n'en ont pas. Ne modifie aucun terme réel de
 * la taxonomie : crée seulement des fiches
 * préfixées [DÉMO] et des visuels géométriques sans texte (illustratifs). Aucun prix, délai,
 * capacité ni texte commercial.
 *
 * Statut (décision du propriétaire, 24/12/2026) : sur les previews, où les contenus réels sont
 * publiés, les fiches [DÉMO] restent en brouillon, visibles dans l'admin seulement, jamais dans la
 * navigation ni les pages publiques ; une fiche [DÉMO] déjà publiée y repasse en brouillon (rien
 * n'est supprimé, l'historique est conservé). En local, elles restent publiées pour le développement.
 */
import sharp from 'sharp'
import { getPayload, type CollectionSlug, type Payload } from 'payload'

import config from '../payload.config'
import { loadCollectionProposals } from './collection-proposals'

const onVercel = Boolean(process.env.VERCEL)
if (onVercel && process.env.VERCEL_ENV !== 'preview') {
  console.log('Démo ignorée : réservée au local et aux previews.')
  process.exit(0)
}
if (!onVercel) {
  // Même choix de connexion que src/lib/env.ts.
  const url =
    (process.env.PAYLOAD_DB_DIRECT === '1' && process.env.DATABASE_URL_UNPOOLED) || process.env.DATABASE_URL
  const host = url ? new URL(url).hostname : ''
  if (!['localhost', '127.0.0.1'].includes(host)) {
    console.error('Refusé : hors Vercel, la démo ne s’exécute que sur une base locale.')
    process.exit(1)
  }
}

// Contexte neuf à chaque opération : le plugin de stockage y laisse un drapeau (skipCloudStorage)
// qui, partagé, empêchait l'envoi vers Blob de tous les fichiers suivant le premier.
const system = () => ({ overrideAccess: true, context: { skipRevalidate: true } }) as const

/** Statut des fiches [DÉMO] : brouillon sur les previews, publiées en local (voir en-tête). */
const demoStatus = onVercel ? 'draft' : 'published'

/** Texte riche Lexical minimal : un paragraphe. */
const paragraph = (text: string) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: null,
    children: [
      {
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,
        direction: null,
        textFormat: 0,
        textStyle: '',
        children: [{ type: 'text', text, format: 0, style: '', mode: 'normal', detail: 0, version: 1 }],
      },
    ],
  },
})

const NOTE = '[DÉMO] Contenu de démonstration, non contractuel. Absent de la production.'

/** Visuel neutre sans texte : formes géométriques en niveaux de gris. */
const SHAPES = [
  '<circle cx="600" cy="450" r="260" fill="#9a9a9a"/>',
  '<rect x="300" y="200" width="600" height="500" rx="24" fill="#8a8a8a"/>',
  '<polygon points="600,150 950,750 250,750" fill="#7a7a7a"/>',
  '<rect x="250" y="250" width="320" height="400" fill="#909090"/><rect x="630" y="250" width="320" height="400" fill="#b0b0b0"/>',
  '<circle cx="450" cy="450" r="200" fill="#8c8c8c"/><circle cx="750" cy="450" r="200" fill="#a8a8a8"/>',
  '<polygon points="600,180 870,450 600,720 330,450" fill="#858585"/>',
]

const media = async (payload: Payload, index: number, name: string, alt: string): Promise<number> => {
  const filename = `demo-${name}.png`
  const found = await payload.find({
    collection: 'media',
    // « like » : retrouve aussi un fichier renvoyé sous un nom suffixé (demo-visuel-b-1.png).
    where: { filename: { like: `demo-${name}` } },
    limit: 1,
    depth: 0,
    // L'URL Blob est calculée à partir du nom de fichier : lire la fiche entière.
    ...system(),
  })
  const existing = found.docs[0]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900"><rect width="1200" height="900" fill="#e6e6e6"/>${SHAPES[index % SHAPES.length]}</svg>`
  const data = await sharp(Buffer.from(svg)).png().toBuffer()
  if (existing) {
    // Store Blob partagé : si le fichier a disparu, il est renvoyé et la fiche est conservée.
    const url = typeof existing.url === 'string' && existing.url.startsWith('https://') ? existing.url : null
    const response = url ? await fetch(url, { method: 'HEAD' }).catch(() => null) : null
    if (response?.status === 404) {
      await payload.update({
        collection: 'media',
        id: existing.id,
        data: {},
        file: { data, mimetype: 'image/png', name: filename, size: data.length },
        ...system(),
      })
      payload.logger.info(`Démo : fichier ${filename} absent du store, renvoyé.`)
    }
    return existing.id
  }
  const doc = await payload.create({
    collection: 'media',
    data: { alt: `[DÉMO] ${alt}`, illustrative: true, credit: 'Visuel de démonstration généré' },
    file: { data, mimetype: 'image/png', name: filename, size: data.length },
    ...system(),
  })
  return doc.id
}

/**
 * Crée une fiche [DÉMO] si son slug est absent, au statut de la démo. Sur les previews, une fiche
 * [DÉMO] existante encore publiée repasse en brouillon (dépublication, sans suppression).
 */
const ensure = async (
  payload: Payload,
  collection: CollectionSlug,
  slug: string,
  data: Record<string, unknown>,
): Promise<number> => {
  const found = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    draft: true,
    limit: 1,
    depth: 0,
    select: {},
    ...system(),
  })
  const existing = found.docs[0]
  if (existing) {
    if (demoStatus === 'draft') {
      const published = await payload.count({
        collection,
        where: { and: [{ id: { equals: existing.id } }, { _status: { equals: 'published' } }] },
        ...system(),
      })
      if (published.totalDocs > 0) {
        await payload.update({
          collection,
          id: existing.id,
          data: { _status: 'draft' } as never,
          ...system(),
        })
        payload.logger.info(`Démo : ${collection}/${slug} repassé en brouillon (preview).`)
      }
    }
    return existing.id as number
  }
  const doc = await payload.create({
    collection,
    data: { ...data, slug, _status: demoStatus } as never,
    ...system(),
  })
  return doc.id as number
}

/** Complète une fiche [DÉMO] existante : seuls les champs encore vides sont renseignés. */
const complete = async (payload: Payload, id: number, fields: Record<string, unknown>) => {
  const doc = (await payload.findByID({
    collection: 'products',
    id,
    draft: true,
    depth: 0,
    ...system(),
  })) as unknown as Record<string, unknown>
  const empty = (value: unknown) =>
    value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0)
  const data = Object.fromEntries(Object.entries(fields).filter(([key]) => empty(doc[key])))
  if (Object.keys(data).length === 0) return
  await payload.update({
    collection: 'products',
    id,
    data: { ...data, _status: demoStatus } as never,
    ...system(),
  })
}


const payload = await getPayload({ config })

const images = {
  a: await media(payload, 0, 'visuel-a', 'Visuel géométrique A'),
  b: await media(payload, 1, 'visuel-b', 'Visuel géométrique B'),
  c: await media(payload, 2, 'visuel-c', 'Visuel géométrique C'),
  d: await media(payload, 3, 'visuel-d', 'Visuel géométrique D'),
  e: await media(payload, 4, 'visuel-e', 'Visuel géométrique E'),
  f: await media(payload, 5, 'visuel-f', 'Visuel géométrique F'),
}

const supportA = await ensure(payload, 'materials', 'demo-support-a', {
  title: '[DÉMO] Support A',
  group: 'papier',
  description: NOTE,
  image: images.a,
})
const supportB = await ensure(payload, 'materials', 'demo-support-b', {
  title: '[DÉMO] Support B',
  group: 'supports_rigides',
  description: NOTE,
  image: images.b,
})
const finitionA = await ensure(payload, 'finishes', 'demo-finition-a', {
  title: '[DÉMO] Finition A',
  group: 'pelliculage',
  description: NOTE,
  image: images.c,
})
const finitionB = await ensure(payload, 'finishes', 'demo-finition-b', {
  title: '[DÉMO] Finition B',
  group: 'vernis',
  description: NOTE,
  image: images.d,
})
const technologie = await ensure(payload, 'technologies', 'demo-technologie-a', {
  title: '[DÉMO] Technologie A',
  description: NOTE,
})

const famille = await ensure(payload, 'categories', 'demo-famille-de-demonstration', {
  title: '[DÉMO] Famille de démonstration',
  order: 999,
  description: NOTE,
  image: images.e,
})

const configurable = await ensure(payload, 'products', 'demo-produit-configurable', {
  title: '[DÉMO] Produit configurable',
  order: 1,
  category: famille,
  images: [images.a, images.f],
  content: paragraph(NOTE),
  materials: [supportA, supportB],
  finishes: [finitionA, finitionB],
  technologies: [technologie],
  configurationSteps: [
    {
      dimension: 'format',
      image: images.f,
      options: [
        { label: '[DÉMO] Format A', image: images.a },
        { label: '[DÉMO] Format B', image: images.b },
      ],
    },
    { dimension: 'support', image: images.a },
    { dimension: 'finition', image: images.c },
    {
      dimension: 'quantite',
      options: [{ label: '[DÉMO] Palier 1' }, { label: '[DÉMO] Palier 2' }],
    },
  ],
  // Combinaison impossible de démonstration : montre la réinitialisation expliquée.
  configurationExclusions: [{ first: 'finition:demo-finition-b', second: 'support:demo-support-b' }],
})

const etude = await ensure(payload, 'products', 'demo-produit-sur-etude', {
  title: '[DÉMO] Produit sur étude',
  order: 2,
  category: famille,
  images: [images.d],
  content: paragraph(NOTE),
  materials: [supportA],
  technologies: [technologie],
  relatedProducts: [configurable],
})

// Fiche produit V5.1 : produits associés et collections visibles sur les deux produits [DÉMO].
await complete(payload, configurable, { relatedProducts: [etude] })

const demoCampaign = await ensure(payload, 'campaigns', 'demo-collection-de-demonstration', {
  title: '[DÉMO] Collection de démonstration',
  heroImage: images.e,
  content: paragraph(NOTE),
  products: [configurable, etude],
  offers: [
    {
      title: '[DÉMO] Offre A',
      need: NOTE,
      bundles: [
        {
          title: '[DÉMO] Ensemble A',
          description: NOTE,
          items: [
            { product: configurable, note: '[DÉMO] Précision' },
            { product: etude },
          ],
        },
      ],
    },
  ],
  faq: [{ question: '[DÉMO] Question de démonstration ?', answer: NOTE }],
})

// Visuels [DÉMO] de la collection (médiathèque) : visuel de la première offre et emplacements de
// blocs prévus par le contenu [DÉMO] du code, ajoutés seulement s'ils manquent.
{
  const doc = (await payload.findByID({
    collection: 'campaigns',
    id: demoCampaign,
    draft: true,
    depth: 0,
    ...system(),
  })) as unknown as { visuals?: unknown[] | null; offers?: { image?: unknown }[] | null }
  const offers = doc.offers ?? []
  const offerImage = offers.length > 0 && !offers[0].image
  const visuals = (doc.visuals ?? []).length === 0
  if (offerImage || visuals) {
    await payload.update({
      collection: 'campaigns',
      id: demoCampaign,
      data: {
        ...(visuals
          ? {
              visuals: [
                { slot: 'benefice-1', image: images.b },
                { slot: 'personnalisation', image: images.c },
              ],
            }
          : {}),
        ...(offerImage
          ? { offers: offers.map((offer, i) => (i === 0 ? { ...offer, image: images.d } : offer)) }
          : {}),
        _status: demoStatus,
      } as never,
      ...system(),
    })
  }
}

// Compositions proposées par les briefs des collections, en attente de validation : brouillon
// seulement, mêmes garde-fous que la démo (local et previews, jamais en production).
await loadCollectionProposals(payload)

console.log('Démo [DÉMO] prête (idempotent).')
process.exit(0)
