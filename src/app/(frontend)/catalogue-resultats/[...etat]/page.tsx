import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { catalogueMetadata, CatalogueView } from '@/components/views/CatalogueView'
import { DEFAULT_CATALOGUE_QUERY, fromStateSegments, isCatalogueVariant, toStateSegments } from '@/lib/catalogue-query'
import { searchProducts } from '@/lib/data'

type Props = { params: Promise<{ etat: string[] }> }

/**
 * Route interne des états du catalogue (recherche, filtres, pagination), atteinte uniquement par la
 * réécriture du proxy depuis `/catalogue?…` ; un accès direct répond 404 (src/proxy.ts). L'état est
 * un paramètre de chemin, lu hors Suspense : la page est prérendue à la demande puis mise en cache,
 * la liste est dans le HTML initial et une page hors limites répond une vraie 404 avant tout envoi
 * (même principe que les fiches produits). Canonical et robots : ceux de l'URL publique.
 */

/** Pages 2 et suivantes du catalogue sans filtre, prérendues au build (au moins un paramètre requis). */
export async function generateStaticParams() {
  const { totalPages } = await searchProducts(DEFAULT_CATALOGUE_QUERY)
  const pages = Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => index + 2)
  return (pages.length ? pages : [2]).map((page) => ({ etat: toStateSegments({ ...DEFAULT_CATALOGUE_QUERY, page }) }))
}

/** État valide et page existante : limites calculées sur le nombre réel de résultats, filtres compris. */
const load = async (params: Props['params']) => {
  const query = fromStateSegments((await params).etat)
  if (!query) return null
  const results = await searchProducts(query)
  // Recherche ou filtres sans résultat : la première page reste un état légitime (200, noindex).
  if (query.page > Math.max(1, results.totalPages)) return null
  return { query, results }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const state = await load(params)
  if (!state) return {}
  const all = isCatalogueVariant(state.query) ? await searchProducts(DEFAULT_CATALOGUE_QUERY) : state.results
  return catalogueMetadata(state.query, all.totalDocs === 0)
}

export default async function CatalogueResultsPage({ params }: Props) {
  const state = await load(params)
  if (!state) notFound()
  return <CatalogueView query={state.query} results={state.results} />
}
