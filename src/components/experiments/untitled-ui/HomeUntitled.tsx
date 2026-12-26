import {
  ArrowRight,
  ClipboardCheck,
  LayersThree01,
  Lightbulb02,
  Mail01,
  MinusCircle,
  PlusCircle,
  Target04,
} from '@untitledui/icons'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import type { ConfigImage } from '@/lib/configurator/index.ts'
import type { Card } from '@/lib/data'
import { HOME, HOME_DISCOVERY, HOME_LINKS } from '@/lib/home-content'
import { paths } from '@/lib/urls'

import { container, sectionSpacing, text } from './primitives'
import { UuiDiscoveryTabs } from './UuiDiscoveryTabs'
import { UuiProductMarquee } from './UuiProductMarquee'
import { Button } from './vendor/components/base/buttons/button'
import { FeaturedIcon } from './vendor/components/foundations/featured-icon/featured-icon'
import { cx } from './vendor/utils/cx'

/**
 * Essai Untitled UI sur la homepage (demande du propriétaire du 26/12/2026, « Untitled UI Free
 * Experiment V1 »). Mêmes textes (src/lib/home-content, recopiés à l'identique), mêmes liens, même
 * hiérarchie de titres et même ordre de sections que la homepage V7 avec Product Discovery V3
 * (src/components/home), qui reste la référence validée et n'est pas modifiée.
 *
 * Couche visuelle : fondations officielles d'Untitled UI React (thème, police Inter, palette native,
 * tokens sémantiques) et composants gratuits (Button, Tabs, FeaturedIcon, Badge, Input). La version
 * gratuite n'a ni section marketing, ni carte produit, ni accordéon : ces compositions sont faites
 * de ses seules primitives (primitives.ts), selon la grammaire de ses pages marketing : en-tête de
 * section (sur-titre, titre, texte d'appui limité à 768 px), sections de 64 puis 96 px, conteneur de
 * 1280 px, surfaces sans bordure décorative, une seule couche de carte.
 *
 * Server Components, textes et liens dans le HTML initial ; aplats neutres du thème à la place des
 * visuels manquants, à ratio fixe.
 */

/* --- Compositions communes --------------------------------------------------------------------- */

type Tone = 'primary' | 'secondary'

/** Section : bande pleine largeur, fond du thème, espacement vertical et conteneur communs. */
function Section({
  labelledBy,
  tone = 'primary',
  children,
}: {
  labelledBy: string
  tone?: Tone
  children: ReactNode
}) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={cx(tone === 'secondary' ? 'bg-secondary' : 'bg-primary', sectionSpacing)}
    >
      <div className={container}>{children}</div>
    </section>
  )
}

/** En-tête de section Untitled UI : sur-titre, titre H2, texte d'appui (768 px au plus). */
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
    <header className="max-w-3xl">
      {eyebrow && <p className={text.eyebrow}>{eyebrow}</p>}
      <h2 id={id} className={cx(eyebrow && 'mt-3', text.h2)}>
        {title}
      </h2>
      {intro && <p className={cx('mt-4 md:mt-5', text.lead)}>{intro}</p>}
    </header>
  )
}

/** Visuel à ratio fixe : image de la médiathèque, sinon aplat neutre du thème (décoratif). */
function Visual({
  image,
  ratio,
  sizes,
  rounded = 'rounded-2xl',
  className,
}: {
  image: ConfigImage | null
  ratio: string
  sizes: string
  rounded?: string
  className?: string
}) {
  return (
    <div aria-hidden={image ? undefined : true} className={cx('relative overflow-hidden bg-tertiary', ratio, rounded, className)}>
      {image && <Image src={image.url} alt={image.alt} fill sizes={sizes} className="object-cover" />}
    </div>
  )
}

/** Boutons d'action : empilés pleine largeur sur mobile (texte replié), en ligne à partir de `sm`. */
const ctaRow = 'mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-12'
const ctaButton = 'w-full whitespace-normal text-center text-balance sm:w-auto'

/** Destination non publique (Expo en production) : libellé conservé, sans lien actif. */
function Inactive({ label }: { label: string }) {
  return (
    <span data-inactive="" className="text-md font-semibold text-quaternary">
      {label}
    </span>
  )
}

/* --- 01. Hero ---------------------------------------------------------------------------------- */

/** Hero « split image » : texte et actions à gauche, visuel 4:3 à droite (à partir de `lg`, 16:9 dessous). */
export function UuiHero() {
  const { hero } = HOME
  return (
    <section aria-labelledby="accueil" className="bg-primary">
      <div className={cx(container, 'grid items-center gap-12 py-16 md:gap-16 md:py-24 lg:grid-cols-2')}>
        <div className="min-w-0">
          <p className={text.eyebrow}>{hero.eyebrow}</p>
          <h1 id="accueil" className={cx('mt-4', text.h1)}>
            {hero.title}
          </h1>
          <p className={cx('mt-4 max-w-xl md:mt-6', text.lead)}>{hero.intro}</p>
          <p className="mt-4 text-lg font-semibold text-pretty text-primary md:mt-6 md:text-xl">{hero.tagline}</p>
          <div className={ctaRow}>
            <Button href={HOME_LINKS.quote} color="primary" size="xl" className={ctaButton}>
              {hero.primaryCta}
            </Button>
            <Button href={HOME_LINKS.catalogue} color="secondary" size="xl" className={ctaButton}>
              {hero.secondaryCta}
            </Button>
          </div>
        </div>
        <Visual image={null} ratio="aspect-video lg:aspect-4/3" sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
    </section>
  )
}

/* --- 02. Product Discovery V3 ------------------------------------------------------------------ */

type DiscoveryItem = { key: string; title: string; href: string | null; image: ConfigImage | null }

/** Carte produit (composition) : visuel 4:3 sans bordure, nom ; lien HTML natif. */
function ProductCard({ item }: { item: DiscoveryItem }) {
  const body = (
    <>
      <Visual image={item.image} ratio="aspect-4/3" rounded="rounded-xl" sizes="256px" />
      <span
        className={cx(
          'mt-4 block text-md font-semibold text-balance text-primary',
          item.href && 'transition duration-100 ease-linear group-hover:text-brand-secondary',
        )}
      >
        {item.title}
      </span>
    </>
  )
  return item.href ? (
    <a
      href={item.href}
      className="group block rounded-xl outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      {body}
    </a>
  ) : (
    <div>{body}</div>
  )
}

function CategoryPanel({
  id,
  title,
  subtitle,
  description,
  items,
  listLabel,
  action,
}: {
  id: string
  title: string
  subtitle?: string
  description: string
  items: readonly DiscoveryItem[]
  listLabel: string
  action: { href: string | null; label: string }
}) {
  const footer = action.href ? (
    <Button
      href={action.href}
      color="secondary"
      size="lg"
      aria-describedby={id}
      iconTrailing={<ArrowRight data-icon="trailing" />}
    >
      {action.label}
    </Button>
  ) : (
    <Inactive label={action.label} />
  )
  return (
    <div>
      <h3 id={id} className={text.h3}>
        {title}
      </h3>
      {subtitle && <p className="mt-3 text-lg font-semibold text-pretty text-secondary md:text-xl">{subtitle}</p>}
      <p className={cx('mt-3 max-w-2xl', text.body)}>{description}</p>
      <div className="mt-8">
        {items.length > 0 ? (
          <UuiProductMarquee label={listLabel} count={items.length} footer={footer}>
            {items.map((item) => (
              <li key={item.key} className="w-56 shrink-0 md:w-64">
                <ProductCard item={item} />
              </li>
            ))}
          </UuiProductMarquee>
        ) : (
          footer
        )}
      </div>
    </div>
  )
}

export function UuiDiscovery({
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
          description={family.text}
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
          description={expo.text}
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
      <UuiDiscoveryTabs label={labels.tabsLabel} panels={panels} />
      <div className={ctaRow}>
        <Button href={HOME_LINKS.catalogue} color="secondary" size="xl" className={ctaButton}>
          {section.cta}
        </Button>
      </div>
    </Section>
  )
}

/* --- 03. Brand Value --------------------------------------------------------------------------- */

/** Icônes décoratives des quatre bénéfices (jeu gratuit d'Untitled UI, en attendant Streamline). */
const BENEFIT_ICONS = [LayersThree01, Lightbulb02, ClipboardCheck, Target04]

/**
 * Indicateurs en « metrics » (chiffre en display, libellé, texte), bénéfices en grille de
 * « features » (icône mise en avant, titre, texte), puis bloc e-mail en surface claire.
 */
export function UuiBrandValue() {
  const { brand } = HOME
  return (
    <Section labelledBy="valeur" tone="secondary">
      <SectionHeader id="valeur" eyebrow={brand.eyebrow} title={brand.title} intro={brand.intro} />
      <ul className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8">
        {brand.indicators.map((indicator) => (
          <li key={indicator.value} className="border-t border-secondary pt-6 md:pt-8">
            <p>
              <span className="block text-display-lg font-semibold text-brand-tertiary_alt md:text-display-xl">
                {indicator.value}
              </span>{' '}
              <span className="mt-3 block text-lg font-semibold text-primary">{indicator.label}</span>
            </p>
            <p className={cx('mt-1', text.body)}>{indicator.text}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-16 grid gap-10 md:mt-24 md:grid-cols-2 md:gap-x-8 md:gap-y-12">
        {brand.benefits.map((benefit, index) => (
          <li key={benefit.title} className="flex flex-col gap-4 sm:flex-row sm:gap-5">
            <FeaturedIcon icon={BENEFIT_ICONS[index % BENEFIT_ICONS.length]} color="brand" theme="light" size="lg" />
            <div>
              <h3 className={text.title}>{benefit.title}</h3>
              <p className={cx('mt-2', text.body)}>{benefit.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div
        role="group"
        aria-labelledby="cahier-des-charges"
        className="mt-16 flex flex-col gap-8 rounded-2xl bg-primary p-6 md:mt-24 md:p-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16"
      >
        <div className="max-w-2xl">
          <h3 id="cahier-des-charges" className={text.title}>
            {brand.email.title}
          </h3>
          <p className="mt-3 text-md font-semibold text-pretty text-secondary">{brand.email.lead}</p>
          <p className={cx('mt-2', text.body)}>{brand.email.text}</p>
        </div>
        <div className="flex shrink-0 flex-col items-stretch gap-3 sm:items-start lg:items-end">
          <Button
            href={HOME_LINKS.email}
            color="primary"
            size="xl"
            iconLeading={<Mail01 data-icon="leading" />}
            className={ctaButton}
          >
            {brand.email.cta}
          </Button>
          <p className={text.small}>{brand.email.address}</p>
        </div>
      </div>
    </Section>
  )
}

/* --- 04. Print & Expo -------------------------------------------------------------------------- */

/** Deux colonnes de même poids, visuel 16:9 ; Expo sans lien là où la landing n'est pas servie. */
export function UuiUniverses() {
  const { universes } = HOME
  const panels = [
    { ...universes.print, href: HOME_LINKS.print },
    { ...universes.expo, href: HOME_LINKS.expo },
  ]
  return (
    <Section labelledBy="univers">
      <SectionHeader id="univers" title={universes.title} intro={universes.intro} />
      <ul className="mt-12 grid gap-12 md:mt-16 md:grid-cols-2 md:gap-8">
        {panels.map((panel) => (
          <li key={panel.title} className="flex flex-col">
            <Visual image={null} ratio="aspect-video" sizes="(min-width: 768px) 50vw, 100vw" />
            <h3 className={cx('mt-6 md:mt-8', text.h3)}>{panel.title}</h3>
            <p className="mt-2 text-lg font-semibold text-pretty text-secondary">{panel.subtitle}</p>
            <p className={cx('mt-3', text.body)}>{panel.text}</p>
            <div className="mt-6">
              {panel.href ? (
                <Button
                  href={panel.href}
                  color="link-color"
                  size="lg"
                  iconTrailing={<ArrowRight data-icon="trailing" />}
                >
                  {panel.cta}
                </Button>
              ) : (
                <Inactive label={panel.cta} />
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* --- 05. Collections --------------------------------------------------------------------------- */

/** Cartes de collection en grammaire « blog card » : visuel, titre, texte, lien ; carte entière cliquable. */
export function UuiCollections({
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
    <Section labelledBy="collections" tone="secondary">
      <SectionHeader id="collections" eyebrow={section.eyebrow} title={section.title} intro={section.intro} />
      <ul className="mt-12 grid gap-12 md:mt-16 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        {collections.map((collection) => (
          <li key={collection.slug} className="relative flex flex-col">
            <Visual
              image={collection.image}
              ratio="aspect-4/3"
              sizes="(min-width: 1024px) 300px, (min-width: 768px) 50vw, 100vw"
            />
            <h3 id={`collection-${collection.slug}`} className={cx('mt-5', text.title)}>
              {collection.title}
            </h3>
            <p className={cx('mt-2', text.body)}>{collection.text}</p>
            <p className="mt-auto pt-4">
              <Link
                href={collection.href}
                aria-describedby={`collection-${collection.slug}`}
                className="inline-flex items-center gap-1.5 rounded-sm text-md font-semibold text-brand-secondary outline-focus-ring transition duration-100 ease-linear after:absolute after:inset-0 hover:text-brand-secondary_hover focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {collection.cta}
                <ArrowRight aria-hidden="true" className="size-5 text-fg-brand-secondary_alt" />
              </Link>
            </p>
          </li>
        ))}
      </ul>
      <div className={ctaRow}>
        <Button href={paths.campaigns()} color="secondary" size="xl" className={ctaButton}>
          {section.cta}
        </Button>
      </div>
    </Section>
  )
}

/* --- 06. Conversion ---------------------------------------------------------------------------- */

/** Section CTA : surface claire unique dans la bande, texte à gauche, points et actions à droite. */
export function UuiConversion() {
  const { conversion } = HOME
  return (
    <section aria-labelledby="devis" className={cx('bg-primary', sectionSpacing)}>
      <div className={container}>
        <div className="grid gap-10 rounded-2xl bg-secondary px-6 py-10 md:p-16 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="devis" className={text.h2}>
              {conversion.title}
            </h2>
            <p className="mt-4 text-lg font-semibold text-pretty text-secondary md:mt-5 md:text-xl">
              {conversion.question}
            </p>
            <p className={cx('mt-4', text.body)}>{conversion.text}</p>
          </div>
          <div>
            <ul className="flex flex-col gap-4">
              {conversion.points.map((point) => (
                <li key={point} className="flex gap-3 text-md text-pretty text-tertiary">
                  <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-fg-brand-secondary" />
                  {point}
                </li>
              ))}
            </ul>
            <div className={ctaRow}>
              <Button href={HOME_LINKS.quote} color="primary" size="xl" className={ctaButton}>
                {conversion.primaryCta}
              </Button>
              <Button href={HOME_LINKS.email} color="secondary" size="xl" className={ctaButton}>
                {conversion.emailCta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* --- 07. FAQ ----------------------------------------------------------------------------------- */

/** Titre à gauche, questions à droite (à partir de `lg`) ; accordéon natif `<details>`, sans script. */
export function UuiFaq() {
  const { faq } = HOME
  return (
    <Section labelledBy="faq">
      <div className="grid gap-10 lg:grid-cols-3 lg:gap-16">
        <h2 id="faq" className={text.h2}>
          {faq.title}
        </h2>
        <div className="divide-y divide-secondary lg:col-span-2">
          {faq.items.map((item, index) => (
            <details key={`${item.question}-${index}`} className="group py-6 first:pt-0">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded-sm outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-4">
                <h3 className="text-lg font-semibold text-pretty text-primary">{item.question}</h3>
                <PlusCircle aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-fg-quaternary group-open:hidden" />
                <MinusCircle aria-hidden="true" className="mt-0.5 hidden size-6 shrink-0 text-fg-quaternary group-open:block" />
              </summary>
              <p className={cx('mt-2 pr-12 whitespace-pre-line', text.body)}>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}
