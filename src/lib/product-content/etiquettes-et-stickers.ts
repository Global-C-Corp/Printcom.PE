import type { ProductContent } from './types.ts'

// Contenus validés par le propriétaire (CSV des 92 produits, 23/12/2026), recopiés sans modification.
export const etiquettesEtStickers: readonly ProductContent[] = [
  {
    // Étiquettes produits
    slug: 'etiquettes-produits',
    seo: {
      title: 'Étiquettes produits au Maroc – Printcom',
      description:
        'Étiquettes produits pour entreprises au Maroc : identification de gamme ; conditionnement ; repérage de références. Demandez votre devis Printcom.',
    },
    intro:
      'Identifiez vos références avec une étiquette qui associe informations utiles et identité visuelle.',
    description: {
      paragraphs: [
        "La surface du contenant, sa courbure et les conditions de stockage influencent le choix du support et de l'adhésif. Les codes et textes doivent rester lisibles après pose. Pour une gamme, distinguez les éléments communs des données propres à chaque référence.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Identification de gamme.', 'conditionnement.', 'repérage de références.'],
      },
    },
    faq: [
      {
        question: "Comment choisir l'adhésif ?",
        answer: 'Identifiez la surface, la température et la durée de pose.',
      },
      {
        question: 'Comment gérer les références ?',
        answer: 'Préparez les variantes et quantités correspondantes.',
      },
      {
        question: 'Faut-il tester le code-barres ?',
        answer: 'Oui, sur le support et dans les conditions de lecture prévues.',
      },
    ],
  },
  {
    // Étiquettes alimentaires
    slug: 'etiquettes-alimentaires',
    seo: {
      title: 'Étiquettes alimentaires au Maroc – Printcom',
      description:
        'Étiquettes alimentaires pour entreprises au Maroc : bocaux ; bouteilles ; produits frais et conditionnés. Demandez votre devis Printcom.',
    },
    intro:
      'Présentez les informations de vos produits alimentaires sur une étiquette adaptée au contenant et à son environnement.',
    description: {
      paragraphs: [
        "Le froid, la condensation, les graisses et la manipulation peuvent modifier les exigences d'adhérence. La place réservée aux ingrédients, allergènes et autres mentions doit être validée par le responsable du produit. Un contact direct avec l'aliment exige une étude spécifique.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Bocaux.', 'bouteilles.', 'produits frais et conditionnés.'],
      },
    },
    faq: [
      {
        question: 'Quelle étiquette pour le froid ?',
        answer: 'Précisez température de pose, stockage et condensation.',
      },
      {
        question: 'Qui valide les mentions ?',
        answer: 'Le responsable du produit doit approuver les informations applicables.',
      },
      {
        question: 'Le contact alimentaire est-il autorisé ?',
        answer: "Il faut vérifier les documents d'aptitude pour l'usage exact.",
      },
    ],
  },
  {
    // Étiquettes cosmétiques
    slug: 'etiquettes-cosmetiques',
    seo: {
      title: 'Étiquettes cosmétiques au Maroc – Printcom',
      description:
        "Étiquettes cosmétiques pour entreprises au Maroc : soins ; parfums ; produits d'hygiène. Demandez votre devis Printcom.",
    },
    intro:
      "Déclinez votre identité sur des flacons et pots dont la forme et l'usage imposent des choix précis.",
    description: {
      paragraphs: [
        "Une petite surface courbe peut rendre les textes difficiles à lire et favoriser le soulèvement des bords. L'exposition à l'eau ou aux corps gras doit être prise en compte. La cohérence entre étiquette et étui aide à identifier chaque variante de gamme.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Soins.', 'parfums.', "produits d'hygiène."],
      },
    },
    faq: [
      {
        question: 'Comment étiqueter un petit flacon ?',
        answer: 'Mesurez la zone réellement disponible et testez la lisibilité.',
      },
      {
        question: 'Quel support en milieu humide ?',
        answer: "Un film et un adhésif adaptés peuvent être étudiés selon l'exposition.",
      },
      {
        question: 'Comment harmoniser les variantes ?',
        answer:
          'Conservez des repères graphiques communs et identifiez clairement chaque référence.',
      },
    ],
  },
  {
    // Étiquettes pharmaceutiques
    slug: 'etiquettes-pharmaceutiques',
    seo: {
      title: 'Étiquettes pharmaceutiques au Maroc – Printcom',
      description:
        'Étiquettes pharmaceutiques pour entreprises au Maroc : flacons ; conditionnement secondaire ; identification de lots. Demandez votre devis Printcom.',
    },
    intro:
      "Organisez l'identification de vos références pharmaceutiques avec des informations lisibles et maîtrisées.",
    description: {
      paragraphs: [
        "La taille du contenant, les données variables et les contraintes de lecture doivent être définies avec le responsable qualité. La version des mentions et la distinction des références sont essentielles. Toute exigence de traçabilité, de résistance ou de sécurité doit faire l'objet d'une validation spécifique.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Flacons.', 'conditionnement secondaire.', 'identification de lots.'],
      },
    },
    faq: [
      {
        question: 'Comment gérer les données variables ?',
        answer: 'Définissez les zones, formats et contrôles avec le responsable qualité.',
      },
      {
        question: 'Quelle résistance prévoir ?',
        answer: 'Elle dépend du stockage, de la manipulation et des exigences documentées.',
      },
      {
        question: 'Qui approuve le visuel ?',
        answer: 'Le responsable habilité doit valider la version finale.',
      },
    ],
  },
  {
    // Étiquettes en rouleau
    slug: 'etiquettes-en-rouleau',
    seo: {
      title: 'Étiquettes en rouleau au Maroc – Printcom',
      description:
        'Étiquettes en rouleau pour entreprises au Maroc : lignes de conditionnement ; séries récurrentes ; pose en atelier. Demandez votre devis Printcom.',
    },
    intro:
      "Préparez vos séries d'étiquettes pour une pose manuelle répétée ou un équipement d'étiquetage.",
    description: {
      paragraphs: [
        "Le diamètre du mandrin, le sens d'enroulement et l'espacement entre étiquettes sont déterminants pour une machine. Pour une pose manuelle, le conditionnement doit rester pratique au poste de travail. Un rouleau existant ou la fiche de l'équipement aide à préciser ces paramètres.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Lignes de conditionnement.', 'séries récurrentes.', 'pose en atelier.'],
      },
    },
    faq: [
      {
        question: 'Quel mandrin choisir ?',
        answer: "Reportez-vous aux caractéristiques de l'étiqueteuse ou du dérouleur.",
      },
      {
        question: "Pourquoi le sens d'enroulement compte-t-il ?",
        answer: "Il détermine l'orientation de l'étiquette lors de la pose.",
      },
      {
        question: 'Peut-on reprendre un rouleau existant ?',
        answer: 'Un exemplaire et les données machine constituent une base utile.',
      },
    ],
  },
  {
    // Étiquettes en planche
    slug: 'etiquettes-en-planche',
    seo: {
      title: 'Étiquettes en planche au Maroc – Printcom',
      description:
        'Étiquettes en planche pour entreprises au Maroc : bureaux ; préparation de commandes ; petites séries manuelles. Demandez votre devis Printcom.',
    },
    intro:
      "Disposez de séries d'étiquettes regroupées sur des feuilles pratiques pour la distribution et la pose manuelle.",
    description: {
      paragraphs: [
        "La disposition sur la planche doit faciliter le prélèvement sans endommager les étiquettes voisines. Plusieurs formes ou références peuvent être étudiées selon la découpe et l'organisation du travail. Le format de feuille compte si une impression complémentaire est prévue.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Bureaux.', 'préparation de commandes.', 'petites séries manuelles.'],
      },
    },
    faq: [
      {
        question: 'Planche ou rouleau ?',
        answer:
          'La planche facilite la pose manuelle ponctuelle ; le rouleau convient souvent aux séries répétées.',
      },
      {
        question: 'Comment décoller une étiquette ?',
        answer: 'La découpe mi-chair sépare la forme sans traverser le support protecteur.',
      },
      {
        question: 'Peut-on réimprimer sur la planche ?',
        answer: "La compatibilité avec l'imprimante doit être confirmée.",
      },
    ],
  },
  {
    // Stickers personnalisés
    slug: 'stickers-personnalises',
    seo: {
      title: 'Stickers personnalisés au Maroc – Printcom',
      description:
        'Stickers personnalisés pour entreprises au Maroc : cadeaux promotionnels ; fermeture de colis ; identification visuelle. Demandez votre devis Printcom.',
    },
    intro:
      'Diffusez votre identité ou un message sur un autocollant conçu pour sa surface de destination.',
    description: {
      paragraphs: [
        "Un sticker promotionnel n'a pas nécessairement les mêmes exigences qu'une étiquette de conditionnement. La durée de pose, l'exposition et le retrait attendu orientent le choix du matériau. Une découpe suivant le contour du visuel peut renforcer son caractère distinctif.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Cadeaux promotionnels.', 'fermeture de colis.', 'identification visuelle.'],
      },
    },
    faq: [
      {
        question: "Quel sticker pour l'extérieur ?",
        answer: "Précisez exposition, durée et surface afin d'étudier un matériau adapté.",
      },
      {
        question: 'Peut-on suivre la forme du logo ?',
        answer: 'Une découpe contour peut être étudiée selon le tracé.',
      },
      {
        question: "L'adhésif laisse-t-il des traces ?",
        answer: 'Cela dépend du matériau, de la surface et du temps de pose.',
      },
    ],
  },
  {
    // Stickers vitrine
    slug: 'stickers-vitrine',
    seo: {
      title: 'Stickers vitrine au Maroc – Printcom',
      description:
        'Stickers vitrine pour entreprises au Maroc : promotions saisonnières ; horaires ; motifs de marque. Demandez votre devis Printcom.',
    },
    intro:
      "Animez une surface vitrée avec des messages ou motifs adaptés à la lecture depuis la rue ou l'intérieur.",
    description: {
      paragraphs: [
        "Le côté de pose et le sens de lecture doivent être définis avant impression. Une opération temporaire n'appelle pas le même adhésif qu'un marquage durable. La transparence du verre et les reflets influencent le contraste du visuel.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Promotions saisonnières.', 'horaires.', 'motifs de marque.'],
      },
    },
    faq: [
      {
        question: 'Pose intérieure ou extérieure ?',
        answer: "Cela dépend de la lecture, de l'accès et de l'exposition.",
      },
      {
        question: 'Comment préparer un texte lisible ?',
        answer: "Tenez compte de la distance et du contraste avec l'arrière-plan.",
      },
      {
        question: 'Comment retirer une campagne ?',
        answer: "Le type d'adhésif et la durée doivent être étudiés dès le départ.",
      },
    ],
  },
  {
    // Étiquettes transparentes
    slug: 'etiquettes-transparentes',
    seo: {
      title: 'Étiquettes transparentes au Maroc – Printcom',
      description:
        'Étiquettes transparentes pour entreprises au Maroc : flacons transparents ; bocaux ; présentation minimaliste. Demandez votre devis Printcom.',
    },
    intro:
      'Intégrez votre identité à un contenant en laissant apparaître sa matière ou son contenu.',
    description: {
      paragraphs: [
        'La transparence du support ne garantit pas celle des encres. Un fond blanc localisé peut être nécessaire pour rendre certaines couleurs ou mentions lisibles. Les bulles, la courbure et la propreté de la surface influencent le résultat après pose.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Flacons transparents.', 'bocaux.', 'présentation minimaliste.'],
      },
    },
    faq: [
      {
        question: 'Pourquoi prévoir du blanc ?',
        answer: 'Il peut créer un fond opaque sous les zones imprimées.',
      },
      {
        question: 'Le contenant influence-t-il les couleurs ?',
        answer: 'Oui, les zones transparentes laissent intervenir sa couleur.',
      },
      {
        question: 'Comment limiter les bulles ?',
        answer: 'La surface et la méthode de pose doivent être adaptées au film.',
      },
    ],
  },
  {
    // Étiquettes de sécurité
    slug: 'etiquettes-de-securite',
    seo: {
      title: 'Étiquettes de sécurité au Maroc – Printcom',
      description:
        "Étiquettes de sécurité pour entreprises au Maroc : scellés de colis ; contrôle d'accès à un contenant ; identification d'équipements. Demandez votre devis Printcom.",
    },
    intro:
      "Étudiez un dispositif d'identification destiné à rendre visible une ouverture ou une tentative de retrait.",
    description: {
      paragraphs: [
        "Une étiquette de sécurité répond à un scénario précis : témoin d'ouverture, retrait destructif ou identification contrôlée. Le comportement dépend du matériau, de l'adhésif et de la surface. Un test sur le contenant réel est nécessaire avant de retenir une solution.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: [
          'Scellés de colis.',
          "contrôle d'accès à un contenant.",
          "identification d'équipements.",
        ],
      },
    },
    faq: [
      {
        question: 'Une étiquette empêche-t-elle toute ouverture ?',
        answer: 'Non, elle peut signaler certaines manipulations selon son principe.',
      },
      {
        question: 'Comment choisir un témoin ?',
        answer: 'Définissez le scénario de retrait et la surface concernée.',
      },
      {
        question: 'Faut-il tester le support ?',
        answer: 'Oui, le comportement doit être évalué dans les conditions réelles.',
      },
    ],
  },
]
