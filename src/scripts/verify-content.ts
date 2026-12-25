/**
 * Contrôles ciblés des gates Phase 02 / MOD-016 et Phase 03 (configurateur, devis), et des réponses
 * facultatives du formulaire de devis (RFQ recentré, 25/12/2026), sur une base locale fraîchement
 * migrée, sans démo.
 * Usage : pnpm verify:content (DATABASE_URL doit pointer vers une base locale).
 * Crée des documents temporaires préfixés « zz-verif » puis les supprime.
 */
import assert from 'node:assert/strict'

import { sql } from '@payloadcms/db-postgres'
import { getPayload, type CollectionSlug, type Payload } from 'payload'

import { up as seedTaxonomy } from '../migrations/20261219_041546_phase02_seed_taxonomy'
import { up as seedGoodies } from '../migrations/20261222_215729_phase05_goodies_products'
import config from '../payload.config'

const databaseUrl =
  process.env.PAYLOAD_DB_DIRECT === '1'
    ? process.env.DATABASE_URL_UNPOOLED
    : process.env.DATABASE_URL
const host = databaseUrl ? new URL(databaseUrl).hostname : ''
if (process.env.VERCEL || !['localhost', '127.0.0.1'].includes(host)) {
  console.error('Refusé : ce script ne s’exécute que sur une base locale.')
  process.exit(1)
}

const EXPECTED: Record<string, number> = {
  categories: 9,
  // 79 produits du seed Phase 02 + 13 produits Goodies (migration phase05_goodies_products).
  products: 92,
  // Seed Phase 02 + 33 termes du référentiel technique V2 (migration phase05_taxonomy_v2_data) :
  // 15 matières, 14 finitions, 4 technologies, tous en brouillon.
  materials: 41,
  finishes: 38,
  technologies: 12,
  tags: 31,
  campaigns: 4,
}

const results: string[] = []
const check = async (label: string, fn: () => Promise<void>) => {
  await fn()
  results.push(`✔ ${label}`)
}

/** Attend un rejet et renvoie son message (pour contrôler le texte affiché à l'éditeur). */
const rejects = async (fn: () => Promise<unknown>): Promise<string> => {
  try {
    await fn()
  } catch (error) {
    const err = error as { message?: string; data?: { errors?: { message: string }[] } }
    return [err.message, ...(err.data?.errors ?? []).map((e) => e.message)].join(' | ')
  }
  throw new assert.AssertionError({ message: 'Rejet attendu, opération acceptée.' })
}

const countAll = (payload: Payload, collection: CollectionSlug) =>
  payload
    .find({ collection, draft: true, limit: 0, depth: 0, overrideAccess: true })
    .then((r) => r.totalDocs)

const payload = await getPayload({ config })
const created: { collection: CollectionSlug; id: number | string }[] = []
const track = <T extends { id: number | string }>(collection: CollectionSlug, doc: T): T => {
  created.unshift({ collection, id: doc.id })
  return doc
}

try {
  await check('seed : comptes exacts de la Partie III', async () => {
    for (const [collection, expected] of Object.entries(EXPECTED)) {
      assert.equal(await countAll(payload, collection as CollectionSlug), expected, collection)
    }
  })

  await check('seed : aucun terme publié automatiquement', async () => {
    for (const collection of Object.keys(EXPECTED) as CollectionSlug[]) {
      const { totalDocs } = await payload.count({
        collection,
        where: { _status: { equals: 'published' } },
        overrideAccess: true,
      })
      assert.equal(totalDocs, 0, collection)
    }
  })

  await check('seed : rejoué sans doublon ni écrasement (taxonomie et produits Goodies)', async () => {
    const req = { payload } as never
    const db = (payload.db as unknown as { drizzle: unknown }).drizzle
    await seedTaxonomy({ db, payload, req } as never)
    await seedGoodies({ db, payload, req } as never)
    for (const [collection, expected] of Object.entries(EXPECTED)) {
      assert.equal(await countAll(payload, collection as CollectionSlug), expected, collection)
    }
  })

  await check(
    'seed : aucune compatibilité technique déduite hors des 558 relations validées (V2)',
    async () => {
      // Relations techniques : uniquement l'import validé du référentiel V2 (phase05_taxonomy_v2_data).
      const drizzle = (
        payload.db as unknown as { drizzle: { execute: (query: unknown) => Promise<unknown> } }
      ).drizzle
      const { rows } = (await drizzle.execute(
        sql`select path, count(*)::int as n from products_rels
          where path in ('materials', 'finishes', 'technologies') group by path`,
      )) as { rows: { path: string; n: number }[] }
      const counts = Object.fromEntries(rows.map((row) => [row.path, row.n]))
      assert.deepEqual(counts, { materials: 201, finishes: 176, technologies: 181 })
      const { totalDocs } = await payload.count({
        collection: 'products',
        where: { tags: { exists: true } },
        overrideAccess: true,
      })
      assert.equal(totalDocs, 0, 'tags')
    },
  )

  const admin = track(
    'users',
    await payload.create({
      collection: 'users',
      data: {
        email: 'zz-verif-admin@example.invalid',
        password: crypto.randomUUID(),
        role: 'admin',
      },
    }),
  )
  const editor = track(
    'users',
    await payload.create({
      collection: 'users',
      data: {
        email: 'zz-verif-editor@example.invalid',
        password: crypto.randomUUID(),
        role: 'editor',
      },
    }),
  )
  const asAdmin = { user: admin, overrideAccess: false } as const
  const asEditor = { user: editor, overrideAccess: false } as const
  const anonymous = { overrideAccess: false } as const

  await check('anonyme (API locale) : aucun brouillon visible', async () => {
    for (const collection of Object.keys(EXPECTED) as CollectionSlug[]) {
      const { totalDocs } = await payload.find({ collection, limit: 0, ...anonymous })
      assert.equal(totalDocs, 0, collection)
    }
    await rejects(() => payload.findVersions({ collection: 'products', limit: 1, ...anonymous }))
  })

  const material = track(
    'materials',
    await payload.create({
      collection: 'materials',
      data: { title: 'ZZ Vérif Matière', group: 'papier', _status: 'draft' },
      draft: true,
      ...asAdmin,
    }),
  )
  const category = track(
    'categories',
    await payload.create({
      collection: 'categories',
      data: { title: 'ZZ Vérif Famille', slug: 'zz-verif-famille', _status: 'published' },
      ...asAdmin,
    }),
  )

  await check('slug : généré en ASCII depuis le titre', async () => {
    assert.equal(material.slug, 'zz-verif-matiere')
  })

  const product = track(
    'products',
    await payload.create({
      collection: 'products',
      data: {
        title: 'ZZ Vérif Produit',
        category: category.id,
        materials: [material.id],
        _status: 'draft',
      },
      draft: true,
      ...asEditor,
    }),
  )

  await check('éditeur : brouillon autorisé, publication refusée (D3)', async () => {
    const message = await rejects(() =>
      payload.update({
        collection: 'products',
        id: product.id,
        data: { _status: 'published' },
        ...asEditor,
      }),
    )
    assert.match(message, /Seul un administrateur peut publier/)
  })

  await check('éditeur : création de référentiel refusée (gouvernance MOD-016)', async () => {
    await rejects(() =>
      payload.create({
        collection: 'tags',
        data: { title: 'ZZ Vérif Tag', group: 'objectif' },
        draft: true,
        ...asEditor,
      }),
    )
  })

  await check(
    'slug réservé « goodies », doublon de slug et doublon de libellé refusés',
    async () => {
      const reserved = await rejects(() =>
        payload.create({
          collection: 'products',
          data: { title: 'Goodies' },
          draft: true,
          ...asAdmin,
        }),
      )
      assert.match(reserved, /réservé/)
      await rejects(() =>
        payload.create({
          collection: 'products',
          data: { title: 'ZZ Autre', slug: 'zz-verif-produit' },
          draft: true,
          ...asAdmin,
        }),
      )
      const duplicate = await rejects(() =>
        payload.create({
          collection: 'products',
          data: { title: 'cartes DE visité' },
          draft: true,
          ...asAdmin,
        }),
      )
      assert.match(duplicate, /Doublon/)
    },
  )

  await check('produit non associable à lui-même', async () => {
    const message = await rejects(() =>
      payload.update({
        collection: 'products',
        id: product.id,
        data: { relatedProducts: [product.id] },
        draft: true,
        ...asAdmin,
      }),
    )
    assert.match(message, /lui-même/)
  })

  await check(
    'publication admin : visible par l’anonyme, référentiel brouillon non peuplé',
    async () => {
      await payload.update({
        collection: 'products',
        id: product.id,
        data: { _status: 'published' },
        ...asAdmin,
      })
      const { docs } = await payload.find({
        collection: 'products',
        where: { slug: { equals: 'zz-verif-produit' } },
        depth: 1,
        ...anonymous,
      })
      assert.equal(docs.length, 1)
      const materials = (docs[0].materials ?? []) as unknown[]
      assert.ok(
        materials.every((value) => typeof value !== 'object' || value === null),
        'un support en brouillon ne doit pas être peuplé',
      )
      assert.equal((docs[0].category as { title?: string })?.title, 'ZZ Vérif Famille')
    },
  )

  await check('suppression d’un terme référencé refusée (message en français)', async () => {
    const message = await rejects(() =>
      payload.delete({ collection: 'materials', id: material.id, ...asAdmin }),
    )
    assert.match(message, /Suppression impossible.*1 produit/)
    const family = await rejects(() =>
      payload.delete({ collection: 'categories', id: category.id, ...asAdmin }),
    )
    assert.match(family, /Suppression impossible/)
  })

  await check('dépublication : de nouveau invisible pour l’anonyme', async () => {
    await payload.update({
      collection: 'products',
      id: product.id,
      data: { _status: 'draft' },
      ...asAdmin,
    })
    const { totalDocs } = await payload.find({
      collection: 'products',
      where: { slug: { equals: 'zz-verif-produit' } },
      limit: 0,
      ...anonymous,
    })
    assert.equal(totalDocs, 0)
  })

  await check('configurateur : combinaison visant une clé inconnue refusée', async () => {
    const message = await rejects(() =>
      payload.update({
        collection: 'products',
        id: product.id,
        data: {
          configurationSteps: [{ dimension: 'format', options: [{ label: 'Format X' }] }, { dimension: 'support' }],
          configurationExclusions: [{ first: 'format:inconnu', second: 'support:zz-verif-matiere' }],
        },
        draft: true,
        ...asAdmin,
      }),
    )
    assert.match(message, /format:format-x/)
  })

  await check('configurateur : option spécifique sans libellé refusée', async () => {
    const message = await rejects(() =>
      payload.update({
        collection: 'products',
        id: product.id,
        data: { configurationSteps: [{ dimension: 'option', options: [{ label: 'Choix' }] }] },
        draft: true,
        ...asAdmin,
      }),
    )
    assert.match(message, /libellé/i)
  })

  await check('configurateur : configuration valide acceptée, clés générées', async () => {
    const updated = await payload.update({
      collection: 'products',
      id: product.id,
      data: {
        configurationSteps: [{ dimension: 'format', options: [{ label: 'Format X' }] }, { dimension: 'support' }],
        configurationExclusions: [{ first: 'format:format-x', second: 'support:zz-verif-matiere' }],
      },
      draft: true,
      ...asAdmin,
    })
    assert.equal(updated.configurationSteps?.[0]?.options?.[0]?.key, 'format-x')
  })

  const submissionId = crypto.randomUUID()
  const quote = track(
    'quote-requests',
    await payload.create({
      collection: 'quote-requests',
      data: {
        name: 'ZZ Vérif',
        company: 'ZZ Vérif',
        email: 'zz@example.invalid',
        status: 'gagne',
        submissionId,
        // Réponses facultatives du prospect (formulaire public), conservées.
        fileStatus: 'accompagnement',
        timing: 'date-precise',
        desiredDate: '2027-03-15T12:00:00.000Z',
      },
      ...anonymous,
      user: null,
    }),
  )

  await check('devis : création par l’endpoint (API locale), référence serveur, statut imposé', async () => {
    assert.match(quote.reference ?? '', /^DV-\d{8}-[A-Z2-9]{6}$/)
    assert.equal(quote.status, 'nouveau')
  })

  await check('devis : lecture refusée à l’anonyme, réservée à l’équipe', async () => {
    await rejects(() => payload.find({ collection: 'quote-requests', limit: 1, ...anonymous }))
    const { totalDocs } = await payload.find({ collection: 'quote-requests', limit: 0, ...asEditor })
    assert.ok(totalDocs >= 1)
  })

  await check('devis : suppression réservée à l’admin, identifiant d’envoi unique', async () => {
    await rejects(() => payload.delete({ collection: 'quote-requests', id: quote.id, ...asEditor }))
    await rejects(() =>
      payload.create({
        collection: 'quote-requests',
        data: { name: 'ZZ Vérif', company: 'ZZ Vérif', email: 'zz@example.invalid', status: 'nouveau', submissionId },
        overrideAccess: true,
      }),
    )
  })

  // --- Formulaire public et contexte historique (RFQ recentré, 25/12/2026) ------------------------

  await check('devis : réponses facultatives du prospect conservées', async () => {
    const stored = await payload.findByID({ collection: 'quote-requests', id: quote.id, overrideAccess: true })
    assert.equal(stored.fileStatus, 'accompagnement')
    assert.equal(stored.timing, 'date-precise')
    assert.equal(stored.desiredDate, '2027-03-15T12:00:00.000Z')
    assert.deepEqual(stored.context ?? [], [])
  })

  await check('devis : contexte historique (tags, brouillons compris) préservé à la modification', async () => {
    const { docs: tags } = await payload.find({
      collection: 'tags',
      where: { group: { in: ['statut_fichier', 'quantite', 'delai'] } },
      draft: true,
      limit: 2,
      depth: 0,
      overrideAccess: true,
    })
    assert.equal(tags.length, 2)
    const ids = tags.map((tag) => tag.id)
    // Demande antérieure au 25/12/2026 : tags choisis avec l'ancien formulaire.
    const legacy = track(
      'quote-requests',
      await payload.create({
        collection: 'quote-requests',
        data: {
          name: 'ZZ Vérif',
          company: 'ZZ Vérif historique',
          email: 'zz@example.invalid',
          status: 'nouveau',
          context: ids,
        },
        depth: 0,
        overrideAccess: true,
      }),
    )
    const after = await payload.update({
      collection: 'quote-requests',
      id: legacy.id,
      data: { status: 'qualifie' },
      depth: 0,
      ...asEditor,
    })
    assert.equal(after.status, 'qualifie')
    assert.deepEqual(after.context, ids)
  })
} finally {
  for (const { collection, id } of created) {
    if (collection === 'products') {
      // Les combinaisons du configurateur référencent les supports : retirées en même temps.
      const data = { materials: [], configurationSteps: [], configurationExclusions: [] }
      await payload.update({ collection, id, data, overrideAccess: true, draft: true })
      await payload.update({ collection, id, data, overrideAccess: true })
    }
    await payload.delete({ collection, id, overrideAccess: true }).catch((error: Error) => {
      console.error(`Nettoyage ${collection}#${id} : ${error.message}`)
    })
  }
}

console.log(results.join('\n'))
console.log(`\n${results.length} contrôles réussis.`)
process.exit(0)
