import type { Metadata } from 'next'
import Link from 'next/link'

import { Breadcrumb } from '@/components/Breadcrumb'
import { CategoryLinks } from '@/components/CategoryLinks'
import { Container } from '@/components/Container'
import { Pagination } from '@/components/Pagination'
import { ProductCard, SelectGrid } from '@/components/ProductCard'
import { RfqDesktopPanel, RfqMobileBar } from '@/components/rfq/RfqPanels'
import { StickyColumn } from '@/components/rfq/StickyColumn'
import { catalogueHref, DEFAULT_CATALOGUE_QUERY, isCatalogueVariant } from '@/lib/catalogue-query'
import { getCatalogueFacets, type CatalogueFacets, type CatalogueQuery, type CataloguePage, type Term } from '@/lib/data'
import { isProduction } from '@/lib/launch'
import { pageMetadata } from '@/lib/seo/metadata'
import { paths } from '@/lib/urls'

/**
 * Indexation du catalogue (T7, T14) : la page nue et sa pagination sont indexables, avec une canonical
 * propre par page ; toute recherche ou combinaison de filtres reste `noindex, follow`. Catalogue vide :
 * non indexable. Une page hors limites répond 404 (route interne), elle n'a donc pas de métadonnées.
 */
export const catalogueMetadata = (query: CatalogueQuery, catalogueEmpty: boolean): Metadata => {
  const variant = isCatalogueVariant(query)
  return pageMetadata({
    title: query.page > 1 && !variant ? `Catalogue, page ${query.page}` : 'Catalogue',
    path: variant ? paths.catalogue() : catalogueHref(DEFAULT_CATALOGUE_QUERY, query.page),
    variant,
    empty: catalogueEmpty,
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

/**
 * Filtres (T7) : formulaire GET partageable, utilisable sans JavaScript. Formulaire HTML natif
 * (navigation complète), pas `next/form` : même raison que la pagination (src/components/Pagination.tsx).
 */
function Filters({ facets, query, prefix }: { facets: CatalogueFacets; query: CatalogueQuery; prefix: string }) {
  return (
    <form action={paths.catalogue()} method="get" className="flex flex-col gap-16">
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
    </form>
  )
}

/**
 * Catalogue interactif de demande de devis (IPC, T7) : familles en tête, filtres, recherche,
 * pagination serveur, sélection immédiate dans « Ma demande ». Sans prix ni engagement d'achat.
 * La sélection reste côté navigateur : aucune URL indexable créée, HTML initial inchangé.
 *
 * Rendu entièrement serveur, sans Suspense : produits, liens, filtres et pagination sont dans le HTML
 * initial (remédiation SEO du 28/12/2026). Les pages lisent la requête avant le rendu, jamais
 * `searchParams` : voir src/lib/catalogue-query.ts.
 */
export async function CatalogueView({ query, results }: { query: CatalogueQuery; results: CataloguePage }) {
  const facets = await getCatalogueFacets()
  const active = [query.q ? 1 : 0, query.famille ? 1 : 0, query.supports.length, query.finitions.length, query.usages.length].reduce((a, b) => a + b, 0)
  return (
    <Container width="ultra" className="py-32">
      <Breadcrumb
        items={[
          { name: 'Accueil', href: paths.home() },
          { name: 'Catalogue', href: paths.catalogue() },
        ]}
      />
      <h1 className="mt-24 text-40 font-semibold">Catalogue</h1>
      <div className="mt-24">
        <CategoryLinks families={facets.categories.map((c) => ({ slug: c.slug, title: c.title, href: paths.category(c.slug) }))} />
      </div>
      {/* Trois zones sur desktop (T7, proportions indicatives 20/55/25 à valider sur la preview) : filtres,
          produits, « Ma demande ». Mobile et tablette : grille, filtres repliables, barre « Ma demande ».
          Hauteur minimale conservée : les colonnes fixes (sticky) ont la place de rester visibles, et le
          pied de page garde sa position sur une liste courte ou vide. */}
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
          <Pagination page={results.page} totalPages={results.totalPages} hrefFor={(page) => catalogueHref(query, page)} />
        </div>
        {/* Emplacements [À VALIDER] signalés en local et sur les previews, jamais en production. */}
        <RfqDesktopPanel previewNotes={!isProduction()} />
        <RfqMobileBar previewNotes={!isProduction()} />
      </div>
    </Container>
  )
}
