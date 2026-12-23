import type { ProductContent } from './types.ts'

// Contenus validés par le propriétaire (CSV des 92 produits, 23/12/2026), recopiés sans modification.
export const packaging: readonly ProductContent[] = [
  {
    // Boîtes pliantes
    slug: 'boites-pliantes',
    seo: {
      title: 'Boîtes pliantes au Maroc – Printcom',
      description:
        'Boîtes pliantes pour entreprises au Maroc : conditionnement de produits ; vente au détail ; lancement de gamme. Demandez votre devis Printcom.',
    },
    intro:
      'Présentez et protégez vos produits dans un emballage carton conçu autour de leur forme et de leur mise en rayon.',
    description: {
      paragraphs: [
        'La boîte pliante est généralement livrée à plat avant montage. Les dimensions intérieures, le poids du produit et le système de fermeture déterminent la structure. Le tracé de découpe doit être validé avant la création du graphisme final.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Conditionnement de produits.', 'vente au détail.', 'lancement de gamme.'],
      },
    },
    faq: [
      {
        question: 'Comment définir les dimensions ?',
        answer: 'Mesurez le produit et les éventuels accessoires à loger.',
      },
      {
        question: 'Pourquoi un prototype ?',
        answer: "Il permet d'évaluer montage, ajustement et fermeture.",
      },
      {
        question: 'Peut-on livrer à plat ?',
        answer: "C'est un principe courant des boîtes pliantes, à confirmer selon la structure.",
      },
    ],
  },
  {
    // Étuis produits
    slug: 'etuis-produits',
    seo: {
      title: 'Étuis produits au Maroc – Printcom',
      description:
        'Étuis produits pour entreprises au Maroc : produits en flacon ; accessoires ; articles de vente au détail. Demandez votre devis Printcom.',
    },
    intro:
      'Habillez un produit avec un étui qui facilite son identification et sa présentation commerciale.',
    description: {
      paragraphs: [
        "L'étui épouse généralement un produit ou son contenant primaire. Les zones de fermeture, le sens d'insertion et les mentions visibles doivent être prévus sur le tracé. Une structure compacte limite l'espace inutilisé sans gêner le conditionnement.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Produits en flacon.', 'accessoires.', 'articles de vente au détail.'],
      },
    },
    faq: [
      {
        question: 'Étui ou boîte ?',
        answer: "Les termes se recoupent ; l'étui désigne souvent un emballage ajusté au produit.",
      },
      {
        question: "Comment prévoir l'insertion ?",
        answer: 'Le sens de montage et les dimensions du contenant doivent être étudiés.',
      },
      {
        question: 'Où placer le code-barres ?',
        answer: 'Sur une zone accessible et suffisamment plane, avec lecture vérifiée.',
      },
    ],
  },
  {
    // Boîtes alimentaires
    slug: 'boites-alimentaires',
    seo: {
      title: 'Boîtes alimentaires au Maroc – Printcom',
      description:
        'Boîtes alimentaires pour entreprises au Maroc : pâtisserie ; restauration à emporter ; conditionnement alimentaire. Demandez votre devis Printcom.',
    },
    intro:
      'Préparez un emballage adapté à la présentation et aux conditions de manipulation de vos produits alimentaires.',
    description: {
      paragraphs: [
        "Le contact direct ou indirect avec les aliments, la présence de graisse, l'humidité et la température influencent le choix des matériaux. Les exigences d'aptitude au contact alimentaire doivent être documentées pour l'usage réel. La fermeture doit correspondre au transport prévu.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Pâtisserie.', 'restauration à emporter.', 'conditionnement alimentaire.'],
      },
    },
    faq: [
      {
        question: 'Le carton convient-il au contact direct ?',
        answer: "Seule la documentation du matériau pour l'usage prévu permet de le confirmer.",
      },
      {
        question: 'Comment choisir pour un produit gras ?',
        answer: "Précisez le contact, la température et la durée d'utilisation.",
      },
      {
        question: 'Faut-il une ventilation ?',
        answer: 'Cela dépend du produit et des conditions de transport.',
      },
    ],
  },
  {
    // Boîtes cosmétiques
    slug: 'boites-cosmetiques',
    seo: {
      title: 'Boîtes cosmétiques au Maroc – Printcom',
      description:
        'Boîtes cosmétiques pour entreprises au Maroc : soins ; parfumerie ; coffrets de gamme. Demandez votre devis Printcom.',
    },
    intro:
      "Valorisez vos soins et parfums dans un emballage secondaire cohérent avec l'identité de votre gamme.",
    description: {
      paragraphs: [
        "L'étui cosmétique doit accueillir le contenant tout en laissant les mentions et références lisibles. Les différences de teinte entre variantes peuvent faciliter leur identification. Les finitions décoratives doivent être évaluées sur le carton et le graphisme retenus.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Soins.', 'parfumerie.', 'coffrets de gamme.'],
      },
    },
    faq: [
      {
        question: 'Comment distinguer les variantes ?',
        answer: 'Des codes graphiques et références explicites facilitent le repérage.',
      },
      {
        question: 'Quelle finition pour un effet premium ?',
        answer: 'Comparez texture, contraste et relief sur un échantillon.',
      },
      {
        question: 'Qui valide les mentions ?',
        answer: 'Le responsable du produit doit approuver les informations réglementaires.',
      },
    ],
  },
  {
    // Boîtes pharmaceutiques
    slug: 'boites-pharmaceutiques',
    seo: {
      title: 'Boîtes pharmaceutiques au Maroc – Printcom',
      description:
        'Boîtes pharmaceutiques pour entreprises au Maroc : conditionnement secondaire ;  déclinaisons de références. Devis Printcom.',
    },
    intro:
      "Structurez l'emballage secondaire de vos références pharmaceutiques autour de la lisibilité et des exigences de votre dossier produit.",
    description: {
      paragraphs: [
        'Les dimensions, mentions, codes et zones réservées doivent être définis avec le responsable qualité. Les variantes de dosage ou de présentation nécessitent une identification sans ambiguïté. Toute exigence de traçabilité ou de braille doit être examinée avant fabrication.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: [
          'Conditionnement secondaire.',
          'déclinaisons de références.',
          'dossiers de renouvellement.',
        ],
      },
    },
    faq: [
      {
        question: 'Le braille est-il possible ?',
        answer:
          'La faisabilité et les exigences applicables doivent être confirmées sur le dossier.',
      },
      {
        question: 'Comment distinguer les dosages ?',
        answer: 'Le graphisme et les mentions doivent être approuvés par le responsable qualité.',
      },
      {
        question: 'Une conformité est-elle garantie par le carton ?',
        answer: "Non, elle dépend de l'ensemble des spécifications et validations applicables.",
      },
    ],
  },
  {
    // Fourreaux
    slug: 'fourreaux',
    seo: {
      title: 'Fourreaux au Maroc – Printcom',
      description:
        'Fourreaux pour entreprises au Maroc : éditions saisonnières ; lots promotionnels ; habillage de coffrets. Demandez votre devis Printcom.',
    },
    intro:
      'Personnalisez un emballage existant avec une bande ou une enveloppe carton qui conserve sa structure principale.',
    description: {
      paragraphs: [
        "Le fourreau glisse autour d'une boîte ou d'un contenant. Son ajustement dépend du périmètre, des tolérances et du sens de retrait. Il peut servir à différencier une édition sans modifier l'emballage principal.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Éditions saisonnières.', 'lots promotionnels.', 'habillage de coffrets.'],
      },
    },
    faq: [
      {
        question: 'Comment mesurer un fourreau ?',
        answer: 'Relevez les dimensions extérieures et les tolérances du contenant.',
      },
      {
        question: 'Peut-il remplacer une boîte ?',
        answer: 'Il habille généralement une structure existante plutôt que de la protéger seul.',
      },
      {
        question: 'Comment éviter un ajustement trop serré ?',
        answer: "Un essai sur le contenant réel permet d'évaluer le jeu nécessaire.",
      },
    ],
  },
  {
    // Pochettes
    slug: 'pochettes',
    seo: {
      title: 'Pochettes au Maroc – Printcom',
      description:
        'Pochettes pour entreprises au Maroc : remise de documents ; accessoires ; conditionnement léger. Demandez votre devis Printcom.',
    },
    intro:
      'Rassemblez ou présentez des articles dans un emballage souple ou semi-rigide adapté à leur manipulation.',
    description: {
      paragraphs: [
        "Une pochette peut servir à remettre un document, un accessoire ou un produit léger. Le choix du matériau et de la fermeture dépend de la protection attendue et du mode d'ouverture. Les usages alimentaires ou barrières nécessitent des spécifications distinctes.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Remise de documents.', 'accessoires.', 'conditionnement léger.'],
      },
    },
    faq: [
      {
        question: 'Quelle fermeture choisir ?',
        answer: 'Elle dépend du besoin de réouverture et de maintien du contenu.',
      },
      {
        question: 'Comment dimensionner la pochette ?',
        answer: "Tenez compte de l'épaisseur et de l'ouverture utile.",
      },
      {
        question: 'Est-elle adaptée aux aliments ?',
        answer: "L'aptitude doit être documentée pour le contact prévu.",
      },
    ],
  },
  {
    // Sacs en papier
    slug: 'sacs-en-papier',
    seo: {
      title: 'Sacs en papier au Maroc – Printcom',
      description:
        'Sacs en papier pour entreprises au Maroc : boutiques ; salons ; remise de commandes. Demandez votre devis Printcom.',
    },
    intro:
      "Prolongez l'expérience de votre point de vente avec un sac identifiable et adapté aux articles transportés.",
    description: {
      paragraphs: [
        'Le fond, les soufflets et les poignées déterminent la capacité utile et la tenue du sac. Le poids du contenu doit être pris en compte, pas seulement ses dimensions. Le graphisme doit rester lisible lorsque le sac est rempli.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Boutiques.', 'salons.', 'remise de commandes.'],
      },
    },
    faq: [
      {
        question: 'Comment choisir la taille ?',
        answer: "Mesurez les articles et prévoyez l'espace nécessaire à leur insertion.",
      },
      {
        question: 'Quelle poignée ?',
        answer: 'Le poids et le confort de transport orientent le choix.',
      },
      {
        question: 'Le sac supporte-t-il une charge précise ?',
        answer: 'La résistance doit être confirmée sur la construction retenue.',
      },
    ],
  },
  {
    // Papier d’emballage
    slug: 'papier-d-emballage',
    seo: {
      title: 'Papier d’emballage au Maroc – Printcom',
      description:
        'Papier d’emballage pour entreprises au Maroc : emballage boutique ; protection légère ; présentation de cadeaux. Demandez votre devis Printcom.',
    },
    intro:
      "Habillez vos produits et colis avec un papier qui participe à l'expérience de remise ou de déballage.",
    description: {
      paragraphs: [
        "Le papier doit être choisi selon la souplesse, l'opacité et la protection recherchées. Un motif répétitif facilite l'habillage de formats différents. Pour un contact alimentaire, les documents d'aptitude du matériau et des encres doivent être examinés.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Emballage boutique.', 'protection légère.', 'présentation de cadeaux.'],
      },
    },
    faq: [
      {
        question: 'Papier kraft ou soie ?',
        answer: 'Le kraft apporte davantage de tenue ; la soie privilégie la légèreté.',
      },
      {
        question: 'Comment préparer un motif répétitif ?',
        answer: 'Prévoyez un raccord cohérent dans les deux directions.',
      },
      {
        question: 'Peut-il toucher des aliments ?',
        answer: 'Cela exige une validation documentaire adaptée au contact.',
      },
    ],
  },
  {
    // Packaging sur mesure
    slug: 'packaging-sur-mesure',
    seo: {
      title: 'Packaging sur mesure au Maroc – Printcom',
      description:
        'Packaging sur mesure pour entreprises au Maroc : lancement de produit ; coffrets complexes ; adaptation de conditionnement. Demandez votre devis Printcom.',
    },
    intro:
      "Transformez les contraintes de votre produit en un projet d'emballage à étudier dans son ensemble.",
    description: {
      paragraphs: [
        'Un emballage spécifique commence par les dimensions, le poids, le parcours logistique et la présentation attendue. La structure, les calages et le graphisme doivent être étudiés ensemble. Un échantillon physique est particulièrement utile lorsque la géométrie sort des formats habituels.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Lancement de produit.', 'coffrets complexes.', 'adaptation de conditionnement.'],
      },
    },
    faq: [
      {
        question: 'Par quoi commencer ?',
        answer: "Un produit, ses dimensions ou un emballage existant suffisent à ouvrir l'étude.",
      },
      {
        question: 'Pourquoi tester un prototype ?',
        answer: 'Pour examiner ajustement, montage et manipulation avant le tirage.',
      },
      {
        question: 'Comment est établi le devis ?',
        answer:
          "La structure, les matériaux, le tirage et les exigences du projet entrent dans l'étude.",
      },
    ],
  },
]
