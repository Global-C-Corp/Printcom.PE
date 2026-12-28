import type { Metadata } from 'next'

import { catalogueMetadata, CatalogueView } from '@/components/views/CatalogueView'
import { DEFAULT_CATALOGUE_QUERY } from '@/lib/catalogue-query'
import { searchProducts } from '@/lib/data'

/**
 * `/catalogue` sans paramètre : page statique, première page de la liste dans le HTML initial,
 * invalidée par les tags des hooks Payload. Recherche, filtres et pagination (`/catalogue?…`) sont
 * réécrits par le proxy vers la route interne `catalogue-resultats` : cette page ne lit jamais
 * `searchParams`, ce qui la garderait en attente de la requête (liste envoyée en flux, après la page).
 */
export async function generateMetadata(): Promise<Metadata> {
  const results = await searchProducts(DEFAULT_CATALOGUE_QUERY)
  return catalogueMetadata(DEFAULT_CATALOGUE_QUERY, results.totalDocs === 0)
}

export default async function CataloguePage() {
  const results = await searchProducts(DEFAULT_CATALOGUE_QUERY)
  return <CatalogueView query={DEFAULT_CATALOGUE_QUERY} results={results} />
}
