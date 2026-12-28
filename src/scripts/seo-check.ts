/**
 * Contrôle SEO réutilisable (T14), sans dépendance : `pnpm seo:check <url> [--expect-index]`.
 * Au gate, au lancement sur le domaine réel, puis après chaque série de publications.
 *
 * Vérifie : robots.txt, sitemap, et pour chaque URL du sitemap : statut 200, canonical = URL,
 * robots, un seul h1, JSON-LD valide sans offre, prix ni avis. Détecte les pages orphelines
 * (non atteintes en suivant les liens depuis l'accueil) et contrôle qu'un slug inconnu répond 404.
 * Catalogue : produits dans le HTML initial, 404 réelles hors limites de pagination (24 par page).
 * Preview protégée : variable SEO_CHECK_BYPASS (clé Vercel temporaire) ou SEO_CHECK_COOKIE
 * (cookie d'un lien de partage Vercel), jamais affichées.
 */

const args = process.argv.slice(2)
const base = args.find((arg) => !arg.startsWith('--'))
const expectIndex = args.includes('--expect-index')
if (!base || !/^https?:\/\//.test(base)) {
  console.error('Usage : pnpm seo:check <url> [--expect-index]')
  process.exit(2)
}
const origin = new URL(base).origin
const headers: Record<string, string> = { 'user-agent': 'printcom-seo-check' }
if (process.env.SEO_CHECK_BYPASS) headers['x-vercel-protection-bypass'] = process.env.SEO_CHECK_BYPASS
if (process.env.SEO_CHECK_COOKIE) headers.cookie = process.env.SEO_CHECK_COOKIE

const problems: string[] = []
const fail = (message: string) => problems.push(message)

const get = async (url: string) => {
  const response = await fetch(url, { headers, redirect: 'manual' })
  const type = response.headers.get('content-type') ?? ''
  const body = type.includes('text') || type.includes('xml') ? await response.text() : ''
  return { status: response.status, body, robotsHeader: response.headers.get('x-robots-tag') }
}

/** Même chemin sur l'hôte contrôlé (le sitemap annonce l'URL canonique, SITE_URL). */
const onTarget = (url: string) => {
  const parsed = new URL(url)
  return `${origin}${parsed.pathname}${parsed.search}`
}

const attr = (tag: string, name: string) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? null
const decode = (value: string) => value.replace(/&amp;/g, '&')

const FORBIDDEN = new Set(['offers', 'offer', 'price', 'pricecurrency', 'pricespecification', 'aggregaterating', 'review', 'reviews'])
const forbiddenIn = (value: unknown, path = ''): string[] => {
  if (Array.isArray(value)) return value.flatMap((item, index) => forbiddenIn(item, `${path}[${index}]`))
  if (!value || typeof value !== 'object') return []
  return Object.entries(value).flatMap(([key, item]) => {
    const here = path ? `${path}.${key}` : key
    const typeHit = key === '@type' && typeof item === 'string' && FORBIDDEN.has(item.toLowerCase())
    return [...(FORBIDDEN.has(key.toLowerCase()) || typeHit ? [here] : []), ...forbiddenIn(item, here)]
  })
}

const internalLinks = (html: string): string[] =>
  [...html.matchAll(/<a\b[^>]*\bhref="([^"#]*)/g)]
    .map((match) => decode(match[1]))
    .filter((href) => href.startsWith('/') && !href.startsWith('//'))
    .map((href) => new URL(href, origin).pathname)
    .filter((path) => !path.startsWith('/admin') && !path.startsWith('/api'))

/** Liens produits du contenu principal, hors blocs envoyés en flux après la page (`<div hidden id="S:…">`). */
const productLinksInMain = (html: string): number => {
  const streamed = html.indexOf('<div hidden id="S:')
  const initial = streamed < 0 ? html : html.slice(0, streamed)
  const main = initial.match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? ''
  return new Set([...main.matchAll(/href="\/produits\/([a-z0-9-]+)"/g)].map((match) => match[1])).size
}

/**
 * Catalogue (remédiation SEO du 28/12/2026) : produits de la page demandée dans le HTML initial, et
 * vraies 404 pour une page hors limites ou un paramètre de page invalide ; recherche sans résultat en 200.
 */
async function checkCatalogue() {
  const first = await get(`${origin}/catalogue`)
  const total = Number(first.body.match(/role="status"[^>]*>(\d+)/)?.[1] ?? NaN)
  const lastPage = Number.isFinite(total) ? Math.max(1, Math.ceil(total / 24)) : NaN
  const cases: Array<[string, number, boolean]> = [
    ['/catalogue', 200, total > 0],
    [`/catalogue?page=${lastPage}`, 200, total > 0],
    [`/catalogue?page=${lastPage + 1}`, 404, false],
    ['/catalogue?page=99', 404, false],
    ['/catalogue?page=0', 404, false],
    ['/catalogue?page=abc', 404, false],
    ['/catalogue?page=2&page=3', 404, false],
    ['/catalogue?q=seo-check-aucun-resultat', 200, false],
    ['/catalogue?q=seo-check-aucun-resultat&page=2', 404, false],
    ['/catalogue-resultats/page/2', 404, false],
  ]
  if (!Number.isFinite(lastPage)) fail('catalogue : nombre de produits illisible dans le HTML initial')
  for (const [path, expected, needsProducts] of cases) {
    const page = path === '/catalogue' ? first : await get(`${origin}${path}`)
    const links = productLinksInMain(page.body)
    if (page.status !== expected) fail(`${path} : statut ${page.status} au lieu de ${expected}`)
    if (needsProducts && links === 0) fail(`${path} : aucun produit dans le HTML initial`)
    console.log(`  ${page.status} ${path} — produits dans le HTML initial : ${links}`)
  }
}

async function main() {
  const robots = await get(`${origin}/robots.txt`)
  if (robots.status !== 200) fail(`robots.txt : statut ${robots.status}`)
  const sitemapLine = robots.body.match(/^Sitemap:\s*(\S+)/im)?.[1] ?? null
  console.log(`robots.txt : ${robots.status}, ligne Sitemap : ${sitemapLine ?? 'absente (avant lancement)'}`)
  if (expectIndex && !sitemapLine) fail('robots.txt : ligne Sitemap attendue après le lancement')

  const sitemap = await get(`${origin}/sitemap.xml`)
  if (sitemap.status !== 200) fail(`sitemap.xml : statut ${sitemap.status}`)
  const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => decode(match[1]))
  console.log(`sitemap.xml : ${sitemap.status}, ${urls.length} URL`)
  if (new Set(urls).size !== urls.length) fail('sitemap.xml : URL en double')

  for (const url of urls) {
    const page = await get(onTarget(url))
    const label = new URL(url).pathname + new URL(url).search
    if (page.status !== 200) {
      fail(`${label} : statut ${page.status}`)
      continue
    }
    const canonicalTag = page.body.match(/<link\b[^>]*rel="canonical"[^>]*>/)?.[0]
    const canonical = canonicalTag ? decode(attr(canonicalTag, 'href') ?? '') : null
    // Comparaison d'URL normalisées : la racine sans barre finale (écrite ainsi par Next.js) est la même
    // adresse que la racine avec barre finale (RFC 3986, §6.2.3).
    if (!canonical || new URL(canonical).href !== new URL(url).href)
      fail(`${label} : canonical ${canonical ?? 'absente'} ≠ ${url}`)
    const robotsTag = page.body.match(/<meta\b[^>]*name="robots"[^>]*>/)?.[0]
    const robotsMeta = robotsTag ? attr(robotsTag, 'content') : null
    const noindex = /noindex/.test(`${robotsMeta ?? ''} ${page.robotsHeader ?? ''}`)
    if (expectIndex && noindex) fail(`${label} : noindex alors que la page est dans le sitemap`)
    const h1 = (page.body.match(/<h1[\s>]/g) ?? []).length
    if (h1 !== 1) fail(`${label} : ${h1} h1`)
    for (const block of page.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try {
        const hits = forbiddenIn(JSON.parse(block[1]))
        if (hits.length) fail(`${label} : JSON-LD interdit (${hits.join(', ')})`)
      } catch {
        fail(`${label} : JSON-LD illisible`)
      }
    }
    console.log(`  ${page.status} ${label} — robots : ${robotsMeta ?? '(aucun)'}${page.robotsHeader ? ` / en-tête : ${page.robotsHeader}` : ''}, h1 : ${h1}`)
  }

  // Product Discovery V2 : vérifier les vrais éléments HTML, pas les données RSC sérialisées.
  const home = await get(origin + '/')
  const html = home.body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
  const slugs = ['papeterie-d-entreprise', 'supports-marketing', 'edition-et-documents',
    'packaging', 'etiquettes-et-stickers', 'plv-et-supports-de-vente',
    'affichage-et-grand-format', 'signaletique', 'goodies', 'expo']
  if (home.status !== 200) fail('Product Discovery : accueil inaccessible')
  for (const slug of slugs) {
    const id = 'discovery-panel-' + slug
    if (!html.includes('id="' + id + '"')) fail('Product Discovery : panneau SSR absent : ' + slug)
    if (!html.includes('aria-controls="' + id + '"')) fail('Product Discovery : contrôle absent : ' + slug)
  }
  console.log('Product Discovery : contrôle des dix panneaux HTML initiaux')

  // Pages orphelines : parcours des liens internes depuis l'accueil (chemins sans paramètres).
  const seen = new Set<string>()
  const queue = ['/']
  while (queue.length && seen.size < 500) {
    const path = queue.shift() as string
    if (seen.has(path)) continue
    seen.add(path)
    const page = await get(`${origin}${path}`).catch(() => null)
    if (!page || page.status !== 200) continue
    for (const link of internalLinks(page.body)) if (!seen.has(link)) queue.push(link)
  }
  const orphans = urls.map((url) => new URL(url).pathname).filter((path) => !seen.has(path))
  console.log(`Liens internes : ${seen.size} chemin(s) parcouru(s), ${orphans.length} page(s) orpheline(s)`)
  for (const path of orphans) fail(`${path} : orpheline (aucun lien depuis l'accueil)`)

  const missing = await get(`${origin}/produits/seo-check-inexistant`)
  if (missing.status !== 404) fail(`slug inconnu : statut ${missing.status} au lieu de 404`)
  console.log(`Slug inconnu : ${missing.status}`)

  await checkCatalogue()

  if (problems.length) {
    console.log(`\n${problems.length} problème(s) :`)
    for (const problem of problems) console.log(`  - ${problem}`)
    process.exit(1)
  }
  console.log('\nAucun problème détecté.')
}

main().catch((error) => {
  console.error('Contrôle interrompu :', error instanceof Error ? error.message : error)
  process.exit(2)
})

export {}
