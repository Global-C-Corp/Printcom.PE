import { SLUG_PATTERN } from './slugify.ts'

/**
 * Requête du catalogue (T7, T14) : recherche, filtres sur les relations validées et page. Module pur,
 * partagé par le proxy (src/proxy.ts), les pages du catalogue et les tests : aucune lecture Payload.
 *
 * Rendu serveur (remédiation SEO du 28/12/2026) : `/catalogue` sans paramètre est une page statique.
 * Toute autre combinaison est réécrite par le proxy vers la route interne `/catalogue-resultats/…`, où
 * l'état est un paramètre de chemin : la page est prérendue à la demande avec la liste dans le HTML
 * initial, et une page hors limites répond une vraie 404 avant tout envoi. L'URL publique reste
 * `/catalogue?…` ; la route interne n'est jamais servie directement.
 */
export type CatalogueQuery = {
  q: string
  famille: string
  supports: string[]
  finitions: string[]
  usages: string[]
  page: number
}

export const DEFAULT_CATALOGUE_QUERY: CatalogueQuery = { q: '', famille: '', supports: [], finitions: [], usages: [], page: 1 }

/** Route interne des états du catalogue (réécriture du proxy, jamais liée). */
export const CATALOGUE_RESULTS_PATH = '/catalogue-resultats'
/** Chemin interne d'un état refusé : la page répond 404 (paramètre de page invalide, accès direct). */
export const CATALOGUE_INVALID_PATH = `${CATALOGUE_RESULTS_PATH}/invalide`

const MAX_Q_CHARS = 80
/** Borne en octets UTF-8 : le segment de chemin encodé reste sous 255 caractères. */
const MAX_Q_BYTES = 180
const MAX_SLUG = 120
const MAX_VALUES = 20
/** Page : entier décimal canonique, sans zéro initial (1 à 999). */
const PAGE_PATTERN = /^[1-9][0-9]{0,2}$/

const FILTERS = [
  ['support', 'supports'],
  ['finition', 'finitions'],
  ['usage', 'usages'],
] as const

const validSlug = (value: string) => value.length <= MAX_SLUG && SLUG_PATTERN.test(value)

/** Espaces réduits, 80 caractères et 180 octets au plus (coupure sur un caractère entier). */
export const normalizeSearch = (value: string): string => {
  let q = Array.from(value.replace(/\s+/g, ' ').trim()).slice(0, MAX_Q_CHARS).join('')
  while (Buffer.byteLength(q, 'utf8') > MAX_Q_BYTES) q = Array.from(q).slice(0, -1).join('')
  return q.trim()
}

/** Filtres : slugs valides, sans doublon, triés (ordre sans effet sur le résultat), 20 au plus. */
const slugList = (values: string[]): string[] => Array.from(new Set(values.filter(validSlug))).sort().slice(0, MAX_VALUES)

/**
 * Lecture des paramètres d'URL. Valeurs vides = absentes ; recherche et famille : première valeur ;
 * filtres invalides ignorés (comportement existant). `page` absente ou vide = 1 ; répétée, nulle,
 * négative, non numérique, décimale, avec zéro initial ou au-delà de 999 : `null` (réponse 404).
 * Les paramètres inconnus (mesure, `_rsc`…) sont ignorés.
 */
export const parseCatalogueSearch = (params: URLSearchParams): CatalogueQuery | null => {
  const pages = params.getAll('page').filter((value) => value !== '')
  if (pages.length > 1 || (pages.length === 1 && !PAGE_PATTERN.test(pages[0]))) return null
  const famille = params.get('famille') ?? ''
  return {
    q: normalizeSearch(params.get('q') ?? ''),
    famille: validSlug(famille) ? famille : '',
    supports: slugList(params.getAll('support')),
    finitions: slugList(params.getAll('finition')),
    usages: slugList(params.getAll('usage')),
    page: pages.length ? Number(pages[0]) : 1,
  }
}

/** Recherche ou filtre actif : page non indexable, canonical vers `/catalogue`. */
export const isCatalogueVariant = (query: CatalogueQuery): boolean =>
  Boolean(query.q || query.famille || query.supports.length || query.finitions.length || query.usages.length)

export const isDefaultCatalogueQuery = (query: CatalogueQuery): boolean => !isCatalogueVariant(query) && query.page === 1

/** URL publique d'une page du catalogue, filtres conservés (pagination, canonical). */
export const catalogueHref = (query: CatalogueQuery, page: number): string => {
  const params = new URLSearchParams()
  if (query.q) params.set('q', query.q)
  if (query.famille) params.set('famille', query.famille)
  for (const [key, field] of FILTERS) query[field].forEach((value) => params.append(key, value))
  if (page > 1) params.set('page', String(page))
  const search = params.toString()
  return search ? `/catalogue?${search}` : '/catalogue'
}

const KEYS = ['q', 'famille', 'support', 'finition', 'usage', 'page'] as const

/**
 * Segments de chemin de la route interne, dans un ordre fixe : `q` (base64url), `famille`, chaque
 * filtre, puis `page` au-delà de 1. Uniquement des caractères sûrs [A-Za-z0-9_-].
 */
export const toStateSegments = (query: CatalogueQuery): string[] => {
  const segments: string[] = []
  if (query.q) segments.push('q', Buffer.from(query.q, 'utf8').toString('base64url'))
  if (query.famille) segments.push('famille', query.famille)
  for (const [key, field] of FILTERS) for (const value of query[field]) segments.push(key, value)
  if (query.page > 1) segments.push('page', String(query.page))
  return segments
}

/** Lecture stricte des segments : seule la forme canonique produite par le proxy est acceptée. */
export const fromStateSegments = (segments: string[]): CatalogueQuery | null => {
  if (segments.length === 0 || segments.length % 2 !== 0) return null
  const query: CatalogueQuery = { ...DEFAULT_CATALOGUE_QUERY, supports: [], finitions: [], usages: [] }
  for (let index = 0; index < segments.length; index += 2) {
    const [key, value] = [segments[index], segments[index + 1]]
    if (!(KEYS as readonly string[]).includes(key) || !value) return null
    if (key === 'q') query.q = Buffer.from(value, 'base64url').toString('utf8')
    else if (key === 'famille') query.famille = value
    else if (key === 'page') {
      if (!PAGE_PATTERN.test(value)) return null
      query.page = Number(value)
    } else {
      const field = FILTERS.find(([name]) => name === key)?.[1]
      if (!field) return null
      query[field].push(value)
    }
  }
  const canonical = toStateSegments({
    ...query,
    q: normalizeSearch(query.q),
    famille: validSlug(query.famille) ? query.famille : '',
    supports: slugList(query.supports),
    finitions: slugList(query.finitions),
    usages: slugList(query.usages),
  })
  const same = canonical.length === segments.length && canonical.every((segment, index) => segment === segments[index])
  return same ? query : null
}
