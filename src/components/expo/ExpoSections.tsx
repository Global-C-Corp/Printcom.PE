import { DeferredAction, MediaSlot, SectionHeader, section } from '@/components/about/AboutSections'
import { StructureGate } from '@/components/about/AboutStructure'
import { ActionLink, primary, secondary } from '@/components/campaign/CampaignSections'
import { Placeholder, type ModeParams } from '@/components/expo/ExpoStructure'
import { Faq } from '@/components/Faq'
import type { ConfigImage } from '@/lib/configurator/index.ts'
import { EXPO, type ExpoProject, portfolioVisible } from '@/lib/expo-content'
import { paths } from '@/lib/urls'

/**
 * Landing Expo : Architecture V5 et Editorial V2 (baseline définitive du 25/12/2026). Sections 01 à
 * 09 ; la section 10 est le pied de page global du layout. Aucune refonte : tokens existants,
 * primitives partagées avec « À propos » et les Collections (en-têtes, médias, actions, FAQ). Server
 * Components, textes dans le HTML initial, liens natifs, aucun composant client.
 *
 * Hiérarchie : H1 unique (01) ; un H2 par section (sept, huit avec le Portfolio) ; H3 pour les
 * éléments et les questions de la FAQ (titres « ### » de l'Editorial V2). Eyebrows, signatures et CTA
 * hors hiérarchie de titres.
 */

const eyebrow = 'text-14 font-medium tracking-wide text-muted'
const h2 = 'text-28 font-semibold md:text-32'
const signature = 'text-17 font-semibold'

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
const EMAIL = `mailto:${EXPO.conversion.email}`

/**
 * 01. Commercial Hero : Split Hero (texte, visuel). Eyebrow, H1, deux paragraphes, signature ; CTA
 * principal vers le devis unifié avec contexte Expo, CTA secondaire vers l'ancre stable `#solutions`.
 * Visuel : aplat neutre à ratio fixe (phase médias).
 */
export function ExpoHero() {
  const { hero } = EXPO
  return (
    <section
      id="stands-exposition"
      aria-labelledby="stands-exposition-titre"
      className="grid gap-32 lg:grid-cols-2 lg:items-center lg:gap-40"
    >
      <div>
        <p className={eyebrow}>{hero.eyebrow}</p>
        <h1 id="stands-exposition-titre" className="mt-12 text-40 font-semibold md:text-48">
          {hero.title}
        </h1>
        {hero.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-16 max-w-reading text-19 text-muted">
            {paragraph}
          </p>
        ))}
        <p className={`mt-16 max-w-reading ${signature}`}>{hero.signature}</p>
        <div className="mt-24 flex flex-wrap items-center gap-12">
          <ActionLink action={{ href: QUOTE, label: hero.primaryCta }} className={primary} />
          <ActionLink
            action={{ href: '#solutions', label: hero.secondaryCta }}
            className={secondary}
          />
        </div>
      </div>
      <div className="overflow-hidden rounded-xl">
        <MediaSlot sizes="(min-width: 1069px) 50vw, 100vw" />
      </div>
    </section>
  )
}

/** 02. Commercial Solutions : Cards Grid 4 × 1 (2 × 2 tablette, 1 × 4 mobile), visuels 4:3, H3, descriptions. */
export function ExpoSolutions() {
  const { solutions } = EXPO
  return (
    <section id="solutions" aria-labelledby="solutions-titre" className={section}>
      <SectionHeader id="solutions" content={solutions} />
      <ul className="mt-24 grid gap-16 md:grid-cols-2 lg:grid-cols-4">
        {solutions.items.map((item) => (
          <li
            key={item.title}
            className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface"
          >
            <MediaSlot sizes="(min-width: 1069px) 25vw, (min-width: 735px) 50vw, 100vw" />
            <div className="p-24">
              <h3 className="text-19 font-semibold">{item.title}</h3>
              <p className="mt-8 text-muted">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** 03. Scope of Services : Icon Grid 3 × 2. */
export function ExpoServices() {
  const { services } = EXPO
  return (
    <section id="prestations" aria-labelledby="prestations-titre" className={section}>
      <SectionHeader id="prestations" content={services} />
      <ul className="mt-24 grid gap-16 md:grid-cols-2 lg:grid-cols-3">
        {services.items.map((item) => (
          <li key={item.title} className="rounded-xl border border-border p-24">
            <IconSlot />
            <h3 className="mt-16 text-19 font-semibold">{item.title}</h3>
            <p className="mt-8 text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** 04. Use Cases : Media List (visuel 4:3, H3, description). */
export function ExpoUseCases() {
  const { useCases } = EXPO
  return (
    <section id="cas-usage" aria-labelledby="cas-usage-titre" className={section}>
      <SectionHeader id="cas-usage" content={useCases} />
      <ul className="mt-24 flex flex-col gap-16">
        {useCases.items.map((item) => (
          <li
            key={item.title}
            className="grid overflow-hidden rounded-xl border border-border md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-center"
          >
            <MediaSlot sizes="(min-width: 735px) 33vw, 100vw" />
            <div className="p-24">
              <h3 className="text-19 font-semibold md:text-21">{item.title}</h3>
              <p className="mt-8 text-muted">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** 05. Brand Value : Benefits Grid 2 × 2, introduction et signature commerciale. */
export function ExpoBrandValue() {
  const { brandValue } = EXPO
  return (
    <section
      id="valeur"
      aria-labelledby="valeur-titre"
      className={`${section} rounded-xl bg-surface-alt p-24 md:p-40`}
    >
      <SectionHeader id="valeur" content={brandValue} />
      {brandValue.paragraphs.map((paragraph) => (
        <p key={paragraph} className="mt-12 max-w-reading text-17 text-muted">
          {paragraph}
        </p>
      ))}
      <ul className="mt-32 grid gap-16 md:grid-cols-2">
        {brandValue.items.map((item) => (
          <li key={item.title} className="rounded-xl bg-surface p-24">
            <h3 className="text-19 font-semibold">{item.title}</h3>
            <p className="mt-8 text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
      <p className={`mt-32 ${signature}`}>{brandValue.signature}</p>
    </section>
  )
}

/** Gabarit de carte de réalisation, partagé par le rendu réel et le mode de validation structurelle. */
function ProjectCard({
  image = null,
  placeholder = false,
  children,
}: {
  image?: ConfigImage | null
  placeholder?: boolean
  children: React.ReactNode
}) {
  return (
    <li
      data-placeholder={placeholder ? '' : undefined}
      className={`flex flex-col overflow-hidden rounded-xl border bg-surface ${placeholder ? 'border-dashed border-border-strong' : 'border-border'}`}
    >
      <MediaSlot image={image} sizes="(min-width: 735px) 50vw, 100vw" />
      <div className="p-24">{children}</div>
    </li>
  )
}

const [nameField, ...projectFields] = EXPO.portfolio.fields

/**
 * 06. Portfolio : Project Grid 2 × 2. Rendu public seulement avec des réalisations documentées et
 * autorisées ; sinon masqué intégralement (Editorial V2) et visible dans le seul mode de validation :
 * quatre emplacements structurels, informations à documenter, aucune réalisation, référence client ni
 * donnée fictive.
 */
export function ExpoPortfolio({
  params,
  projects,
}: {
  params: ModeParams
  projects: readonly (ExpoProject & { image?: ConfigImage | null })[]
}) {
  const { portfolio } = EXPO
  const visible = portfolioVisible(projects.length)
  const content = (
    <section
      id="realisations"
      aria-labelledby="realisations-titre"
      data-placeholder={visible ? undefined : ''}
      className={section}
    >
      <SectionHeader id="realisations" content={portfolio} />
      {visible ? null : (
        <p className="mt-12 text-14 font-medium text-muted">
          Placeholder — section masquée dans le rendu public tant qu’aucune réalisation documentée
          et autorisée n’est disponible.
        </p>
      )}
      <ul className="mt-24 grid gap-16 md:grid-cols-2">
        {visible
          ? projects.map((project) => {
              const values = [project.sector, project.area, project.objectives, project.solution]
              return (
                <ProjectCard key={project.name} image={project.image ?? null}>
                  <h3 className="text-19 font-semibold">{project.name}</h3>
                  <p className="mt-4 text-muted">{project.event}</p>
                  <dl className="mt-12 flex flex-col gap-8 text-14">
                    {projectFields.map((field, index) =>
                      values[index] ? (
                        <div key={field}>
                          <dt className="text-muted first-letter:uppercase">
                            {field.replace(/ si documentée$/, '')}
                          </dt>
                          <dd>{values[index]}</dd>
                        </div>
                      ) : null,
                    )}
                  </dl>
                </ProjectCard>
              )
            })
          : Array.from({ length: portfolio.slots }, (_, index) => (
              <ProjectCard key={index} placeholder>
                <h3 className="text-19 font-semibold">
                  <Placeholder label={`${nameField} ${index + 1}`} />
                </h3>
                <ul className="mt-12 flex flex-col gap-8">
                  {projectFields.map((field) => (
                    <li key={field}>
                      <Placeholder label={field} />
                    </li>
                  ))}
                </ul>
              </ProjectCard>
            ))}
      </ul>
    </section>
  )
  return visible ? content : <StructureGate params={params}>{content}</StructureGate>
}

/**
 * 07. Cross-selling Print × Expo : Category Grid 3 × 1. CTA et visuel seulement pour une famille
 * publiée dans Payload ; sinon CTA en texte sans lien (aucun lien vers un contenu non publié).
 */
export function ExpoCrossSelling({
  families,
}: {
  families: readonly { slug: string; href: string; image: ConfigImage | null }[]
}) {
  const { crossSelling } = EXPO
  return (
    <section id="print-expo" aria-labelledby="print-expo-titre" className={section}>
      <SectionHeader id="print-expo" content={crossSelling} />
      <ul className="mt-24 grid gap-16 md:grid-cols-3">
        {crossSelling.items.map((item) => {
          const family = families.find((entry) => entry.slug === item.slug)
          return (
            <li
              key={item.slug}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface"
            >
              <MediaSlot image={family?.image ?? null} sizes="(min-width: 735px) 33vw, 100vw" />
              <div className="flex flex-1 flex-col p-24">
                <h3 className="text-19 font-semibold">{item.title}</h3>
                <p className="mt-8 text-muted">{item.text}</p>
                <div className="mt-auto pt-24">
                  {family ? (
                    <ActionLink
                      action={{ href: family.href, label: item.cta }}
                      className={secondary}
                    />
                  ) : (
                    <DeferredAction label={item.cta} />
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/**
 * 08. Commercial Conversion : Dual CTA Block. Devis unifié existant avec contexte Expo (aucun tunnel
 * indépendant) ; alternative commerciale par courriel direct `sales@printcom.ma` (mailto).
 */
export function ExpoConversion() {
  const { conversion } = EXPO
  return (
    <section
      id="contact"
      aria-labelledby="contact-titre"
      className={`${section} grid gap-32 rounded-xl border border-border p-24 md:p-40 lg:grid-cols-2 lg:gap-40`}
    >
      <div>
        <p className={eyebrow}>{conversion.eyebrow}</p>
        <h2 id="contact-titre" className={`mt-12 ${h2}`}>
          {conversion.title}
        </h2>
        {conversion.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-12 text-17 text-muted">
            {paragraph}
          </p>
        ))}
        <div className="mt-24">
          <ActionLink action={{ href: QUOTE, label: conversion.primaryCta }} className={primary} />
        </div>
      </div>
      <div className="rounded-xl bg-surface-alt p-24 md:p-32">
        <p className={signature}>{conversion.alternative.title}</p>
        <p className="mt-8 text-17 text-muted">{conversion.alternative.text}</p>
        <div className="mt-24">
          <ActionLink
            action={{ href: EMAIL, label: conversion.alternative.cta }}
            className={secondary}
          />
        </div>
        <p className="mt-16 text-17">
          <a href={EMAIL} className="font-medium underline">
            {conversion.email}
          </a>
        </p>
      </div>
    </section>
  )
}

/** 09. FAQ : accordéon natif partagé, questions en H3, réponses dans le HTML. Aucune FAQPage. */
export function ExpoFaq() {
  const { faq } = EXPO
  return (
    <div id="faq" className="scroll-mt-96">
      <Faq
        id="faq-titre"
        title={faq.title}
        items={faq.items.map((item) => ({
          question: item.question,
          answer: item.answer.join('\n\n'),
        }))}
      />
    </div>
  )
}
