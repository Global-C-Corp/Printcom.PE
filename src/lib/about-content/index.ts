/**
 * « À propos » (Locked Baseline V5 du 24/12/2026, MOD-002.B) : textes de l'Editorial V3 et
 * métadonnées du Technical SEO V1, recopiés à l'identique depuis `docs/a-propos/` (test de
 * correspondance exacte, `content.test.ts`). Aucun texte n'est rédigé, reformulé ou complété ici ;
 * tout changement passe par Git et une preview.
 *
 * Répartition (Technical SEO V1, « Rendu, indexation et performance ») : éditorial, expertises,
 * secteurs, bénéfices, processus, composition et métadonnées dans le code ; relations produits et
 * médias dans Payload. Pied de page : composant global existant (section 09), hors de ce module.
 *
 * Destinations (décision du propriétaire du 24/12/2026) : uniquement des routes existantes et
 * pertinentes ; `href: null` = destination différée tant que la route n'existe pas (libellé conservé,
 * aucun lien actif). `family` : lien vers la famille seulement si elle est publiée. Les trois CTA
 * Expo mènent à `/expo` là où la landing est servie (hors production avant validation).
 */

import { expoAvailable } from '../expo-content/index.ts'
import { paths } from '../urls.ts'

export type Universe = 'print' | 'expo'

export type Destination =
  { kind: 'catalogue' } | { kind: 'family'; slug: string } | { kind: 'deferred'; route: string }

export const ABOUT = {
  /** 01. Corporate Introduction : Split Hero, affiliation GCC dans le texte. */
  intro: {
    eyebrow: 'À PROPOS DE PRINTCOM',
    title: 'Votre partenaire en impression et communication événementielle au Maroc.',
    paragraphs: [
      "Printcom, filiale de Global Communication Corporate, est spécialisée dans les solutions d'impression professionnelle et de communication événementielle destinées aux entreprises au Maroc.",
      'À travers nos deux univers, Print et Expo, nous accompagnons les organisations dans la réalisation de leurs supports imprimés et la mise en valeur de leur présence physique.',
      "Des documents professionnels aux espaces d'exposition, notre approche associe expertise technique, personnalisation et accompagnement commercial.",
      'Notre ambition : simplifier la réalisation de vos projets, sans compromettre vos exigences.',
    ],
  },
  /** 02. Our Expertise : grille unique 3 × 2, trois expertises Print puis trois Expo. */
  expertise: {
    eyebrow: "NOS DOMAINES D'EXPERTISE",
    title: 'De vos supports imprimés à vos espaces de communication.',
    intro:
      'Deux univers complémentaires pour accompagner votre activité, valoriser votre marque et concrétiser vos projets de communication.',
    items: [
      {
        universe: 'print',
        title: 'Impression commerciale et édition',
        text: "Papeterie d'entreprise, supports marketing, catalogues et publications pour accompagner votre activité et transmettre vos messages.",
        cta: 'Découvrir Print',
        // `/print` n'existe pas : catalogue, comme « Découvrir Print » sur la homepage V7.
        destination: { kind: 'catalogue' },
      },
      {
        universe: 'print',
        title: 'Packaging et identification',
        text: "Emballages personnalisés, étiquettes et supports d'identification adaptés à la présentation et à la commercialisation de vos produits.",
        cta: 'Découvrir nos solutions packaging',
        destination: { kind: 'family', slug: 'packaging' },
      },
      {
        universe: 'print',
        title: 'Communication visuelle et personnalisation',
        text: 'Affichage, signalétique, PLV et objets publicitaires pour exprimer votre identité visuelle à travers différents supports physiques.',
        cta: 'Découvrir nos supports de communication',
        // Quatre familles du catalogue (affichage, signalétique, PLV, objets publicitaires).
        destination: { kind: 'catalogue' },
      },
      {
        universe: 'expo',
        title: "Salons et espaces d'exposition",
        text: "Des solutions de communication destinées à présenter votre entreprise, vos produits et votre savoir-faire lors de salons professionnels et d'expositions.",
        cta: 'Découvrir Expo',
        destination: { kind: 'deferred', route: '/expo' },
      },
      {
        universe: 'expo',
        title: 'Habillage des espaces',
        text: 'Des supports visuels pour personnaliser vos espaces de communication, valoriser votre identité de marque et accompagner vos visiteurs.',
        cta: "Découvrir nos solutions d'exposition",
        destination: { kind: 'deferred', route: '/expo' },
      },
      {
        universe: 'expo',
        title: 'Activation de marque et événementiel',
        text: 'Des solutions de communication pour vos lancements de produits, vos opérations promotionnelles et vos événements professionnels.',
        cta: 'Découvrir la communication événementielle',
        destination: { kind: 'deferred', route: '/expo' },
      },
    ] satisfies readonly {
      universe: Universe
      title: string
      text: string
      cta: string
      destination: Destination
    }[],
  },
  /** 03. Industries We Serve : étiquettes compactes, non cliquables, sans icône (provisoire accepté). */
  industries: {
    eyebrow: 'AU SERVICE DES ENTREPRISES',
    title: "Des solutions adaptées à votre secteur d'activité.",
    intro:
      "Chaque secteur possède ses propres usages, contraintes et exigences. Nos solutions d'impression et de communication événementielle s'adressent aux entreprises et organisations de différents environnements professionnels.",
    items: [
      'Industrie',
      'Distribution et Retail',
      'Agroalimentaire',
      'Santé et Pharmacie',
      'Hôtellerie et Restauration',
      'Services',
      'Institutions',
      'Automobile',
      'Immobilier et Construction',
      'Éducation et Formation',
      'Transport et Logistique',
      'Événementiel',
    ],
  },
  /** 04. Brand Value : grille des bénéfices 3 × 2. */
  approach: {
    eyebrow: 'NOTRE APPROCHE',
    title: 'Pourquoi choisir Printcom ?',
    intro:
      "Vos projets d'impression et de communication événementielle doivent servir vos objectifs, sans ajouter de complexité inutile à votre activité.",
    items: [
      {
        title: 'Une offre complémentaire',
        text: "Réunissez vos besoins d'impression et de communication événementielle auprès d'un même interlocuteur.",
      },
      {
        title: 'Rigueur technique',
        text: 'Abordez les caractéristiques de votre projet en tenant compte de ses usages, de ses contraintes et de ses conditions de réalisation.',
      },
      {
        title: 'Accompagnement professionnel',
        text: 'Appuyez-vous sur notre expertise pour préciser vos besoins et identifier les solutions adaptées à votre projet.',
      },
      {
        title: "Simplicité d'achat",
        text: 'Transmettez-nous vos références, vos besoins ou votre cahier des charges, sans devoir définir seul chaque caractéristique technique.',
      },
      {
        title: 'Personnalisation',
        text: 'Adaptez vos supports et vos dispositifs de communication à votre identité visuelle et à vos objectifs professionnels.',
      },
      {
        title: 'Clarté commerciale',
        text: 'Examinez une proposition commerciale établie selon le périmètre et les exigences de votre projet avant de vous engager.',
      },
    ],
  },
  /**
   * 05. Social Validation (conditionnelle) : modèles de cartes ID 027, 030 et 048, pas des produits.
   * Section masquée sans preuve authentique (Technical SEO V1, « Composants et confiance »).
   */
  preferences: {
    eyebrow: 'LES PRÉFÉRENCES DE NOS CLIENTS',
    title: 'Les solutions les plus appréciées par nos clients.',
    intro:
      "Découvrez les produits et solutions privilégiés par les professionnels pour leurs projets d'impression et de communication événementielle.",
    badges: {
      rating: { model: '027', label: 'Évaluation client' },
      bestseller: { model: '030', label: 'Meilleure vente' },
      popular: { model: '048', label: 'Le plus populaire' },
    },
    cta: 'Découvrir',
  },
  /** 06. Order Process & Logistics : six étapes 3 × 2 puis bannière logistique (pas une section). */
  process: {
    eyebrow: 'COMMENT NOUS TRAVAILLONS',
    title: 'De votre idée à sa concrétisation.',
    intro:
      "Un parcours structuré pour accompagner votre projet d'impression ou de communication événementielle, de l'expression de votre besoin à sa réalisation.",
    steps: [
      {
        number: '01',
        title: 'Demande de devis',
        text: 'Présentez-nous votre projet, vos objectifs, vos références et les contraintes dont vous disposez.',
      },
      {
        number: '02',
        title: 'Étude technique',
        text: 'Nous étudions votre demande et précisons avec vous les caractéristiques et les solutions adaptées à sa réalisation.',
      },
      {
        number: '03',
        title: 'Proposition commerciale',
        text: 'Vous recevez une proposition tenant compte du périmètre, des spécifications et des conditions de réalisation de votre projet.',
      },
      {
        number: '04',
        title: 'Validation technique et graphique',
        text: 'Les éléments techniques et visuels sont soumis à validation avant réalisation, avec un bon à tirer lorsque le projet le nécessite.',
      },
      {
        number: '05',
        title: 'Réalisation',
        text: 'Votre projet entre en phase de réalisation selon les éléments validés et les conditions convenues.',
      },
      {
        number: '06',
        title: 'Livraison',
        text: 'Vos supports sont acheminés à destination selon les modalités définies dans votre proposition commerciale.',
      },
    ],
    logistics: {
      eyebrow: 'TRANSPORT ET LOGISTIQUE',
      title: 'Vos supports, livrés à destination.',
      // Placeholders typographiques acceptés provisoirement : logos officiels après vérification des droits.
      carriers: ['El Ghazala Trans', 'SDTM', 'SAT', 'SNTL'],
    },
  },
  /** 07. Customer Testimonials (conditionnelle) : masquée sans témoignage authentique autorisé. */
  testimonials: {
    eyebrow: 'LA CONFIANCE DE NOS CLIENTS',
    title: 'Leur expérience avec Printcom.',
    intro:
      "Découvrez les retours d'expérience des professionnels qui nous confient leurs projets d'impression et de communication événementielle.",
  },
  /** 08. Commercial Conversion : bloc CTA unique. */
  conversion: {
    eyebrow: 'DONNONS VIE À VOS PROJETS',
    title: 'Vos idées prennent une dimension physique.',
    paragraphs: [
      'Des supports imprimés qui accompagnent votre activité aux espaces qui donnent vie à votre marque, nous vous accompagnons dans la concrétisation de vos projets.',
      'Communiquez-nous vos besoins, vos objectifs et vos exigences. Nous étudions votre demande pour vous soumettre une proposition adaptée.',
    ],
    primaryCta: 'Obtenir mon devis',
    // Vers la page Contact (Contact V1, décision du 25/12/2026).
    secondaryCta: 'Nous contacter',
    direct:
      'Votre cahier des charges est déjà prêt ? Transmettez-le directement à sales@printcom.ma.',
    email: 'sales@printcom.ma',
  },
  /** Technical SEO V1, « Métadonnées » et « Données structurées ». */
  seo: {
    title: 'À propos de Printcom | Impression & Expo au Maroc',
    description:
      'Découvrez Printcom, filiale de Global Communication Corporate, spécialisée en impression professionnelle et communication événementielle au Maroc.',
    canonical: 'https://printcom.ma/a-propos',
    ogTitle: 'Printcom — Impression professionnelle & Expo',
    ogDescription:
      "Deux univers complémentaires pour vos projets d'impression et de communication événementielle au Maroc.",
    pageName: 'À propos de Printcom',
    pageDescription:
      'Présentation de Printcom, de ses expertises en impression professionnelle et communication événementielle au Maroc.',
  },
} as const

/**
 * Lien d'une destination : catalogue (toujours public), famille seulement si elle est publiée (sinon
 * aucun lien, jamais de 404), route différée sans lien tant qu'elle n'existe pas.
 */
export const destinationHref = (
  destination: Destination,
  publishedFamilies: readonly { slug: string; href: string }[],
): string | null => {
  if (destination.kind === 'catalogue') return paths.catalogue()
  if (destination.kind === 'family')
    return publishedFamilies.find((family) => family.slug === destination.slug)?.href ?? null
  // Landing Expo (24/12/2026) : lien actif seulement là où `/expo` est servie (hors production avant
  // la validation de ses contenus) ; sinon libellé sans lien.
  if (destination.route === paths.expo() && expoAvailable()) return destination.route
  return null
}

/**
 * Destinations de la section 08 : devis (route existante), page Contact (Contact V1, 25/12/2026) et
 * courriel direct du Technical SEO V1.
 */
export const ABOUT_LINKS = {
  quote: paths.quote(),
  contact: paths.contact(),
  email: `mailto:${ABOUT.conversion.email}`,
} as const
