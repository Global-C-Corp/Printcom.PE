import { section } from '@/components/about/AboutSections'
import { ActionLink, primary, secondary } from '@/components/campaign/CampaignSections'
import { CONTACT, CONTACT_QUOTE, mailto } from '@/lib/contact-content'

/**
 * Page Contact — Contact V1 (25/12/2026, `docs/contact/contact-v1.md`). Sections 01 à 03 ; la section
 * 04 est le pied de page global du layout. Aucune refonte : tokens existants et composants partagés
 * (actions des Collections, rythme des sections d'« À propos »). Server Components, textes dans le
 * HTML initial, liens natifs (`mailto:` et lien interne), aucun formulaire ni script.
 *
 * Hiérarchie (Technical SEO V1) : H1 unique (#contact) ; #interlocuteurs H2 + deux cartes H3 ;
 * #devis H2. Eyebrow, signature et CTA sont de simples textes ou liens, hors hiérarchie.
 */

const eyebrow = 'text-14 font-medium tracking-wide text-muted'
const h2 = 'text-28 font-semibold md:text-32'

/** 01. Contact Hero : introduction textuelle. */
export function ContactHero() {
  const { hero } = CONTACT
  return (
    <section id="contact" aria-labelledby="contact-titre">
      <p className={eyebrow}>{hero.eyebrow}</p>
      <h1 id="contact-titre" className="mt-12 max-w-reading text-40 font-semibold md:text-48">
        {hero.title}
      </h1>
      <p className="mt-16 max-w-reading text-19 text-muted">{hero.intro}</p>
    </section>
  )
}

/**
 * 02. Contact Channels : grille 2 × 1, une colonne sur mobile. Chaque carte : H3, description,
 * adresse e-mail en lien natif et CTA vers la même adresse.
 */
export function ContactChannels() {
  const { channels } = CONTACT
  return (
    <section id="interlocuteurs" aria-labelledby="interlocuteurs-titre" className={section}>
      <h2 id="interlocuteurs-titre" className={`max-w-reading ${h2}`}>
        {channels.title}
      </h2>
      <ul className="mt-24 grid gap-16 md:grid-cols-2">
        {channels.items.map((item) => (
          <li
            key={item.email}
            className="flex flex-col rounded-xl border border-border bg-surface p-24 md:p-32"
          >
            <h3 className="text-21 font-semibold">{item.title}</h3>
            {item.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-12 text-17 text-muted">
                {paragraph}
              </p>
            ))}
            <p className="mt-16 text-17">
              <a href={mailto(item.email)} className="font-medium underline">
                {item.email}
              </a>
            </p>
            <div className="mt-auto pt-24">
              <ActionLink
                action={{ href: mailto(item.email), label: item.cta }}
                className={secondary}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** 03. Commercial Conversion : bloc CTA vers le devis unifié (`/demande-de-devis`), signature. */
export function ContactConversion() {
  const { conversion } = CONTACT
  return (
    <section
      id="devis"
      aria-labelledby="devis-titre"
      className={`${section} rounded-xl border border-border p-24 md:p-40`}
    >
      <h2 id="devis-titre" className={`max-w-reading ${h2}`}>
        {conversion.title}
      </h2>
      <p className="mt-12 max-w-reading text-17 text-muted">{conversion.text}</p>
      <div className="mt-24">
        <ActionLink
          action={{ href: CONTACT_QUOTE, label: conversion.primaryCta }}
          className={primary}
        />
      </div>
      <p className="mt-24 text-17 font-semibold">{conversion.signature}</p>
    </section>
  )
}
