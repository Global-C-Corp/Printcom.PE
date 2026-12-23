import type { ProductContent } from './types.ts'

// Contenus validés par le propriétaire (CSV des 92 produits, 23/12/2026), recopiés sans modification.
export const supportsMarketing: readonly ProductContent[] = [
  {
    // Flyers
    slug: 'flyers',
    seo: {
      title: 'Impression de flyers au Maroc – Printcom',
      description:
        "Flyers pour entreprises au Maroc : lancement de produit ; distribution lors d'un salon ; communication locale. Demandez votre devis Printcom.",
    },
    intro:
      'Faites connaître une offre, un événement ou un point de vente avec un imprimé conçu pour être compris rapidement.',
    description: {
      paragraphs: [
        "Un flyer efficace hiérarchise un message principal, une information pratique et une action attendue. Le format doit rester maniable lors d'une distribution en main propre. Le verso peut compléter le message sans multiplier les informations sur la face principale.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Lancement de produit.', "distribution lors d'un salon.", 'communication locale.'],
      },
    },
    faq: [
      {
        question: 'A5 ou A6 ?',
        answer: "Le A6 est compact ; le A5 offre davantage d'espace pour expliquer une offre.",
      },
      {
        question: 'Quel papier pour une distribution massive ?',
        answer: 'Comparez la tenue en main, le poids et le budget du tirage.',
      },
      {
        question: 'Que mettre au verso ?',
        answer: "Des informations pratiques, un plan ou des détails utiles à l'action attendue.",
      },
    ],
  },
  {
    // Dépliants
    slug: 'depliants',
    seo: {
      title: 'Impression de dépliants au Maroc – Printcom',
      description:
        'Dépliants pour entreprises au Maroc : présentation de services ; plans de visite ; programmes événementiels. Demandez votre devis Printcom.',
    },
    intro: 'Organisez une offre ou un parcours de visite en plusieurs volets faciles à consulter.',
    description: {
      paragraphs: [
        'Le pliage crée une séquence de lecture sans nécessiter de reliure. Un accordéon permet de parcourir les volets successivement ; un pli roulé impose une attention particulière aux largeurs. Le contenu doit être conçu en tenant compte du document fermé et ouvert.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Présentation de services.', 'plans de visite.', 'programmes événementiels.'],
      },
    },
    faq: [
      {
        question: 'Deux ou trois volets ?',
        answer: "Le nombre dépend des étapes de lecture et de la quantité d'information.",
      },
      {
        question: 'Pourquoi prévoir un rainage ?',
        answer: 'Il peut faciliter un pli net sur un papier épais.',
      },
      {
        question: 'Comment préparer le visuel ?',
        answer: 'Le plan des plis doit être défini avant la mise en page définitive.',
      },
    ],
  },
  {
    // Plaquettes commerciales
    slug: 'plaquettes-commerciales',
    seo: {
      title: 'Impression de plaquettes commerciales au Maroc – Printcom',
      description:
        "Plaquettes commerciales pour entreprises au Maroc : prospection b2b ; rendez-vous d'affaires ; dossiers de présentation. Demandez votre devis Printcom.",
    },
    intro:
      'Structurez votre argumentaire de vente dans un document que vos prospects peuvent consulter après un rendez-vous.',
    description: {
      paragraphs: [
        "La plaquette privilégie la proposition de valeur, les domaines d'intervention et les preuves commerciales disponibles plutôt qu'un inventaire exhaustif. Une présentation courte peut être complétée par des fiches produits distinctes. Le choix de la finition dépend de la fréquence de manipulation et de l'image recherchée.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Prospection B2B.', "rendez-vous d'affaires.", 'dossiers de présentation.'],
      },
    },
    faq: [
      {
        question: 'Plaquette ou catalogue ?',
        answer: "La plaquette explique l'offre ; le catalogue organise les références.",
      },
      {
        question: 'Quels contenus privilégier ?',
        answer:
          'Les bénéfices clients, les services, les références vérifiables et les coordonnées.',
      },
      {
        question: 'Comment actualiser une offre ?',
        answer:
          'Des fiches séparées permettent de renouveler les informations variables sans refaire tout le dossier.',
      },
    ],
  },
  {
    // Brochures
    slug: 'brochures',
    seo: {
      title: 'Impression de brochures au Maroc – Printcom',
      description:
        'Brochures pour entreprises au Maroc : présentation de projets ; programmes ; documentation de services. Demandez votre devis Printcom.',
    },
    intro: 'Développez une présentation détaillée dans un document imprimé agréable à parcourir.',
    description: {
      paragraphs: [
        "La brochure convient lorsqu'un simple dépliant ne suffit plus à organiser le contenu. Les doubles pages, la pagination et l'ouverture influencent la lecture. Une reliure agrafée est souvent envisagée pour un document mince, tandis qu'un volume plus épais appelle une étude de la reliure.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Présentation de projets.', 'programmes.', 'documentation de services.'],
      },
    },
    faq: [
      {
        question: 'Comment choisir la reliure ?',
        answer: "La pagination, l'épaisseur du papier et l'ouverture souhaitée orientent le choix.",
      },
      {
        question: 'Couverture différente des pages ?',
        answer:
          'Une couverture plus rigide peut être utile si le document est manipulé régulièrement.',
      },
      {
        question: 'Quel fichier préparer ?',
        answer: "Un PDF avec pages dans l'ordre et caractéristiques de mise en page à vérifier.",
      },
    ],
  },
  {
    // Catalogues
    slug: 'catalogues',
    seo: {
      title: 'Impression de catalogues professionnels – Printcom',
      description:
        'Catalogues pour entreprises au Maroc : vente professionnelle ; salons ; consultation en showroom. Demandez votre devis Printcom.',
    },
    intro:
      'Donnez à vos équipes et clients un outil de consultation structuré pour retrouver vos gammes et références.',
    description: {
      paragraphs: [
        "Un catalogue imprimé doit permettre de repérer rapidement les familles, les codes et les caractéristiques. Les tableaux et index doivent rester lisibles. Si l'assortiment évolue souvent, la fréquence des mises à jour et la durée d'utilisation influencent le tirage et la construction du document.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Vente professionnelle.', 'salons.', 'consultation en showroom.'],
      },
    },
    faq: [
      {
        question: 'Comment organiser les références ?',
        answer: 'Des familles, codes stables et index facilitent la recherche.',
      },
      {
        question: 'Quelle reliure pour un catalogue épais ?',
        answer: "Le volume et l'ouverture souhaitée déterminent les options à étudier.",
      },
      {
        question: 'Comment limiter les réimpressions obsolètes ?',
        answer: 'Adaptez le tirage à la fréquence de renouvellement de la gamme.',
      },
    ],
  },
  {
    // Fiches produits
    slug: 'fiches-produits',
    seo: {
      title: 'Impression de fiches produits au Maroc – Printcom',
      description:
        'Fiches produits pour entreprises au Maroc : dossiers techniques ; rendez-vous commerciaux ; documentation en showroom. Demandez votre devis Printcom.',
    },
    intro:
      'Présentez chaque référence sur un document autonome, facile à transmettre et à mettre à jour.',
    description: {
      paragraphs: [
        'La fiche produit privilégie les caractéristiques utiles à la décision : dimensions, usages, références et visuels. Une structure commune facilite la comparaison entre articles. Contrairement à un catalogue relié, une fiche peut être remplacée sans réimprimer toute la gamme.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Dossiers techniques.', 'rendez-vous commerciaux.', 'documentation en showroom.'],
      },
    },
    faq: [
      {
        question: 'Une fiche par référence ?',
        answer: "C'est utile lorsque les caractéristiques varient sensiblement entre articles.",
      },
      {
        question: 'Comment présenter un tableau technique ?',
        answer: 'Privilégiez des unités homogènes et une taille de texte lisible.',
      },
      {
        question: 'Quel format pour un dossier commercial ?',
        answer:
          'Le A4 facilite le classement ; un format compact peut convenir à une présentation courte.',
      },
    ],
  },
  {
    // Prospectus
    slug: 'prospectus',
    seo: {
      title: 'Impression de prospectus au Maroc – Printcom',
      description:
        'Prospectus pour entreprises au Maroc : campagnes de quartier ; promotions de magasins ; annonces distribuées en boîte aux lettres. Demandez votre devis Printcom.',
    },
    intro:
      'Préparez une communication imprimée destinée à une diffusion locale ou à une campagne de distribution étendue.',
    description: {
      paragraphs: [
        "Le terme prospectus recouvre souvent les mêmes formats que le flyer. Ici, l'accent porte sur la diffusion d'offres, de promotions ou d'informations auprès d'un public large. Le nombre d'offres, la lisibilité des conditions et le poids du tirage orientent le choix du support.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: [
          'Campagnes de quartier.',
          'promotions de magasins.',
          'annonces distribuées en boîte aux lettres.',
        ],
      },
    },
    faq: [
      {
        question: 'Prospectus ou flyer ?',
        answer:
          'Les termes se recoupent ; le contexte de distribution et le contenu permettent de préciser le besoin.',
      },
      {
        question: 'Comment présenter plusieurs promotions ?',
        answer: 'Une hiérarchie claire des offres et des conditions facilite la lecture.',
      },
      {
        question: 'Quel tirage prévoir ?',
        answer: 'Estimez la zone couverte et le mode de distribution avant de fixer les quantités.',
      },
    ],
  },
  {
    // Coupons
    slug: 'coupons',
    seo: {
      title: 'Impression de coupons au Maroc – Printcom',
      description:
        'Coupons pour entreprises au Maroc : opérations promotionnelles ; bons de réduction ; invitations avec contrôle. Demandez votre devis Printcom.',
    },
    intro:
      'Matérialisez une offre ou un droit à un avantage avec un coupon facile à identifier et à utiliser.',
    description: {
      paragraphs: [
        "Un coupon doit préciser les conditions d'utilisation, la période de validité et le mécanisme de présentation ou de détachement. Si chaque coupon possède un identifiant distinct, la gestion des codes doit être prévue avant impression. La perforation peut être pertinente pour un coupon intégré à un autre document.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Opérations promotionnelles.', 'bons de réduction.', 'invitations avec contrôle.'],
      },
    },
    faq: [
      {
        question: 'Comment détacher un coupon ?',
        answer: 'Une perforation adaptée au papier peut faciliter la séparation.',
      },
      {
        question: 'Faut-il un code unique ?',
        answer: "Cela dépend du dispositif de suivi et de validation de l'offre.",
      },
      {
        question: 'Quelles mentions prévoir ?',
        answer:
          "Les conditions, dates et modalités de présentation doivent être validées par l'organisateur.",
      },
    ],
  },
  {
    // Cartes promotionnelles
    slug: 'cartes-promotionnelles',
    seo: {
      title: 'Impression de cartes promotionnelles au Maroc – Printcom',
      description:
        'Cartes promotionnelles pour entreprises au Maroc : invitations vip ; offres de fidélisation ; opérations en point de vente. Demandez votre devis Printcom.',
    },
    intro:
      'Donnez à vos offres un support compact que vos clients peuvent conserver ou transmettre.',
    description: {
      paragraphs: [
        "La carte promotionnelle se prête aux messages courts, invitations et avantages à présenter en magasin. Sa tenue en main et son format la distinguent d'un imprimé destiné à une diffusion massive. Le verso peut expliquer les modalités ou accueillir un code de consultation.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Invitations VIP.', 'offres de fidélisation.', 'opérations en point de vente.'],
      },
    },
    faq: [
      {
        question: 'Carte ou coupon ?',
        answer:
          'La carte privilégie la présentation et la conservation ; le coupon matérialise surtout un avantage à utiliser.',
      },
      {
        question: 'Quel format choisir ?',
        answer:
          "Un format proche d'une carte de visite facilite le rangement ; un format plus grand donne de la place au message.",
      },
      {
        question: 'Comment intégrer un QR code ?',
        answer: 'Prévoyez un contraste suffisant et testez la lecture sur le format final.',
      },
    ],
  },
  {
    // Mailings imprimés
    slug: 'mailings-imprimes',
    seo: {
      title: 'Impression de mailings imprimés au Maroc – Printcom',
      description:
        'Mailings imprimés pour entreprises au Maroc : relances commerciales ; invitations ; campagnes de fidélisation. Demandez votre devis Printcom.',
    },
    intro: 'Préparez une campagne de courrier physique cohérente, de la lettre à son enveloppe.',
    description: {
      paragraphs: [
        "Le mailing rassemble des éléments destinés à un même destinataire. Le pliage, la fenêtre et l'ordre d'insertion doivent être compatibles. Pour des courriers individualisés, la qualité des données et la confidentialité des fichiers sont des points à traiter avant toute production.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Relances commerciales.', 'invitations.', 'campagnes de fidélisation.'],
      },
    },
    faq: [
      {
        question: 'Quels éléments prévoir ?',
        answer: "Une lettre, une enveloppe et éventuellement un encart ou coupon selon l'objectif.",
      },
      {
        question: 'Comment gérer les versions ?',
        answer: "Identifiez les variantes et les règles d'association entre documents.",
      },
      {
        question: "L'affranchissement est-il inclus ?",
        answer:
          "Les prestations de routage et d'expédition doivent être définies séparément dans la demande.",
      },
    ],
  },
]
