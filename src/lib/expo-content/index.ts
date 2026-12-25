/**
 * Landing Expo (`/expo`) : baseline définitive validée par le propriétaire le 25/12/2026 —
 * Architecture V5 (`docs/expo/landing-v5.md`, tableau des dix sections), Editorial V2
 * (`docs/expo/editorial-v2.md`) et Technical SEO V1 actualisé avec les métadonnées de l'Editorial V2.
 * Textes recopiés à l'identique depuis l'Editorial V2 (test de correspondance exacte,
 * `content.test.ts`) ; aucun texte n'est rédigé, reformulé ou complété ici ; tout changement passe par
 * Git et une preview. Périmètre des prestations commerciales confirmé par le propriétaire.
 *
 * Aucun prix, délai, capacité, garantie ni référence client. Portfolio : masqué tant qu'aucune
 * réalisation documentée et autorisée n'est disponible (instruction de l'Editorial V2).
 */

import { isProduction } from '../launch.ts'

/**
 * Autorisation d'ouverture en production. Tant qu'elle vaut `false`, `/expo` et les liens qui y mènent
 * (navigation globale, homepage, « À propos ») n'existent qu'en local et sur les previews ; en
 * production, la route répond 404. Passage à `true` par une PR, avec l'accord du propriétaire.
 */
export const EXPO_VALIDATED = false

/** `/expo` est servie (et ses liens actifs) hors production, ou en production après autorisation. */
export const expoAvailable = (): boolean => EXPO_VALIDATED || !isProduction()

type Item = { title: string; text: string }

export const EXPO = {
  seo: {
    title: "Stand d'exposition au Maroc – Conception & Réalisation | Printcom",
    description:
      "Conception 3D, fabrication et montage de stands d'exposition au Maroc. Découvrez les solutions Printcom Expo et demandez votre devis personnalisé.",
    canonical: 'https://printcom.ma/expo',
    ogTitle: "Printcom Expo — Stands d'exposition et espaces événementiels.",
    ogDescription:
      "De la conception 3D au montage, réunissez les prestations nécessaires à votre prochain salon professionnel auprès d'un seul interlocuteur.",
  },
  /** 01. Commercial Hero (Split Hero). */
  hero: {
    eyebrow: 'PRINTCOM EXPO',
    title: "Conception et réalisation de stands d'exposition au Maroc.",
    paragraphs: [
      "De la conception 3D au montage de votre stand, réunissez les prestations nécessaires à votre événement auprès d'un seul interlocuteur.",
      'Des espaces conçus pour valoriser votre marque, présenter vos produits et accompagner vos ambitions commerciales.',
    ],
    signature: 'Concentrez-vous sur votre événement. Simplifions sa réalisation.',
    primaryCta: 'Obtenir mon devis',
    secondaryCta: 'Découvrir nos solutions',
  },
  /** 02. Commercial Solutions (Cards Grid 4 × 1). */
  solutions: {
    eyebrow: "NOS SOLUTIONS D'EXPOSITION",
    title: "À chaque projet d'exposition, son stand.",
    intro:
      'Votre espace, vos objectifs, votre budget. Découvrez les solutions adaptées à votre prochain événement professionnel.',
    items: [
      {
        title: 'Stands sur mesure',
        text: "Un espace à l'image de votre entreprise. Personnalisez l'architecture, l'aménagement et la communication visuelle de votre stand pour affirmer votre identité.",
      },
      {
        title: 'Stands modulaires',
        text: "Plusieurs événements, différentes configurations. Optez pour des structures modulaires adaptées à l'évolution de vos besoins d'exposition.",
      },
      {
        title: 'Stands portables',
        text: 'Emportez votre communication partout où votre activité vous mène. Des dispositifs conçus pour faciliter le transport et la mise en place.',
      },
      {
        title: 'Espaces événementiels',
        text: "Transformez vos espaces en supports de communication. Des aménagements personnalisés pour vos lancements de produits, activations de marque et événements d'entreprise.",
      },
    ] satisfies Item[],
  },
  /** 03. Scope of Services (Icon Grid 3 × 2). */
  services: {
    eyebrow: 'NOS PRESTATIONS',
    title: 'De la conception 3D au montage de votre stand.',
    intro:
      "Les compétences nécessaires à votre projet d'exposition, réunies dans une même offre commerciale.",
    items: [
      {
        title: 'Conception et design 3D',
        text: 'Visualisez votre futur stand avant sa fabrication. Définissez son architecture, son aménagement et son identité visuelle.',
      },
      {
        title: 'Fabrication sur mesure',
        text: "Donnez forme à votre projet avec des structures et des éléments d'aménagement réalisés selon vos spécifications.",
      },
      {
        title: 'Habillage graphique',
        text: 'Affirmez votre identité avec des supports imprimés, des éléments décoratifs et une signalétique intégrés à votre stand.',
      },
      {
        title: 'Mobilier et équipements',
        text: "Aménagez vos espaces d'accueil, de démonstration et de rencontre selon les usages de votre événement.",
      },
      {
        title: 'Transport et logistique',
        text: "Organisez l'acheminement des structures, supports et équipements nécessaires à votre projet.",
      },
      {
        title: 'Montage et démontage',
        text: "Confiez-nous l'installation et le démontage de votre stand selon les contraintes techniques et le calendrier de votre événement.",
      },
    ] satisfies Item[],
  },
  /** 04. Use Cases (Media List). */
  useCases: {
    eyebrow: 'VOS OBJECTIFS. NOS SOLUTIONS.',
    title: 'Des espaces pour vos salons et événements professionnels.',
    items: [
      {
        title: 'Salons professionnels et foires',
        text: 'Attirez les visiteurs, présentez votre offre et créez un espace propice aux rencontres avec vos prospects et partenaires.',
      },
      {
        title: 'Lancements de produits',
        text: "Placez vos nouveautés au centre de l'attention avec un espace dédié à leur présentation et à leur démonstration.",
      },
      {
        title: 'Activation de marque',
        text: "Donnez une dimension physique à vos campagnes et créez des occasions d'interaction avec votre public.",
      },
      {
        title: 'Expositions et événements corporate',
        text: 'Valorisez votre entreprise, son savoir-faire et ses messages lors de vos rencontres professionnelles et institutionnelles.',
      },
    ] satisfies Item[],
  },
  /** 05. Brand Value (Benefits Grid 2 × 2). */
  brandValue: {
    eyebrow: "SIMPLIFIONS VOS PROJETS D'EXPOSITION",
    title: 'Vous avez un événement à réussir. Pas des fournisseurs à coordonner.',
    paragraphs: [
      'Conception, fabrication, impression, équipements, transport, installation. Votre prochain salon mobilise déjà suffisamment de temps et de ressources.',
      "Réunissez vos besoins auprès de Printcom et consacrez davantage d'attention à vos objectifs commerciaux.",
    ],
    items: [
      {
        title: 'Un interlocuteur commercial',
        text: "Centralisez vos demandes, vos échanges et vos validations auprès d'un même interlocuteur.",
      },
      {
        title: 'Une approche orientée objectifs',
        text: 'Un stand ne se résume pas à sa superficie. Concevez votre espace autour de votre marque, de vos produits et des rencontres que vous souhaitez créer.',
      },
      {
        title: 'Une coordination des prestations',
        text: "Abordez la conception, la fabrication, l'habillage et l'installation dans le cadre d'un même projet.",
      },
      {
        title: 'Une proposition adaptée à votre projet',
        text: 'Gardez la maîtrise de votre budget, de vos spécifications et de vos exigences grâce à une proposition technique et commerciale adaptée.',
      },
    ] satisfies Item[],
    signature: 'Simplifiez vos démarches. Pas vos exigences.',
  },
  /**
   * 06. Portfolio (Project Grid 2 × 2). `fields` : informations par réalisation (instructions de
   * l'Editorial V2, jamais affichées comme texte éditorial) ; `slots` : quatre emplacements structurels
   * de l'architecture, visibles dans le seul mode de validation.
   */
  portfolio: {
    eyebrow: 'NOS RÉALISATIONS',
    title: 'Des projets qui prennent forme.',
    intro: "Découvrez nos réalisations de stands d'exposition et d'espaces événementiels.",
    slots: 4,
    fields: [
      'nom du projet et événement',
      "secteur d'activité",
      'superficie si documentée',
      'objectifs du projet',
      'solution réalisée',
    ],
  },
  /** 07. Cross-selling Print × Expo (Category Grid 3 × 1) : familles existantes, liens si publiées. */
  crossSelling: {
    eyebrow: 'TOUTE VOTRE COMMUNICATION ÉVÉNEMENTIELLE',
    title: "Votre stand n'est que le début.",
    intro:
      "De l'aménagement de votre espace aux documents remis à vos visiteurs, retrouvez les supports imprimés nécessaires à votre présence commerciale.",
    items: [
      {
        slug: 'supports-marketing',
        title: 'Supports marketing',
        text: 'Présentez votre entreprise et vos produits avec des brochures, catalogues, dépliants et fiches produits personnalisés.',
        cta: 'Découvrir les supports marketing',
      },
      {
        slug: 'goodies',
        title: 'Goodies et objets publicitaires',
        text: "Prolongez la présence de votre marque au-delà de l'événement avec des objets publicitaires personnalisés.",
        cta: 'Découvrir les objets publicitaires',
      },
      {
        slug: 'plv-et-supports-de-vente',
        title: 'PLV et supports de vente',
        text: 'Renforcez la visibilité de vos produits et de vos messages avec des roll-ups, kakémonos, totems et présentoirs.',
        cta: 'Découvrir les supports de vente',
      },
    ],
  },
  /** 08. Commercial Conversion (Dual CTA Block) : devis unifié avec contexte Expo, courriel direct. */
  conversion: {
    eyebrow: 'PARLONS DE VOTRE PROJET',
    title: 'Votre prochain salon commence ici.',
    paragraphs: [
      'Un événement prévu ? Un emplacement réservé ? Un projet encore à définir ?',
      'Communiquez-nous vos besoins, vos objectifs et vos contraintes. Étudions ensemble la solution adaptée à votre prochain événement.',
    ],
    primaryCta: 'Obtenir mon devis Expo',
    alternative: {
      title: 'Votre cahier des charges est déjà prêt ?',
      text: 'Ne recommencez pas votre demande. Envoyez-nous directement votre brief, vos plans ou vos références.',
      cta: 'Envoyer ma demande par e-mail',
    },
    email: 'sales@printcom.ma',
  },
  /** 09. FAQ (Accordion) : réponses dans le HTML ; paragraphes séparés par une ligne vide. */
  faq: {
    title: "Tout savoir avant de commander votre stand d'exposition.",
    items: [
      {
        question: "Quel est le prix d'un stand d'exposition au Maroc ?",
        answer: [
          "Le prix d'un stand dépend de sa superficie, de son architecture, des matériaux utilisés, du niveau de personnalisation, des équipements et des prestations associées.",
          "Chaque projet fait l'objet d'une étude technique et d'une proposition commerciale adaptée à vos besoins.",
        ],
      },
      {
        question: "Quels sont les délais de fabrication et d'installation d'un stand ?",
        answer: [
          'Les délais dépendent de la complexité du stand, des étapes de conception et de validation, de la fabrication et des contraintes logistiques.',
          "Indiquez-nous la date de votre événement dès votre première demande afin d'étudier les conditions de réalisation.",
        ],
      },
      {
        question: 'Quelle est la différence entre un stand modulaire et un stand sur mesure ?',
        answer: [
          'Un stand modulaire utilise des éléments assemblables permettant différentes configurations. Un stand sur mesure est conçu spécifiquement autour de votre espace, de votre identité visuelle et de vos objectifs.',
          'Le choix dépend notamment de votre budget, de vos besoins de personnalisation et de la fréquence de vos participations aux salons.',
        ],
      },
      {
        question: 'Printcom assure-t-il le montage et le démontage des stands ?',
        answer: [
          "Oui. Printcom propose des prestations de montage et de démontage de stands d'exposition. Les modalités d'intervention sont définies dans votre proposition commerciale selon le lieu, le calendrier et les contraintes de l'événement.",
        ],
      },
      {
        question: "Comment obtenir un devis pour un stand d'exposition ?",
        answer: [
          "Communiquez-nous les informations dont vous disposez : événement, date, lieu, superficie, objectifs, besoins d'aménagement et budget indicatif, si défini.",
          'Vous pouvez également nous transmettre directement votre cahier des charges, vos plans ou vos références visuelles par e-mail.',
          "Il n'est pas nécessaire d'avoir défini toutes les caractéristiques techniques pour nous consulter.",
        ],
      },
    ],
  },
}

/**
 * Portfolio : affiché dans le rendu public seulement avec au moins une réalisation documentée et
 * autorisée ; sinon masqué intégralement (Editorial V2), visible dans le seul mode de validation.
 */
export const portfolioVisible = (documented: number): boolean => documented > 0

/**
 * Réalisation documentée et autorisée (section 06), selon les informations de l'Editorial V2 : nom du
 * projet et événement, secteur d'activité, superficie si documentée, objectifs du projet, solution
 * réalisée. `authorization` : référence interne de l'autorisation de publication, jamais affichée.
 */
export type ExpoProject = {
  name: string
  event: string
  sector: string
  area?: string
  objectives: string
  solution: string
  authorization: string
}
