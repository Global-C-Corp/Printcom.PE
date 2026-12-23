import type { ProductContent } from './types.ts'

// Contenus validés par le propriétaire (CSV des 92 produits, 23/12/2026), recopiés sans modification.
export const papeterieDEntreprise: readonly ProductContent[] = [
  {
    // Cartes de visite
    slug: 'cartes-de-visite',
    seo: {
      title: 'Cartes de visite personnalisées au Maroc – Printcom',
      description:
        'Cartes de visite pour entreprises au Maroc : équipes commerciales : déclinaison par collaborateur ;  salons : remise après entretien. Devis Printcom.',
    },
    intro:
      'Prolongez vos rencontres professionnelles avec une carte qui reflète votre identité et facilite la reprise de contact.',
    description: {
      paragraphs: [
        "Pour une équipe commerciale, la cohérence graphique compte autant que la lisibilité des coordonnées. Distinguez les informations communes de celles propres à chaque collaborateur. Lors d'un renouvellement, une carte existante constitue une base utile pour retrouver le format et le rendu recherchés.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: [
          'Équipes commerciales : déclinaison par collaborateur.',
          'salons : remise après entretien.',
          'renouvellement : harmonisation avec la papeterie.',
        ],
      },
    },
    faq: [
      {
        question: 'Quel papier choisir ?',
        answer:
          'Un papier rigide donne davantage de tenue ; la texture et le grammage influencent aussi le toucher.',
      },
      {
        question: 'Comment gérer plusieurs collaborateurs ?',
        answer: 'Une liste des noms, fonctions et coordonnées permet de distinguer les versions.',
      },
      {
        question: 'Carte recto verso ou recto seul ?',
        answer:
          'Le verso peut accueillir des coordonnées complémentaires ou un message sans surcharger le recto.',
      },
    ],
  },
  {
    // Papier à en-tête
    slug: 'papier-a-en-tete',
    seo: {
      title: 'Papier à en-tête personnalisé au Maroc – Printcom',
      description:
        'Papier à en-tête pour entreprises au Maroc : correspondance administrative ; propositions commerciales ; documents institutionnels. Demandez votre devis Printcom.',
    },
    intro:
      'Donnez une identité cohérente aux courriers, propositions et documents officiels de votre entreprise.',
    description: {
      paragraphs: [
        "Un papier destiné à recevoir une seconde impression au bureau doit être choisi en fonction de l'imprimante utilisée. La zone réservée au texte, les marges et la position du logo comptent autant que le rendu graphique. Une charte existante aide à harmoniser les documents entre services.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: [
          'Correspondance administrative.',
          'propositions commerciales.',
          'documents institutionnels.',
        ],
      },
    },
    faq: [
      {
        question: 'Quel format privilégier ?',
        answer: 'Le A4 convient à la plupart des courriers professionnels.',
      },
      {
        question: 'Peut-on réimprimer dessus au bureau ?',
        answer: 'La compatibilité avec votre imprimante doit être vérifiée.',
      },
      {
        question: 'Comment conserver la cohérence graphique ?',
        answer:
          'Une référence existante et la charte graphique permettent de comparer les couleurs et les marges.',
      },
    ],
  },
  {
    // Enveloppes
    slug: 'enveloppes',
    seo: {
      title: 'Impression de enveloppes au Maroc – Printcom',
      description:
        'Enveloppes pour entreprises au Maroc : courriers administratifs ; facturation ; invitations et correspondance commerciale. Demandez votre devis Printcom.',
    },
    intro:
      'Identifiez vos courriers dès leur réception grâce à une enveloppe adaptée à vos documents et à votre identité.',
    description: {
      paragraphs: [
        "Le format se choisit selon le document à insérer, plié ou non. Une fenêtre peut éviter une double saisie de l'adresse si elle correspond à la position prévue sur le courrier. Pour les envois récurrents, la fermeture et les contraintes postales méritent également attention.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: [
          'Courriers administratifs.',
          'facturation.',
          'invitations et correspondance commerciale.',
        ],
      },
    },
    faq: [
      {
        question: 'DL, C5 ou C4 ?',
        answer: 'Le choix dépend du format du document et du nombre de plis souhaités.',
      },
      {
        question: 'Une fenêtre est-elle utile ?',
        answer: 'Elle permet de laisser apparaître une adresse imprimée sur le document intérieur.',
      },
      {
        question: 'Que transmettre pour un renouvellement ?',
        answer: "Un exemplaire de l'enveloppe et du courrier associé facilite la comparaison.",
      },
    ],
  },
  {
    // Chemises à rabats
    slug: 'chemises-a-rabats',
    seo: {
      title: 'Impression de chemises à rabats au Maroc – Printcom',
      description:
        "Chemises à rabats pour entreprises au Maroc : dossiers d'appel d'offres ; rendez-vous commerciaux ; dossiers d'accueil. Demandez votre devis Printcom.",
    },
    intro:
      'Présentez vos dossiers commerciaux dans une chemise qui rassemble les documents sans les disperser.',
    description: {
      paragraphs: [
        "Contrairement à une brochure reliée, la chemise permet de remplacer ou compléter les feuilles au fil des rendez-vous. La capacité des rabats dépend de l'épaisseur du dossier. Une découpe destinée à recevoir une carte de visite peut être envisagée selon la structure.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ["Dossiers d'appel d'offres.", 'rendez-vous commerciaux.', "dossiers d'accueil."],
      },
    },
    faq: [
      {
        question: 'Quelle taille de chemise pour des feuilles A4 ?',
        answer: 'La chemise doit dépasser légèrement les documents pour les protéger.',
      },
      {
        question: 'Comment prévoir un dossier épais ?',
        answer: "L'épaisseur de la liasse aide à définir la capacité des rabats et du dos.",
      },
      {
        question: 'Peut-on intégrer une carte de visite ?',
        answer: 'Un emplacement dédié peut être étudié lors de la définition de la découpe.',
      },
    ],
  },
  {
    // Blocs-notes
    slug: 'blocs-notes',
    seo: {
      title: 'Impression de blocs-notes au Maroc – Printcom',
      description:
        'Blocs-notes pour entreprises au Maroc : réunions ; ateliers de formation ; prise de notes au comptoir. Demandez votre devis Printcom.',
    },
    intro:
      'Mettez à disposition de vos équipes un support de notes pratique, identifiable et facile à distribuer.',
    description: {
      paragraphs: [
        "Le bloc-notes se distingue du carnet par ses feuilles souvent destinées à être détachées. Le papier doit convenir à l'écriture et la zone imprimée laisser assez de place aux notes. Un fond de bloc rigide peut faciliter l'utilisation hors du bureau.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Réunions.', 'ateliers de formation.', 'prise de notes au comptoir.'],
      },
    },
    faq: [
      {
        question: 'Quel papier pour écrire ?',
        answer: 'Un papier non couché est généralement adapté aux stylos usuels.',
      },
      {
        question: 'Comment choisir le nombre de feuilles ?',
        answer: "Il dépend de la fréquence d'utilisation et du volume à distribuer.",
      },
      {
        question: 'Bloc ou carnet ?',
        answer:
          'Le bloc privilégie les feuilles détachables ; le carnet conserve les notes ensemble.',
      },
    ],
  },
  {
    // Carnets personnalisés
    slug: 'carnets-personnalises',
    seo: {
      title: 'Impression de carnets personnalisés au Maroc – Printcom',
      description:
        'Carnets personnalisés pour entreprises au Maroc : accueil des collaborateurs ; cadeaux professionnels ; notes de projet. Demandez votre devis Printcom.',
    },
    intro:
      'Associez votre marque à un objet de travail que vos collaborateurs et partenaires peuvent conserver.',
    description: {
      paragraphs: [
        "Un carnet accompagne les notes sur plusieurs semaines ou mois. Son ouverture, sa couverture et son papier intérieur déterminent le confort d'utilisation. Une couverture rigide protège davantage le contenu en déplacement, tandis qu'une couverture souple réduit l'encombrement.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Accueil des collaborateurs.', 'cadeaux professionnels.', 'notes de projet.'],
      },
    },
    faq: [
      {
        question: 'Pages lignées ou vierges ?',
        answer:
          'Les lignes facilitent les notes suivies ; les pages vierges conviennent aux croquis.',
      },
      {
        question: 'Quelle reliure pour écrire à plat ?',
        answer:
          "Une reliure à anneaux ou une construction adaptée à l'ouverture peut être étudiée.",
      },
      {
        question: 'Comment choisir la couverture ?',
        answer: "Tenez compte de la fréquence de transport et de la durée d'usage.",
      },
    ],
  },
  {
    // Factures et bons
    slug: 'factures-et-bons',
    seo: {
      title: 'Impression de factures et bons au Maroc – Printcom',
      description:
        'Factures et bons pour entreprises au Maroc : bons de livraison ; bons de commande ; documents administratifs récurrents. Demandez votre devis Printcom.',
    },
    intro:
      'Retrouvez des documents de gestion imprimés adaptés à vos circuits de commande, de livraison et de facturation.',
    description: {
      paragraphs: [
        'La priorité est la lisibilité des références, des quantités et des zones de signature. Un modèle existant permet de conserver les habitudes de saisie et de classement. Les mentions réglementaires et les séquences de numérotation doivent être validées par votre entreprise avant impression.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Bons de livraison.', 'bons de commande.', 'documents administratifs récurrents.'],
      },
    },
    faq: [
      {
        question: 'Faut-il recréer le modèle ?',
        answer: 'Un fichier ou exemplaire existant peut servir de référence.',
      },
      {
        question: 'Comment gérer la numérotation ?',
        answer: 'La séquence attendue et les éventuelles séries doivent être précisées.',
      },
      {
        question: 'Quand utiliser plusieurs exemplaires ?',
        answer: 'Lorsque plusieurs services doivent conserver une trace du même document.',
      },
    ],
  },
  {
    // Formulaires autocopiants
    slug: 'formulaires-autocopiants',
    seo: {
      title: 'Impression de formulaires autocopiants au Maroc – Printcom',
      description:
        'Formulaires autocopiants pour entreprises au Maroc : interventions techniques ; réception de marchandises ; reçus et bons terrain. Demandez votre devis Printcom.',
    },
    intro:
      "Facilitez la circulation d'une même information entre plusieurs intervenants sans recopier chaque formulaire.",
    description: {
      paragraphs: [
        'Le papier autocopiant transfère les inscriptions manuscrites entre les feuillets prévus à cet effet. Le nombre de volets doit correspondre aux destinataires du document. Des couleurs distinctes peuvent aider à identifier la copie client, atelier ou administration.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: [
          'Interventions techniques.',
          'réception de marchandises.',
          'reçus et bons terrain.',
        ],
      },
    },
    faq: [
      {
        question: 'Combien de volets prévoir ?',
        answer: 'Un volet par destinataire constitue un point de départ.',
      },
      {
        question: 'Pourquoi distinguer les couleurs ?',
        answer: "Cela facilite l'identification et le classement des exemplaires.",
      },
      {
        question: 'Peut-on reprendre un formulaire existant ?',
        answer: 'Un jeu complet de feuillets permet de comprendre la structure attendue.',
      },
    ],
  },
  {
    // Calendriers
    slug: 'calendriers',
    seo: {
      title: 'Impression de calendriers au Maroc – Printcom',
      description:
        "Calendriers pour entreprises au Maroc : cadeaux de fin d'année ; bureaux ; ateliers et espaces d'accueil. Demandez votre devis Printcom.",
    },
    intro:
      "Gardez votre identité visible au fil de l'année avec un calendrier adapté à l'espace de travail de vos destinataires.",
    description: {
      paragraphs: [
        "Un calendrier mural privilégie la lecture à distance ; un chevalet de bureau reste à portée de main. La place accordée aux dates, aux visuels et aux coordonnées dépend de l'usage. Le millésime et les jours fériés doivent être contrôlés avant impression.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ["Cadeaux de fin d'année.", 'bureaux.', "ateliers et espaces d'accueil."],
      },
    },
    faq: [
      {
        question: 'Mural ou chevalet ?',
        answer: "Le choix dépend de l'emplacement disponible et de la distance de lecture.",
      },
      {
        question: 'Quand préparer le calendrier ?',
        answer: 'Anticipez la validation du millésime et des visuels avant la distribution prévue.',
      },
      {
        question: 'Quelle place pour le logo ?',
        answer:
          "Une présence lisible et régulière vaut mieux qu'un visuel qui gêne la lecture des dates.",
      },
    ],
  },
  {
    // Agendas
    slug: 'agendas',
    seo: {
      title: 'Impression de agendas au Maroc – Printcom',
      description:
        "Agendas pour entreprises au Maroc : équipes itinérantes ; cadeaux de fin d'année ; planification de projets. Demandez votre devis Printcom.",
    },
    intro:
      "Accompagnez l'organisation quotidienne de vos équipes avec un agenda à l'identité de votre entreprise.",
    description: {
      paragraphs: [
        "La présentation journalière réserve plus de place aux rendez-vous, tandis que la semaine sur une double page donne une vision d'ensemble. La couverture et la reliure doivent tenir compte du transport et des ouvertures répétées. Le calendrier intérieur mérite une validation attentive.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Équipes itinérantes.', "cadeaux de fin d'année.", 'planification de projets.'],
      },
    },
    faq: [
      {
        question: 'Journalier ou hebdomadaire ?',
        answer: "Le premier privilégie le détail, le second la vue d'ensemble.",
      },
      {
        question: 'Quel millésime choisir ?',
        answer: "Il doit correspondre à la période de distribution et d'utilisation.",
      },
      {
        question: 'Que personnaliser ?',
        answer:
          'La couverture et les pages institutionnelles sont des pistes à étudier selon la structure.',
      },
    ],
  },
]
