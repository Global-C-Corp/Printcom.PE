import Link from 'next/link'

import { LogoMarquee } from '@/components/about/LogoMarquee'
import { ActionLink, primary, secondary } from '@/components/campaign/CampaignSections'
import { MediaImage } from '@/components/MediaImage'
import { ABOUT, ABOUT_LINKS } from '@/lib/about-content'
import type { ConfigImage } from '@/lib/configurator/index.ts'

/**
 * « À propos » — Locked Baseline V5 (24/12/2026) : Architecture V5, Editorial V3, Technical SEO V1
 * (`docs/a-propos/`). Sections 01 à 08 ; la section 09 est le pied de page global du layout. Aucune
 * refonte : tokens existants, Rubik, composants partagés (actions des Collections, médias). Server
 * Components, textes dans le HTML initial, liens natifs ; seul le bandeau des transporteurs est un
 * petit composant client (pause).
 *
 * Hiérarchie (Technical SEO V1) : #printcom H1 unique ; #expertises H2 + 6 H3 ; #secteurs H2 + liste
 * de 12 secteurs ; #notre-approche H2 + 6 H3 ; #preferences-clients H2 conditionnel ; #processus H2 +
 * liste ordonnée de six étapes H3 + bannière H3 ; #temoignages H2 conditionnel ; #contact H2. Les
 * eyebrows sont de simples textes, hors hiérarchie.
 */

const eyebrow = 'text-14 font-medium tracking-wide text-muted'
const h2 = 'text-28 font-semibold md:text-32'
export const section = 'mt-64 md:mt-96'

/** En-tête commun : eyebrow (texte), H2, introduction. */
export function SectionHeader({
  id,
  content,
}: {
  id: string
  content: { eyebrow: string; title: string; intro?: string }
}) {
  return (
    <>
      <p className={eyebrow}>{content.eyebrow}</p>
      <h2 id={`${id}-titre`} className={`mt-12 max-w-reading ${h2}`}>
        {content.title}
      </h2>
      {content.intro ? (
        <p className="mt-12 max-w-reading text-17 text-muted">{content.intro}</p>
      ) : null}
    </>
  )
}

/**
 * Destination différée (route encore absente) : libellé verrouillé conservé en simple texte atténué,
 * sans lien, sans rôle de bouton, sans focus ni forme de bouton, pour ne pas le présenter comme
 * fonctionnel (demande du propriétaire du 24/12/2026).
 */
export function DeferredAction({ label }: { label: string }) {
  return (
    <span data-inactive="" className="inline-flex min-h-48 items-center text-17 text-muted">
      {label}
    </span>
  )
}

/**
 * Emplacement média à dimensions réservées : image de la médiathèque quand elle existe, sinon aplat
 * neutre décoratif (MediaImage), jamais présenté comme une réalisation. Lazy loading.
 */
export function MediaSlot({
  image = null,
  ratio = 'aspect-[4/3]',
  sizes,
}: {
  image?: ConfigImage | null
  ratio?: string
  sizes: string
}) {
  return (
    <div data-media-slot="" className={`relative overflow-hidden bg-surface-alt ${ratio}`}>
      <MediaImage image={image} fill sizes={sizes} />
    </div>
  )
}

/**
 * Emplacement d'icône des étiquettes sectorielles, taille réservée. Aucune icône dans le projet
 * (Streamline, normatif au CDC, non fourni) : disque neutre décoratif, intégration différée.
 */
function IconSlot({ icon = null }: { icon?: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      data-icon-slot=""
      className="inline-flex size-20 shrink-0 items-center justify-center rounded-full border border-border bg-surface-alt"
    >
      {icon}
    </span>
  )
}

/**
 * 01. Corporate Introduction : Split Hero (texte, visuel), affiliation GCC dans le texte. Visuel :
 * aplat neutre décoratif à ratio fixe en attendant la phase médias (aucune image LCP, aucun décalage).
 */
export function AboutIntro() {
  const { intro } = ABOUT
  return (
    <section
      id="printcom"
      aria-labelledby="printcom-titre"
      className="grid gap-32 lg:grid-cols-2 lg:items-center lg:gap-40"
    >
      <div>
        <p className={eyebrow}>{intro.eyebrow}</p>
        <h1 id="printcom-titre" className="mt-12 text-40 font-semibold md:text-48">
          {intro.title}
        </h1>
        {intro.paragraphs.map((paragraph, index) => (
          <p
            key={paragraph}
            className={`mt-16 max-w-reading ${index === intro.paragraphs.length - 1 ? 'text-19 font-semibold' : 'text-19 text-muted'}`}
          >
            {paragraph}
          </p>
        ))}
      </div>
      <div className="overflow-hidden rounded-xl">
        <MediaSlot sizes="(min-width: 1069px) 50vw, 100vw" />
      </div>
    </section>
  )
}

/**
 * 02. Our Expertise : grille unique 3 × 2 (trois expertises Print puis trois Expo, sans séparation
 * structurelle). Chaque carte : emplacement média 4/3 réservé (aplat neutre en attendant la phase
 * médias, même ratio que les cartes familles de la homepage), H3, texte, CTA. Lien seulement vers une
 * destination existante ; Expo vers `/expo` là où la landing est servie, sinon texte sans lien.
 */
export function AboutExpertise({ hrefs }: { hrefs: readonly (string | null)[] }) {
  const { expertise } = ABOUT
  return (
    <section id="expertises" aria-labelledby="expertises-titre" className={section}>
      <SectionHeader id="expertises" content={expertise} />
      <ul className="mt-24 grid gap-16 md:grid-cols-2 lg:grid-cols-3">
        {expertise.items.map((item, index) => {
          const href = hrefs[index] ?? null
          return (
            <li
              key={item.title}
              data-universe={item.universe}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface"
            >
              <MediaSlot sizes="(min-width: 1069px) 380px, (min-width: 735px) 50vw, 100vw" />
              <div className="flex flex-1 flex-col p-24">
                <h3 className="text-19 font-semibold md:text-21">{item.title}</h3>
                <p className="mt-8 text-muted">{item.text}</p>
                <div className="mt-auto pt-24">
                  {href ? (
                    <ActionLink action={{ href, label: item.cta }} className={secondary} />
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
 * 03. Industries We Serve : Compact Icon Tags non cliquables. Structure prête (emplacement d'icône à
 * taille réservée) ; icônes différées faute de jeu d'icônes dans le projet.
 */
export function AboutIndustries() {
  const { industries } = ABOUT
  return (
    <section id="secteurs" aria-labelledby="secteurs-titre" className={section}>
      <SectionHeader id="secteurs" content={industries} />
      <ul className="mt-24 flex flex-wrap gap-8">
        {industries.items.map((name) => (
          <li
            key={name}
            className="inline-flex items-center gap-8 rounded-full border border-border py-8 pr-16 pl-8 text-14"
          >
            <IconSlot />
            {name}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** 04. Brand Value : grille des bénéfices 3 × 2. */
export function AboutApproach() {
  const { approach } = ABOUT
  return (
    <section
      id="notre-approche"
      aria-labelledby="notre-approche-titre"
      className={`${section} rounded-xl bg-surface-alt p-24 md:p-40`}
    >
      <SectionHeader id="notre-approche" content={approach} />
      <ul className="mt-32 grid gap-16 md:grid-cols-2 lg:grid-cols-3">
        {approach.items.map((item) => (
          <li key={item.title} className="rounded-xl bg-surface p-24">
            <h3 className="text-19 font-semibold">{item.title}</h3>
            <p className="mt-8 text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Produit publié présenté par une carte de validation sociale. */
export type ProofProduct = { title: string; href: string; image: ConfigImage | null }

/**
 * Preuve sociale authentique (Technical SEO V1) : note associée au produit (ID 027), meilleure vente
 * justifiée par des ventes réelles et non par les demandes de devis (ID 030), indicateur de popularité
 * documenté (ID 048). `evidence` : référence interne de la preuve, jamais affichée.
 */
export type SocialProof =
  | { model: 'rating'; product: ProofProduct; rating: { value: number; count: number } }
  | { model: 'bestseller' | 'popular'; product: ProofProduct; evidence: string }

const formatRating = (value: number) => value.toLocaleString('fr-MA', { maximumFractionDigits: 1 })

/** Gabarit de carte de validation sociale, partagé par le rendu réel et le mode de validation structurelle. */
export function ProofCard({
  image,
  badge,
  title,
  indicator,
  action,
  placeholder = false,
}: {
  image: ConfigImage | null
  badge: string
  title: React.ReactNode
  indicator?: React.ReactNode
  action: React.ReactNode
  placeholder?: boolean
}) {
  return (
    <li
      data-placeholder={placeholder ? '' : undefined}
      className={`relative flex flex-col overflow-hidden rounded-xl border bg-surface ${placeholder ? 'border-dashed border-border-strong' : 'border-border'}`}
    >
      <MediaSlot image={image} sizes="(min-width: 735px) 33vw, 100vw" />
      <div className="flex flex-1 flex-col p-24">
        <p className="text-14 font-medium text-muted">{badge}</p>
        <h3 className="mt-8 text-19 font-semibold">{title}</h3>
        {indicator}
        <div className="mt-auto pt-24">{action}</div>
      </div>
    </li>
  )
}

/** Indicateur des cinq étoiles (ID 027) ; `value` absent : étoiles vides, aucune note affichée. */
export function Stars({ value }: { value?: number }) {
  const full = value === undefined ? 0 : Math.round(value)
  return (
    <span aria-hidden="true">
      {'★'.repeat(full)}
      {'☆'.repeat(5 - full)}
    </span>
  )
}

/**
 * 05. Social Validation (conditionnelle) : modèles de cartes ID 027 (Star Rating), 030 (Best Seller) et
 * 048 (Most Popular). Section entièrement masquée sans preuve authentique : rien n'est inventé.
 */
export function AboutPreferences({ items }: { items: readonly SocialProof[] }) {
  if (items.length === 0) return null
  const { preferences } = ABOUT
  return (
    <section
      id="preferences-clients"
      aria-labelledby="preferences-clients-titre"
      className={section}
    >
      <SectionHeader id="preferences-clients" content={preferences} />
      <ul className="mt-24 grid gap-16 md:grid-cols-3">
        {items.map((proof) => (
          <ProofCard
            key={`${proof.model}-${proof.product.href}`}
            image={proof.product.image}
            badge={preferences.badges[proof.model].label}
            title={proof.product.title}
            indicator={
              proof.model === 'rating' ? (
                <p className="mt-8 text-14">
                  <Stars value={proof.rating.value} />{' '}
                  <span>
                    {formatRating(proof.rating.value)}/5 ({proof.rating.count})
                  </span>
                </p>
              ) : null
            }
            action={
              <Link
                href={proof.product.href}
                aria-label={`${preferences.cta} : ${proof.product.title}`}
                className={secondary}
              >
                {preferences.cta}
              </Link>
            }
          />
        ))}
      </ul>
    </section>
  )
}

/**
 * 06. Order Process & Logistics : en-tête, liste ordonnée des six étapes (3 × 2), puis bannière
 * logistique dans la même section (desktop : titre à gauche, marquee à droite ; mobile : titre au-dessus).
 */
export function AboutProcess() {
  const { process } = ABOUT
  return (
    <section id="processus" aria-labelledby="processus-titre" className={section}>
      <SectionHeader id="processus" content={process} />
      <ol className="mt-24 grid gap-16 md:grid-cols-2 lg:grid-cols-3">
        {process.steps.map((step) => (
          <li key={step.number} className="rounded-xl border border-border p-24">
            <span aria-hidden="true" className="block text-28 font-semibold text-muted">
              {step.number}
            </span>
            <h3 className="mt-8 text-19 font-semibold">{step.title}</h3>
            <p className="mt-8 text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-32 grid gap-16 rounded-xl bg-surface-alt p-24 md:p-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-center lg:gap-40">
        <div>
          <p className={eyebrow}>{process.logistics.eyebrow}</p>
          <h3 className="mt-8 text-21 font-semibold md:text-24">{process.logistics.title}</h3>
        </div>
        <LogoMarquee names={process.logistics.carriers} />
      </div>
    </section>
  )
}

/**
 * Témoignage authentique, autorisé et à l'attribution vérifiable (Technical SEO V1). `authorization` :
 * référence interne de l'accord, jamais affichée. Aucun schema Review n'est généré.
 */
export type Testimonial = {
  quote: string
  author: string
  role?: string
  company: string
  authorization: string
}

/** Gabarit de carte de témoignage, partagé par le rendu réel et le mode de validation structurelle. */
export function TestimonialCard({
  children,
  placeholder = false,
}: {
  children: React.ReactNode
  placeholder?: boolean
}) {
  return (
    <li
      data-placeholder={placeholder ? '' : undefined}
      className={`rounded-xl border p-24 ${placeholder ? 'border-dashed border-border-strong' : 'border-border'}`}
    >
      {children}
    </li>
  )
}

/** 07. Customer Testimonials (conditionnelle) : section entièrement masquée sans témoignage authentique. */
export function AboutTestimonials({ items }: { items: readonly Testimonial[] }) {
  if (items.length === 0) return null
  const { testimonials } = ABOUT
  return (
    <section id="temoignages" aria-labelledby="temoignages-titre" className={section}>
      <SectionHeader id="temoignages" content={testimonials} />
      <ul className="mt-24 grid gap-16 md:grid-cols-3">
        {items.map((item) => (
          <TestimonialCard key={`${item.author}-${item.company}`}>
            <figure>
              <blockquote className="text-17">{item.quote}</blockquote>
              <figcaption className="mt-16 text-14 text-muted">
                <span className="font-semibold text-text">{item.author}</span>
                {item.role ? `, ${item.role}` : null}, {item.company}
              </figcaption>
            </figure>
          </TestimonialCard>
        ))}
      </ul>
    </section>
  )
}

/**
 * 08. Commercial Conversion : bloc CTA unique. Devis vers `/demande-de-devis` ; « Nous contacter »
 * vers `/contact` (Contact V1, décision du 25/12/2026) ; courriel direct `sales@printcom.ma` (mailto).
 */
export function AboutConversion() {
  const { conversion } = ABOUT
  const [before, after] = conversion.direct.split(conversion.email)
  return (
    <section
      id="contact"
      aria-labelledby="contact-titre"
      className={`${section} grid gap-24 rounded-xl border border-border p-24 md:p-40 lg:grid-cols-2 lg:gap-40`}
    >
      <div>
        <p className={eyebrow}>{conversion.eyebrow}</p>
        <h2 id="contact-titre" className={`mt-12 ${h2}`}>
          {conversion.title}
        </h2>
      </div>
      <div>
        {conversion.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-12 text-17 text-muted first:mt-0">
            {paragraph}
          </p>
        ))}
        <div className="mt-24 flex flex-wrap gap-12">
          <ActionLink
            action={{ href: ABOUT_LINKS.quote, label: conversion.primaryCta }}
            className={primary}
          />
          <ActionLink
            action={{ href: ABOUT_LINKS.contact, label: conversion.secondaryCta }}
            className={secondary}
          />
        </div>
        <p className="mt-24 text-17">
          {before}
          <a href={ABOUT_LINKS.email} className="font-medium underline">
            {conversion.email}
          </a>
          {after}
        </p>
      </div>
    </section>
  )
}
