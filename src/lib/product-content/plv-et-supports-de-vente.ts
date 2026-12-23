import type { ProductContent } from './types.ts'

// Contenus validés par le propriétaire (CSV des 92 produits, 23/12/2026), recopiés sans modification.
export const plvEtSupportsDeVente: readonly ProductContent[] = [
  {
    // Présentoirs de comptoir
    slug: 'presentoirs-de-comptoir',
    seo: {
      title: 'Présentoirs de comptoir au Maroc – Printcom',
      description:
        "Présentoirs de comptoir pour entreprises au Maroc : caisses ; pharmacies ; comptoirs d'accueil. Demandez votre devis Printcom.",
    },
    intro: "Mettez une offre ou une petite gamme à portée de regard au moment de l'achat.",
    description: {
      paragraphs: [
        "La surface disponible, le poids des articles et la fréquence de réassort déterminent la structure. Le message doit rester visible même lorsque le présentoir est rempli. Une construction compacte facilite son intégration près d'une caisse.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Caisses.', 'pharmacies.', "comptoirs d'accueil."],
      },
    },
    faq: [
      {
        question: 'Comment dimensionner le présentoir ?',
        answer: 'Mesurez le comptoir et les produits à accueillir.',
      },
      {
        question: 'Comment prévoir le réassort ?',
        answer: "L'accès aux articles doit rester simple lorsque le présentoir est en place.",
      },
      {
        question: 'Quelle charge supporte-t-il ?',
        answer: 'La charge doit être validée sur la structure retenue.',
      },
    ],
  },
  {
    // Présentoirs de sol
    slug: 'presentoirs-de-sol',
    seo: {
      title: 'Présentoirs de sol au Maroc – Printcom',
      description:
        'Présentoirs de sol pour entreprises au Maroc : lancements en magasin ; opérations promotionnelles ; corners de marque. Demandez votre devis Printcom.',
    },
    intro: 'Créez un espace de présentation autonome pour une gamme ou une opération commerciale.',
    description: {
      paragraphs: [
        "Un présentoir de sol doit tenir compte de la stabilité, de la charge par niveau et de la circulation autour de lui. La visibilité des produits dépend de la hauteur des étagères et du message. Le montage et le transport font partie de l'étude.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Lancements en magasin.', 'opérations promotionnelles.', 'corners de marque.'],
      },
    },
    faq: [
      {
        question: 'Comment définir la charge ?',
        answer: "Indiquez poids et nombre d'articles par niveau.",
      },
      {
        question: 'Peut-il être déplacé ?',
        answer: "La mobilité dépend de la construction et des conditions d'usage.",
      },
      {
        question: 'Comment prévoir le montage ?',
        answer: 'Le lieu, les outils et le volume de transport doivent être examinés.',
      },
    ],
  },
  {
    // Stop-rayons
    slug: 'stop-rayons',
    seo: {
      title: 'Stop-rayons au Maroc – Printcom',
      description:
        'Stop-rayons pour entreprises au Maroc : promotions ; nouveautés ; repérage de gamme. Demandez votre devis Printcom.',
    },
    intro: "Attirez l'attention sur une référence précise sans occuper tout l'espace du linéaire.",
    description: {
      paragraphs: [
        "Le stop-rayon se projette généralement hors du plan de l'étagère pour capter le regard. Sa fixation doit être compatible avec le mobilier et ne pas gêner les clients. Un message court est préférable compte tenu de la surface et du temps de lecture.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Promotions.', 'nouveautés.', 'repérage de gamme.'],
      },
    },
    faq: [
      {
        question: 'Comment le fixer ?',
        answer: 'Identifiez le profil du rayon et les règles du magasin.',
      },
      {
        question: 'Quelle taille choisir ?',
        answer: 'Elle doit rester visible sans gêner le passage.',
      },
      {
        question: 'Que mettre sur le visuel ?',
        answer: 'Une information principale et un repère de produit clairement lisibles.',
      },
    ],
  },
  {
    // Frontons
    slug: 'frontons',
    seo: {
      title: 'Frontons au Maroc – Printcom',
      description:
        'Frontons pour entreprises au Maroc : têtes de gondole ; présentoirs ; zones promotionnelles. Demandez votre devis Printcom.',
    },
    intro: "Identifiez une gamme ou une opération depuis la partie haute d'un mobilier de vente.",
    description: {
      paragraphs: [
        'Le fronton donne un repère visuel à distance et complète les informations proches des produits. Sa largeur, son poids et sa fixation dépendent du mobilier existant. La lecture doit rester possible au-dessus des articles exposés.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Têtes de gondole.', 'présentoirs.', 'zones promotionnelles.'],
      },
    },
    faq: [
      {
        question: 'Comment mesurer un fronton ?',
        answer: 'Relevez la largeur et les points de fixation du mobilier.',
      },
      {
        question: 'Quelle hauteur prévoir ?',
        answer: 'Tenez compte de la visibilité et des limites imposées par le magasin.',
      },
      {
        question: 'Peut-il être remplacé ?',
        answer: 'Une fixation démontable peut être étudiée pour les campagnes successives.',
      },
    ],
  },
  {
    // Totems
    slug: 'totems',
    seo: {
      title: 'Totems au Maroc – Printcom',
      description:
        'Totems pour entreprises au Maroc : accueil ; salons ; orientation commerciale. Demandez votre devis Printcom.',
    },
    intro: 'Créez un repère vertical autonome pour identifier une zone, une marque ou un message.',
    description: {
      paragraphs: [
        "Le totem doit être lisible à la distance prévue et stable dans son environnement. Une utilisation extérieure impose une étude différente de celle d'un hall intérieur. Le transport, la base et l'accès aux faces imprimées influencent la construction.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Accueil.', 'salons.', 'orientation commerciale.'],
      },
    },
    faq: [
      {
        question: 'Intérieur ou extérieur ?',
        answer: "L'exposition et les contraintes de stabilité déterminent la structure.",
      },
      { question: 'Une ou deux faces ?', answer: "Le choix dépend des directions d'approche." },
      {
        question: 'Comment prévoir la base ?',
        answer: "Le sol, la hauteur et les conditions d'usage doivent être étudiés.",
      },
    ],
  },
  {
    // Chevalets
    slug: 'chevalets',
    seo: {
      title: 'Chevalets au Maroc – Printcom',
      description:
        'Chevalets pour entreprises au Maroc : menus ; accueil ; annonces devant un commerce. Demandez votre devis Printcom.',
    },
    intro:
      'Présentez une information à proximité immédiate de vos clients sur un support autonome.',
    description: {
      paragraphs: [
        "Un chevalet de table et un chevalet de trottoir répondent à des distances et conditions différentes. La surface imprimée, la stabilité et le remplacement éventuel du message doivent être étudiés. L'implantation ne doit pas gêner la circulation.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Menus.', 'accueil.', 'annonces devant un commerce.'],
      },
    },
    faq: [
      {
        question: 'Table ou sol ?',
        answer: "Choisissez selon la distance de lecture et l'espace disponible.",
      },
      {
        question: 'Peut-on changer le message ?',
        answer: 'Une structure avec insert remplaçable peut être étudiée.',
      },
      {
        question: 'Quelles contraintes en extérieur ?',
        answer: "Vent, humidité et règles d'implantation doivent être pris en compte.",
      },
    ],
  },
  {
    // Kakémonos
    slug: 'kakemonos',
    seo: {
      title: 'Kakémonos au Maroc – Printcom',
      description:
        'Kakémonos pour entreprises au Maroc : stands ; halls ; animations commerciales. Demandez votre devis Printcom.',
    },
    intro: "Déployez un message vertical dans un espace d'accueil, de vente ou d'exposition.",
    description: {
      paragraphs: [
        "Le kakémono désigne généralement un visuel suspendu ou maintenu verticalement, sans nécessairement intégrer un enrouleur. Le mode de fixation et la planéité du support influencent le rendu. La hauteur de lecture doit être adaptée à l'emplacement.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Stands.', 'halls.', 'animations commerciales.'],
      },
    },
    faq: [
      {
        question: 'Kakémono ou roll-up ?',
        answer: "Le roll-up intègre un mécanisme d'enroulement ; le kakémono peut être suspendu.",
      },
      {
        question: 'Comment le suspendre ?',
        answer: "Les points d'accroche et le poids doivent être étudiés.",
      },
      {
        question: 'Quel support pour éviter les plis ?',
        answer: 'La tension et le matériau doivent correspondre au système de maintien.',
      },
    ],
  },
  {
    // Roll-ups
    slug: 'roll-ups',
    seo: {
      title: 'Roll-ups au Maroc – Printcom',
      description:
        'Roll-ups pour entreprises au Maroc : salons ; réunions ; présentations itinérantes. Demandez votre devis Printcom.',
    },
    intro:
      'Emportez un visuel de présentation vertical conçu pour être déployé lors de vos déplacements professionnels.',
    description: {
      paragraphs: [
        "Le roll-up associe un visuel à une base avec mécanisme d'enroulement. La largeur utile, la hauteur et la compatibilité du média avec la cassette sont déterminantes. Le message principal doit rester visible au-dessus des obstacles présents sur un stand.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Salons.', 'réunions.', 'présentations itinérantes.'],
      },
    },
    faq: [
      {
        question: 'Comment choisir la largeur ?',
        answer: "Tenez compte de l'espace disponible et de la distance de lecture.",
      },
      {
        question: 'Peut-on remplacer le visuel ?',
        answer: 'Cela dépend du mécanisme et de la compatibilité du média.',
      },
      {
        question: 'Comment transporter le support ?',
        answer: 'La structure et son conditionnement doivent être pris en compte dans la demande.',
      },
    ],
  },
  {
    // Displays
    slug: 'displays',
    seo: {
      title: 'Displays au Maroc – Printcom',
      description:
        'Displays pour entreprises au Maroc : comptoirs ; showrooms ; animations de marque. Demandez votre devis Printcom.',
    },
    intro:
      "Présentez une offre sur un dispositif visuel dont la forme s'adapte à votre point de contact commercial.",
    description: {
      paragraphs: [
        "Le terme display recouvre différents supports de présentation. Le projet doit préciser s'il s'agit d'un dispositif graphique, d'un porte-document ou d'un support de produits. La visibilité, l'encombrement et la manipulation orientent ensuite la construction.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Comptoirs.', 'showrooms.', 'animations de marque.'],
      },
    },
    faq: [
      {
        question: 'Quel type de display choisir ?',
        answer: "Définissez d'abord ce qu'il doit montrer ou contenir.",
      },
      {
        question: 'Peut-il accueillir des produits ?',
        answer: 'La charge et la géométrie doivent être étudiées.',
      },
      {
        question: 'Comment renouveler le message ?',
        answer: 'Un insert ou un élément remplaçable peut être envisagé.',
      },
    ],
  },
  {
    // Habillage de linéaires
    slug: 'habillage-de-lineaires',
    seo: {
      title: 'Habillage de linéaires au Maroc – Printcom',
      description:
        'Habillage de linéaires pour entreprises au Maroc : rayons spécialisés ; lancements ; campagnes en grande distribution. Demandez votre devis Printcom.',
    },
    intro: 'Unifiez la présentation de votre gamme sur les étagères et les zones de vente.',
    description: {
      paragraphs: [
        "L'habillage de linéaire combine des repères graphiques adaptés aux dimensions du mobilier. Les bandeaux, frontons et stop-rayons doivent rester cohérents sans masquer les prix ni les produits. Les règles d'implantation du distributeur sont à intégrer dès le départ.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Rayons spécialisés.', 'lancements.', 'campagnes en grande distribution.'],
      },
    },
    faq: [
      {
        question: 'Comment relever les dimensions ?',
        answer: 'Mesurez chaque zone et identifiez les profils de fixation.',
      },
      {
        question: 'Comment gérer plusieurs magasins ?',
        answer: 'Recensez les variantes de mobilier et les quantités par site.',
      },
      {
        question: 'Peut-on renouveler une partie ?',
        answer: 'Une conception modulaire peut faciliter le remplacement des messages.',
      },
    ],
  },
]
