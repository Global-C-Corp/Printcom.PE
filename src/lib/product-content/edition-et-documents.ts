import type { ProductContent } from './types.ts'

// Contenus validés par le propriétaire (CSV des 92 produits, 23/12/2026), recopiés sans modification.
export const editionEtDocuments: readonly ProductContent[] = [
  {
    // Livres
    slug: 'livres',
    seo: {
      title: 'Impression de livres au Maroc – Printcom',
      description:
        "Livres pour entreprises au Maroc : éditions d'entreprise ; ouvrages spécialisés ; publications culturelles. Demandez votre devis Printcom.",
    },
    intro:
      'Donnez à un manuscrit ou à une publication professionnelle une forme durable et agréable à lire.',
    description: {
      paragraphs: [
        "Le choix du papier intérieur dépend de la proportion de texte et d'illustrations. La reliure doit tenir compte du volume, de l'ouverture et de la durée de conservation. Une couverture se prépare en fonction de l'épaisseur réelle du dos.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ["Éditions d'entreprise.", 'ouvrages spécialisés.', 'publications culturelles.'],
      },
    },
    faq: [
      {
        question: 'Comment calculer le dos ?',
        answer: "Il dépend de la pagination et de l'épaisseur du papier.",
      },
      {
        question: 'Quel papier pour un livre illustré ?',
        answer: 'Comparez opacité, rendu des images et poids.',
      },
      {
        question: 'Faut-il un PDF de couverture séparé ?',
        answer:
          'La couverture nécessite généralement un fichier adapté au dos et aux dimensions finales.',
      },
    ],
  },
  {
    // Magazines
    slug: 'magazines',
    seo: {
      title: 'Impression de magazines au Maroc – Printcom',
      description:
        'Magazines pour entreprises au Maroc : presse interne ; magazines de marque ; publications professionnelles. Demandez votre devis Printcom.',
    },
    intro:
      'Mettez en valeur vos articles, photographies et rubriques dans une publication périodique identifiable.',
    description: {
      paragraphs: [
        'Une maquette stable facilite la production des numéros successifs. Le contraste des textes, la reproduction des images et la continuité des doubles pages méritent une attention particulière. Le tirage se réfléchit selon la diffusion de chaque numéro.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Presse interne.', 'magazines de marque.', 'publications professionnelles.'],
      },
    },
    faq: [
      {
        question: 'Comment gérer plusieurs numéros ?',
        answer: 'Conservez les références de fabrication et identifiez chaque édition.',
      },
      { question: 'Quelle reliure ?', answer: 'Elle dépend de la pagination et du papier.' },
      {
        question: 'Comment préparer les images ?',
        answer: 'Vérifiez leur résolution à la taille finale et leurs droits.',
      },
    ],
  },
  {
    // Rapports annuels
    slug: 'rapports-annuels',
    seo: {
      title: 'Impression de rapports annuels au Maroc – Printcom',
      description:
        'Rapports annuels pour entreprises au Maroc : assemblées générales ; communication financière ; diffusion aux partenaires. Demandez votre devis Printcom.',
    },
    intro:
      'Présentez les résultats et faits marquants de votre exercice dans un document de référence pour vos parties prenantes.',
    description: {
      paragraphs: [
        'Les tableaux financiers, graphiques et textes doivent rester lisibles malgré la densité des informations. La pagination et les renvois doivent être contrôlés après les dernières corrections. Une couverture distincte peut souligner le caractère institutionnel du document.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Assemblées générales.', 'communication financière.', 'diffusion aux partenaires.'],
      },
    },
    faq: [
      {
        question: 'Comment gérer les corrections tardives ?',
        answer: 'Identifiez une version finale approuvée avant fabrication.',
      },
      {
        question: 'Quel papier pour les graphiques ?',
        answer: 'Comparez contraste, opacité et rendu des couleurs.',
      },
      {
        question: 'Peut-on prévoir plusieurs langues ?',
        answer: 'Distinguez les fichiers et tirages de chaque version.',
      },
    ],
  },
  {
    // Rapports institutionnels
    slug: 'rapports-institutionnels',
    seo: {
      title: 'Impression de rapports institutionnels au Maroc – Printcom',
      description:
        "Rapports institutionnels pour entreprises au Maroc : bilans d'activité ; rapports de projets ; publications d'organismes. Demandez votre devis Printcom.",
    },
    intro:
      'Rendez vos activités, engagements et projets accessibles dans une publication destinée aux partenaires et décideurs.',
    description: {
      paragraphs: [
        'Un rapport institutionnel organise des informations parfois complexes autour de chapitres et de repères visuels. La lisibilité des textes et la cohérence des illustrations priment sur les effets décoratifs. Les versions linguistiques doivent conserver une structure comparable.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ["Bilans d'activité.", 'rapports de projets.', "publications d'organismes."],
      },
    },
    faq: [
      {
        question: 'Comment distinguer les chapitres ?',
        answer: 'Des titres, repères de couleur et sommaires facilitent la consultation.',
      },
      {
        question: 'Quel format pour des tableaux ?',
        answer: 'Choisissez une surface suffisante pour conserver une taille de texte lisible.',
      },
      {
        question: 'Comment gérer les versions ?',
        answer: 'Identifiez clairement langue, date et version validée.',
      },
    ],
  },
  {
    // Manuels
    slug: 'manuels',
    seo: {
      title: 'Impression de manuels au Maroc – Printcom',
      description:
        "Manuels pour entreprises au Maroc : instructions d'utilisation ; maintenance ; procédures internes. Demandez votre devis Printcom.",
    },
    intro:
      'Mettez à disposition des utilisateurs une documentation de référence conçue pour être consultée pendant le travail.',
    description: {
      paragraphs: [
        "Un manuel technique doit permettre de retrouver rapidement une procédure ou une illustration. L'ouverture à plat peut être utile près d'un poste de travail. Les mises à jour, références de version et conditions de manipulation orientent le choix du support.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ["Instructions d'utilisation.", 'maintenance.', 'procédures internes.'],
      },
    },
    faq: [
      {
        question: 'Quelle reliure pour un poste de travail ?',
        answer: 'Une ouverture à plat peut faciliter la consultation mains libres.',
      },
      {
        question: 'Comment identifier une révision ?',
        answer: 'Affichez un numéro de version et une date sur le document.',
      },
      {
        question: 'Quel papier pour des schémas ?',
        answer: 'Privilégiez lisibilité et contraste à la taille réelle.',
      },
    ],
  },
  {
    // Guides
    slug: 'guides',
    seo: {
      title: 'Impression de guides au Maroc – Printcom',
      description:
        "Guides pour entreprises au Maroc : guides d'accueil ; parcours de visite ; démarches professionnelles. Demandez votre devis Printcom.",
    },
    intro:
      "Aidez vos lecteurs à s'orienter ou à accomplir une démarche avec un guide imprimé facile à consulter.",
    description: {
      paragraphs: [
        'Le guide privilégie la navigation rapide : étapes, sommaire, repères et informations pratiques. Un format transportable est pertinent pour un usage sur le terrain. Les coordonnées et plans doivent être actualisés avant le tirage.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ["Guides d'accueil.", 'parcours de visite.', 'démarches professionnelles.'],
      },
    },
    faq: [
      {
        question: 'Quel format pour un guide terrain ?',
        answer: 'Un format compact facilite le transport sans sacrifier la lisibilité.',
      },
      {
        question: 'Comment structurer les étapes ?',
        answer: 'Numérotez les actions et séparez les informations essentielles.',
      },
      {
        question: 'Quand renouveler le guide ?',
        answer: 'Lorsque les informations pratiques ou procédures changent.',
      },
    ],
  },
  {
    // Livrets
    slug: 'livrets',
    seo: {
      title: 'Impression de livrets au Maroc – Printcom',
      description:
        "Livrets pour entreprises au Maroc : livrets d'accueil ; programmes ; notices courtes. Demandez votre devis Printcom.",
    },
    intro:
      'Réunissez un contenu court dans un document paginé, pratique à distribuer et à conserver.',
    description: {
      paragraphs: [
        "Le livret se situe entre le dépliant et l'ouvrage plus volumineux. Une construction agrafée impose généralement une pagination par multiples de quatre. Le format fermé doit correspondre aux conditions de lecture et de distribution.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ["Livrets d'accueil.", 'programmes.', 'notices courtes.'],
      },
    },
    faq: [
      {
        question: 'Pourquoi un multiple de quatre pages ?',
        answer: 'Une feuille pliée forme quatre pages dans une construction agrafée classique.',
      },
      {
        question: 'Livret ou dépliant ?',
        answer: 'Le livret organise des pages successives ; le dépliant des volets.',
      },
      {
        question: 'Une couverture séparée est-elle utile ?',
        answer: "Elle peut apporter de la tenue selon l'usage.",
      },
    ],
  },
  {
    // Journaux
    slug: 'journaux',
    seo: {
      title: 'Impression de journaux au Maroc – Printcom',
      description:
        "Journaux pour entreprises au Maroc : journaux internes ; éditions événementielles ; bulletins d'information. Demandez votre devis Printcom.",
    },
    intro:
      "Diffusez une information d'actualité dans un support imprimé pensé pour une lecture rapide et une distribution régulière.",
    description: {
      paragraphs: [
        "La mise en colonnes, les titres et le contraste facilitent le parcours des articles. Le poids du papier et le format plié influencent la distribution. Pour une publication périodique, la date et le numéro d'édition doivent être identifiables.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Journaux internes.', 'éditions événementielles.', "bulletins d'information."],
      },
    },
    faq: [
      {
        question: 'Quel papier pour un journal ?',
        answer: "Le poids, l'opacité et le rendu des images orientent le choix.",
      },
      {
        question: 'Comment gérer les éditions ?',
        answer: 'Identifiez numéro, date et fichier final de chaque tirage.',
      },
      {
        question: 'Quel format fermé ?',
        answer: 'Il dépend du mode de distribution et de lecture.',
      },
    ],
  },
  {
    // Thèses et mémoires
    slug: 'theses-et-memoires',
    seo: {
      title: 'Impression de thèses et mémoires au Maroc – Printcom',
      description:
        'Thèses et mémoires pour entreprises au Maroc : dépôts universitaires ; soutenances ; archivage de travaux de recherche. Demandez votre devis Printcom.',
    },
    intro:
      'Présentez un travail académique dans un document imprimé conforme aux consignes de dépôt de votre établissement.',
    description: {
      paragraphs: [
        'Les exigences de couverture, de marges, de pagination et de reliure varient selon les établissements. Les annexes et tableaux doivent rester lisibles après impression. Une version finale unique évite les écarts entre exemplaires.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Dépôts universitaires.', 'soutenances.', 'archivage de travaux de recherche.'],
      },
    },
    faq: [
      {
        question: 'Quelle reliure choisir ?',
        answer: "Reportez-vous d'abord aux consignes de dépôt.",
      },
      { question: 'Recto verso autorisé ?', answer: "Cela dépend des règles de l'établissement." },
      {
        question: 'Comment préparer les annexes ?',
        answer: 'Vérifiez leur ordre, leur orientation et leur lisibilité.',
      },
    ],
  },
  {
    // Documents de formation
    slug: 'documents-de-formation',
    seo: {
      title: 'Impression de documents de formation au Maroc – Printcom',
      description:
        'Documents de formation pour entreprises au Maroc : sessions internes ; ateliers techniques ; intégration des collaborateurs. Demandez votre devis Printcom.',
    },
    intro:
      "Donnez aux participants des supports de travail qu'ils peuvent annoter et retrouver après la session.",
    description: {
      paragraphs: [
        'Un document pédagogique doit laisser de la place aux exercices et aux notes. La séparation des modules facilite la consultation et les mises à jour. Le choix entre feuilles indépendantes et document relié dépend du déroulement de la formation.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Sessions internes.', 'ateliers techniques.', 'intégration des collaborateurs.'],
      },
    },
    faq: [
      {
        question: 'Quel papier pour les exercices ?',
        answer: "Un papier adapté à l'écriture est préférable.",
      },
      {
        question: 'Comment organiser les modules ?',
        answer: 'Des séparateurs et une pagination claire facilitent le repérage.',
      },
      {
        question: 'Relié ou feuilles libres ?',
        answer: "Les feuilles libres facilitent le remplacement ; la reliure conserve l'ensemble.",
      },
    ],
  },
]
