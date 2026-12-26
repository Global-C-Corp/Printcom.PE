import Link from 'next/link'
import type { ReactNode } from 'react'

import { ProductDiscoveryTabs } from '@/components/home/ProductDiscoveryTabs'
import { ProductMarquee } from '@/components/home/ProductMarquee'
import { MediaImage } from '@/components/MediaImage'
import type { ConfigImage } from '@/lib/configurator/index.ts'
import type { Card } from '@/lib/data'
import { HOME, HOME_LINKS, HOME_V8 } from '@/lib/home-content'
import { paths } from '@/lib/urls'

/**
 * Homepage V8 (26/12/2026) : direction « Corporate Serious × Swiss Layout × Printcom Identity ».
 * Grille de 12 colonnes dans un conteneur de 1600 px (tokens `max-w-grid`, `px-page`,
 * `gap-x-gutter`, `py-section`), Rubik, gris des tokens sans couleur de marque inventée, angles
 * droits, filets fins plutôt que cartes. Server Components ; seuls les onglets et le marquee de
 * Product Discovery sont des composants client. Textes repris de `HOME` (homepage V7 verrouillée),
 * sans réécriture ; libellés de Product Discovery V3 dans `HOME_V8`.
 *
 * Hiérarchie : un H1 (01), un H2 par section de 02 à 07, H3 pour les familles et Expo, les
 * bénéfices, le bloc e-mail, les univers, les collections et les questions. Visuels : médiathèque
 * Payload quand ils existent, sinon aplat neutre à ratio fixe (aucun décalage), jamais une fausse
 * réalisation. Seule l'image du hero, quand elle sera fournie, est chargée en priorité.
 */

type WithMedia = { image: ConfigImage | null }

/* --- Primitives V8 ------------------------------------------------------------------------------ */

function Grid({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-grid px-page ${className}`}>{children}</div>
}

const cols = 'grid md:grid-cols-12 md:gap-x-gutter'
const eyebrow = 'text-14 font-medium tracking-wider'
const h2 = 'text-32 font-medium tracking-tight md:text-40 lg:text-48'
const lead = 'text-19 text-muted'

/** Actions : angles droits, cible de 48 px. Version inversée pour les fonds sombres. */
const button = 'inline-flex min-h-48 items-center gap-12 px-24 text-17 font-medium'
const primary = `${button} bg-action text-on-action hover:bg-action-hover`
const primaryInverse = `${button} bg-surface text-text hover:bg-surface-strong`
const secondaryInverse = `${button} border border-on-inverse text-on-inverse hover:bg-on-inverse hover:text-text`
const textLink =
  'inline-flex min-h-48 items-center gap-12 text-17 font-medium underline decoration-1 underline-offset-8 hover:decoration-2'

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-20 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}

type Action = { href: string | null; label: string }

/** Lien d'action ; destination non publique : libellé conservé, sans lien actif (comportement V7). */
function ActionLink({
  action,
  className,
  describedBy,
}: {
  action: Action
  className: string
  describedBy?: string
}) {
  if (!action.href) {
    return (
      <span data-inactive="" className="inline-flex min-h-48 items-center text-17 text-muted">
        {action.label}
      </span>
    )
  }
  const content = (
    <>
      {action.label}
      <Arrow />
    </>
  )
  return action.href.startsWith('/') ? (
    <Link href={action.href} className={className} aria-describedby={describedBy}>
      {content}
    </Link>
  ) : (
    <a href={action.href} className={className} aria-describedby={describedBy}>
      {content}
    </a>
  )
}

/** Visuel à ratio fixe : image de la médiathèque, sinon aplat neutre (MediaImage). Lazy loading. */
function Visual({ image, ratio, sizes }: WithMedia & { ratio: string; sizes: string }) {
  return (
    <div className={`relative overflow-hidden bg-surface-strong ${ratio}`}>
      <MediaImage image={image} fill sizes={sizes} />
    </div>
  )
}

/** En-tête de section asymétrique : titre sur 7 colonnes, introduction et action à droite. */
function SectionHeader({
  id,
  eyebrow: kicker,
  title,
  intro,
  action,
}: {
  id: string
  eyebrow?: string
  title: string
  intro: string
  action?: Action
}) {
  return (
    <div className={`${cols} gap-y-24`}>
      <div className="md:col-span-7">
        {kicker && <p className={`${eyebrow} text-muted`}>{kicker}</p>}
        <h2 id={id} className={`${kicker ? 'mt-16' : ''} ${h2}`}>
          {title}
        </h2>
      </div>
      <div className="md:col-span-5 md:self-end lg:col-span-4 lg:col-start-9">
        <p className={lead}>{intro}</p>
        {action && (
          <div className="mt-16">
            <ActionLink action={action} className={textLink} />
          </div>
        )}
      </div>
    </div>
  )
}

/* --- 01. Hero ----------------------------------------------------------------------------------- */

/**
 * Hero éditorial pleine largeur : image de fond personnalisée (`HOME_MEDIA.hero`) sous un voile
 * uniforme qui garantit le contraste du texte blanc, quelle que soit la photographie ; sans image,
 * aplat sombre des tokens. Aucune carte latérale.
 */
export function HomeHero({ image }: WithMedia) {
  const { hero } = HOME
  return (
    <section
      aria-labelledby="accueil"
      className="relative isolate overflow-hidden bg-surface-inverse text-on-inverse"
    >
      {image && (
        <>
          <MediaImage image={image} fill priority sizes="100vw" className="-z-10" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-scrim" />
        </>
      )}
      <Grid className={`${cols} pb-80 pt-96 md:pb-112 md:pt-128 lg:pb-128 lg:pt-160`}>
        <div className="md:col-span-11 lg:col-span-10">
          <p className={`${eyebrow} text-on-inverse-muted`}>{hero.eyebrow}</p>
          <h1
            id="accueil"
            className="mt-24 text-40 font-medium tracking-tight md:text-56 lg:text-72"
          >
            {hero.title}
          </h1>
        </div>
        <div className="mt-32 md:col-span-8 md:mt-48 lg:col-span-6">
          <p className="text-19 text-on-inverse-muted">{hero.intro}</p>
          <p className="mt-24 text-21 font-medium">{hero.tagline}</p>
          <div className="mt-40 flex flex-wrap gap-16">
            <ActionLink
              action={{ href: HOME_LINKS.quote, label: hero.primaryCta }}
              className={primaryInverse}
            />
            <ActionLink
              action={{ href: HOME_LINKS.catalogue, label: hero.secondaryCta }}
              className={secondaryInverse}
            />
          </div>
        </div>
      </Grid>
    </section>
  )
}

/* --- 02. Product Discovery V3 ------------------------------------------------------------------- */

type DiscoveryItem = { key: string; title: string; href: string | null; image: ConfigImage | null }

/**
 * Carte produit : photographie 4:3 dominante, nom dessous, lien HTML natif vers la fiche. Balise `<a>`
 * plutôt que `Link` : aucun préchargement déclenché par le défilement continu (chaque carte entre
 * dans la zone visible), moins de JavaScript à l'hydratation.
 */
function DiscoveryCard({ item }: { item: DiscoveryItem }) {
  const body = (
    <>
      <Visual image={item.image} ratio="aspect-photo" sizes="256px" />
      <span className="mt-12 block text-17 font-medium underline-offset-4 group-hover:underline">
        {item.title}
      </span>
    </>
  )
  return item.href ? (
    <a href={item.href} className="group block">
      {body}
    </a>
  ) : (
    <div>{body}</div>
  )
}

/** Panneau de catégorie : titre (H3), description, tous les produits publiés, action. */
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
  action: Action
}) {
  const footer = <ActionLink action={action} className={textLink} describedBy={id} />
  return (
    <div>
      <h3 id={id} className="text-28 font-medium tracking-tight md:text-40">
        {title}
      </h3>
      {subtitle && <p className="mt-16 text-19 font-medium">{subtitle}</p>}
      <p className={`mt-16 max-w-reading ${lead}`}>{text}</p>
      <div className="mt-40">
        {items.length > 0 ? (
          <ProductMarquee label={listLabel} count={items.length} footer={footer}>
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

export function ProductDiscovery({
  families,
  products,
}: {
  families: readonly { slug: string; title: string; text: string; href: string | null }[]
  products: Readonly<Record<string, readonly Card[]>>
}) {
  const section = HOME.families
  const expo = HOME.universes.expo
  const labels = HOME_V8.discovery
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
    <section aria-labelledby="familles" className="py-section">
      <Grid>
        <SectionHeader
          id="familles"
          title={section.title}
          intro={section.intro}
          action={{ href: HOME_LINKS.catalogue, label: section.cta }}
        />
        <ProductDiscoveryTabs label={labels.tabsLabel} panels={panels} />
      </Grid>
    </section>
  )
}

/* --- 03. Brand Value ---------------------------------------------------------------------------- */

/** Composition typographique : indicateurs 9 / 1 / 0 en grand, bénéfices en colonnes, bloc e-mail. */
export function BrandValueHome() {
  const { brand } = HOME
  return (
    <section aria-labelledby="valeur" className="bg-surface-alt py-section">
      <Grid>
        <div className={`${cols} gap-y-24`}>
          <div className="md:col-span-7">
            <p className={`${eyebrow} text-muted`}>{brand.eyebrow}</p>
            <h2 id="valeur" className={`mt-16 ${h2}`}>
              {brand.title}
            </h2>
          </div>
          <p className={`md:col-span-5 md:self-end lg:col-span-4 lg:col-start-9 ${lead}`}>
            {brand.intro}
          </p>
        </div>
        <ul className="mt-64 grid border-t border-text md:mt-96 md:grid-cols-3">
          {brand.indicators.map((indicator, index) => (
            <li
              key={indicator.value}
              className={`py-32 md:py-40 ${index > 0 ? 'border-t border-border md:border-l md:border-t-0 md:pl-gutter' : ''} md:pr-gutter`}
            >
              <p className="flex items-baseline gap-24 font-medium md:block">
                <span className="w-64 shrink-0 text-72 tracking-tighter md:block md:w-auto md:text-120">
                  {indicator.value}
                </span>{' '}
                <span className="text-21 md:mt-24 md:block">{indicator.label}</span>
              </p>
              <p className="mt-8 pl-88 text-muted md:pl-0">{indicator.text}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-48 grid gap-x-gutter gap-y-40 md:mt-64 md:grid-cols-2 lg:grid-cols-4">
          {brand.benefits.map((benefit) => (
            <li key={benefit.title} className="border-t border-border-strong pt-24">
              <h3 className="text-21 font-medium">{benefit.title}</h3>
              <p className="mt-12 text-muted">{benefit.text}</p>
            </li>
          ))}
        </ul>
        {/* Bloc e-mail : texte sur 7 colonnes, action et adresse à droite. */}
        <div
          role="group"
          aria-labelledby="cahier-des-charges"
          className={`${cols} mt-64 gap-y-32 border-t border-text pt-40 md:mt-96`}
        >
          <div className="md:col-span-7">
            <h3 id="cahier-des-charges" className="text-28 font-medium tracking-tight md:text-32">
              {brand.email.title}
            </h3>
            <p className="mt-16 text-19 font-medium">{brand.email.lead}</p>
            <p className={`mt-8 max-w-reading ${lead}`}>{brand.email.text}</p>
          </div>
          <div className="md:col-span-5 md:self-end lg:col-span-4 lg:col-start-9">
            <ActionLink
              action={{ href: HOME_LINKS.email, label: brand.email.cta }}
              className={primary}
            />
            <p className="mt-16 text-14 text-muted">{brand.email.address}</p>
          </div>
        </div>
      </Grid>
    </section>
  )
}

/* --- 04. Print & Expo --------------------------------------------------------------------------- */

/** Deux compositions photographiques complémentaires : Print en paysage, Expo en portrait décalé. */
export function Universes() {
  const { universes } = HOME
  const panels = [
    {
      ...universes.print,
      href: HOME_LINKS.print,
      ratio: 'aspect-photo',
      span: 'md:col-span-7',
      sizes: '(min-width: 735px) 58vw, 100vw',
    },
    {
      ...universes.expo,
      href: HOME_LINKS.expo,
      ratio: 'aspect-portrait',
      span: 'md:col-span-5 md:mt-128',
      sizes: '(min-width: 735px) 42vw, 100vw',
    },
  ]
  return (
    <section aria-labelledby="univers" className="py-section">
      <Grid>
        <SectionHeader id="univers" title={universes.title} intro={universes.intro} />
        <ul className={`${cols} mt-48 gap-y-64 md:mt-64`}>
          {panels.map((panel) => (
            <li key={panel.title} className={panel.span}>
              <article aria-labelledby={`univers-${panel.title.toLowerCase()}`}>
                <Visual image={null} ratio={panel.ratio} sizes={panel.sizes} />
                <h3
                  id={`univers-${panel.title.toLowerCase()}`}
                  className="mt-32 text-40 font-medium tracking-tight"
                >
                  {panel.title}
                </h3>
                <p className="mt-12 text-21 font-medium">{panel.subtitle}</p>
                <p className={`mt-12 max-w-reading ${lead}`}>{panel.text}</p>
                <div className="mt-24">
                  <ActionLink
                    action={{ href: panel.href, label: panel.cta }}
                    className={textLink}
                  />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Grid>
    </section>
  )
}

/* --- 05. Collections ---------------------------------------------------------------------------- */

/** Collections publiées et complètes seulement : grille équilibrée 2 × 2, visuels dominants 3:2. */
export function CollectionCards({
  collections,
}: {
  collections: readonly (WithMedia & {
    slug: string
    title: string
    text: string
    cta: string
    href: string
  })[]
}) {
  if (collections.length === 0) return null
  const { collections: section } = HOME
  return (
    <section aria-labelledby="collections" className="border-t border-border py-section">
      <Grid>
        <SectionHeader
          id="collections"
          eyebrow={section.eyebrow}
          title={section.title}
          intro={section.intro}
          action={{ href: paths.campaigns(), label: section.cta }}
        />
        <ul className="mt-48 grid gap-x-gutter gap-y-64 md:mt-64 md:grid-cols-2">
          {collections.map((collection) => (
            <li key={collection.slug}>
              <article className="group relative">
                <Visual
                  image={collection.image}
                  ratio="aspect-landscape"
                  sizes="(min-width: 735px) 50vw, 100vw"
                />
                <h3
                  id={`collection-${collection.slug}`}
                  className="mt-24 text-28 font-medium tracking-tight"
                >
                  {collection.title}
                </h3>
                <p className={`mt-8 max-w-reading ${lead}`}>{collection.text}</p>
                <p className="mt-16">
                  <Link
                    href={collection.href}
                    aria-describedby={`collection-${collection.slug}`}
                    className={`${textLink} after:absolute after:inset-0 after:content-['']`}
                  >
                    {collection.cta}
                    <Arrow />
                  </Link>
                </p>
              </article>
            </li>
          ))}
        </ul>
      </Grid>
    </section>
  )
}

/* --- 06. Conversion ----------------------------------------------------------------------------- */

/** Bloc de conversion pleine largeur sur fond sombre : devis multiproduit existant et e-mail direct. */
export function HomeConversion() {
  const { conversion } = HOME
  return (
    <section aria-labelledby="devis" className="bg-surface-inverse py-section text-on-inverse">
      <Grid className={`${cols} gap-y-48`}>
        <div className="md:col-span-7">
          <h2 id="devis" className="text-32 font-medium tracking-tight md:text-48 lg:text-56">
            {conversion.title}
          </h2>
          <p className="mt-32 text-21 font-medium">{conversion.question}</p>
          <p className="mt-16 max-w-reading text-19 text-on-inverse-muted">{conversion.text}</p>
        </div>
        <div className="md:col-span-5 md:self-end lg:col-span-4 lg:col-start-9">
          <ul className="border-t border-border-inverse">
            {conversion.points.map((point, index) => (
              <li key={point} className="flex gap-16 border-b border-border-inverse py-16 text-17">
                <span aria-hidden="true" className="text-14 tabular-nums text-on-inverse-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-40 flex flex-wrap gap-16">
            <ActionLink
              action={{ href: HOME_LINKS.quote, label: conversion.primaryCta }}
              className={primaryInverse}
            />
            <ActionLink
              action={{ href: HOME_LINKS.email, label: conversion.emailCta }}
              className={secondaryInverse}
            />
          </div>
        </div>
      </Grid>
    </section>
  )
}

/* --- 07. FAQ ------------------------------------------------------------------------------------ */

/**
 * Accordéon minimaliste : `<details>` natifs (clavier et lecteurs d'écran sans JavaScript), questions
 * en H3 dans le résumé, réponses dans le HTML initial, séparateurs fins.
 */
export function HomeFaq() {
  const { faq } = HOME
  return (
    <section aria-labelledby="faq" className="pt-section">
      <Grid className={`${cols} gap-y-40`}>
        <h2 id="faq" className={`md:col-span-4 ${h2}`}>
          {faq.title}
        </h2>
        <div className="border-t border-text md:col-span-8 lg:col-span-7 lg:col-start-6">
          {faq.items.map((item) => (
            <details key={item.question} className="group border-b border-border">
              <summary className="flex min-h-48 list-none items-start justify-between gap-24 py-24 [&::-webkit-details-marker]:hidden">
                <h3 className="text-19 font-medium md:text-21">{item.question}</h3>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="mt-4 size-20 shrink-0 transition-transform duration-200 group-open:rotate-45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                >
                  <path d="M12 4v16M4 12h16" />
                </svg>
              </summary>
              <p className={`max-w-reading pb-32 pr-48 ${lead}`}>{item.answer}</p>
            </details>
          ))}
        </div>
      </Grid>
    </section>
  )
}
