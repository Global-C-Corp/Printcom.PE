import config from '@payload-config'
import { cacheLife, cacheTag } from 'next/cache'
import { getPayload, type Where } from 'payload'

import { collectionTag, documentTag } from '../cache-tags'
import type { CatalogueQuery } from '../catalogue-query.ts'
import { toImage, type ConfigImage } from '../configurator/index.ts'
import type { TechnicalDetail, TechnicalTerm } from '../product/technical.ts'
import { LEGAL_PAGES, type LegalPageKey } from '../legal'
import { normalizeQuery } from '../search'
import { hasCampaignContent } from '../campaign-content/index.ts'
import { hasCategoryContent } from '../category-content/index.ts'
import { inUse, linkedIds } from '../facets.ts'
import { discoveryGroups } from '../home-content/index.ts'
import { hasProductContent } from '../product-content/index.ts'
import { familyEmpty } from '../seo/metadata.ts'
import { paths } from '../urls'

/**
 * Lectures publiques (MOD-016 A) : API locale Payload, jamais d'appel HTTP interne.
 * `overrideAccess: false` sans utilisateur : la règle `publishedOrStaff` ne renvoie que le contenu
 * publié, relations comprises (un terme en brouillon n'est pas peuplé). Projections ciblées,
 * profondeur bornée, une requête par liste (jamais par carte). Résultats mis en cache par
 * 'use cache' + cacheTag, invalidés par les hooks Payload (src/hooks/revalidate.ts).
 */

const payload = () => getPayload({ config })

const PUBLIC = { overrideAccess: false } as const

// `filename` est requis : Payload calcule l'URL du fichier à partir de lui.
const MEDIA = { url: true, filename: true, alt: true, width: true, height: true } as const

export type Card = { slug: string; title: string; href: string; image: ConfigImage | null }

/** Image de la médiathèque avec sa mention d'attribution (champ « Mention d’attribution (publique) » ; « Droits et licence (interne) » jamais sélectionné). */
export type Visual = ConfigImage & { credit: string | null }

const toVisual = (value: unknown): Visual | null => {
  const image = toImage(value)
  if (!image) return null
  const credit = (value as { credit?: string | null }).credit?.trim()
  return { ...image, credit: credit || null }
}

export type Term = { slug: string; title: string; group?: string | null; description?: string | null }

type Related = { slug?: string | null; title?: string | null } | number | string | null | undefined

/** Relation peuplée (publiée) uniquement. */
const populated = <T extends { slug?: string | null }>(value: unknown): value is T =>
  typeof value === 'object' && value !== null && Boolean((value as T).slug)

/** Cartes des seules relations peuplées (un produit non publié reste un identifiant). */
const cards = (values: unknown): Card[] =>
  (Array.isArray(values) ? values : []).flatMap((value) => (populated<CardSource>(value) ? [toCard(value)] : []))

const firstImage = (images: unknown): ConfigImage | null =>
  Array.isArray(images) ? (images.map(toImage).find(Boolean) ?? null) : null

type CardSource = { slug?: string | null; title?: string | null; images?: unknown }

const toCard = (doc: CardSource): Card => ({
  slug: doc.slug as string,
  title: doc.title ?? '',
  href: paths.product(doc.slug as string),
  image: firstImage(doc.images),
})

const terms = (values: unknown): Term[] =>
  (Array.isArray(values) ? values : []).filter(populated<Term>).map((term) => ({
    slug: term.slug,
    title: term.title,
    group: term.group ?? null,
    description: term.description ?? null,
  }))

// --- Navigation ---------------------------------------------------------------------------------

export type NavFamily = { slug: string; title: string; href: string; products: { title: string; href: string }[] }

/** Familles et noms des produits publiés : deux requêtes pour tout le menu. */
export async function getNavigation(): Promise<NavFamily[]> {
  'use cache'
  cacheLife('hours')
  cacheTag(collectionTag('categories'), collectionTag('products'))
  const client = await payload()
  const [categories, products] = await Promise.all([
    client.find({
      collection: 'categories',
      ...PUBLIC,
      depth: 0,
      pagination: false,
      sort: ['order', 'title'],
      select: { title: true, slug: true },
    }),
    client.find({
      collection: 'products',
      ...PUBLIC,
      depth: 0,
      pagination: false,
      sort: ['order', 'title'],
      select: { title: true, slug: true, category: true },
    }),
  ])
  return categories.docs.map((category) => ({
    slug: category.slug,
    title: category.title,
    href: paths.category(category.slug),
    products: products.docs
      .filter((product) => product.category === category.id)
      .map((product) => ({ title: product.title, href: paths.product(product.slug) })),
  }))
}

/** Familles publiées avec leur image (médiathèque) : cartes de la homepage V7, une requête. */
export async function getFamilyCards(): Promise<Card[]> {
  'use cache'
  cacheLife('hours')
  cacheTag(collectionTag('categories'), collectionTag('media'))
  const client = await payload()
  const result = await client.find({
    collection: 'categories',
    ...PUBLIC,
    depth: 1,
    pagination: false,
    sort: ['order', 'title'],
    select: { title: true, slug: true, image: true },
    populate: { media: MEDIA },
  })
  return result.docs.map((doc) => ({
    slug: doc.slug,
    title: doc.title,
    href: paths.category(doc.slug),
    image: toImage(doc.image),
  }))
}

/**
 * Product Discovery V3 (homepage, section 02) : tous les produits publiés, groupés par slug de famille, avec
 * leur premier visuel. Une requête pour toute la section ; famille non publiée = relation non
 * peuplée, produits ignorés. Fiches [DÉMO] exclues par sécurité (brouillons sur les previews,
 * absentes de la production).
 */
export async function getDiscoveryProducts(): Promise<Record<string, Card[]>> {
  'use cache'
  cacheLife('hours')
  cacheTag(collectionTag('categories'), collectionTag('products'), collectionTag('media'))
  const client = await payload()
  const result = await client.find({
    collection: 'products',
    ...PUBLIC,
    depth: 1,
    pagination: false,
    sort: ['order', 'title'],
    select: { title: true, slug: true, images: true, category: true },
    populate: { media: MEDIA, categories: { slug: true } },
  })
  return discoveryGroups(
    result.docs.map((doc) => ({
      family: populated<{ slug: string }>(doc.category) ? doc.category.slug : null,
      card: toCard(doc),
    })),
  )
}

// --- Catalogue ----------------------------------------------------------------------------------

export type CatalogueFacets = {
  categories: Term[]
  materials: Term[]
  finishes: Term[]
  usages: Term[]
}

/**
 * Familles et filtres du catalogue. Supports, finitions et usages : seuls les termes publiés reliés
 * à au moins un produit publié (calcul dynamique, `src/lib/facets.ts`) ; les familles restent toutes
 * listées (navigation vers leurs pages). Cinq requêtes en parallèle, mises en cache ensemble ; le tag
 * des produits actualise les filtres à chaque publication ou dépublication d'une fiche.
 */
export async function getCatalogueFacets(): Promise<CatalogueFacets> {
  'use cache'
  cacheLife('hours')
  cacheTag(
    collectionTag('categories'),
    collectionTag('materials'),
    collectionTag('finishes'),
    collectionTag('tags'),
    collectionTag('products'),
  )
  const client = await payload()
  const list = async (collection: 'categories' | 'materials' | 'finishes' | 'tags', where?: Where) => {
    const result = await client.find({
      collection,
      ...PUBLIC,
      where,
      depth: 0,
      pagination: false,
      sort: collection === 'categories' ? ['order', 'title'] : 'title',
      select: collection === 'categories' ? { title: true, slug: true } : { title: true, slug: true, group: true },
    })
    return result.docs
  }
  const [categories, materials, finishes, usages, products] = await Promise.all([
    list('categories'),
    list('materials'),
    list('finishes'),
    list('tags', { group: { in: ['objectif', 'contexte'] } }),
    // Produits affichables (même lecture publique que le catalogue) : identifiants de leurs termes seulement.
    client.find({
      collection: 'products',
      ...PUBLIC,
      depth: 0,
      pagination: false,
      select: { materials: true, finishes: true, tags: true },
    }),
  ])
  return {
    categories: terms(categories),
    materials: terms(inUse(materials, linkedIds(products.docs, 'materials'))),
    finishes: terms(inUse(finishes, linkedIds(products.docs, 'finishes'))),
    usages: terms(inUse(usages, linkedIds(products.docs, 'tags'))),
  }
}

export const CATALOGUE_PAGE_SIZE = 24

/** Requête du catalogue : définie dans un module pur, partagé avec le proxy (src/lib/catalogue-query.ts). */
export type { CatalogueQuery }

export type CataloguePage = { cards: Card[]; page: number; totalPages: number; totalDocs: number }

/** Recherche simple PostgreSQL (titre et synonymes), filtres sur relations validées, pagination serveur. */
export async function searchProducts(query: CatalogueQuery): Promise<CataloguePage> {
  'use cache'
  cacheLife('hours')
  cacheTag(collectionTag('products'), collectionTag('categories'), collectionTag('materials'), collectionTag('finishes'), collectionTag('tags'), collectionTag('media'))
  const and: Where[] = []
  const terms = normalizeQuery(query.q)
  if (terms) and.push({ searchText: { like: terms } })
  if (query.famille) and.push({ 'category.slug': { equals: query.famille } })
  if (query.supports.length) and.push({ 'materials.slug': { in: query.supports } })
  if (query.finitions.length) and.push({ 'finishes.slug': { in: query.finitions } })
  if (query.usages.length) and.push({ 'tags.slug': { in: query.usages } })
  const client = await payload()
  const result = await client.find({
    collection: 'products',
    ...PUBLIC,
    where: and.length ? { and } : undefined,
    depth: 1,
    limit: CATALOGUE_PAGE_SIZE,
    page: query.page,
    sort: ['order', 'title'],
    select: { title: true, slug: true, images: true },
    populate: { media: MEDIA },
  })
  return {
    cards: result.docs.map(toCard),
    page: result.page ?? 1,
    totalPages: result.totalPages,
    totalDocs: result.totalDocs,
  }
}

// --- Familles -----------------------------------------------------------------------------------

export type FamilyPage = {
  slug: string
  title: string
  description: string | null
  image: ConfigImage | null
  seo: Seo
  products: Card[]
}

export type Seo = { title?: string | null; description?: string | null; image?: ConfigImage | null; noindex?: boolean | null }

const toSeo = (seo: unknown): Seo => {
  const value = (seo ?? {}) as { title?: string | null; description?: string | null; image?: unknown; noindex?: boolean | null }
  return { title: value.title, description: value.description, image: toImage(value.image), noindex: value.noindex }
}

export async function getFamily(slug: string): Promise<FamilyPage | null> {
  'use cache'
  cacheLife('hours')
  cacheTag(documentTag('categories', slug), collectionTag('products'), collectionTag('media'))
  const client = await payload()
  const found = await client.find({
    collection: 'categories',
    ...PUBLIC,
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
    select: { title: true, slug: true, description: true, image: true, seo: true },
    populate: { media: MEDIA },
  })
  const category = found.docs[0]
  if (!category) return null
  const products = await client.find({
    collection: 'products',
    ...PUBLIC,
    where: { category: { equals: category.id } },
    depth: 1,
    pagination: false,
    sort: ['order', 'title'],
    select: { title: true, slug: true, images: true },
    populate: { media: MEDIA },
  })
  return {
    slug: category.slug,
    title: category.title,
    description: category.description ?? null,
    image: toImage(category.image),
    seo: toSeo(category.seo),
    products: products.docs.map(toCard),
  }
}

// --- Produits -----------------------------------------------------------------------------------

/**
 * Fiche produit V5.1 (CDC MOD-002.A.R2) : données Payload publiées seulement. Les textes éditoriaux
 * (introduction, description et applications, FAQ, title et meta description) viennent de Git
 * (src/lib/product-content/) ; les champs éditoriaux de Payload ne sont pas lus.
 */
export type ProductPage = {
  id: number
  slug: string
  title: string
  updatedAt: string
  family: { slug: string; title: string; href: string } | null
  images: ConfigImage[]
  materials: TechnicalTerm[]
  finishes: TechnicalTerm[]
  technologies: TechnicalTerm[]
  related: Card[]
  collections: Card[]
  /** Image de partage et exclusion des moteurs (les title et description SEO viennent de Git). */
  seo: Pick<Seo, 'image' | 'noindex'>
}

type DetailSource = {
  term?: { relationTo?: string; value?: { id?: number | string } | number | string | null } | null
  variant?: string | null
  conditions?: string[] | null
}

/** Précisions techniques du produit, par terme (`materials:12`) : variantes et conditions. */
const detailsByTerm = (rows: unknown): Map<string, TechnicalDetail[]> => {
  const map = new Map<string, TechnicalDetail[]>()
  for (const row of (Array.isArray(rows) ? rows : []) as DetailSource[]) {
    const value = row.term?.value
    const id = typeof value === 'object' && value ? value.id : value
    if (!row.term?.relationTo || id === null || id === undefined) continue
    const key = `${row.term.relationTo}:${id}`
    map.set(key, [
      ...(map.get(key) ?? []),
      { variant: row.variant?.trim() || null, conditions: row.conditions ?? [] },
    ])
  }
  return map
}

/**
 * Termes techniques publiés, avec leur visuel de la médiathèque (réutilisé, jamais dupliqué) et
 * les précisions du produit (variantes, conditions) : une condition n'est jamais séparée du terme.
 */
const technicalTerms = (
  values: unknown,
  relation: 'materials' | 'finishes' | 'technologies',
  details: Map<string, TechnicalDetail[]>,
): TechnicalTerm[] =>
  (Array.isArray(values) ? values : [])
    .filter(populated<Term & { id: number | string; image?: unknown }>)
    .map((term) => ({
      slug: term.slug,
      title: term.title,
      group: term.group ?? null,
      description: term.description ?? null,
      image: toImage(term.image),
      details: details.get(`${relation}:${term.id}`) ?? [],
    }))

export async function getProduct(slug: string): Promise<ProductPage | null> {
  'use cache'
  cacheLife('hours')
  cacheTag(
    documentTag('products', slug),
    collectionTag('products'),
    collectionTag('categories'),
    collectionTag('materials'),
    collectionTag('finishes'),
    collectionTag('technologies'),
    collectionTag('campaigns'),
    collectionTag('media'),
  )
  const client = await payload()
  const found = await client.find({
    collection: 'products',
    ...PUBLIC,
    where: { slug: { equals: slug } },
    limit: 1,
    // 2 : produit → support/finition/produit associé → image.
    depth: 2,
    select: {
      title: true,
      slug: true,
      updatedAt: true,
      category: true,
      images: true,
      materials: true,
      finishes: true,
      technologies: true,
      technicalDetails: true,
      relatedProducts: true,
      seo: { image: true, noindex: true },
    },
    populate: {
      media: MEDIA,
      categories: { title: true, slug: true },
      materials: { title: true, slug: true, group: true, description: true, image: true },
      finishes: { title: true, slug: true, group: true, description: true, image: true },
      technologies: { title: true, slug: true, description: true },
      products: { title: true, slug: true, images: true },
      campaigns: { title: true, slug: true },
    },
  })
  const product = found.docs[0]
  if (!product) return null
  const category = product.category as Related
  const details = detailsByTerm(product.technicalDetails)
  // Collections publiées qui citent ce produit (liste de produits ou bundle) : une requête.
  const campaigns = await client.find({
    collection: 'campaigns',
    ...PUBLIC,
    where: {
      or: [
        { products: { equals: product.id } },
        { 'offers.bundles.items.product': { equals: product.id } },
      ],
    },
    depth: 1,
    pagination: false,
    sort: 'title',
    select: { title: true, slug: true, heroImage: true },
    populate: { media: MEDIA },
  })
  return {
    id: product.id,
    slug: product.slug,
    title: product.title,
    updatedAt: product.updatedAt,
    family: populated<{ slug: string; title: string }>(category)
      ? { slug: category.slug, title: category.title, href: paths.category(category.slug) }
      : null,
    images: (product.images ?? []).map(toImage).filter((image): image is ConfigImage => Boolean(image)),
    materials: technicalTerms(product.materials, 'materials', details),
    finishes: technicalTerms(product.finishes, 'finishes', details),
    technologies: technicalTerms(product.technologies, 'technologies', details),
    related: cards(product.relatedProducts),
    collections: campaigns.docs.map((doc) => ({
      slug: doc.slug,
      title: doc.title,
      href: paths.campaign(doc.slug),
      image: toImage(doc.heroImage),
    })),
    seo: { image: toImage(product.seo?.image), noindex: product.seo?.noindex },
  }
}

// --- Collections commerciales -------------------------------------------------------------------

export type CampaignCard = Card & { startDate: string | null; endDate: string | null }

export async function getCampaigns(): Promise<CampaignCard[]> {
  'use cache'
  cacheLife('hours')
  cacheTag(collectionTag('campaigns'), collectionTag('media'))
  const client = await payload()
  const result = await client.find({
    collection: 'campaigns',
    ...PUBLIC,
    depth: 1,
    pagination: false,
    sort: 'title',
    select: { title: true, slug: true, heroImage: true, startDate: true, endDate: true },
    populate: { media: MEDIA },
  })
  return result.docs.map((doc) => ({
    slug: doc.slug,
    title: doc.title,
    href: paths.campaign(doc.slug),
    image: toImage(doc.heroImage),
    startDate: doc.startDate ?? null,
    endDate: doc.endDate ?? null,
  }))
}

/**
 * Données Payload d'une landing Collection (architecture hybride, CDC T10) : les textes, la FAQ et
 * les métadonnées viennent de src/lib/campaign-content ; les champs « Contenu » et « Questions
 * fréquentes » de l'admin ne sont plus lus.
 */
export type CampaignPage = {
  slug: string
  title: string
  startDate: string | null
  endDate: string | null
  /** Visuel principal (hero). */
  image: Visual | null
  /** Visuels des blocs éditoriaux, par emplacement stable (slot) prévu par la landing codée. */
  visuals: Readonly<Record<string, Visual>>
  products: Card[]
  offers: {
    title: string
    need: string | null
    image: Visual | null
    bundles: { title: string; description: string | null; items: { product: Card; note: string | null }[] }[]
  }[]
  seo: Seo
}

export async function getCampaign(slug: string): Promise<CampaignPage | null> {
  'use cache'
  cacheLife('hours')
  cacheTag(documentTag('campaigns', slug), collectionTag('products'), collectionTag('media'))
  const client = await payload()
  const found = await client.find({
    collection: 'campaigns',
    ...PUBLIC,
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
    select: {
      title: true,
      slug: true,
      startDate: true,
      endDate: true,
      heroImage: true,
      visuals: true,
      products: true,
      offers: true,
      seo: true,
    },
    populate: {
      media: { ...MEDIA, credit: true },
      products: { title: true, slug: true, images: true },
      categories: { title: true, slug: true },
      campaigns: { title: true, slug: true },
    },
  })
  const campaign = found.docs[0]
  if (!campaign) return null
  return {
    slug: campaign.slug,
    title: campaign.title,
    startDate: campaign.startDate ?? null,
    endDate: campaign.endDate ?? null,
    image: toVisual(campaign.heroImage),
    visuals: Object.fromEntries(
      (campaign.visuals ?? []).flatMap((row) => {
        const visual = toVisual(row.image)
        return row.slot && visual ? [[row.slot, visual] as const] : []
      }),
    ),
    products: cards(campaign.products),
    offers: (campaign.offers ?? []).map((offer) => ({
      title: offer.title,
      need: offer.need ?? null,
      image: toVisual(offer.image),
      bundles: (offer.bundles ?? []).map((bundle) => ({
        title: bundle.title,
        description: bundle.description ?? null,
        items: (bundle.items ?? []).flatMap((item) =>
          populated<CardSource>(item.product) ? [{ product: toCard(item.product), note: item.note ?? null }] : [],
        ),
      })),
    })),
    seo: toSeo(campaign.seo),
  }
}

// --- Pages légales ------------------------------------------------------------------------------

export type LegalPage = {
  page: LegalPageKey
  title: string
  content: unknown
  notice: string | null
  href: string
  updatedAt: string
}

/** Pages légales publiées (au plus quatre), dans l'ordre de la liste fermée : une seule lecture. */
export async function getLegalPages(): Promise<LegalPage[]> {
  'use cache'
  cacheLife('hours')
  cacheTag(collectionTag('legal-pages'))
  const client = await payload()
  const result = await client.find({
    collection: 'legal-pages',
    ...PUBLIC,
    depth: 1,
    pagination: false,
    select: { page: true, title: true, content: true, notice: true, updatedAt: true },
    populate: {
      products: { title: true, slug: true },
      categories: { title: true, slug: true },
      campaigns: { title: true, slug: true },
    },
  })
  const order: string[] = LEGAL_PAGES.map((p) => p.value)
  return result.docs
    .map((doc) => ({
      page: doc.page,
      title: doc.title,
      content: doc.content,
      notice: doc.notice?.trim() || null,
      href: paths.legal(doc.page),
      updatedAt: doc.updatedAt,
    }))
    .sort((a, b) => order.indexOf(a.page) - order.indexOf(b.page))
}

export type PrivacyNotice = { text: string; label: string; href: string }

/** Mention sous le formulaire de devis : page Confidentialité publiée avec sa mention, sinon rien. */
export async function getPrivacyNotice(): Promise<PrivacyNotice | null> {
  const page = (await getLegalPages()).find((p) => p.page === 'confidentialite')
  return page?.notice ? { text: page.notice, label: page.title, href: page.href } : null
}

// --- Paramètres de routes et sitemap -------------------------------------------------------------

/**
 * Cache Components exige au moins un paramètre dans generateStaticParams. Sans contenu publié, cette
 * valeur réservée (hors SLUG_PATTERN) est prérendue en 404 ; les slugs publiés plus tard sont rendus
 * à la demande puis mis en cache. Les pages lisent `params` hors Suspense : notFound() répond 404.
 */
export const RESERVED_PARAM = '_'

/** Slugs publiés d'une collection (generateStaticParams). */
export async function getPublishedSlugs(collection: 'products' | 'categories' | 'campaigns'): Promise<string[]> {
  'use cache'
  cacheLife('hours')
  cacheTag(collectionTag(collection))
  const client = await payload()
  const result = await client.find({
    collection,
    ...PUBLIC,
    depth: 0,
    pagination: false,
    select: { slug: true } as never,
  })
  return result.docs.map((doc) => (doc as { slug: string }).slug)
}

export type SitemapSource = {
  products: { slug: string; updatedAt: string; noindex: boolean; empty: boolean }[]
  families: { slug: string; updatedAt: string; noindex: boolean; empty: boolean }[]
  campaigns: { slug: string; updatedAt: string; noindex: boolean; empty: boolean }[]
}

const noindexOf = (seo: unknown): boolean => Boolean((seo as { noindex?: boolean | null } | null)?.noindex)

/** Contenus publiés pour le sitemap : trois requêtes. */
export async function getSitemapSource(): Promise<SitemapSource> {
  'use cache'
  cacheLife('hours')
  cacheTag(collectionTag('products'), collectionTag('categories'), collectionTag('campaigns'))
  const client = await payload()
  const list = { ...PUBLIC, depth: 0, pagination: false } as const
  const [products, categories, campaigns] = await Promise.all([
    client.find({ collection: 'products', ...list, select: { slug: true, updatedAt: true, seo: true, category: true } }),
    client.find({ collection: 'categories', ...list, select: { slug: true, updatedAt: true, seo: true } }),
    client.find({ collection: 'campaigns', ...list, select: { slug: true, updatedAt: true, seo: true } }),
  ])
  const filled = new Set(
    products.docs.map((doc) => (typeof doc.category === 'object' && doc.category ? doc.category.id : doc.category)),
  )
  return {
    // Produit sans contenu éditorial dans Git : affiché, mais pas indexable (même règle que les familles).
    products: products.docs.map((doc) => ({
      slug: doc.slug,
      updatedAt: doc.updatedAt,
      noindex: noindexOf(doc.seo),
      empty: !hasProductContent(doc.slug),
    })),
    families: categories.docs.map((doc) => ({
      slug: doc.slug,
      updatedAt: doc.updatedAt,
      noindex: noindexOf(doc.seo),
      empty: familyEmpty({ hasProducts: filled.has(doc.id), editorial: hasCategoryContent(doc.slug) }),
    })),
    // Collection sans contenu validé dans Git : affichée, mais pas indexable (décision C4 A).
    campaigns: campaigns.docs.map((doc) => ({
      slug: doc.slug,
      updatedAt: doc.updatedAt,
      noindex: noindexOf(doc.seo),
      empty: !hasCampaignContent(doc.slug),
    })),
  }
}

// --- Devis --------------------------------------------------------------------------------------

export type QuoteProduct = { id: number; slug: string; title: string }

/**
 * Produits publiés d'une demande de devis (moteur unifié, T9) : une seule requête pour toutes les
 * lignes, projection minimale, jamais de cache (l'état de publication au moment de l'envoi fait foi).
 */
export async function getQuoteProducts(slugs: string[]): Promise<QuoteProduct[]> {
  if (slugs.length === 0) return []
  const client = await payload()
  const result = await client.find({
    collection: 'products',
    ...PUBLIC,
    where: { slug: { in: slugs } },
    depth: 0,
    limit: slugs.length,
    select: { slug: true, title: true },
  })
  return result.docs.map((doc) => ({ id: doc.id, slug: doc.slug, title: doc.title }))
}
