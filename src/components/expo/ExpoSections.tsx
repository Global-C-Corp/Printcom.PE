import Link from 'next/link'

import { DeferredAction, MediaSlot, section } from '@/components/about/AboutSections'
import { StructureGate } from '@/components/about/AboutStructure'
import { ActionLink, primary, secondary } from '@/components/campaign/CampaignSections'
import { Placeholder, PublicOnly, type ModeParams } from '@/components/expo/ExpoStructure'
import { Faq } from '@/components/Faq'
import type { ConfigImage } from '@/lib/configurator/index.ts'
import { EXPO, type ExpoProject, expoSectionComplete } from '@/lib/expo-content'
import { paths } from '@/lib/urls'

/**
 * Landing Expo V5 (24/12/2026) : sections 01 à 09 de l'architecture verrouillée ; la section 10 est
 * le pied de page global du layout. Aucune refonte : tokens existants, primitives partagées avec
 * « À propos » et les Collections (en-têtes, médias, actions, FAQ). Server Components, textes dans le
 * HTML initial, liens natifs, aucun composant client.
 *
 * Rendu public : seules les sections complètes (`expoSectionComplete`) ; une section incomplète
 * n'apparaît que dans le mode de validation structurelle, avec ses textes à fournir identifiés.
 * Hiérarchie : H1 unique (01) ; un H2 par section ; H3 pour les éléments.
 */

const h2 = 'text-28 font-semibold md:text-32'

/** Mode de rendu d'une section : `gated` = section affichée seulement dans le mode de validation. */
type Mode = { params: ModeParams; gated: boolean }

/** Section complète : rendu public ; sinon, rendu dans le seul mode de validation. */
function ExpoSection({
  params,
  complete,
  render,
}: {
  params: ModeParams
  complete: boolean
  render: (mode: Mode) => React.ReactNode
}) {
  if (complete) return render({ params, gated: false })
  return <StructureGate params={params}>{render({ params, gated: true })}</StructureGate>
}

/** Texte fourni, sinon emplacement « à fournir » réservé au mode de validation. */
function Text({
  mode,
  text,
  label,
  className = 'mt-8 text-muted',
}: {
  mode: Mode
  text: string | null
  label: string
  className?: string
}) {
  if (text !== null) return <p className={className}>{text}</p>
  const placeholder = <Placeholder block label={label} />
  return mode.gated ? (
    placeholder
  ) : (
    <StructureGate params={mode.params}>{placeholder}</StructureGate>
  )
}

/** H2 de la section ; absent, la section n'est rendue que dans le mode de validation. */
function Heading({ id, title }: { id: string; title: string | null }) {
  return (
    <h2 id={`${id}-titre`} className={`max-w-reading ${h2}`}>
      {title ?? <Placeholder label="H2 de la section" />}
    </h2>
  )
}

/** Emplacement d'icône de la grille des prestations : disque neutre, icônes Streamline différées. */
function IconSlot() {
  return (
    <span
      aria-hidden="true"
      data-icon-slot=""
      className="inline-flex size-40 items-center justify-center rounded-full border border-border bg-surface-alt"
    />
  )
}

const QUOTE = paths.quote({ univers: 'expo' })

/**
 * 01. Commercial Hero : Split Hero (texte, visuel). H1 provisoire ; CTA principal vers le devis unifié
 * avec contexte Expo ; CTA secondaire vers la section 02, en texte sans lien tant qu'elle n'est pas
 * affichée. Visuel : aplat neutre à ratio fixe (phase médias).
 */
export function ExpoHero({ params }: { params: ModeParams }) {
  const { hero } = EXPO
  const mode: Mode = { params, gated: false }
  const toSolutions = (
    <ActionLink action={{ href: '#solutions', label: hero.secondaryCta }} className={secondary} />
  )
  return (
    <section
      id="stands-exposition"
      aria-labelledby="stands-exposition-titre"
      className="grid gap-32 lg:grid-cols-2 lg:items-center lg:gap-40"
    >
      <div>
        <h1 id="stands-exposition-titre" className="text-40 font-semibold md:text-48">
          {hero.title}
        </h1>
        <Text
          mode={mode}
          text={hero.valueProposition}
          label="Proposition de valeur orientée objectifs commerciaux"
          className="mt-16 max-w-reading text-19 text-muted"
        />
        <div className="mt-24 flex flex-wrap items-center gap-12">
          <ActionLink action={{ href: QUOTE, label: hero.primaryCta }} className={primary} />
          {expoSectionComplete.solutions() ? (
            toSolutions
          ) : (
            <>
              <PublicOnly params={params}>
                <DeferredAction label={hero.secondaryCta} />
              </PublicOnly>
              <StructureGate params={params}>{toSolutions}</StructureGate>
            </>
          )}
        </div>
      </div>
      <div className="overflow-hidden rounded-xl">
        <MediaSlot sizes="(min-width: 1069px) 50vw, 100vw" />
      </div>
    </section>
  )
}

/** 02. Commercial Solutions : Cards Grid 4 × 1 (2 × 2 tablette, 1 × 4 mobile), visuels 4:3, H3, descriptions. */
export function ExpoSolutions({ params }: { params: ModeParams }) {
  const { solutions } = EXPO
  return (
    <ExpoSection
      params={params}
      complete={expoSectionComplete.solutions()}
      render={(mode) => (
        <section id="solutions" aria-labelledby="solutions-titre" className={section}>
          <Heading id="solutions" title={solutions.title} />
          <ul className="mt-24 grid gap-16 md:grid-cols-2 lg:grid-cols-4">
            {solutions.items.map((item) => (
              <li
                key={item.title}
                className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface"
              >
                <MediaSlot sizes="(min-width: 1069px) 25vw, (min-width: 735px) 50vw, 100vw" />
                <div className="p-24">
                  <h3 className="text-19 font-semibold">{item.title}</h3>
                  <Text mode={mode} text={item.text} label="Description commerciale" />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    />
  )
}

/** 03. Scope of Services : Icon Grid 3 × 2. */
export function ExpoServices({ params }: { params: ModeParams }) {
  const { services } = EXPO
  return (
    <ExpoSection
      params={params}
      complete={expoSectionComplete.services()}
      render={(mode) => (
        <section id="prestations" aria-labelledby="prestations-titre" className={section}>
          <Heading id="prestations" title={services.title} />
          <ul className="mt-24 grid gap-16 md:grid-cols-2 lg:grid-cols-3">
            {services.items.map((item) => (
              <li key={item.title} className="rounded-xl border border-border p-24">
                <IconSlot />
                <h3 className="mt-16 text-19 font-semibold">{item.title}</h3>
                <Text mode={mode} text={item.text} label="Description" />
              </li>
            ))}
          </ul>
        </section>
      )}
    />
  )
}

/** 04. Use Cases : Media List (visuel 4:3, H3, description). */
export function ExpoUseCases({ params }: { params: ModeParams }) {
  const { useCases } = EXPO
  return (
    <ExpoSection
      params={params}
      complete={expoSectionComplete.useCases()}
      render={(mode) => (
        <section id="cas-usage" aria-labelledby="cas-usage-titre" className={section}>
          <Heading id="cas-usage" title={useCases.title} />
          <ul className="mt-24 flex flex-col gap-16">
            {useCases.items.map((item) => (
              <li
                key={item.title}
                className="grid overflow-hidden rounded-xl border border-border md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-center"
              >
                <MediaSlot sizes="(min-width: 735px) 33vw, 100vw" />
                <div className="p-24">
                  <h3 className="text-19 font-semibold md:text-21">{item.title}</h3>
                  <Text mode={mode} text={item.text} label="Description" />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    />
  )
}

/** 05. Brand Value : Benefits Grid 2 × 2. */
export function ExpoBrandValue({ params }: { params: ModeParams }) {
  const { brandValue } = EXPO
  return (
    <ExpoSection
      params={params}
      complete={expoSectionComplete.brandValue()}
      render={(mode) => (
        <section
          id="valeur"
          aria-labelledby="valeur-titre"
          className={`${section} rounded-xl bg-surface-alt p-24 md:p-40`}
        >
          <Heading id="valeur" title={brandValue.title} />
          <ul className="mt-32 grid gap-16 md:grid-cols-2">
            {brandValue.items.map((item) => (
              <li key={item.title} className="rounded-xl bg-surface p-24">
                <h3 className="text-19 font-semibold">{item.title}</h3>
                <Text mode={mode} text={item.text} label="Description" />
              </li>
            ))}
          </ul>
        </section>
      )}
    />
  )
}

const [, ...projectFields] = EXPO.portfolio.fields

/**
 * 06. Portfolio : Project Grid 2 × 2. Rendu public seulement avec des réalisations documentées (nom
 * du projet ; événement, secteur et superficie lorsque documentés). Mode de validation : quatre
 * emplacements structurels, aucune réalisation, référence client ni donnée fictive.
 */
export function ExpoPortfolio({
  params,
  projects,
}: {
  params: ModeParams
  projects: readonly (ExpoProject & { image?: ConfigImage | null })[]
}) {
  const { portfolio } = EXPO
  return (
    <ExpoSection
      params={params}
      complete={expoSectionComplete.portfolio(projects.length)}
      render={(mode) => (
        <section
          id="realisations"
          aria-labelledby="realisations-titre"
          data-placeholder={mode.gated ? '' : undefined}
          className={section}
        >
          <Heading id="realisations" title={portfolio.title} />
          {mode.gated ? (
            <p className="mt-12 text-14 font-medium text-muted">
              Placeholder — section masquée dans le rendu public tant qu’aucune réalisation n’est
              documentée.
            </p>
          ) : null}
          <ul className="mt-24 grid gap-16 md:grid-cols-2">
            {mode.gated
              ? Array.from({ length: portfolio.slots }, (_, index) => (
                  <li
                    key={index}
                    data-placeholder=""
                    className="flex flex-col overflow-hidden rounded-xl border border-dashed border-border-strong bg-surface"
                  >
                    <MediaSlot sizes="(min-width: 735px) 50vw, 100vw" />
                    <div className="p-24">
                      <h3 className="text-19 font-semibold">
                        <Placeholder
                          status="À documenter"
                          label={`${portfolio.fields[0]} ${index + 1}`}
                        />
                      </h3>
                      <dl className="mt-12 flex flex-col gap-8 text-14">
                        {projectFields.map((field) => (
                          <div key={field} className="flex flex-wrap items-center gap-8">
                            <dt className="text-muted first-letter:uppercase">{field}</dt>
                            <dd>
                              <Placeholder status="À documenter" label={field} />
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </li>
                ))
              : projects.map((project) => {
                  const values = [project.event, project.sector, project.area]
                  return (
                    <li
                      key={project.name}
                      className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface"
                    >
                      <MediaSlot
                        image={project.image ?? null}
                        sizes="(min-width: 735px) 50vw, 100vw"
                      />
                      <div className="p-24">
                        <h3 className="text-19 font-semibold">{project.name}</h3>
                        <dl className="mt-12 flex flex-col gap-8 text-14">
                          {projectFields.map((field, index) =>
                            values[index] ? (
                              <div key={field} className="flex flex-wrap gap-8">
                                <dt className="text-muted first-letter:uppercase">{field}</dt>
                                <dd>{values[index]}</dd>
                              </div>
                            ) : null,
                          )}
                        </dl>
                      </div>
                    </li>
                  )
                })}
          </ul>
        </section>
      )}
    />
  )
}

/**
 * 07. Cross-selling Print × Expo : Category Grid 3 × 1. Lien et visuel seulement pour une famille
 * publiée dans Payload ; sinon carte sans lien (aucun lien vers un contenu non publié).
 */
export function ExpoCrossSelling({
  params,
  families,
}: {
  params: ModeParams
  families: readonly { slug: string; href: string; image: ConfigImage | null }[]
}) {
  const { crossSelling } = EXPO
  return (
    <ExpoSection
      params={params}
      complete={expoSectionComplete.crossSelling()}
      render={(mode) => (
        <section id="print-expo" aria-labelledby="print-expo-titre" className={section}>
          <Heading id="print-expo" title={crossSelling.title} />
          <ul className="mt-24 grid gap-16 md:grid-cols-3">
            {crossSelling.items.map((item) => {
              const family = families.find((entry) => entry.slug === item.slug)
              return (
                <li
                  key={item.slug}
                  className="relative flex flex-col overflow-hidden rounded-xl border border-border bg-surface"
                >
                  <MediaSlot image={family?.image ?? null} sizes="(min-width: 735px) 33vw, 100vw" />
                  <div className="p-24">
                    <h3 className="text-19 font-semibold">
                      {family ? (
                        <Link href={family.href} className="underline-offset-4 hover:underline">
                          {item.title}
                        </Link>
                      ) : (
                        item.title
                      )}
                    </h3>
                    <Text mode={mode} text={item.text} label="Description" />
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    />
  )
}

/**
 * 08. Commercial Conversion : Dual CTA Block. Devis unifié existant avec contexte Expo (aucun tunnel
 * indépendant) et courriel direct `sales@printcom.ma` (mailto).
 */
export function ExpoConversion({ params }: { params: ModeParams }) {
  const { conversion } = EXPO
  return (
    <ExpoSection
      params={params}
      complete={expoSectionComplete.conversion()}
      render={(mode) => (
        <section
          id="contact"
          aria-labelledby="contact-titre"
          className={`${section} grid gap-24 rounded-xl border border-border p-24 md:p-40 lg:grid-cols-2 lg:items-center lg:gap-40`}
        >
          <div>
            <Heading id="contact" title={conversion.title} />
            <Text
              mode={mode}
              text={conversion.text}
              label="Texte d’accompagnement"
              className="mt-12 text-17 text-muted"
            />
          </div>
          <div className="flex flex-wrap gap-12">
            <ActionLink action={{ href: QUOTE, label: conversion.cta }} className={primary} />
            <ActionLink
              action={{ href: `mailto:${conversion.email}`, label: conversion.email }}
              className={secondary}
            />
          </div>
        </section>
      )}
    />
  )
}

/**
 * 09. FAQ : accordéon natif. Rendu public avec le composant partagé une fois le H2, les questions et
 * les réponses fournis ; d'ici là, mode de validation seulement : sujets du mandat, ouverts, avec la
 * question et la réponse à fournir. Aucune FAQPage.
 */
export function ExpoFaq({ params }: { params: ModeParams }) {
  const { faq } = EXPO
  if (expoSectionComplete.faq())
    return (
      <Faq
        id="faq-titre"
        title={faq.title ?? ''}
        items={faq.items.map((item) => ({
          question: item.question ?? '',
          answer: item.answer ?? '',
        }))}
      />
    )
  return (
    <StructureGate params={params}>
      <section id="faq" aria-labelledby="faq-titre" className={`${section} max-w-reading`}>
        <Heading id="faq" title={faq.title} />
        <div className="mt-16 divide-y divide-border border-y border-border">
          {faq.items.map((item) => (
            <details key={item.topic} open className="group py-16">
              <summary className="flex list-none items-center justify-between gap-16 text-17 font-medium [&::-webkit-details-marker]:hidden">
                <h3>
                  <span className="text-muted">Sujet : </span>
                  {item.topic}
                </h3>
                <span aria-hidden="true" className="text-muted group-open:rotate-45">
                  +
                </span>
              </summary>
              <Placeholder block label="Question rédigée" />
              <Placeholder
                block
                label={
                  item.topic.startsWith('Prix') ? 'Réponse, sans prix public (CDC)' : 'Réponse'
                }
              />
            </details>
          ))}
        </div>
      </section>
    </StructureGate>
  )
}
