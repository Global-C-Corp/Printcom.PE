import type { Metadata } from 'next'
import Form from 'next/form'
import Link from 'next/link'
import { Suspense } from 'react'

import { Breadcrumb } from '@/components/Breadcrumb'
import { CategoryLinks } from '@/components/CategoryLinks'
import { Container } from '@/components/Container'
import { Pagination } from '@/components/Pagination'
import { ProductCard, SelectGrid } from '@/components/ProductCard'
import { RfqDesktopPanel, RfqMobileBar } from '@/components/rfq/RfqPanels'
import { StickyColumn } from '@/components/rfq/StickyColumn'
import { Skeleton } from '@/components/Skeleton'
import {
  getCatalogueFacets,
  searchProducts,
  type CatalogueFacets,
  type CatalogueQuery,
  type Term,
} from '@/lib/data'
import { isProduction } from '@/lib/launch'
import { pageMetadata } from '@/lib/seo/metadata'
import { SLUG_PATTERN } from '@/lib/slugify'
import { paths } from '@/lib/urls'

type SearchParams = Promise<Record<string, string | string[] | undefined>>

const one = (value: string | string[] | undefined): string => (Array.isArray(value) ? value[0] : value) ?? ''

const slugs = (value: string | string[] | undefined): string[] =>
  Array.from(new Set((Array.isArray(value) ? value : value ? [value] : []).filter((v) => v.length <= 120 && SLUG_PATTERN.test(v)))).slice(0, 20)

/** Paramètres d'URL validés : longueur bornée, slugs uniquement, page entière. */
const parseQuery = (params: Record<string, string | string[] | undefined>): CatalogueQuery => {
  const famille = one(params.famille)
  const page = Number.parseInt(one(params.page), 10)
  return {
    q: one(params.q).replace(/\s+/g, ' ').trim().slice(0, 80),
    famille: famille.length <= 120 && SLUG_PATTERN.test(famille) ? famille : '',
    supports: slugs(params.support),
    finitions: slugs(params.finition),
    usages: slugs(params.usage),
    page: Number.isInteger(page) && page > 0 ? Math.min(page, 500) : 1,
  }
}

const hrefFor = (query: CatalogueQuery, page: number): string => {
  const params = new URLSearchParams()
  if (query.q) params.set('q', query.q)
  if (query.famille) params.set('famille', query.famille)
  query.supports.forEach((v) => params.append('support', v))
  query.finitions.forEach((v) => params.append('finition', v))
  query.usages.forEach((v) => params.append('usage', v))
  if (page > 1) params.set('page', String(page))
  const search = params.toString()
  return search ? `${paths.catalogue()}?${search}` : paths.catalogue()
}

/**
 * Indexation du catalogue (T7, T14) : la page nue et sa pagination sont indexables, avec une canonical
 * propre par page ; toute recherche ou combinaison de filtres reste `noindex, follow`. Catalogue vide :
 * non indexable.
 */
export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const query = parseQuery(await searchParams)
  const variant = Boolean(
    query.q || query.famille || query.supports.length || query.finitions.length || query.usages.length,
  )
  const all = await searchProducts({ ...parseQuery({}), page: 1 })
  return pageMetadata({
    title: query.page > 1 && !variant ? `Catalogue, page ${query.page}` : 'Catalogue',
    path: variant ? paths.catalogue() : hrefFor(parseQuery({ page: String(query.page) }), query.page),
    variant,
    empty: all.totalDocs === 0 || query.page > all.totalPages,
  })
}

const Checkboxes = ({ legend, name, terms, selected, prefix }: { legend: string; name: string; terms: Term[]; selected: string[]; prefix: string }) =>
  terms.length > 0 ? (
    <fieldset className="border-t border-border pt-16">
      <legend className="float-left w-full text-14 font-medium">{legend}</legend>
      <ul className="clear-left flex max-h-240 flex-col gap-4 overflow-y-auto pt-8">
        {terms.map((term) => (
          <li key={term.slug}>
            <label htmlFor={`${prefix}-${name}-${term.slug}`} className="flex min-h-32 items-center gap-8 text-14">
              <input
                id={`${prefix}-${name}-${term.slug}`}
                type="checkbox"
                name={name}
                value={term.slug}
                defaultChecked={selected.includes(term.slug)}
                className="size-16 accent-(--color-action)"
              />
              {term.title}
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  ) : null

/** Filtres (T7) : formulaire GET partageable, utilisable sans JavaScript. */
function Filters({ facets, query, prefix }: { facets: CatalogueFacets; query: CatalogueQuery; prefix: string }) {
  return (
    <Form action={paths.catalogue()} className="flex flex-col gap-16">
      <div>
        <label htmlFor={`${prefix}-q`} className="text-14 font-medium">
          Recherche
        </label>
        <input
          id={`${prefix}-q`}
          name="q"
          type="search"
          maxLength={80}
          defaultValue={query.q}
          className="mt-4 h-40 w-full rounded-sm border border-border-strong bg-surface px-12 text-14"
        />
      </div>
      {facets.categories.length > 0 && (
        <div className="border-t border-border pt-16">
          <label htmlFor={`${prefix}-famille`} className="text-14 font-medium">
            Famille
          </label>
          <select
            id={`${prefix}-famille`}
            name="famille"
            defaultValue={query.famille}
            className="mt-4 h-40 w-full rounded-sm border border-border-strong bg-surface px-8 text-14"
          >
            <option value="">Toutes les familles</option>
            {facets.categories.map((term) => (
              <option key={term.slug} value={term.slug}>
                {term.title}
              </option>
            ))}
          </select>
        </div>
      )}
      <Checkboxes legend="Supports" name="support" terms={facets.materials} selected={query.supports} prefix={prefix} />
      <Checkboxes legend="Finitions" name="finition" terms={facets.finishes} selected={query.finitions} prefix={prefix} />
      <Checkboxes legend="Usages" name="usage" terms={facets.usages} selected={query.usages} prefix={prefix} />
      <div className="flex flex-wrap items-center gap-12 border-t border-border pt-16">
        <button type="submit" className="inline-flex min-h-44 items-center rounded-full bg-action px-20 text-14 text-on-action hover:bg-action-hover">
          Afficher les résultats
        </button>
        <Link href={paths.catalogue()} className="text-14 underline">
          Réinitialiser
        </Link>
      </div>
    </Form>
  )
}

async function Results({ searchParams }: { searchParams: SearchParams }) {
  const query = parseQuery(await searchParams)
  const [facets, results] = await Promise.all([getCatalogueFacets(), searchProducts(query)])
  const active = [query.q ? 1 : 0, query.famille ? 1 : 0, query.supports.length, query.finitions.length, query.usages.length].reduce((a, b) => a + b, 0)
  return (
    // Trois zones sur desktop (T7, proportions indicatives 20/55/25 à valider sur la preview) : filtres,
    // produits, « Ma demande ». Mobile et tablette : grille, filtres repliables, barre « Ma demande ».
    // Hauteur minimale identique à l'attente : le pied de page ne remonte ni ne saute (CLS mesuré en Phase 04).
    // Colonnes étirées sur toute la hauteur de la grille : leur contenu fixe (sticky) a la place de rester visible.
    <div className="mt-32 min-h-screen lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,11fr)_minmax(0,5fr)] lg:gap-24 xl:gap-32">
      {/* Filtres et « Ma demande » restent fixes : seuls les produits défilent (demande du 23/12/2026). */}
      <aside aria-label="Filtres" className="hidden lg:block">
        {/* Marge intérieure compensée : le contour de focus n'est pas rogné par le défilement interne. */}
        <StickyColumn className="-m-4 p-4">
          <Filters facets={facets} query={query} prefix="filtres" />
        </StickyColumn>
      </aside>
      <div id="produits" className="@container scroll-mt-160">
        <details className="mb-24 rounded-md border border-border lg:hidden">
          <summary className="flex min-h-48 items-center px-16 text-17">
            Filtres{active > 0 && <span className="ml-8 text-14 text-muted">({active} actif{active > 1 ? 's' : ''})</span>}
          </summary>
          <div className="px-16 pb-16">
            <Filters facets={facets} query={query} prefix="filtres-mobile" />
          </div>
        </details>
        <p role="status" className="mb-16 text-14 text-muted">
          {results.totalDocs} produit{results.totalDocs > 1 ? 's' : ''}
          {query.q && <> pour « {query.q} »</>}
        </p>
        {results.cards.length > 0 ? (
          <SelectGrid>
            {results.cards.map((card, index) => (
              <li key={card.slug}>
                {/* Première carte : image LCP du catalogue (mesure Lighthouse Phase 04). */}
                <ProductCard card={card} headingLevel="h2" priority={index === 0} variant="select" />
              </li>
            ))}
          </SelectGrid>
        ) : (
          <div className="rounded-lg bg-surface-alt p-24">
            <p>Aucun produit ne correspond à cette recherche.</p>
            <div className="mt-12 flex flex-wrap gap-16 text-14">
              {active > 0 && (
                <Link href={paths.catalogue()} className="underline">
                  Réinitialiser les filtres
                </Link>
              )}
              <Link href={paths.quote()} className="underline">
                Obtenir mon devis
              </Link>
            </div>
          </div>
        )}
        <Pagination page={results.page} totalPages={results.totalPages} hrefFor={(page) => hrefFor(query, page)} />
      </div>
      {/* Emplacements [À VALIDER] signalés en local et sur les previews, jamais en production. */}
      <RfqDesktopPanel previewNotes={!isProduction()} />
      <RfqMobileBar previewNotes={!isProduction()} />
    </div>
  )
}

async function Families() {
  const { categories } = await getCatalogueFacets()
  return (
    <div className="mt-24">
      <CategoryLinks families={categories.map((c) => ({ slug: c.slug, title: c.title, href: paths.category(c.slug) }))} />
    </div>
  )
}

/**
 * Catalogue interactif de demande de devis (IPC, T7) : familles en tête, filtres, recherche,
 * pagination serveur, sélection immédiate dans « Ma demande ». Sans prix ni engagement d'achat.
 * La sélection reste côté navigateur : aucune URL indexable créée, HTML initial inchangé.
 */
export default function CataloguePage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Container width="ultra" className="py-32">
      <Breadcrumb
        items={[
          { name: 'Accueil', href: paths.home() },
          { name: 'Catalogue', href: paths.catalogue() },
        ]}
      />
      <h1 className="mt-24 text-40 font-semibold">Catalogue</h1>
      <Families />
      <Suspense fallback={<div className="mt-32 min-h-screen"><Skeleton lines={6} /></div>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </Container>
  )
}
