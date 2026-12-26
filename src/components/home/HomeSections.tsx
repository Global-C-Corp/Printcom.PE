import Link from 'next/link'

import { ActionLink, Actions, secondary } from '@/components/campaign/CampaignSections'
import { Faq } from '@/components/Faq'
import { ProductDiscoveryTabs } from '@/components/home/ProductDiscoveryTabs'
import { ProductMarquee } from '@/components/home/ProductMarquee'
import { MediaImage } from '@/components/MediaImage'
import type { ConfigImage } from '@/lib/configurator/index.ts'
import type { Card } from '@/lib/data'
import { HOME, HOME_DISCOVERY, HOME_LINKS } from '@/lib/home-content'
import { paths } from '@/lib/urls'

/**
 * Homepage V7 (24/12/2026) : architecture fonctionnelle, sémantique et responsive des sections 01 à
 * 07 ; le pied de page (08) est le composant global. Proposition de layouts à évaluer en preview,
 * sans direction artistique définitive : tokens existants, Rubik, composants partagés (actions des
 * Collections, FAQ, médias). Server Components, textes dans le HTML initial, liens natifs.
 *
 * Hiérarchie : un H1 (01), un H2 par section de 02 à 07, H3 pour les familles, les bénéfices, le bloc
 * e-mail, les univers, les collections et les questions. Visuels : médiathèque Payload quand ils
 * existent (familles, collections), sinon aplat neutre décoratif à ratio fixe (aucun décalage) ;
 * aucun visuel n'est chargé en priorité (pas d'image LCP tant que le hero n'a pas de visuel).
 */

type WithMedia = { image: ConfigImage | null }

/** Visuel à ratio fixe : image de la médiathèque, sinon aplat neutre (MediaImage). Lazy loading. */
function Visual({ image, ratio, sizes }: WithMedia & { ratio: string; sizes: string }) {
  return (
    <div className={`relative overflow-hidden bg-surface-alt ${ratio}`}>
      <MediaImage image={image} fill sizes={sizes} />
    </div>
  )
}

const eyebrow = 'text-14 font-medium tracking-wide text-muted'
const h2 = 'text-28 font-semibold md:text-32'

/** 01. Hero : split 50/50 sur desktop (texte, visuel), empilé sur mobile. */
export function HomeHero() {
  const { hero } = HOME
  return (
    <section
      aria-labelledby="accueil"
      className="grid gap-32 lg:grid-cols-2 lg:items-center lg:gap-40"
    >
      <div>
        <p className={eyebrow}>{hero.eyebrow}</p>
        <h1 id="accueil" className="mt-12 text-40 font-semibold md:text-48">
          {hero.title}
        </h1>
        <p className="mt-16 max-w-reading text-19 text-muted">{hero.intro}</p>
        <p className="mt-16 text-19 font-semibold">{hero.tagline}</p>
        <Actions
          actions={[
            { href: HOME_LINKS.quote, label: hero.primaryCta },
            { href: HOME_LINKS.catalogue, label: hero.secondaryCta },
          ]}
        />
      </div>
      <div className="overflow-hidden rounded-xl">
        <Visual image={null} ratio="aspect-[4/3]" sizes="(min-width: 1069px) 50vw, 100vw" />
      </div>
    </section>
  )
}

/* --- 02. Product Discovery V3 (décision du propriétaire du 26/12/2026) ---------------------------- */

type DiscoveryItem = { key: string; title: string; href: string | null; image: ConfigImage | null }

/** Lien texte des panneaux (« Découvrir la catégorie », « Découvrir Printcom Expo »), flèche décorative. */
const panelLink =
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

/** Action du panneau ; destination non publique (Expo en production) : libellé sans lien actif. */
function PanelAction({
  href,
  label,
  describedBy,
}: {
  href: string | null
  label: string
  describedBy: string
}) {
  if (!href) {
    return (
      <span data-inactive="" className="inline-flex min-h-48 items-center text-17 text-muted">
        {label}
      </span>
    )
  }
  return (
    <Link href={href} className={panelLink} aria-describedby={describedBy}>
      {label}
      <Arrow />
    </Link>
  )
}

/**
 * Carte produit : photographie 4:3, nom dessous, lien HTML natif vers la fiche. Balise `<a>` plutôt
 * que `Link` : aucun préchargement déclenché par le défilement continu, moins de JavaScript.
 */
function DiscoveryCard({ item }: { item: DiscoveryItem }) {
  const body = (
    <>
      <div className="relative aspect-photo overflow-hidden bg-surface-strong">
        <MediaImage image={item.image} fill sizes="256px" />
      </div>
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

/** Panneau : titre complet (H3), description, tous les produits publiés en une ligne défilante, action. */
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
  const footer = <PanelAction href={action.href} label={action.label} describedBy={id} />
  return (
    <div>
      <h3 id={id} className="text-28 font-semibold">
        {title}
      </h3>
      {subtitle && <p className="mt-8 text-19 font-medium">{subtitle}</p>}
      <p className="mt-8 max-w-reading text-17 text-muted">{text}</p>
      <div className="mt-32">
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

/**
 * 02. Product Discovery V3 : titre, introduction et CTA de la section V7 inchangés ; onglets
 * verticaux (rangée horizontale sur mobile), neuf familles puis Expo ; tous les panneaux et liens dans
 * le HTML initial ; tous les produits publiés de chaque famille ; Expo : solutions de la landing.
 */
export function ProductDiscovery({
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
      <p className="mt-12 max-w-reading text-17 text-muted">{section.intro}</p>
      <ProductDiscoveryTabs label={labels.tabsLabel} panels={panels} />
      <div className="mt-48">
        <ActionLink
          action={{ href: HOME_LINKS.catalogue, label: section.cta }}
          className={secondary}
        />
      </div>
    </section>
  )
}

/** 03. Brand Value : indicateurs 9/1/0, quatre bénéfices en 2 × 2, bloc e-mail pleine largeur (sales@printcom.ma). */
export function BrandValueHome() {
  const { brand } = HOME
  return (
    <section
      aria-labelledby="valeur"
      className="mt-64 rounded-xl bg-surface-alt p-24 md:mt-96 md:p-40"
    >
      <p className={eyebrow}>{brand.eyebrow}</p>
      <h2 id="valeur" className={`mt-12 max-w-reading ${h2}`}>
        {brand.title}
      </h2>
      <p className="mt-12 max-w-reading text-17 text-muted">{brand.intro}</p>
      <ul className="mt-32 grid gap-16 md:grid-cols-3">
        {brand.indicators.map((indicator) => (
          <li key={indicator.value} className="rounded-xl bg-surface p-24">
            <p className="font-semibold">
              <span className="block text-48">{indicator.value}</span>{' '}
              <span className="block text-17">{indicator.label}</span>
            </p>
            <p className="mt-4 text-muted">{indicator.text}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-16 grid gap-16 md:grid-cols-2">
        {brand.benefits.map((benefit) => (
          <li key={benefit.title} className="rounded-xl bg-surface p-24">
            <h3 className="text-21 font-semibold">{benefit.title}</h3>
            <p className="mt-8 text-muted">{benefit.text}</p>
          </li>
        ))}
      </ul>
      {/* Bloc e-mail en pleine largeur : texte, puis bouton et adresse (à droite sur desktop). */}
      <div
        aria-labelledby="cahier-des-charges"
        role="group"
        className="mt-16 grid gap-8 rounded-xl border border-border-strong bg-surface p-24 md:p-40 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-40"
      >
        <div>
          <h3 id="cahier-des-charges" className="text-21 font-semibold">
            {brand.email.title}
          </h3>
          <p className="mt-8 font-medium">{brand.email.lead}</p>
          <p className="mt-8 max-w-reading text-muted">{brand.email.text}</p>
        </div>
        <div>
          <Actions actions={[{ href: HOME_LINKS.email, label: brand.email.cta }]} />
          <p className="mt-12 text-14 text-muted">{brand.email.address}</p>
        </div>
      </div>
    </section>
  )
}

/** 04. Print & Expo : deux panneaux de même poids ; Expo vers /expo là où la landing est servie, sinon sans lien. */
export function Universes() {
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
      <p className="mt-12 max-w-reading text-17 text-muted">{universes.intro}</p>
      <ul className="mt-24 grid gap-16 md:grid-cols-2">
        {panels.map((panel) => (
          <li key={panel.title}>
            <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface">
              <Visual image={null} ratio="aspect-[16/9]" sizes="(min-width: 735px) 50vw, 100vw" />
              <div className="flex flex-1 flex-col p-24 md:p-40">
                <h3 className="text-28 font-semibold">{panel.title}</h3>
                <p className="mt-8 text-19 font-medium">{panel.subtitle}</p>
                <p className="mt-8 text-muted">{panel.text}</p>
                <div className="mt-auto pt-24">
                  {panel.href ? (
                    <ActionLink
                      action={{ href: panel.href, label: panel.cta }}
                      className={secondary}
                    />
                  ) : (
                    // Destination suspendue (route non publique) : libellé conservé, aucun lien actif.
                    <span
                      data-inactive=""
                      className="inline-flex min-h-48 items-center rounded-full border border-dashed border-border-strong px-24 text-17 text-muted"
                    >
                      {panel.cta}
                    </span>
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

/** 05. Collections : collections publiées et complètes seulement (quatre cartes, 2 × 2 sur mobile). */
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
    <section aria-labelledby="collections" className="mt-64 md:mt-96">
      <p className={eyebrow}>{section.eyebrow}</p>
      <h2 id="collections" className={`mt-12 ${h2}`}>
        {section.title}
      </h2>
      <p className="mt-12 max-w-reading text-17 text-muted">{section.intro}</p>
      <ul className="mt-24 grid grid-cols-2 gap-12 md:gap-16 lg:grid-cols-4">
        {collections.map((collection) => (
          <li key={collection.slug}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface">
              <Visual
                image={collection.image}
                ratio="aspect-[4/3]"
                sizes="(min-width: 1069px) 300px, 50vw"
              />
              <div className="flex flex-1 flex-col p-12 md:p-24">
                <h3
                  id={`collection-${collection.slug}`}
                  className="text-17 font-semibold md:text-21"
                >
                  {collection.title}
                </h3>
                <p className="mt-4 text-14 text-muted md:text-17">{collection.text}</p>
                <p className="mt-auto pt-16">
                  <Link
                    href={collection.href}
                    aria-describedby={`collection-${collection.slug}`}
                    className="text-14 font-medium underline underline-offset-2 after:absolute after:inset-0 after:content-[''] md:text-17"
                  >
                    {collection.cta}
                  </Link>
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <div className="mt-24">
        <ActionLink
          action={{ href: paths.campaigns(), label: section.cta }}
          className={secondary}
        />
      </div>
    </section>
  )
}

/** 06. Conversion : bloc pleine largeur, devis (parcours multiproduit existant) et e-mail direct. */
export function HomeConversion() {
  const { conversion } = HOME
  return (
    <section
      aria-labelledby="devis"
      className="mt-64 grid gap-24 rounded-xl border border-border p-24 md:mt-96 md:p-40 lg:grid-cols-2 lg:gap-40"
    >
      <div>
        <h2 id="devis" className={h2}>
          {conversion.title}
        </h2>
        <p className="mt-12 text-19 font-medium">{conversion.question}</p>
        <p className="mt-12 text-17 text-muted">{conversion.text}</p>
      </div>
      <div>
        <ul className="flex list-disc flex-col gap-8 pl-24 text-17">
          {conversion.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <Actions
          actions={[
            { href: HOME_LINKS.quote, label: conversion.primaryCta },
            { href: HOME_LINKS.email, label: conversion.emailCta },
          ]}
        />
      </div>
    </section>
  )
}

/** 07. FAQ : accordéons natifs accessibles au clavier, réponses dans le HTML initial (composant partagé). */
export function HomeFaq() {
  return <Faq id="faq" title={HOME.faq.title} items={HOME.faq.items} />
}
