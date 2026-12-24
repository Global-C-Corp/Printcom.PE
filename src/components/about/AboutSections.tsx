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
const section = 'mt-64 md:mt-96'

/** En-tête commun : eyebrow (texte), H2, introduction. */
function SectionHeader({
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

/** Destination différée (route encore absente) : libellé conservé, aucun lien actif (comme la homepage). */
function DeferredAction({ label }: { label: string }) {
  return (
    <span
      data-inactive=""
      className="inline-flex min-h-48 items-center rounded-full border border-dashed border-border-strong px-24 text-17 text-muted"
    >
      {label}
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
      <div aria-hidden="true" className="aspect-[4/3] overflow-hidden rounded-xl bg-surface-alt" />
    </section>
  )
}

/**
 * 02. Our Expertise : grille unique 3 × 2 (trois expertises Print puis trois Expo, sans séparation
 * structurelle). Lien seulement vers une destination existante ; Expo différé tant que `/expo` n'existe pas.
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
              className="flex flex-col rounded-xl border border-border p-24"
            >
              <h3 className="text-19 font-semibold md:text-21">{item.title}</h3>
              <p className="mt-8 text-muted">{item.text}</p>
              <div className="mt-auto pt-24">
                {href ? (
                  <ActionLink action={{ href, label: item.cta }} className={secondary} />
                ) : (
                  <DeferredAction label={item.cta} />
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** 03. Industries We Serve : étiquettes compactes non cliquables (sans icône, provisoire accepté). */
export function AboutIndustries() {
  const { industries } = ABOUT
  return (
    <section id="secteurs" aria-labelledby="secteurs-titre" className={section}>
      <SectionHeader id="secteurs" content={industries} />
      <ul className="mt-24 flex flex-wrap gap-8">
        {industries.items.map((name) => (
          <li key={name} className="rounded-full border border-border px-16 py-8 text-14">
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
          <li
            key={`${proof.model}-${proof.product.href}`}
            className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-surface"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">
              <MediaImage image={proof.product.image} fill sizes="(min-width: 735px) 33vw, 100vw" />
            </div>
            <div className="flex flex-1 flex-col p-24">
              <p className="text-14 font-medium text-muted">
                {preferences.badges[proof.model].label}
              </p>
              <h3 className="mt-8 text-19 font-semibold">{proof.product.title}</h3>
              {proof.model === 'rating' ? (
                <p className="mt-8 text-14">
                  <span aria-hidden="true">
                    {'★'.repeat(Math.round(proof.rating.value))}
                    {'☆'.repeat(5 - Math.round(proof.rating.value))}
                  </span>{' '}
                  <span>
                    {formatRating(proof.rating.value)}/5 ({proof.rating.count})
                  </span>
                </p>
              ) : null}
              <div className="mt-auto pt-24">
                <Link
                  href={proof.product.href}
                  aria-label={`${preferences.cta} : ${proof.product.title}`}
                  className={secondary}
                >
                  {preferences.cta}
                </Link>
              </div>
            </div>
          </li>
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

/** 07. Customer Testimonials (conditionnelle) : section entièrement masquée sans témoignage authentique. */
export function AboutTestimonials({ items }: { items: readonly Testimonial[] }) {
  if (items.length === 0) return null
  const { testimonials } = ABOUT
  return (
    <section id="temoignages" aria-labelledby="temoignages-titre" className={section}>
      <SectionHeader id="temoignages" content={testimonials} />
      <ul className="mt-24 grid gap-16 md:grid-cols-3">
        {items.map((item) => (
          <li
            key={`${item.author}-${item.company}`}
            className="rounded-xl border border-border p-24"
          >
            <figure>
              <blockquote className="text-17">{item.quote}</blockquote>
              <figcaption className="mt-16 text-14 text-muted">
                <span className="font-semibold text-text">{item.author}</span>
                {item.role ? `, ${item.role}` : null}, {item.company}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

/**
 * 08. Commercial Conversion : bloc CTA unique. Devis vers `/demande-de-devis` ; « Nous contacter »
 * différé tant que la page Contact n'existe pas ; courriel direct `sales@printcom.ma` (mailto).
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
          <DeferredAction label={conversion.secondaryCta} />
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
