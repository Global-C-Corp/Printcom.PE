import Link from 'next/link'

import { EditorialText } from '@/components/category/CategorySections'
import { MediaImage } from '@/components/MediaImage'
import { CardCarousel } from '@/components/product/CardCarousel'
import { offerAnchor, offerSlug } from '@/lib/campaign/landing'
import type { OfferCardText, Paragraph } from '@/lib/campaign-content/types'
import type { Card, CampaignPage, Visual } from '@/lib/data'
import { bentoSpans } from '@/lib/product/technical'

/**
 * Socle des landing pages Collections (CDC T10, architecture de référence du 23/12/2026) : blocs
 * réutilisables, composés librement par chaque landing dédiée, dans son ordre et avec sa direction
 * artistique (`className` sur chaque bloc ; couleurs locales par variables de tokens sur le conteneur
 * de la landing, T11). Server Components, HTML complet au premier rendu, liens natifs, aucun prix.
 * Composition visuelle provisoire : tokens existants et Rubik ; UI/UX définitive par landing.
 * Visuels : médiathèque Payload, placés par le code ; seul le hero est chargé en priorité (LCP),
 * les autres en lazy loading natif ; crédit affiché avec le visuel quand il est renseigné.
 */

/** Mention d'attribution du visuel (champ « Mention d’attribution (publique) » de la médiathèque). */
function Credit({ visual, className = '' }: { visual: Visual; className?: string }) {
  if (!visual.credit) return null
  return <p className={`text-12 ${className}`}>Crédit : {visual.credit}</p>
}

/** Visuel de bloc, hors du premier écran : lazy loading, ratio fixe (aucun décalage), crédit. */
export function BlockVisual({
  visual,
  sizes,
  ratio = 'aspect-[4/3]',
  className = '',
}: {
  visual: Visual
  sizes: string
  ratio?: string
  className?: string
}) {
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden rounded-lg bg-surface-alt ${ratio}`}>
        <MediaImage image={visual} fill sizes={sizes} />
      </div>
      {visual.credit && (
        <figcaption className="mt-4 text-12 text-muted">Crédit : {visual.credit}</figcaption>
      )}
    </figure>
  )
}

export const primary =
  'inline-flex min-h-48 items-center rounded-full bg-action px-24 text-17 text-on-action hover:bg-action-hover'
export const secondary =
  'inline-flex min-h-48 items-center rounded-full border border-border-strong px-24 text-17 hover:bg-surface-alt'

export type Action = { href: string; label: string }

/** Lien d'action : ancre de la page, page du site ou courriel (mailto). Partagé avec la homepage. */
export function ActionLink({ action, className }: { action: Action; className: string }) {
  return action.href.startsWith('/') ? (
    <Link href={action.href} className={className}>
      {action.label}
    </Link>
  ) : (
    <a href={action.href} className={className}>
      {action.label}
    </a>
  )
}

export function Actions({ actions, inverse = false }: { actions: readonly Action[]; inverse?: boolean }) {
  if (actions.length === 0) return null
  return (
    <div className="mt-24 flex flex-wrap gap-12">
      {actions.map((action, index) => (
        <ActionLink
          key={action.href}
          action={action}
          className={
            index === 0
              ? inverse
                ? 'inline-flex min-h-48 items-center rounded-full bg-surface px-24 text-17 text-text hover:bg-surface-alt'
                : primary
              : inverse
                ? 'inline-flex min-h-48 items-center rounded-full border border-on-action px-24 text-17 text-on-action hover:bg-action-hover'
                : secondary
          }
        />
      ))}
    </div>
  )
}

/**
 * 01. Hero éditorial immersif : visuel principal en pleine largeur, texte sur voile sombre (contraste
 * des tokens action / on-action), actions. Sans visuel : hero éditorial sur aplat, même hiérarchie.
 * Le visuel est l'image LCP de la page : chargé en priorité, jamais en lazy loading.
 */
export function CollectionHero({
  eyebrow,
  title,
  intro,
  note,
  period,
  image,
  actions,
  published,
  className = '',
}: {
  eyebrow?: string | null
  title: string
  intro?: Paragraph | null
  /** Microcopie sous l'accroche. */
  note?: string | null
  /** Dates de la saison saisies dans Payload, mises en forme. */
  period?: string | null
  image: Visual | null
  actions: readonly Action[]
  published: ReadonlySet<string>
  className?: string
}) {
  const text = (
    <>
      {eyebrow && <p className="text-14 font-medium uppercase tracking-wide">{eyebrow}</p>}
      <h1 className="mt-8 text-40 font-semibold md:text-48">{title}</h1>
      {intro && intro.length > 0 && (
        <p className="mt-16 max-w-reading text-19">
          <EditorialText paragraph={intro} published={published} />
        </p>
      )}
      {note && <p className="mt-12 text-17">{note}</p>}
      {period && <p className="mt-8 text-14">{period}</p>}
    </>
  )
  if (!image) {
    return (
      <header className={`mt-24 rounded-2xl bg-surface-alt p-24 md:p-48 ${className}`}>
        {text}
        <Actions actions={actions} />
      </header>
    )
  }
  return (
    <header
      className={`relative mt-24 flex min-h-480 items-end overflow-hidden rounded-2xl bg-action md:min-h-560 ${className}`}
    >
      <MediaImage image={image} fill priority sizes="(min-width: 1200px) 1200px, 100vw" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-action via-action/70 to-action/10"
      />
      <div className="relative p-24 text-on-action md:p-48">
        {text}
        <Actions actions={actions} inverse />
        <Credit visual={image} className="mt-16" />
      </div>
    </header>
  )
}

/** 02. Opportunité commerciale : bénéfices en grille Bento (largeurs communes aux fiches produits). */
export function BenefitBento({
  title,
  intro,
  benefits,
  published,
  className = '',
}: {
  title: string
  intro?: Paragraph | null
  benefits: readonly { title: string; text: Paragraph; image?: Visual | null }[]
  published: ReadonlySet<string>
  className?: string
}) {
  if (benefits.length === 0) return null
  const spans = bentoSpans(benefits.length)
  return (
    <section aria-labelledby="opportunite" className={`mt-64 ${className}`}>
      <h2 id="opportunite" className="text-28 font-semibold">
        {title}
      </h2>
      {intro && intro.length > 0 && (
        <p className="mt-12 max-w-reading text-17 text-muted">
          <EditorialText paragraph={intro} published={published} />
        </p>
      )}
      <ul className="mt-24 grid gap-16 md:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit, index) => (
          <li key={benefit.title} className={`${MD[spans[index].md]} ${LG[spans[index].lg]}`}>
            <article className="h-full rounded-xl border border-border bg-surface p-24">
              {benefit.image && (
                <BlockVisual
                  visual={benefit.image}
                  ratio="aspect-[16/9]"
                  sizes="(min-width: 1069px) 760px, (min-width: 735px) 50vw, 100vw"
                  className="mb-16"
                />
              )}
              <h3 className="text-21 font-semibold">{benefit.title}</h3>
              <p className="mt-8 text-muted">
                <EditorialText paragraph={benefit.text} published={published} />
              </p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}

// Classes statiques (Tailwind) : largeurs calculées par bentoSpans, sans lien avec le contenu.
const LG = { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3' } as const
const MD = { 1: 'md:col-span-1', 2: 'md:col-span-2' } as const

/** Colonnes de la grille des offres : 3 au-delà de deux offres, jamais de carte ajoutée. */
const OFFER_COLUMNS = {
  1: 'lg:max-w-reading',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
} as const

/**
 * 03. Offres et packs : cartes commerciales statiques (référence 3 colonnes × 2 rangées sur
 * desktop), une carte par offre publiée dans Payload. Carte : visuel (landing), nom, hook (landing,
 * sinon besoin saisi dans Payload), packs et leurs produits (liens natifs), demande de devis avec la
 * collection et l'offre. Aucun prix, configurateur ni page d'offre ou de pack.
 */
export function OfferGrid({
  title,
  intro,
  offers,
  cards,
  note,
  quoteHref,
  published,
  className = '',
}: {
  title: string
  intro?: Paragraph | null
  offers: CampaignPage['offers']
  /** Textes de chaque carte (Git) : surtitre, accroche, texte, indexés par le slug du nom de l'offre. */
  cards?: Readonly<Record<string, OfferCardText>>
  /** Microcopie sous la grille. */
  note?: string | null
  /** Adresse du devis pour une offre (collection et offre transmises). */
  quoteHref: (offerTitle: string) => string
  published: ReadonlySet<string>
  className?: string
}) {
  if (offers.length === 0) return null
  const columns = OFFER_COLUMNS[Math.min(offers.length, 3) as 1 | 2 | 3]
  return (
    <section
      id="offres"
      aria-labelledby="offres-titre"
      className={`mt-64 scroll-mt-80 ${className}`}
    >
      <h2 id="offres-titre" className="text-28 font-semibold">
        {title}
      </h2>
      {intro && intro.length > 0 && (
        <p className="mt-12 max-w-reading text-17 text-muted">
          <EditorialText paragraph={intro} published={published} />
        </p>
      )}
      <ul className={`mt-24 grid gap-24 ${columns}`}>
        {offers.map((offer, index) => {
          const anchor = offerAnchor(offer.title)
          const card = cards?.[offerSlug(offer.title)]
          const hook = card?.hook ?? offer.need
          return (
            <li key={`${anchor}-${index}`} id={anchor} className="scroll-mt-80">
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface">
                {offer.image && (
                  <figure>
                    <div className="relative aspect-[4/3] bg-surface-alt">
                      <MediaImage
                        image={offer.image}
                        fill
                        sizes="(min-width: 1069px) 380px, (min-width: 735px) 50vw, 100vw"
                      />
                    </div>
                    {offer.image.credit && (
                      <figcaption className="px-24 pt-8 text-12 text-muted">
                        Crédit : {offer.image.credit}
                      </figcaption>
                    )}
                  </figure>
                )}
                <div className="flex flex-1 flex-col p-24">
                  {card?.eyebrow && (
                    <p className="mb-4 text-14 font-medium uppercase tracking-wide text-muted">
                      {card.eyebrow}
                    </p>
                  )}
                  <h3 className="text-21 font-semibold">{offer.title}</h3>
                  {hook && (
                    <p className={`mt-8 ${card?.hook ? 'font-medium' : 'text-muted'}`}>{hook}</p>
                  )}
                  {card?.text && <p className="mt-8 text-muted">{card.text}</p>}
                  {offer.bundles.length > 0 && (
                    <ul className="mt-16 flex flex-col gap-12">
                      {offer.bundles.map((bundle, bundleIndex) => (
                        <li
                          key={`${bundle.title}-${bundleIndex}`}
                          className="rounded-lg bg-surface-alt p-16"
                        >
                          <h4 className="text-17 font-medium">{bundle.title}</h4>
                          {bundle.description && (
                            <p className="mt-4 text-14 text-muted">{bundle.description}</p>
                          )}
                          {bundle.items.length > 0 && (
                            <ul className="mt-8 flex flex-col gap-4 text-14">
                              {bundle.items.map((item, itemIndex) => (
                                <li key={`${item.product.slug}-${itemIndex}`}>
                                  <Link
                                    href={item.product.href}
                                    className="underline underline-offset-2"
                                  >
                                    {item.product.title}
                                  </Link>
                                  {item.note && <span className="text-muted"> : {item.note}</span>}
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-auto pt-24">
                    <Link href={quoteHref(offer.title)} className={primary}>
                      Obtenir mon devis<span className="sr-only"> : {offer.title}</span>
                    </Link>
                  </div>
                </div>
              </article>
            </li>
          )
        })}
      </ul>
      {note && <p className="mt-24 text-17 text-muted">{note}</p>}
    </section>
  )
}

/** 04. Catalogue contextuel : carrousel des fiches produits (sans autoplay, HTML initial complet). */
export function ContextualCatalogue({
  title,
  intro,
  products,
  action,
  published,
}: {
  title: string
  intro?: Paragraph | null
  products: Card[]
  /** Lien d'action sous le carrousel (catalogue complet). */
  action?: Action | null
  published: ReadonlySet<string>
}) {
  return (
    <CardCarousel
      id="catalogue"
      title={title}
      cards={products}
      intro={
        intro && intro.length > 0 ? (
          <EditorialText paragraph={intro} published={published} />
        ) : undefined
      }
      footer={
        action ? (
          <div className="mt-8">
            <ActionLink action={action} className={secondary} />
          </div>
        ) : undefined
      }
    />
  )
}

/** 05. Personnalisation : bloc de conversion directe par e-mail (sales@printcom.ma). */
export function EmailConversion({
  title,
  text,
  followUp,
  email,
  image,
  published,
  className = '',
}: {
  title: string
  text: Paragraph
  /** Second paragraphe facultatif. */
  followUp?: Paragraph | null
  email: Action
  image?: Visual | null
  published: ReadonlySet<string>
  className?: string
}) {
  return (
    <section
      aria-labelledby="personnalisation"
      className={`mt-64 grid gap-24 rounded-xl bg-surface-alt p-24 md:p-40 ${image ? 'lg:grid-cols-2 lg:items-center' : ''} ${className}`}
    >
      <div>
        <h2 id="personnalisation" className="text-28 font-semibold">
          {title}
        </h2>
        <p className="mt-8 max-w-reading text-17 text-muted">
          <EditorialText paragraph={text} published={published} />
        </p>
        {followUp && followUp.length > 0 && (
          <p className="mt-8 max-w-reading text-17 text-muted">
            <EditorialText paragraph={followUp} published={published} />
          </p>
        )}
        <Actions actions={[email]} />
      </div>
      {image && <BlockVisual visual={image} sizes="(min-width: 1069px) 560px, 100vw" />}
    </section>
  )
}

/** Colonnes des étapes : une ligne complète jusqu'à quatre étapes sur desktop. */
const STEP_COLUMNS = {
  1: 'lg:max-w-reading',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-2 lg:grid-cols-4',
} as const

/** 06. Processus d'achat : étapes ordonnées (liste numérotée) et réassurance vérifiée. */
export function PurchaseProcess({
  title,
  intro,
  steps,
  reassurance = [],
  signature,
  image,
  published,
  className = '',
}: {
  title: string
  intro?: Paragraph | null
  steps: readonly { title: string; text: Paragraph }[]
  reassurance?: readonly { title: string; text: Paragraph }[]
  /** Ligne de signature après les étapes. */
  signature?: string | null
  image?: Visual | null
  published: ReadonlySet<string>
  className?: string
}) {
  if (steps.length === 0 && reassurance.length === 0) return null
  return (
    <section aria-labelledby="processus" className={`mt-64 ${className}`}>
      <h2 id="processus" className="text-28 font-semibold">
        {title}
      </h2>
      {intro && intro.length > 0 && (
        <p className="mt-12 max-w-reading text-17 text-muted">
          <EditorialText paragraph={intro} published={published} />
        </p>
      )}
      {image && (
        <BlockVisual
          visual={image}
          ratio="aspect-[21/9]"
          sizes="(min-width: 1200px) 1200px, 100vw"
          className="mt-24"
        />
      )}
      {steps.length > 0 && (
        <ol
          className={`mt-24 grid gap-16 ${STEP_COLUMNS[Math.min(steps.length, 4) as 1 | 2 | 3 | 4]}`}
        >
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-border p-24">
              <p aria-hidden="true" className="text-14 font-medium text-muted">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-4 text-21 font-semibold">{step.title}</h3>
              <p className="mt-8 text-muted">
                <EditorialText paragraph={step.text} published={published} />
              </p>
            </li>
          ))}
        </ol>
      )}
      {reassurance.length > 0 && (
        <ul className="mt-24 grid gap-24 rounded-xl bg-surface-alt p-24 md:grid-cols-3 md:p-40">
          {reassurance.map((item) => (
            <li key={item.title}>
              <h3 className="text-17 font-semibold">{item.title}</h3>
              <p className="mt-4 text-muted">
                <EditorialText paragraph={item.text} published={published} />
              </p>
            </li>
          ))}
        </ul>
      )}
      {signature && <p className="mt-24 text-19 font-medium">{signature}</p>}
    </section>
  )
}

/** 07. Conversion : bloc d'appel principal, devis (collection transmise) et courriel. */
export function ConversionBlock({
  title,
  text,
  tagline,
  actions,
  className = '',
}: {
  title: string
  text: string
  /** Formule courte après le texte. */
  tagline?: string | null
  actions: readonly Action[]
  className?: string
}) {
  return (
    <section
      aria-labelledby="devis"
      className={`mt-64 rounded-xl border border-border p-24 md:p-40 ${className}`}
    >
      <h2 id="devis" className="text-28 font-semibold">
        {title}
      </h2>
      <p className="mt-8 max-w-reading text-17 text-muted">{text}</p>
      {tagline && <p className="mt-16 text-19 font-semibold">{tagline}</p>}
      <Actions actions={actions} />
    </section>
  )
}
