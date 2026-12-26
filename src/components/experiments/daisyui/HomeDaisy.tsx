import Link from 'next/link'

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
 * reste la référence validée et n'est pas modifiée. Seule la couche visuelle change : composants et
 * thème « light » de daisyUI (classes préfixées `d-`, src/app/(frontend)/globals.css). Typographie
 * (Rubik et échelle T11), en-tête et pied de page globaux inchangés.
 *
 * Server Components, textes et liens dans le HTML initial ; aplats neutres du thème à la place des
 * visuels manquants, à ratio fixe.
 */

const muted = 'text-base-content/70'
const h2 = 'text-28 font-semibold md:text-32'
const eyebrowClass = 'd-badge d-badge-soft d-badge-primary h-auto py-4'
const btnPrimary = 'd-btn d-btn-primary d-btn-lg'
const btnOutline = 'd-btn d-btn-outline d-btn-lg'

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
    <div className="mt-24 flex flex-wrap gap-12">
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
    <span data-inactive="" className="d-btn d-btn-disabled">
      {label}
    </span>
  )
}

/** 01. Hero : composant `hero` sur fond `base-200`, texte et visuel côte à côte sur desktop. */
export function DaisyHero() {
  const { hero } = HOME
  return (
    <section aria-labelledby="accueil" className="d-hero rounded-box bg-base-200">
      <div className="d-hero-content grid w-full max-w-none gap-32 p-24 md:p-40 lg:grid-cols-2 lg:gap-40">
        <div>
          <p className={eyebrowClass}>{hero.eyebrow}</p>
          <h1 id="accueil" className="mt-16 text-40 font-semibold md:text-48">
            {hero.title}
          </h1>
          <p className={`mt-16 max-w-reading text-19 ${muted}`}>{hero.intro}</p>
          <p className="mt-16 text-19 font-semibold">{hero.tagline}</p>
          <Buttons
            actions={[
              { href: HOME_LINKS.quote, label: hero.primaryCta },
              { href: HOME_LINKS.catalogue, label: hero.secondaryCta },
            ]}
            classes={[btnPrimary, btnOutline]}
          />
        </div>
        <Visual image={null} ratio="aspect-[4/3]" sizes="(min-width: 1069px) 50vw, 100vw" className="rounded-box" />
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
        <span className="d-card-title text-17 font-medium">{item.title}</span>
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
    <Link href={action.href} className="d-btn d-btn-outline" aria-describedby={id}>
      {action.label}
      <Arrow />
    </Link>
  ) : (
    <Inactive label={action.label} />
  )
  return (
    <div>
      <h3 id={id} className="text-28 font-semibold">
        {title}
      </h3>
      {subtitle && <p className="mt-8 text-19 font-medium">{subtitle}</p>}
      <p className={`mt-8 max-w-reading text-17 ${muted}`}>{text}</p>
      <div className="mt-24">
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
    <section aria-labelledby="familles" className="mt-64 md:mt-96">
      <h2 id="familles" className={h2}>
        {section.title}
      </h2>
      <p className={`mt-12 max-w-reading text-17 ${muted}`}>{section.intro}</p>
      <DaisyDiscoveryTabs label={labels.tabsLabel} panels={panels} />
      <Buttons actions={[{ href: HOME_LINKS.catalogue, label: section.cta }]} classes={[btnOutline]} />
    </section>
  )
}

/** 03. Brand Value : indicateurs en `stats`, bénéfices en `card`, bloc e-mail en `card`. */
export function DaisyBrandValue() {
  const { brand } = HOME
  return (
    <section aria-labelledby="valeur" className="mt-64 rounded-box bg-base-200 p-24 md:mt-96 md:p-40">
      <p className={eyebrowClass}>{brand.eyebrow}</p>
      <h2 id="valeur" className={`mt-16 max-w-reading ${h2}`}>
        {brand.title}
      </h2>
      <p className={`mt-12 max-w-reading text-17 ${muted}`}>{brand.intro}</p>
      <ul className="d-stats mt-32 grid w-full grid-flow-row bg-base-100 shadow-sm md:grid-flow-col">
        {brand.indicators.map((indicator) => (
          <li key={indicator.value} className="d-stat">
            <p className="font-semibold">
              <span className="d-stat-value block text-48">{indicator.value}</span>{' '}
              <span className="block text-17">{indicator.label}</span>
            </p>
            <p className={`d-stat-desc whitespace-normal text-14 ${muted}`}>{indicator.text}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-16 grid gap-16 md:grid-cols-2">
        {brand.benefits.map((benefit) => (
          <li key={benefit.title} className="d-card d-card-border bg-base-100">
            <div className="d-card-body">
              <h3 className="d-card-title text-21">{benefit.title}</h3>
              <p className={`text-17 ${muted}`}>{benefit.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div
        aria-labelledby="cahier-des-charges"
        role="group"
        className="d-card d-card-border mt-16 border-primary/40 bg-base-100"
      >
        <div className="d-card-body grid gap-16 md:p-40 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-40">
          <div>
            <h3 id="cahier-des-charges" className="d-card-title text-21">
              {brand.email.title}
            </h3>
            <p className="mt-8 text-17 font-medium">{brand.email.lead}</p>
            <p className={`mt-8 max-w-reading text-17 ${muted}`}>{brand.email.text}</p>
          </div>
          <div className="d-card-actions flex-col items-start">
            <a href={HOME_LINKS.email} className={btnPrimary}>
              {brand.email.cta}
            </a>
            <p className={`text-14 ${muted}`}>{brand.email.address}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/** 04. Print & Expo : deux `card` de même poids ; Expo sans lien là où la landing n'est pas servie. */
export function DaisyUniverses() {
  const { universes } = HOME
  const panels = [
    { ...universes.print, href: HOME_LINKS.print },
    { ...universes.expo, href: HOME_LINKS.expo },
  ]
  return (
    <section aria-labelledby="univers" className="mt-64 md:mt-96">
      <h2 id="univers" className={h2}>
        {universes.title}
      </h2>
      <p className={`mt-12 max-w-reading text-17 ${muted}`}>{universes.intro}</p>
      <ul className="mt-24 grid gap-16 md:grid-cols-2">
        {panels.map((panel) => (
          <li key={panel.title}>
            <article className="d-card d-card-border h-full bg-base-100 shadow-sm">
              <Visual image={null} ratio="aspect-[16/9]" sizes="(min-width: 735px) 50vw, 100vw" />
              <div className="d-card-body md:p-40">
                <h3 className="d-card-title text-28">{panel.title}</h3>
                <p className="text-19 font-medium">{panel.subtitle}</p>
                <p className={`text-17 ${muted}`}>{panel.text}</p>
                <div className="d-card-actions mt-auto pt-16">
                  {panel.href ? (
                    <ActionLink action={{ href: panel.href, label: panel.cta }} className={btnOutline} />
                  ) : (
                    <Inactive label={panel.cta} />
                  )}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** 05. Collections : `card` cliquables (collections publiées et complètes seulement). */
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
    <section aria-labelledby="collections" className="mt-64 md:mt-96">
      <p className={eyebrowClass}>{section.eyebrow}</p>
      <h2 id="collections" className={`mt-16 ${h2}`}>
        {section.title}
      </h2>
      <p className={`mt-12 max-w-reading text-17 ${muted}`}>{section.intro}</p>
      <ul className="mt-24 grid grid-cols-2 gap-12 md:gap-16 lg:grid-cols-4">
        {collections.map((collection) => (
          <li key={collection.slug}>
            <article className="d-card d-card-border relative h-full bg-base-100 transition-shadow hover:shadow-md">
              <Visual image={collection.image} ratio="aspect-[4/3]" sizes="(min-width: 1069px) 300px, 50vw" />
              <div className="d-card-body p-12 md:p-24">
                <h3 id={`collection-${collection.slug}`} className="d-card-title text-17 md:text-21">
                  {collection.title}
                </h3>
                <p className={`text-14 md:text-17 ${muted}`}>{collection.text}</p>
                <p className="mt-auto pt-8">
                  <Link
                    href={collection.href}
                    aria-describedby={`collection-${collection.slug}`}
                    className="d-link d-link-primary text-14 font-medium after:absolute after:inset-0 after:content-[''] md:text-17"
                  >
                    {collection.cta}
                  </Link>
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <Buttons actions={[{ href: paths.campaigns(), label: section.cta }]} classes={[btnOutline]} />
    </section>
  )
}

/** 06. Conversion : `card` sur fond `neutral`, devis et e-mail direct. */
export function DaisyConversion() {
  const { conversion } = HOME
  return (
    <section aria-labelledby="devis" className="d-card mt-64 bg-neutral text-neutral-content md:mt-96">
      <div className="d-card-body grid gap-24 p-24 md:p-40 lg:grid-cols-2 lg:gap-40">
        <div>
          <h2 id="devis" className={h2}>
            {conversion.title}
          </h2>
          <p className="mt-12 text-19 font-medium">{conversion.question}</p>
          <p className="mt-12 text-17 opacity-80">{conversion.text}</p>
        </div>
        <div>
          <ul className="flex list-disc flex-col gap-8 pl-24 text-17">
            {conversion.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Buttons
            actions={[
              { href: HOME_LINKS.quote, label: conversion.primaryCta },
              { href: HOME_LINKS.email, label: conversion.emailCta },
            ]}
            classes={[btnPrimary, 'd-btn d-btn-lg']}
          />
        </div>
      </div>
    </section>
  )
}

/** 07. FAQ : accordéon daisyUI (d-collapse) sur `<details>` natif (clavier, sans JavaScript), réponses dans le HTML. */
export function DaisyFaq() {
  const { faq } = HOME
  return (
    <section aria-labelledby="faq" className="mt-64 max-w-reading md:mt-96">
      <h2 id="faq" className="text-28 font-semibold">
        {faq.title}
      </h2>
      <div className="d-join d-join-vertical mt-16 w-full">
        {faq.items.map((item, index) => (
          <details
            key={`${item.question}-${index}`}
            className="d-collapse d-collapse-arrow d-join-item border border-base-300 bg-base-100"
          >
            <summary className="d-collapse-title text-17 font-medium">
              <h3>{item.question}</h3>
            </summary>
            <div className="d-collapse-content">
              <p className={`whitespace-pre-line text-17 ${muted}`}>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
