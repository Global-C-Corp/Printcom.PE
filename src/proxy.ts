import { NextResponse, type NextRequest } from 'next/server'

import {
  CATALOGUE_INVALID_PATH,
  CATALOGUE_RESULTS_PATH,
  isDefaultCatalogueQuery,
  parseCatalogueSearch,
  toStateSegments,
} from '@/lib/catalogue-query'

/**
 * Proxy Next.js limité au catalogue (remédiation SEO du 28/12/2026), sans accès aux données : lecture
 * des paramètres d'URL seulement, identique pour tous les visiteurs et tous les robots.
 *
 * - `/catalogue?…` avec recherche, filtre ou page : réécrit vers la route interne prérendue, l'URL
 *   affichée ne change pas. Paramètre `page` invalide : réécrit vers un état refusé (404).
 * - État par défaut (aucun filtre, page 1, paramètres inconnus seulement) : page statique.
 * - Accès direct à la route interne : 404, elle n'existe pas comme adresse publique.
 *
 * `/catalogue` sans aucun de ces paramètres ne passe pas par le proxy (voir `config.matcher`).
 */
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl
  const target = (path: string) => NextResponse.rewrite(new URL(path, request.url))
  if (pathname !== '/catalogue') return target(CATALOGUE_INVALID_PATH)
  const query = parseCatalogueSearch(searchParams)
  if (!query) return target(CATALOGUE_INVALID_PATH)
  if (isDefaultCatalogueQuery(query)) return NextResponse.next()
  return target(`${CATALOGUE_RESULTS_PATH}/${toStateSegments(query).join('/')}`)
}

export const config = {
  matcher: [
    '/catalogue-resultats/:path*',
    { source: '/catalogue', has: [{ type: 'query', key: 'q' }] },
    { source: '/catalogue', has: [{ type: 'query', key: 'famille' }] },
    { source: '/catalogue', has: [{ type: 'query', key: 'support' }] },
    { source: '/catalogue', has: [{ type: 'query', key: 'finition' }] },
    { source: '/catalogue', has: [{ type: 'query', key: 'usage' }] },
    { source: '/catalogue', has: [{ type: 'query', key: 'page' }] },
  ],
}
