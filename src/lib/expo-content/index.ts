/**
 * Landing Expo V5 (`/expo`, chantier ouvert par le propriétaire le 24/12/2026) : textes du mandat
 * « Implémentation Expo Landing Page V5 », recopiés à l'identique depuis `docs/expo/landing-v5.md`
 * (test de correspondance exacte, `content.test.ts`). Aucun texte n'est rédigé, reformulé ou complété
 * ici ; tout changement passe par Git et une preview.
 *
 * Textes manquants (décision du propriétaire du 24/12/2026, « Emplacements à fournir ») : `null`. Ils
 * apparaissent comme « à fournir » dans le seul mode de validation structurelle (hors production) et
 * ne sont jamais affichés dans le rendu public. Les puces du mandat sont reprises sans leur point final
 * (ponctuation de liste) ; les textes entre guillemets sont repris avec leur ponctuation.
 *
 * Statut : architecture validée ; contenus commerciaux provisoires jusqu'à validation explicite du
 * propriétaire (H1 et title provisoires). Aucun prix, délai, capacité, garantie ni référence client.
 */

import { isProduction } from '../launch.ts'

/**
 * Validation commerciale des contenus Expo par le propriétaire. Tant qu'elle vaut `false`, `/expo` et
 * les liens qui y mènent n'existent qu'en local et sur les previews ; en production, la route répond
 * 404 (CDC T6 : « Shell privé/preview »). Passage à `true` par une PR, avec l'accord du propriétaire.
 */
export const EXPO_VALIDATED = false

/** `/expo` est servie (et ses liens actifs) hors production, ou en production après validation. */
export const expoAvailable = (): boolean => EXPO_VALIDATED || !isProduction()

type Item = { title: string; text: string | null }

const items = (titles: readonly string[]): Item[] => titles.map((title) => ({ title, text: null }))

export const EXPO = {
  seo: {
    title: "Stand d'exposition au Maroc – Conception & Réalisation | Printcom",
    description:
      'Préparez votre prochain salon professionnel avec Printcom Expo. Découvrez nos solutions de stands et de communication événementielle. Demandez votre devis.',
    canonical: 'https://printcom.ma/expo',
  },
  /** 01. Commercial Hero (Split Hero). */
  hero: {
    title: "Conception et réalisation de stands d'exposition au Maroc.",
    /** Attendu : proposition de valeur orientée objectifs commerciaux. */
    valueProposition: null as string | null,
    primaryCta: 'Obtenir mon devis',
    secondaryCta: 'Découvrir nos solutions',
  },
  /** 02. Commercial Solutions (Cards Grid 4 × 1) : visuels 4:3, H3 et descriptions commerciales. */
  solutions: {
    title: null as string | null,
    items: items([
      'Stands sur mesure',
      'Stands modulaires',
      'Stands portables',
      'Espaces événementiels',
    ]),
  },
  /** 03. Scope of Services (Icon Grid 3 × 2). */
  services: {
    title: null as string | null,
    items: items([
      'Conception et design 3D',
      'Fabrication sur mesure',
      'Habillage graphique',
      'Mobilier et équipements',
      'Transport et logistique',
      'Montage et démontage',
    ]),
  },
  /** 04. Use Cases (Media List). */
  useCases: {
    title: null as string | null,
    items: items([
      'Salons professionnels et foires',
      'Lancements de produits',
      'Activation de marque',
      'Expositions et événements corporate',
    ]),
  },
  /** 05. Brand Value (Benefits Grid 2 × 2). */
  brandValue: {
    title: 'Vous avez un événement à réussir. Pas des fournisseurs à coordonner.' as string | null,
    items: items([
      'Un interlocuteur commercial',
      'Une approche orientée objectifs',
      'Une coordination des prestations',
      'Une proposition adaptée à votre projet',
    ]),
  },
  /**
   * 06. Portfolio (Project Grid 2 × 2) : quatre emplacements structurels ; nom du projet, événement,
   * secteur et superficie lorsque documentés. Aucune réalisation, référence client ni donnée fictive.
   */
  portfolio: {
    title: 'Des projets qui prennent forme.' as string | null,
    slots: 4,
    fields: ['Nom du projet', 'événement', 'secteur', 'superficie'],
  },
  /** 07. Cross-selling Print × Expo (Category Grid 3 × 1) : familles existantes, liens si publiées. */
  crossSelling: {
    title: "Votre stand n'est que le début." as string | null,
    items: [
      { title: 'Supports marketing', slug: 'supports-marketing', text: null as string | null },
      { title: 'Goodies et objets publicitaires', slug: 'goodies', text: null as string | null },
      {
        title: 'PLV et supports de vente',
        slug: 'plv-et-supports-de-vente',
        text: null as string | null,
      },
    ],
  },
  /** 08. Commercial Conversion (Dual CTA Block) : devis unifié avec contexte Expo, courriel direct. */
  conversion: {
    title: 'Votre prochain salon commence ici.' as string | null,
    text: null as string | null,
    cta: 'Obtenir mon devis Expo',
    email: 'sales@printcom.ma',
  },
  /**
   * 09. FAQ (Accordion) : le mandat donne cinq sujets ; question rédigée et réponse à fournir. La
   * réponse sur le prix ne peut contenir aucun prix public (CDC).
   */
  faq: {
    title: null as string | null,
    items: [
      "Prix d'un stand d'exposition au Maroc",
      'Délais de réalisation',
      'Différence entre stand modulaire et stand sur mesure',
      'Montage et démontage',
      'Éléments nécessaires à une demande de devis',
    ].map((topic) => ({ topic, question: null as string | null, answer: null as string | null })),
  },
}

/**
 * Règle du rendu public : une section n'est affichée que complète (en-tête fourni ; pour la FAQ,
 * chaque question et sa réponse) ; le Portfolio seulement avec au moins une réalisation documentée.
 * Une section incomplète n'apparaît que dans le mode de validation structurelle.
 */
export const expoSectionComplete = {
  solutions: () => EXPO.solutions.title !== null,
  services: () => EXPO.services.title !== null,
  useCases: () => EXPO.useCases.title !== null,
  brandValue: () => EXPO.brandValue.title !== null,
  portfolio: (documented: number) => EXPO.portfolio.title !== null && documented > 0,
  crossSelling: () => EXPO.crossSelling.title !== null,
  conversion: () => EXPO.conversion.title !== null,
  faq: () =>
    EXPO.faq.title !== null &&
    EXPO.faq.items.every((item) => item.question !== null && item.answer !== null),
}

/**
 * Réalisation documentée (section 06) : nom du projet requis ; événement, secteur et superficie
 * affichés seulement lorsqu'ils sont documentés. `evidence` : référence interne de l'autorisation de
 * publication, jamais affichée.
 */
export type ExpoProject = {
  name: string
  event?: string
  sector?: string
  area?: string
  evidence: string
}
