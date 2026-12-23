import type { CampaignContent } from './types.ts'

/**
 * Collection Coupe du monde : textes de la version éditoriale V1 (proposition SEO Content du
 * propriétaire, 23/12/2026), recopiés à l'identique ; liens produits des packs et du catalogue
 * portés par les relations Payload. En brouillon jusqu'à validation de la compétition ciblée, de ses
 * dates et des droits : aucun logo FIFA, trophée, mascotte, maillot officiel, image de joueur,
 * allégation de partenariat ou statut officiel sans autorisation ; visuels génériques football
 * originaux uniquement. Offres et packs proposés, non approuvés.
 * Clés de `offers.cards` : slug du nom de chaque offre dans Payload.
 */
export const coupeDuMonde: CampaignContent = {
  slug: 'coupe-du-monde',
  seo: {
    title: 'Impression Coupe du monde : PLV et supports football | Printcom',
    description:
      'Préparez vos opérations football au Maroc : affichage, PLV, signalétique événementielle et objets personnalisés. Demandez un devis Printcom.',
  },
  hero: {
    eyebrow: 'COLLECTION FOOTBALL',
    title: 'Coupe du monde : préparez vos impressions pour les grands rendez-vous du football.',
    intro: [
      'Affichage, PLV, signalétique et objets personnalisés : donnez une identité à vos opérations commerciales autour du football, dans vos établissements, vos magasins et vos événements au Maroc.',
    ],
    secondaryCta: 'Découvrir les offres',
    note: 'Vos espaces, vos offres, une seule demande.',
  },
  opportunity: {
    title: 'Faites vivre le football au-delà de l’écran.',
    intro: [
      'Préparez les espaces d’accueil, la communication de vos offres et les supports de vos animations selon le contexte de votre établissement.',
    ],
    benefits: [
      {
        title: 'Identifiez vos espaces.',
        text: ['Banderoles et signalétique pour accueillir et orienter les visiteurs.'],
        visual: 'opportunite-1',
      },
      {
        title: 'Présentez vos offres.',
        text: ['Affiches et supports de comptoir pour communiquer sur les menus et promotions.'],
        visual: 'opportunite-2',
      },
      {
        title: 'Animez vos points de vente.',
        text: ['PLV et habillage de linéaires pour identifier les opérations thématiques.'],
        visual: 'opportunite-3',
      },
      {
        title: 'Prolongez vos animations.',
        text: ['Objets personnalisés aux couleurs de votre propre marque.'],
        visual: 'opportunite-4',
      },
    ],
  },
  offers: {
    title: 'Des offres d’impression pour vos opérations football.',
    intro: [
      'Choisissez les compositions adaptées à votre projet ou transmettez votre propre liste de supports. Les packs sont des propositions, sans prix prédéfini.',
    ],
    cards: {
      'communication-pour-cafes-et-restaurants': {
        eyebrow: 'Football Hospitality',
        hook: 'Préparez vos établissements pour les soirées de match.',
        text: 'Présentez vos menus, offres et espaces de retransmission autorisés.',
      },
      'plv-et-promotions-en-magasin': {
        eyebrow: 'Football Retail',
        hook: 'Donnez de la visibilité à vos opérations football.',
        text: 'Identifiez les offres de la vitrine jusqu’au rayon.',
      },
      'signaletique-et-supports-evenementiels': {
        eyebrow: 'Football Events',
        hook: 'Organisez des espaces lisibles pour vos visiteurs.',
        text: 'Préparez les points d’accueil et la circulation de vos événements autorisés.',
      },
      'objets-publicitaires-personnalises': {
        eyebrow: 'Football Corporate',
        hook: 'Fédérez vos équipes autour du football.',
        text: 'Préparez des objets aux couleurs de votre entreprise pour vos animations internes.',
      },
    },
  },
  catalogue: {
    title: 'Les supports pour vos opérations autour du football.',
    intro: ['Complétez vos packs selon vos lieux, vos animations et votre identité graphique.'],
    cta: 'Explorer le catalogue',
  },
  customization: {
    title: 'Votre opération est définie ? Envoyez-nous vos références.',
    text: [
      'Plans d’espaces, liste de supports, quantités ou fichiers graphiques autorisés : transmettez les éléments dont vous disposez. Nous étudions les caractéristiques techniques avec vous.',
    ],
  },
  process: {
    title: 'De vos besoins d’impression à votre devis.',
    intro: [
      'Vous gardez la maîtrise de vos spécifications. Nous vous accompagnons dans leur qualification technique.',
    ],
    steps: [
      {
        title: 'Partagez votre besoin.',
        text: ['Vos références, quantités, fichiers disponibles et date de déploiement.'],
      },
      {
        title: 'Précisons votre projet.',
        text: ['Formats, matières, finitions, faisabilité et contraintes à étudier ensemble.'],
      },
      {
        title: 'Étudiez votre devis.',
        text: [
          'Examinez les caractéristiques proposées et les conditions commerciales avant validation.',
        ],
      },
    ],
    signature: 'Précision · Expertise · Simplicité · Performance.',
  },
  conversion: {
    title: 'Préparez vos opérations football, pas une multitude de demandes.',
    text: 'Réunissez vos besoins en affichage, PLV, signalétique et objets personnalisés dans une seule demande.',
  },
  faq: {
    title: 'Vos questions sur les impressions Coupe du monde.',
    items: [
      {
        question: 'Quels supports prévoir pour un café pendant les matchs ?',
        answer:
          'Les affiches, chevalets, dépliants et banderoles peuvent présenter les offres et les espaces d’accueil. Les supports doivent être adaptés aux lieux et aux autorisations applicables.',
      },
      {
        question: 'Comment habiller un magasin pour une opération football ?',
        answer:
          'Les habillages de vitrines, affiches, stop-rayons et présentoirs permettent de distinguer les promotions. Utilisez des créations graphiques dont vous détenez les droits.',
      },
      {
        question: 'Quels supports utiliser pour orienter les visiteurs d’un événement ?',
        answer:
          'Les totems et la signalétique directionnelle peuvent identifier les accès et les espaces. Les exigences de sécurité et d’accessibilité doivent être étudiées séparément.',
      },
      {
        question: 'Puis-je imprimer des logos officiels ou des visuels d’équipes ?',
        answer:
          'Leur utilisation dépend des droits et autorisations applicables. Transmettez les justificatifs nécessaires avant toute production de supports concernés.',
      },
      {
        question: 'Puis-je regrouper mes impressions pour plusieurs établissements ?',
        answer:
          'Vous pouvez transmettre les références, quantités et contraintes de chaque site dans une seule demande pour étude.',
      },
    ],
  },
}
