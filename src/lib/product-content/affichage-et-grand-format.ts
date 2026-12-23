import type { ProductContent } from './types.ts'

// Contenus validés par le propriétaire (CSV des 92 produits, 23/12/2026), recopiés sans modification.
export const affichageEtGrandFormat: readonly ProductContent[] = [
  {
    // Affiches
    slug: 'affiches',
    seo: {
      title: 'Affiches au Maroc – Printcom',
      description:
        'Affiches pour entreprises au Maroc : promotions ; annonces événementielles ; communication interne. Demandez votre devis Printcom.',
    },
    intro:
      "Communiquez une information visible à distance dans vos espaces de vente, d'accueil ou de campagne.",
    description: {
      paragraphs: [
        "Une affiche privilégie un message principal lisible en quelques secondes. Le format et le support dépendent de l'emplacement, du système d'affichage et de l'exposition. Les informations secondaires doivent rester accessibles sans concurrencer le titre.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Promotions.', 'annonces événementielles.', 'communication interne.'],
      },
    },
    faq: [
      {
        question: 'Quel format choisir ?',
        answer: "La distance de lecture et l'emplacement disponible orientent le format.",
      },
      {
        question: 'Quel papier en extérieur ?',
        answer: 'La durée et le mode de pose doivent être étudiés.',
      },
      {
        question: 'Comment hiérarchiser le message ?',
        answer: 'Privilégiez un titre, un visuel et une action clairement identifiables.',
      },
    ],
  },
  {
    // Posters
    slug: 'posters',
    seo: {
      title: 'Posters au Maroc – Printcom',
      description:
        'Posters pour entreprises au Maroc : décoration professionnelle ; posters scientifiques ; présentation de projets. Demandez votre devis Printcom.',
    },
    intro:
      'Valorisez une image, un schéma ou un contenu visuel destiné à une consultation prolongée.',
    description: {
      paragraphs: [
        "Le poster privilégie souvent la qualité de reproduction et le détail plutôt qu'un message promotionnel immédiat. La résolution du fichier doit être évaluée à la taille finale. L'éclairage et le mode d'encadrement influencent le choix du rendu de surface.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: [
          'Décoration professionnelle.',
          'posters scientifiques.',
          'présentation de projets.',
        ],
      },
    },
    faq: [
      {
        question: 'Poster ou affiche ?',
        answer:
          'Les termes se recoupent ; le poster privilégie ici le contenu visuel ou documentaire.',
      },
      {
        question: 'Mat ou brillant ?',
        answer:
          'Le mat limite généralement les reflets ; le brillant accentue certains contrastes.',
      },
      {
        question: 'Quelle résolution ?',
        answer: 'Elle dépend de la taille finale et de la distance de consultation.',
      },
    ],
  },
  {
    // Bâches
    slug: 'baches',
    seo: {
      title: 'Bâches au Maroc – Printcom',
      description:
        'Bâches pour entreprises au Maroc : façades ; événements ; clôtures de chantier. Demandez votre devis Printcom.',
    },
    intro:
      "Disposez d'un support souple grand format adapté à une communication sur structure ou façade.",
    description: {
      paragraphs: [
        "La bâche doit être définie selon son exposition, sa tension et son système d'accroche. Le vent et les dimensions influencent le choix entre support plein et ajouré. Les renforts et points de fixation doivent être étudiés avec la structure porteuse.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Façades.', 'événements.', 'clôtures de chantier.'],
      },
    },
    faq: [
      {
        question: 'Pleine ou microperforée ?',
        answer: 'Le choix dépend du rendu et des contraintes de vent.',
      },
      {
        question: 'Comment prévoir les œillets ?',
        answer: 'Leur répartition dépend des dimensions et de la fixation.',
      },
      {
        question: 'Peut-on utiliser une bâche en extérieur ?',
        answer: "La matière, la structure et les conditions d'exposition doivent être validées.",
      },
    ],
  },
  {
    // Banderoles
    slug: 'banderoles',
    seo: {
      title: 'Banderoles au Maroc – Printcom',
      description:
        'Banderoles pour entreprises au Maroc : inaugurations ; campagnes ; événements sportifs ou professionnels. Demandez votre devis Printcom.',
    },
    intro:
      'Annoncez un événement ou une opération avec un message horizontal conçu pour être déployé sur un emplacement précis.',
    description: {
      paragraphs: [
        "Une banderole se caractérise surtout par son format allongé et sa fonction d'annonce ; elle peut être réalisée sur différents supports souples. La longueur du message et les points d'accroche doivent être prévus ensemble. La lecture à distance favorise des textes courts.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Inaugurations.', 'campagnes.', 'événements sportifs ou professionnels.'],
      },
    },
    faq: [
      {
        question: 'Banderole ou bâche ?',
        answer:
          "La banderole décrit surtout la forme et l'usage ; la bâche désigne un type de support.",
      },
      {
        question: 'Quelle hauteur de texte ?',
        answer: "Elle dépend de la distance et de l'angle de lecture.",
      },
      {
        question: 'Comment la fixer ?',
        answer: "Identifiez les points d'accroche et les contraintes du lieu.",
      },
    ],
  },
  {
    // Panneaux publicitaires
    slug: 'panneaux-publicitaires',
    seo: {
      title: 'Panneaux publicitaires au Maroc – Printcom',
      description:
        'Panneaux publicitaires pour entreprises au Maroc : communication extérieure ; points de vente ; campagnes locales. Demandez votre devis Printcom.',
    },
    intro: 'Installez un message commercial sur un support rigide adapté à son emplacement.',
    description: {
      paragraphs: [
        "Le panneau doit être choisi selon les dimensions, la durée d'exposition et le système de fixation. La rigidité et le poids influencent la manutention. Un visuel destiné à être vu depuis une route ou un passage exige une hiérarchie graphique particulièrement simple.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Communication extérieure.', 'points de vente.', 'campagnes locales.'],
      },
    },
    faq: [
      {
        question: 'Quel matériau choisir ?',
        answer: "Comparez rigidité, poids, exposition et durée d'usage.",
      },
      {
        question: 'Comment fixer le panneau ?',
        answer: 'La structure porteuse et les conditions du site doivent être étudiées.',
      },
      {
        question: 'Quelle taille pour le message ?',
        answer: 'Adaptez le texte à la distance et au temps de lecture.',
      },
    ],
  },
  {
    // Vinyles adhésifs
    slug: 'vinyles-adhesifs',
    seo: {
      title: 'Vinyles adhésifs au Maroc – Printcom',
      description:
        'Vinyles adhésifs pour entreprises au Maroc : mobilier ; panneaux ; marquages promotionnels. Demandez votre devis Printcom.',
    },
    intro:
      'Habillez une surface avec un film imprimé ou découpé adapté à sa géométrie et à son usage.',
    description: {
      paragraphs: [
        "Un film destiné à une surface plane n'est pas nécessairement adapté aux courbes complexes. L'état du support, la durée de pose et le retrait attendu orientent le choix de l'adhésif. Une protection de surface peut être étudiée en fonction de l'exposition.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Mobilier.', 'panneaux.', 'marquages promotionnels.'],
      },
    },
    faq: [
      {
        question: 'Quel vinyle pour une surface courbe ?',
        answer: 'La déformation et la géométrie doivent être évaluées avant de choisir le film.',
      },
      {
        question: 'Faut-il laminer ?',
        answer: "Cela dépend de l'abrasion, de l'exposition et du rendu attendu.",
      },
      {
        question: 'Comment préparer la surface ?',
        answer: 'Elle doit être compatible, propre et en état adapté à la pose.',
      },
    ],
  },
  {
    // Habillage de vitrines
    slug: 'habillage-de-vitrines',
    seo: {
      title: 'Habillage de vitrines au Maroc – Printcom',
      description:
        'Habillage de vitrines pour entreprises au Maroc : façades commerciales ; campagnes ; confidentialité visuelle. Demandez votre devis Printcom.',
    },
    intro:
      'Transformez votre façade vitrée en espace de communication tout en tenant compte de la visibilité intérieure.',
    description: {
      paragraphs: [
        'Un habillage complet ou partiel doit concilier lecture extérieure, lumière et confidentialité souhaitée. Les dimensions de chaque vitrage, les montants et le côté de pose déterminent la composition. Les films et leur compatibilité avec le vitrage doivent être étudiés.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Façades commerciales.', 'campagnes.', 'confidentialité visuelle.'],
      },
    },
    faq: [
      {
        question: 'Comment conserver la lumière ?',
        answer: 'Des zones non couvertes ou des films adaptés peuvent être étudiés.',
      },
      {
        question: 'Faut-il mesurer chaque vitre ?',
        answer: 'Oui, les montants et différences de dimensions influencent le visuel.',
      },
      {
        question: 'Le film convient-il à tout vitrage ?',
        answer: 'La compatibilité doit être vérifiée selon le vitrage et son exposition.',
      },
    ],
  },
  {
    // Habillage mural
    slug: 'habillage-mural',
    seo: {
      title: 'Habillage mural au Maroc – Printcom',
      description:
        "Habillage mural pour entreprises au Maroc : bureaux ; showrooms ; espaces d'accueil. Demandez votre devis Printcom.",
    },
    intro:
      "Donnez une identité à vos espaces professionnels avec un visuel conçu pour les dimensions et l'état du mur.",
    description: {
      paragraphs: [
        "La texture, la peinture et l'humidité du support influencent l'adhérence. Les raccords entre lés doivent être anticipés dans la composition. La durée d'usage et le retrait souhaité déterminent les matériaux à examiner.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Bureaux.', 'showrooms.', "espaces d'accueil."],
      },
    },
    faq: [
      {
        question: 'Comment préparer le mur ?',
        answer: "Identifiez la finition, l'état et la compatibilité de la surface.",
      },
      {
        question: 'Comment gérer les raccords ?',
        answer: 'Le découpage en lés doit être prévu dans le fichier.',
      },
      {
        question: 'Peut-on retirer le visuel ?',
        answer: 'Le résultat dépend du support, du film et de la durée de pose.',
      },
    ],
  },
  {
    // Habillage de véhicules
    slug: 'habillage-de-vehicules',
    seo: {
      title: 'Habillage de véhicules au Maroc – Printcom',
      description:
        'Habillage de véhicules pour entreprises au Maroc : flottes commerciales ; véhicules de service ; campagnes mobiles. Demandez votre devis Printcom.',
    },
    intro:
      "Rendez votre flotte identifiable avec un marquage adapté aux formes et à l'utilisation de chaque véhicule.",
    description: {
      paragraphs: [
        "Un marquage simple et un covering intégral n'imposent pas les mêmes matériaux ni la même préparation. Les courbes, joints et zones réglementaires doivent être relevés. L'état de la carrosserie et les conditions d'entretien influencent le projet.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Flottes commerciales.', 'véhicules de service.', 'campagnes mobiles.'],
      },
    },
    faq: [
      {
        question: 'Marquage partiel ou intégral ?',
        answer: 'Le choix dépend de la visibilité recherchée et de la géométrie.',
      },
      {
        question: 'Comment préparer les fichiers ?',
        answer: 'Identifiez modèle, dimensions et zones à couvrir.',
      },
      {
        question: 'La pose est-elle comprise ?',
        answer: 'Le périmètre de pose doit être défini dans la proposition commerciale.',
      },
    ],
  },
  {
    // Impression événementielle
    slug: 'impression-evenementielle',
    seo: {
      title: 'Impression événementielle au Maroc – Printcom',
      description:
        'Impression événementielle pour entreprises au Maroc : salons ; conférences ; lancements de marque. Demandez votre devis Printcom.',
    },
    intro:
      "Coordonnez les supports imprimés de votre événement autour d'une identité et d'un calendrier communs.",
    description: {
      paragraphs: [
        "Un projet événementiel associe souvent plusieurs formats : accueil, orientation, visibilité et documentation. Les dimensions du lieu, les règles de montage et les dates de disponibilité doivent être recensées ensemble. Une liste existante des supports suffit pour engager l'étude.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Salons.', 'conférences.', 'lancements de marque.'],
      },
    },
    faq: [
      {
        question: 'Quels supports prévoir ?',
        answer: 'Partez des zones à identifier et des interactions attendues avec les visiteurs.',
      },
      {
        question: 'Comment gérer les échéances ?',
        answer:
          "Communiquez les dates de montage et d'ouverture ainsi que les contraintes du lieu.",
      },
      {
        question: 'Peut-on regrouper les références ?',
        answer: 'Une demande peut réunir plusieurs supports à étudier ensemble.',
      },
    ],
  },
]
