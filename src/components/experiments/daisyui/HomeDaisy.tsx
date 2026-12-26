import Link from 'next/link'
import type { ReactNode } from 'react'

import { ActionLink, type Action } from '@/components/campaign/CampaignSections'
import { DaisyDiscoveryTabs } from '@/components/experiments/daisyui/DaisyDiscoveryTabs'
import { ProductMarquee } from '@/components/home/ProductMarquee'
import { MediaImage } from '@/components/MediaImage'
import type { ConfigImage } from '@/lib/configurator/index.ts'
import type { Card } from '@/lib/data'
import { HOME, HOME_DISCOVERY, HOME_LINKS } from '@/lib/home-content'
import { paths } from '@/lib/urls'

/**
 * Essai de design system daisyUI sur la homepage (demande du propriétaire du 26/12/2026). Mêmes
 * textes (src/lib/home-content, recopiés à l'identique), mêmes liens, même hiérarchie de titres et
 * même ordre de sections que la homepage V7 avec Product Discovery V3 (src/components/home), qui
 * reste la référence validée et n'est pas modifiée.
 *
 * Couche visuelle : composants et thème « light » de daisyUI (classes `d-`) ; primitives de
 * l'essai (src/styles/experiments/daisyui.css, utilitaires `dx-`) : sections en bandes pleine
 * largeur alternées, conteneur aligné sur l'en-tête du site, grille de 12 colonnes à partir de `md`, échelle
 * typographique de Tailwind CSS, espacements multiples de 4 px. Aucun débordement de 320 à 1920 px :
 * boutons pleine largeur et texte replié sur mobile, titres équilibrés, onglets repliés sur plusieurs
 * lignes, bords de la rangée de produits en fondu. Police Rubik, en-tête et pied de page globaux
 * inchangés.
 *
 * Server Components, textes et liens dans le HTML initial ; aplats neutres du thème à la place des
 * visuels manquants, à ratio fixe.
 */

/* --- Primitives -------------------------------------------------------------------------------- */

/**
 * Conteneur de page aligné sur l'en-tête et le pied de page globaux (src/components/Container.tsx,
 * largeur T11 « wide » de 1200 px, marges 16 puis 24 px) : bords gauche et droit communs à toute la page.
 */
const pageWidth = 'mx-auto w-full max-w-wide px-16 md:px-24'

const type = {
  h1: 'text-dx-3xl font-semibold leading-dx-tight tracking-dx-tight text-balance wrap-break-word md:text-dx-5xl lg:text-dx-6xl',
  h2: 'text-dx-3xl font-semibold leading-dx-tight tracking-dx-tight text-balance wrap-break-word md:text-dx-4xl',
  h3: 'text-dx-2xl font-semibold leading-dx-tight tracking-dx-tight text-balance wrap-break-word md:text-dx-3xl',
  cardTitle: 'd-card-title text-dx-xl leading-dx-tight text-balance wrap-break-word',
  lead: 'text-dx-lg text-base-content/70 text-pretty md:text-dx-xl',
  body: 'text-dx-base text-base-content/70 text-pretty',
  small: 'text-dx-sm text-base-content/70',
  eyebrow:
    'd-badge d-badge-soft d-badge-primary h-auto py-4 text-left text-dx-xs font-semibold tracking-dx-wide',
}

/**
 * Bouton : hauteur 48 px minimum ; sur mobile, pleine largeur, texte 16 px replié en lignes équilibrées
 * (aucune coupure isolée au tiret de « e-mail ») ; à partir de `md`, largeur du texte et 18 px.
 */
const button =
  'd-btn d-btn-lg h-auto min-h-48 w-full whitespace-normal px-16 py-12 text-center text-dx-base text-balance md:w-auto md:px-24 md:text-dx-lg'
const btn = {
  primary: `${button} d-btn-primary`,
  secondary: `${button} d-btn-outline`,
  /** Bouton clair sur la bande sombre (conversion). */
  light: button,
}

type Tone = 'base' | 'muted' | 'inverse'
const tones: Record<Tone, string> = {
  base: 'bg-base-100',
  muted: 'bg-base-200',
  inverse: 'bg-neutral text-neutral-content',
}

/** Section : bande pleine largeur, espacement vertical 64 px puis 96 px, conteneur de page. */
function Section({
  labelledBy,
  tone = 'base',
  last = false,
  children,
}: {
  labelledBy: string
  tone?: Tone
  /** Dernière section : pas d'espace bas, le pied de page global a sa propre marge. */
  last?: boolean
  children: ReactNode
}) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={`${tones[tone]} ${last ? 'pt-64 md:pt-96' : 'py-64 md:py-96'}`}
    >
      <div className={pageWidth}>{children}</div>
    </section>
  )
}

/** En-tête de section : étiquette, titre H2, introduction (texte courant limité à 65 caractères). */
function SectionHeader({
  id,
  eyebrow,
  title,
  intro,
}: {
  id: string
  eyebrow?: string
  title: string
  intro?: string
}) {
  return (
    <header className="max-w-dx-narrow">
      {eyebrow && <p className={type.eyebrow}>{eyebrow}</p>}
      <h2 id={id} className={`${eyebrow ? 'mt-16' : ''} ${type.h2}`}>
        {title}
      </h2>
      {intro && <p className={`mt-16 max-w-dx-prose ${type.lead}`}>{intro}</p>}
    </header>
  )
}

/** Visuel à ratio fixe : image de la médiathèque, sinon aplat neutre du thème (décoratif). */
function Visual({
  image,
  ratio,
  sizes,
  className = '',
}: {
  image: ConfigImage | null
  ratio: string
  sizes: string
  className?: string
}) {
  return (
    <figure className={`relative overflow-hidden bg-base-300 ${ratio} ${className}`}>
      {image && <MediaImage image={image} fill sizes={sizes} />}
    </figure>
  )
}

function Buttons({ actions, classes }: { actions: readonly Action[]; classes: readonly string[] }) {
  return (
    <div className="mt-32 flex flex-col gap-12 md:flex-row md:flex-wrap">
      {actions.map((action, index) => (
        <ActionLink key={action.href} action={action} className={classes[index] ?? classes[0]} />
      ))}
    </div>
  )
}

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-20 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}

/** Destination non publique (Expo en production) : libellé conservé, sans lien actif. */
function Inactive({ label }: { label: string }) {
  return (
    <span data-inactive="" className="d-btn d-btn-disabled h-auto min-h-40 whitespace-normal py-8">
      {label}
    </span>
  )
}

/* --- 01. Hero ---------------------------------------------------------------------------------- */

/** Composant `hero` de daisyUI en bande pleine largeur ; texte sur 7 colonnes, visuel sur 5 (desktop). */
export function DaisyHero() {
  const { hero } = HOME
  return (
    <section aria-labelledby="accueil" className="d-hero bg-base-200">
      <div className="d-hero-content grid w-full max-w-wide gap-48 px-16 py-64 md:px-24 md:py-96 lg:grid-cols-12 lg:gap-32">
        <div className="min-w-0 lg:col-span-7">
          <p className={type.eyebrow}>{hero.eyebrow}</p>
          <h1 id="accueil" className={`mt-16 ${type.h1}`}>
            {hero.title}
          </h1>
          <p className={`mt-24 max-w-dx-prose ${type.lead}`}>{hero.intro}</p>
          <p className="mt-16 text-dx-lg font-semibold md:text-dx-xl">{hero.tagline}</p>
          <Buttons
            actions={[
              { href: HOME_LINKS.quote, label: hero.primaryCta },
              { href: HOME_LINKS.catalogue, label: hero.secondaryCta },
            ]}
            classes={[btn.primary, btn.secondary]}
          />
        </div>
        <Visual
          image={null}
          ratio="aspect-[16/9] lg:aspect-[4/3]"
          sizes="(min-width: 1069px) 40vw, 100vw"
          className="rounded-box lg:col-span-5"
        />
      </div>
    </section>
  )
}

/* --- 02. Product Discovery V3 ------------------------------------------------------------------ */

type DiscoveryItem = { key: string; title: string; href: string | null; image: ConfigImage | null }

/** Carte produit `card` : visuel 4:3, nom ; lien HTML natif (aucun préchargement au défilement). */
function DiscoveryCard({ item }: { item: DiscoveryItem }) {
  const body = (
    <>
      <Visual image={item.image} ratio="aspect-photo" sizes="256px" />
      <div className="d-card-body p-16">
        <span className="text-dx-base font-semibold text-balance wrap-break-word">{item.title}</span>
      </div>
    </>
  )
  const card = 'd-card d-card-border h-full bg-base-100'
  return item.href ? (
    <a href={item.href} className={`${card} transition-shadow hover:shadow-md`}>
      {body}
    </a>
  ) : (
    <div className={card}>{body}</div>
  )
}

function CategoryPanel({
  id,
  title,
  subtitle,
  text,
  items,
  listLabel,
  action,
}: {
  id: string
  title: string
  subtitle?: string
  text: string
  items: readonly DiscoveryItem[]
  listLabel: string
  action: { href: string | null; label: string }
}) {
  const footer = action.href ? (
    <Link
      href={action.href}
      className="d-btn d-btn-outline h-auto min-h-40 whitespace-normal py-8"
      aria-describedby={id}
    >
      {action.label}
      <Arrow />
    </Link>
  ) : (
    <Inactive label={action.label} />
  )
  return (
    <div>
      <h3 id={id} className={type.h3}>
        {title}
      </h3>
      {subtitle && <p className="mt-12 text-dx-lg font-medium md:text-dx-xl">{subtitle}</p>}
      <p className={`mt-12 max-w-dx-prose ${type.body}`}>{text}</p>
      <div className="dx-marquee mt-32">
        {items.length > 0 ? (
          <ProductMarquee
            label={listLabel}
            count={items.length}
            footer={footer}
            buttonClassName="d-btn d-btn-circle d-btn-outline"
          >
            {items.map((item) => (
              <li key={item.key} className="w-card shrink-0">
                <DiscoveryCard item={item} />
              </li>
            ))}
          </ProductMarquee>
        ) : (
          footer
        )}
      </div>
    </div>
  )
}

export function DaisyDiscovery({
  families,
  products,
}: {
  families: readonly { slug: string; title: string; text: string; href: string | null }[]
  products: Readonly<Record<string, readonly Card[]>>
}) {
  const section = HOME.families
  const expo = HOME.universes.expo
  const labels = HOME_DISCOVERY
  const panels = [
    ...families.map((family, index) => ({
      slug: family.slug,
      title: family.title,
      index: String(index + 1).padStart(2, '0'),
      content: (
        <CategoryPanel
          id={`famille-${family.slug}`}
          title={family.title}
          text={family.text}
          listLabel={`Produits — ${family.title}`}
          items={(products[family.slug] ?? []).map((card) => ({ key: card.slug, ...card }))}
          action={{ href: family.href, label: labels.categoryCta }}
        />
      ),
    })),
    {
      slug: 'expo',
      title: expo.title,
      index: null,
      content: (
        <CategoryPanel
          id="famille-expo"
          title={expo.title}
          subtitle={expo.subtitle}
          text={expo.text}
          listLabel={`Solutions — ${expo.title}`}
          items={labels.expoSolutions.map((title) => ({
            key: title,
            title,
            href: labels.expoSolutionsHref,
            image: null,
          }))}
          action={{ href: HOME_LINKS.expo, label: labels.expoCta }}
        />
      ),
    },
  ]
  return (
    <Section labelledBy="familles">
      <SectionHeader id="familles" title={section.title} intro={section.intro} />
      <DaisyDiscoveryTabs label={labels.tabsLabel} panels={panels} />
      <Buttons actions={[{ href: HOME_LINKS.catalogue, label: section.cta }]} classes={[btn.secondary]} />
    </Section>
  )
}

/* --- 03. Brand Value --------------------------------------------------------------------------- */

/** Indicateurs en `stats` (empilés sur mobile, en ligne ensuite), bénéfices et bloc e-mail en `card`. */
export function DaisyBrandValue() {
  const { brand } = HOME
  return (
    <Section labelledBy="valeur" tone="muted">
      <SectionHeader id="valeur" eyebrow={brand.eyebrow} title={brand.title} intro={brand.intro} />
      <ul className="d-stats mt-48 grid w-full grid-flow-row divide-y divide-base-300 bg-base-100 shadow-sm md:grid-cols-3 md:grid-flow-col md:divide-x md:divide-y-0">
        {brand.indicators.map((indicator) => (
          <li key={indicator.value} className="d-stat border-e-0 p-24">
            <p>
              <span className="d-stat-value block text-dx-5xl">{indicator.value}</span>{' '}
              <span className="mt-8 block text-dx-lg font-semibold">{indicator.label}</span>
            </p>
            <p className={`d-stat-desc mt-4 whitespace-normal ${type.small}`}>{indicator.text}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-24 grid gap-24 md:grid-cols-2">
        {brand.benefits.map((benefit) => (
          <li key={benefit.title} className="d-card d-card-border bg-base-100">
            <div className="d-card-body gap-8 p-24 md:p-32">
              <h3 className={type.cardTitle}>{benefit.title}</h3>
              <p className={type.body}>{benefit.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div
        aria-labelledby="cahier-des-charges"
        role="group"
        className="d-card d-card-border mt-24 border-primary/40 bg-base-100"
      >
        <div className="d-card-body grid gap-24 p-24 md:p-32 lg:grid-cols-12 lg:items-end lg:gap-32">
          <div className="lg:col-span-8">
            <h3 id="cahier-des-charges" className={type.cardTitle}>
              {brand.email.title}
            </h3>
            <p className="mt-8 text-dx-base font-semibold">{brand.email.lead}</p>
            <p className={`mt-8 max-w-dx-prose ${type.body}`}>{brand.email.text}</p>
          </div>
          <div className="flex flex-col items-stretch gap-8 md:items-start lg:col-span-4 lg:items-end">
            <a href={HOME_LINKS.email} className={btn.primary}>
              {brand.email.cta}
            </a>
            <p className={type.small}>{brand.email.address}</p>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* --- 04. Print & Expo -------------------------------------------------------------------------- */

/** Deux `card` de même poids (6 colonnes chacune) ; Expo sans lien là où la landing n'est pas servie. */
export function DaisyUniverses() {
  const { universes } = HOME
  const panels = [
    { ...universes.print, href: HOME_LINKS.print },
    { ...universes.expo, href: HOME_LINKS.expo },
  ]
  return (
    <Section labelledBy="univers">
      <SectionHeader id="univers" title={universes.title} intro={universes.intro} />
      <ul className="mt-48 grid gap-24 md:grid-cols-12 lg:gap-32">
        {panels.map((panel) => (
          <li key={panel.title} className="md:col-span-6">
            <article className="d-card d-card-border h-full bg-base-100 shadow-sm">
              <Visual image={null} ratio="aspect-[16/9]" sizes="(min-width: 735px) 50vw, 100vw" />
              <div className="d-card-body gap-12 p-24 md:p-32">
                <h3 className={type.h3}>{panel.title}</h3>
                <p className="text-dx-lg font-medium">{panel.subtitle}</p>
                <p className={type.body}>{panel.text}</p>
                <div className="d-card-actions mt-auto pt-16">
                  {panel.href ? (
                    <ActionLink action={{ href: panel.href, label: panel.cta }} className={btn.secondary} />
                  ) : (
                    <Inactive label={panel.cta} />
                  )}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* --- 05. Collections --------------------------------------------------------------------------- */

/** `card` cliquables : une colonne sur mobile, deux puis quatre (collections publiées et complètes). */
export function DaisyCollections({
  collections,
}: {
  collections: readonly {
    slug: string
    title: string
    text: string
    cta: string
    href: string
    image: ConfigImage | null
  }[]
}) {
  if (collections.length === 0) return null
  const { collections: section } = HOME
  return (
    <Section labelledBy="collections" tone="muted">
      <SectionHeader
        id="collections"
        eyebrow={section.eyebrow}
        title={section.title}
        intro={section.intro}
      />
      <ul className="mt-48 grid gap-24 md:grid-cols-2 lg:grid-cols-4">
        {collections.map((collection) => (
          <li key={collection.slug}>
            <article className="d-card d-card-border relative h-full bg-base-100 transition-shadow hover:shadow-md">
              <Visual
                image={collection.image}
                ratio="aspect-[4/3]"
                sizes="(min-width: 1069px) 300px, (min-width: 735px) 50vw, 100vw"
              />
              <div className="d-card-body gap-8 p-24">
                <h3 id={`collection-${collection.slug}`} className={type.cardTitle}>
                  {collection.title}
                </h3>
                <p className={type.body}>{collection.text}</p>
                <p className="mt-auto pt-8">
                  <Link
                    href={collection.href}
                    aria-describedby={`collection-${collection.slug}`}
                    className="d-link d-link-primary text-dx-base font-semibold after:absolute after:inset-0 after:content-['']"
                  >
                    {collection.cta}
                  </Link>
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <Buttons actions={[{ href: paths.campaigns(), label: section.cta }]} classes={[btn.secondary]} />
    </Section>
  )
}

/* --- 06. Conversion ---------------------------------------------------------------------------- */

/** Bande sombre pleine largeur : texte sur 7 colonnes, points et actions sur 5 (desktop). */
export function DaisyConversion() {
  const { conversion } = HOME
  return (
    <Section labelledBy="devis" tone="inverse">
      <div className="grid gap-40 lg:grid-cols-12 lg:gap-32">
        <div className="lg:col-span-7">
          <h2 id="devis" className={type.h2}>
            {conversion.title}
          </h2>
          <p className="mt-16 text-dx-lg font-medium text-pretty md:text-dx-xl">
            {conversion.question}
          </p>
          <p className="mt-16 max-w-dx-prose text-dx-base text-pretty opacity-80">{conversion.text}</p>
        </div>
        <div className="lg:col-span-5">
          <ul className="flex list-disc flex-col gap-8 pl-24 text-dx-base">
            {conversion.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Buttons
            actions={[
              { href: HOME_LINKS.quote, label: conversion.primaryCta },
              { href: HOME_LINKS.email, label: conversion.emailCta },
            ]}
            classes={[btn.primary, btn.light]}
          />
        </div>
      </div>
    </Section>
  )
}

/* --- 07. FAQ ----------------------------------------------------------------------------------- */

/** Titre sur 4 colonnes, accordéon daisyUI (d-collapse) sur `<details>` natif sur 8 (desktop). */
export function DaisyFaq() {
  const { faq } = HOME
  return (
    <Section labelledBy="faq" last>
      <div className="grid gap-32 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq" className={type.h2}>
            {faq.title}
          </h2>
        </div>
        <div className="d-join d-join-vertical w-full lg:col-span-8">
          {faq.items.map((item, index) => (
            <details
              key={`${item.question}-${index}`}
              className="d-collapse d-collapse-arrow d-join-item border border-base-300 bg-base-100"
            >
              <summary className="d-collapse-title pe-48 text-dx-lg font-semibold">
                <h3 className="text-pretty">{item.question}</h3>
              </summary>
              <div className="d-collapse-content">
                <p className={`whitespace-pre-line ${type.body}`}>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}
