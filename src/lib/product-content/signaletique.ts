import type { ProductContent } from './types.ts'

// Contenus validés par le propriétaire (CSV des 92 produits, 23/12/2026), recopiés sans modification.
export const signaletique: readonly ProductContent[] = [
  {
    // Enseignes
    slug: 'enseignes',
    seo: {
      title: 'Enseignes au Maroc – Printcom',
      description:
        'Enseignes pour entreprises au Maroc : commerces ; sièges ; sites professionnels. Demandez votre devis Printcom.',
    },
    intro:
      'Identifiez votre établissement avec une signalisation de façade adaptée à son architecture et à sa visibilité.',
    description: {
      paragraphs: [
        "Une enseigne doit tenir compte de la distance de lecture, de la façade et des conditions d'exposition. Les solutions planes, en relief ou lumineuses impliquent des études différentes. Les autorisations, la fixation et les éventuelles contraintes électriques doivent être clarifiées.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Commerces.', 'sièges.', 'sites professionnels.'],
      },
    },
    faq: [
      {
        question: 'Enseigne lumineuse ou non ?',
        answer: "Le besoin de visibilité nocturne et les contraintes du site orientent l'étude.",
      },
      {
        question: 'Faut-il une autorisation ?',
        answer:
          'Vérifiez les règles applicables auprès des autorités et du gestionnaire du bâtiment.',
      },
      {
        question: 'Comment préparer la demande ?',
        answer: 'Des photos de façade et dimensions disponibles constituent une base utile.',
      },
    ],
  },
  {
    // Plaques professionnelles
    slug: 'plaques-professionnelles',
    seo: {
      title: 'Plaques professionnelles au Maroc – Printcom',
      description:
        'Plaques professionnelles pour entreprises au Maroc : cabinets ; bureaux ; identification de services. Demandez votre devis Printcom.',
    },
    intro:
      'Identifiez un cabinet, un bureau ou un service avec une plaque lisible à proximité de son accès.',
    description: {
      paragraphs: [
        "Le matériau, le contraste et la fixation doivent correspondre à l'environnement. Les informations essentielles sont le nom, la fonction et les repères utiles au visiteur. Les exigences propres à certaines professions doivent être vérifiées avant fabrication.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Cabinets.', 'bureaux.', 'identification de services.'],
      },
    },
    faq: [
      {
        question: 'Quel matériau choisir ?',
        answer: 'Comparez aspect, exposition et mode de fixation.',
      },
      {
        question: 'Comment fixer sans vis apparentes ?',
        answer: 'Des entretoises ou systèmes adhésifs peuvent être étudiés selon le mur.',
      },
      {
        question: 'Quelles mentions afficher ?',
        answer: 'Validez les informations et règles propres à votre activité.',
      },
    ],
  },
  {
    // Signalétique intérieure
    slug: 'signaletique-interieure',
    seo: {
      title: 'Signalétique intérieure au Maroc – Printcom',
      description:
        'Signalétique intérieure pour entreprises au Maroc : bureaux ; sites industriels ; établissements recevant des visiteurs. Demandez votre devis Printcom.',
    },
    intro:
      'Aidez collaborateurs et visiteurs à identifier les espaces et services au sein de vos bâtiments.',
    description: {
      paragraphs: [
        "La signalétique intérieure doit former un système cohérent de noms, pictogrammes et repères. Les distances de lecture et les points de décision déterminent les emplacements. Les besoins d'accessibilité et les contraintes de fixation doivent être examinés.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Bureaux.', 'sites industriels.', 'établissements recevant des visiteurs.'],
      },
    },
    faq: [
      {
        question: 'Comment organiser les repères ?',
        answer: 'Recensez les espaces et les parcours des utilisateurs.',
      },
      {
        question: 'Quel contraste prévoir ?',
        answer: "Privilégiez une lecture claire dans les conditions d'éclairage réelles.",
      },
      {
        question: 'Comment gérer les changements de service ?',
        answer: 'Des éléments remplaçables peuvent faciliter les mises à jour.',
      },
    ],
  },
  {
    // Signalétique extérieure
    slug: 'signaletique-exterieure',
    seo: {
      title: 'Signalétique extérieure au Maroc – Printcom',
      description:
        'Signalétique extérieure pour entreprises au Maroc : sites industriels ; parkings ; accès de bâtiments. Demandez votre devis Printcom.',
    },
    intro:
      "Rendez vos accès et zones extérieures identifiables dans les conditions réelles de circulation et d'exposition.",
    description: {
      paragraphs: [
        "Les distances, angles de lecture, intempéries et supports de fixation orientent le choix des panneaux. Un site industriel peut nécessiter des repères distincts pour visiteurs, livraisons et personnel. Les règles d'implantation et la stabilité doivent être étudiées.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Sites industriels.', 'parkings.', 'accès de bâtiments.'],
      },
    },
    faq: [
      {
        question: "Quel matériau pour l'extérieur ?",
        answer: 'Comparez exposition, rigidité et durée attendue.',
      },
      {
        question: 'Comment orienter les livraisons ?',
        answer: "Identifiez les points de décision depuis l'entrée du site.",
      },
      {
        question: 'Qui valide les fixations ?',
        answer:
          'Les contraintes du site et de la structure doivent être examinées avant installation.',
      },
    ],
  },
  {
    // Signalétique directionnelle
    slug: 'signaletique-directionnelle',
    seo: {
      title: 'Signalétique directionnelle au Maroc – Printcom',
      description:
        'Signalétique directionnelle pour entreprises au Maroc : campus ; sites industriels ; salons et bâtiments. Demandez votre devis Printcom.',
    },
    intro:
      'Facilitez les déplacements en plaçant des indications claires aux endroits où les visiteurs doivent choisir leur direction.',
    description: {
      paragraphs: [
        "Un système directionnel commence par la cartographie des parcours. Les destinations, flèches et pictogrammes doivent rester cohérents d'un panneau à l'autre. Les informations inutiles aux points de décision peuvent être reportées sur des plans ou panneaux de destination.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Campus.', 'sites industriels.', 'salons et bâtiments.'],
      },
    },
    faq: [
      {
        question: 'Où placer les flèches ?',
        answer: 'Aux points où un choix de direction est nécessaire.',
      },
      {
        question: 'Comment gérer plusieurs langues ?',
        answer: 'Définissez une terminologie stable et une hiérarchie lisible.',
      },
      {
        question: 'Un plan suffit-il ?',
        answer:
          'Un plan aide à comprendre le site mais des repères successifs peuvent être nécessaires.',
      },
    ],
  },
  {
    // Signalétique de sécurité
    slug: 'signaletique-de-securite',
    seo: {
      title: 'Signalétique de sécurité au Maroc – Printcom',
      description:
        "Signalétique de sécurité pour entreprises au Maroc : ateliers ; zones de stockage ; parcours d'évacuation. Demandez votre devis Printcom.",
    },
    intro:
      'Préparez des repères visuels de sécurité adaptés aux risques et aux exigences de votre site.',
    description: {
      paragraphs: [
        "Les pictogrammes, couleurs, dimensions et emplacements doivent être définis avec le responsable sécurité. Les exigences de visibilité, de résistance et de photoluminescence éventuelle nécessitent une validation documentaire. Un panneau imprimé ne remplace pas l'analyse des risques ni les autres mesures de sécurité.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Ateliers.', 'zones de stockage.', "parcours d'évacuation."],
      },
    },
    faq: [
      {
        question: 'Quels pictogrammes utiliser ?',
        answer: 'Le responsable sécurité doit identifier les référentiels applicables.',
      },
      {
        question: 'Un support photoluminescent est-il nécessaire ?',
        answer: 'Cela dépend des exigences du site et de la fonction du panneau.',
      },
      {
        question: 'Comment définir les emplacements ?',
        answer: "Ils doivent découler de l'analyse des risques et des parcours.",
      },
    ],
  },
  {
    // Panneaux de chantier
    slug: 'panneaux-de-chantier',
    seo: {
      title: 'Panneaux de chantier au Maroc – Printcom',
      description:
        'Panneaux de chantier pour entreprises au Maroc : construction ; travaux publics ; accès temporaires. Demandez votre devis Printcom.',
    },
    intro:
      'Identifiez un chantier et communiquez les informations nécessaires aux personnes qui circulent à proximité.',
    description: {
      paragraphs: [
        "Les panneaux peuvent présenter le projet, ses intervenants ou des consignes spécifiques. Le contenu obligatoire doit être validé par le responsable du chantier. Le vent, la durée d'exposition et la clôture disponible influencent le matériau et les fixations.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Construction.', 'travaux publics.', 'accès temporaires.'],
      },
    },
    faq: [
      {
        question: 'Quelles mentions prévoir ?',
        answer: 'Vérifiez les obligations applicables au chantier et faites valider le contenu.',
      },
      {
        question: 'Quel support temporaire ?',
        answer: 'Le poids, la durée et le mode de fixation orientent le choix.',
      },
      {
        question: 'Comment résister au vent ?',
        answer: "La structure et l'implantation doivent être étudiées pour les conditions du site.",
      },
    ],
  },
  {
    // Marquage au sol
    slug: 'marquage-au-sol',
    seo: {
      title: 'Marquage au sol au Maroc – Printcom',
      description:
        "Marquage au sol pour entreprises au Maroc : entrepôts ; ateliers ; files d'attente. Demandez votre devis Printcom.",
    },
    intro:
      'Rendez les parcours, zones de travail et repères opérationnels plus faciles à identifier au niveau du sol.',
    description: {
      paragraphs: [
        "Le marquage doit tenir compte du trafic piéton ou roulant, du nettoyage et de l'état du revêtement. Les exigences d'adhérence et de glissance doivent être examinées pour l'usage prévu. Les codes de couleur de sécurité relèvent de la validation du site.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Entrepôts.', 'ateliers.', "files d'attente."],
      },
    },
    faq: [
      {
        question: 'Quel support pour un entrepôt ?',
        answer: 'Précisez trafic, revêtement et nettoyage.',
      },
      {
        question: 'Comment choisir les couleurs ?',
        answer: 'Respectez les repères et exigences validés par le responsable du site.',
      },
      {
        question: 'Le film est-il antidérapant ?',
        answer: "Cette caractéristique doit être documentée pour le produit et l'usage retenus.",
      },
    ],
  },
  {
    // Signalétique sur mesure
    slug: 'signaletique-sur-mesure',
    seo: {
      title: 'Signalétique sur mesure au Maroc – Printcom',
      description:
        "Signalétique sur mesure pour entreprises au Maroc : sites multiservices ; bâtiments complexes ; projets d'aménagement. Demandez votre devis Printcom.",
    },
    intro:
      'Construisez un système de repères adapté aux parcours et contraintes spécifiques de votre établissement.',
    description: {
      paragraphs: [
        "Un projet sur mesure commence par les lieux, les publics et les informations à transmettre. Les dimensions, matériaux et fixations sont étudiés en fonction des surfaces et de l'exposition. Une nomenclature commune facilite le renouvellement des éléments.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Sites multiservices.', 'bâtiments complexes.', "projets d'aménagement."],
      },
    },
    faq: [
      {
        question: 'Par quoi commencer ?',
        answer:
          "Un plan, des photos et une liste des zones à identifier suffisent à ouvrir l'étude.",
      },
      {
        question: 'Comment harmoniser plusieurs bâtiments ?',
        answer: 'Définissez des règles communes de noms, formats et repères.',
      },
      {
        question: 'La pose est-elle incluse ?',
        answer: "Le périmètre de fabrication et d'installation doit être précisé dans le devis.",
      },
    ],
  },
]
