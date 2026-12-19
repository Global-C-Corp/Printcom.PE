import config from '@payload-config'
import { cacheLife, cacheTag } from 'next/cache'
import { getPayload, type Where } from 'payload'

import { QUOTE_CONTEXT_GROUPS } from '../../collections/QuoteRequests'
import { collectionTag, documentTag, globalTag } from '../cache-tags'
import { fromProduct, toImage, type ConfigImage, type Configurator } from '../configurator/index.ts'
import { normalizeQuery } from '../search'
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

// --- Catalogue ----------------------------------------------------------------------------------

export type CatalogueFacets = {
  categories: Term[]
  materials: Term[]
  finishes: Term[]
  usages: Term[]
}

export async function getCatalogueFacets(): Promise<CatalogueFacets> {
  'use cache'
  cacheLife('hours')
  cacheTag(collectionTag('categories'), collectionTag('materials'), collectionTag('finishes'), collectionTag('tags'))
  const client = await payload()
  const list = async (
    collection: 'categories' | 'materials' | 'finishes' | 'tags',
    where?: Where,
  ): Promise<Term[]> => {
    const result = await client.find({
      collection,
      ...PUBLIC,
      where,
      depth: 0,
      pagination: false,
      sort: collection === 'categories' ? ['order', 'title'] : 'title',
      select: collection === 'categories' ? { title: true, slug: true } : { title: true, slug: true, group: true },
    })
    return terms(result.docs)
  }
  const [categories, materials, finishes, usages] = await Promise.all([
    list('categories'),
    list('materials'),
    list('finishes'),
    list('tags', { group: { in: ['objectif', 'contexte'] } }),
  ])
  return { categories, materials, finishes, usages }
}

export const CATALOGUE_PAGE_SIZE = 24

export type CatalogueQuery = {
  q: string
  famille: string
  supports: string[]
  finitions: string[]
  usages: string[]
  page: number
}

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

export type ProductPage = {
  id: number
  slug: string
  title: string
  updatedAt: string
  family: { slug: string; title: string; href: string } | null
  images: ConfigImage[]
  content: unknown
  materials: Term[]
  finishes: Term[]
  technologies: Term[]
  related: Card[]
  configurator: Configurator
  seo: Seo
}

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
      content: true,
      materials: true,
      finishes: true,
      technologies: true,
      relatedProducts: true,
      configurationSteps: true,
      configurationExclusions: true,
      seo: true,
    },
    populate: {
      media: MEDIA,
      categories: { title: true, slug: true },
      materials: { title: true, slug: true, image: true },
      finishes: { title: true, slug: true, image: true },
      technologies: { title: true, slug: true },
      products: { title: true, slug: true, images: true },
      campaigns: { title: true, slug: true },
    },
  })
  const product = found.docs[0]
  if (!product) return null
  const category = product.category as Related
  return {
    id: product.id,
    slug: product.slug,
    title: product.title,
    updatedAt: product.updatedAt,
    family: populated<{ slug: string; title: string }>(category)
      ? { slug: category.slug, title: category.title, href: paths.category(category.slug) }
      : null,
    images: (product.images ?? []).map(toImage).filter((image): image is ConfigImage => Boolean(image)),
    content: product.content ?? null,
    materials: terms(product.materials),
    finishes: terms(product.finishes),
    technologies: terms(product.technologies),
    related: cards(product.relatedProducts),
    configurator: fromProduct(product),
    seo: toSeo(product.seo),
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

export type CampaignPage = {
  slug: string
  title: string
  startDate: string | null
  endDate: string | null
  image: ConfigImage | null
  content: unknown
  products: Card[]
  offers: {
    title: string
    need: string | null
    bundles: { title: string; description: string | null; items: { product: Card; note: string | null }[] }[]
  }[]
  faq: { question: string; answer: string }[]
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
      content: true,
      products: true,
      offers: true,
      faq: true,
      seo: true,
    },
    populate: {
      media: MEDIA,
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
    image: toImage(campaign.heroImage),
    content: campaign.content ?? null,
    products: cards(campaign.products),
    offers: (campaign.offers ?? []).map((offer) => ({
      title: offer.title,
      need: offer.need ?? null,
      bundles: (offer.bundles ?? []).map((bundle) => ({
        title: bundle.title,
        description: bundle.description ?? null,
        items: (bundle.items ?? []).flatMap((item) =>
          populated<CardSource>(item.product) ? [{ product: toCard(item.product), note: item.note ?? null }] : [],
        ),
      })),
    })),
    faq: (campaign.faq ?? []).map(({ question, answer }) => ({ question, answer })),
    seo: toSeo(campaign.seo),
  }
}

// --- Expertises ---------------------------------------------------------------------------------

export type ExpertisePage = {
  intro: Record<'solutions' | 'services' | 'supports' | 'finitions' | 'technologies', unknown>
  materials: Term[]
  finishes: Term[]
  technologies: Term[]
  updatedAt: string | null
}

/** Aucune section à afficher : ni introduction publiée ni terme publié. */
export const expertiseEmpty = (page: ExpertisePage): boolean =>
  !Object.values(page.intro).some(Boolean) &&
  page.materials.length + page.finishes.length + page.technologies.length === 0

export async function getExpertise(): Promise<ExpertisePage> {
  'use cache'
  cacheLife('hours')
  cacheTag(globalTag('expertise'), collectionTag('materials'), collectionTag('finishes'), collectionTag('technologies'), collectionTag('products'), collectionTag('categories'), collectionTag('campaigns'))
  const client = await payload()
  const list = async (collection: 'materials' | 'finishes' | 'technologies') =>
    terms(
      (
        await client.find({
          collection,
          ...PUBLIC,
          depth: 0,
          pagination: false,
          sort: 'title',
          select: { title: true, slug: true, group: true, description: true } as never,
        })
      ).docs,
    )
  const [page, materials, finishes, technologies] = await Promise.all([
    client.findGlobal({
      slug: 'expertise',
      ...PUBLIC,
      depth: 1,
      populate: {
        products: { title: true, slug: true },
        categories: { title: true, slug: true },
        campaigns: { title: true, slug: true },
      },
    }),
    list('materials'),
    list('finishes'),
    list('technologies'),
  ])
  const published = page._status === 'published'
  return {
    intro: {
      solutions: published ? page.solutions : null,
      services: published ? page.services : null,
      supports: published ? page.supports : null,
      finitions: published ? page.finitions : null,
      technologies: published ? page.technologies : null,
    },
    materials,
    finishes,
    technologies,
    updatedAt: published ? (page.updatedAt ?? null) : null,
  }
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
  products: { slug: string; updatedAt: string; noindex: boolean }[]
  families: { slug: string; updatedAt: string; noindex: boolean; empty: boolean }[]
  campaigns: { slug: string; updatedAt: string; noindex: boolean }[]
  expertise: { updatedAt: string | null; empty: boolean }
}

const noindexOf = (seo: unknown): boolean => Boolean((seo as { noindex?: boolean | null } | null)?.noindex)

/** Contenus publiés pour le sitemap : trois requêtes, plus la page Expertises déjà mise en cache. */
export async function getSitemapSource(): Promise<SitemapSource> {
  'use cache'
  cacheLife('hours')
  cacheTag(collectionTag('products'), collectionTag('categories'), collectionTag('campaigns'), globalTag('expertise'))
  const client = await payload()
  const list = { ...PUBLIC, depth: 0, pagination: false } as const
  const [products, categories, campaigns, expertise] = await Promise.all([
    client.find({ collection: 'products', ...list, select: { slug: true, updatedAt: true, seo: true, category: true } }),
    client.find({ collection: 'categories', ...list, select: { slug: true, updatedAt: true, seo: true } }),
    client.find({ collection: 'campaigns', ...list, select: { slug: true, updatedAt: true, seo: true } }),
    getExpertise(),
  ])
  const filled = new Set(
    products.docs.map((doc) => (typeof doc.category === 'object' && doc.category ? doc.category.id : doc.category)),
  )
  return {
    products: products.docs.map((doc) => ({ slug: doc.slug, updatedAt: doc.updatedAt, noindex: noindexOf(doc.seo) })),
    families: categories.docs.map((doc) => ({
      slug: doc.slug,
      updatedAt: doc.updatedAt,
      noindex: noindexOf(doc.seo),
      empty: !filled.has(doc.id),
    })),
    campaigns: campaigns.docs.map((doc) => ({ slug: doc.slug, updatedAt: doc.updatedAt, noindex: noindexOf(doc.seo) })),
    expertise: { updatedAt: expertise.updatedAt, empty: expertiseEmpty(expertise) },
  }
}

// --- Devis --------------------------------------------------------------------------------------

export type QuoteContextOption = { id: number; title: string; group: (typeof QUOTE_CONTEXT_GROUPS)[number] }

/** Tags publiés qui décrivent une demande : statut fichier, quantité, délai (Partie III). */
export async function getQuoteContext(): Promise<QuoteContextOption[]> {
  'use cache'
  cacheLife('hours')
  cacheTag(collectionTag('tags'))
  const client = await payload()
  const result = await client.find({
    collection: 'tags',
    ...PUBLIC,
    where: { group: { in: [...QUOTE_CONTEXT_GROUPS] } },
    depth: 0,
    pagination: false,
    sort: 'title',
    select: { title: true, group: true },
  })
  return result.docs.map((tag) => ({
    id: tag.id,
    title: tag.title,
    group: tag.group as QuoteContextOption['group'],
  }))
}
