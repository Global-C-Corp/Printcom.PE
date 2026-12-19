import type { Metadata } from 'next'

import { Breadcrumb } from '@/components/Breadcrumb'
import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { RichText } from '@/components/RichText'
import { expertiseEmpty, getExpertise, type Term } from '@/lib/data'
import { env } from '@/lib/env'
import { breadcrumbList, definedTerm, graph, type TermSection } from '@/lib/seo/jsonld'
import { absoluteUrl, paths } from '@/lib/urls'
import { pageMetadata } from '@/lib/seo/metadata'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getExpertise()
  return pageMetadata({ title: 'Expertises', path: paths.expertises(), empty: expertiseEmpty(page) })
}

type Section = { id: 'solutions' | 'services' | TermSection; title: string; terms: Term[] }

/**
 * Page Expertises (T6) : une seule page, cinq ancres. Introductions publiées depuis l'admin,
 * supports, finitions et technologies publiés listés depuis leurs fiches (ancre par terme).
 * Une section sans contenu publié n'est pas affichée (pas de section vide).
 */
export default async function ExpertisesPage() {
  const page = await getExpertise()
  const sections: Section[] = [
    { id: 'solutions', title: 'Solutions', terms: [] },
    { id: 'services', title: 'Services', terms: [] },
    { id: 'supports', title: 'Supports', terms: page.materials },
    { id: 'finitions', title: 'Finitions', terms: page.finishes },
    { id: 'technologies', title: 'Technologies', terms: page.technologies },
  ]
  const visible = sections.filter((s) => Boolean(page.intro[s.id]) || s.terms.length > 0)
  const crumbs = [
    { name: 'Accueil', href: paths.home() },
    { name: 'Expertises', href: paths.expertises() },
  ]
  return (
    <Container className="py-32">
      <JsonLd
        data={graph(
          breadcrumbList(crumbs.map((c) => ({ name: c.name, url: absoluteUrl(env.siteUrl, c.href) }))),
          ...visible.flatMap((section) =>
            section.id === 'solutions' || section.id === 'services'
              ? []
              : section.terms.map((term) =>
                  definedTerm({
                    siteUrl: env.siteUrl,
                    section: section.id as TermSection,
                    slug: term.slug,
                    name: term.title,
                    description: term.description ?? undefined,
                  }),
                ),
          ),
        )}
      />
      <Breadcrumb items={crumbs} />
      <h1 className="mt-24 text-40 font-semibold">Expertises</h1>
      {visible.length > 0 ? (
        <>
          <nav aria-label="Sections de la page" className="mt-24">
            <ul className="flex flex-wrap gap-8">
              {visible.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-flex min-h-44 items-center rounded-full border border-border px-16 text-14 hover:border-border-strong"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {visible.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-titre`} className="mt-64 scroll-mt-160">
              <h2 id={`${section.id}-titre`} className="text-32 font-semibold">
                {section.title}
              </h2>
              {Boolean(page.intro[section.id]) && <RichText data={page.intro[section.id]} className="mt-16" />}
              {section.terms.length > 0 && (
                <dl className="mt-24 grid gap-16 md:grid-cols-2 lg:grid-cols-3">
                  {section.terms.map((term) => (
                    <div
                      key={term.slug}
                      id={`${section.id}-${term.slug}`}
                      className="scroll-mt-160 rounded-lg border border-border p-16 target:border-action target:ring-2 target:ring-action"
                    >
                      <dt className="text-17 font-medium">{term.title}</dt>
                      {term.description && <dd className="mt-4 text-14 text-muted">{term.description}</dd>}
                    </div>
                  ))}
                </dl>
              )}
            </section>
          ))}
        </>
      ) : (
        <p className="mt-24 text-muted">Contenu en cours de préparation.</p>
      )}
    </Container>
  )
}
