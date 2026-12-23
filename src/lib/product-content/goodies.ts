import type { ProductContent } from './types.ts'

// Contenus validés par le propriétaire (CSV des 92 produits, 23/12/2026), recopiés sans modification.
export const goodies: readonly ProductContent[] = [
  {
    // Coffrets cadeaux d’entreprise
    slug: 'coffrets-cadeaux-d-entreprise',
    seo: {
      title: 'Coffrets cadeaux d’entreprise au Maroc – Printcom',
      description:
        "Coffrets cadeaux d’entreprise pour entreprises au Maroc : accueil collaborateurs ; cadeaux clients ; événements de fin d'année. Demandez votre devis Printcom.",
    },
    intro:
      'Composez une attention professionnelle cohérente avec votre marque et le profil de vos destinataires.',
    description: {
      paragraphs: [
        'Un coffret associe des objets complémentaires et un emballage adapté à leur protection. Le budget par destinataire, les quantités et la date de remise orientent la composition. Les dimensions du calage doivent être définies après sélection des articles.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Accueil collaborateurs.', 'cadeaux clients.', "événements de fin d'année."],
      },
    },
    faq: [
      {
        question: 'Comment choisir les objets ?',
        answer: 'Partez du profil des destinataires et du contexte de remise.',
      },
      {
        question: 'Peut-on prévoir plusieurs compositions ?',
        answer: 'Identifiez les variantes et quantités à étudier.',
      },
      {
        question: 'Comment protéger les articles ?',
        answer: 'Le calage doit correspondre à leurs dimensions et fragilité.',
      },
    ],
  },
  {
    // Batteries externes personnalisées
    slug: 'batteries-externes-personnalisees',
    seo: {
      title: 'Batteries externes personnalisées au Maroc – Printcom',
      description:
        'Batteries externes personnalisées pour entreprises au Maroc : équipes mobiles ; cadeaux professionnels ; événements technologiques. Demandez votre devis Printcom.',
    },
    intro:
      'Associez votre identité à un accessoire de recharge utile aux collaborateurs et partenaires mobiles.',
    description: {
      paragraphs: [
        'La capacité nominale, les connecteurs et la compatibilité avec les appareils doivent être vérifiés sur la référence retenue. La zone de marquage ne doit pas masquer les informations techniques. Les documents de sécurité et les contraintes de transport des batteries doivent être examinés.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Équipes mobiles.', 'cadeaux professionnels.', 'événements technologiques.'],
      },
    },
    faq: [
      {
        question: 'Quelle capacité choisir ?',
        answer:
          'Comparez les besoins de recharge et les caractéristiques documentées de la référence.',
      },
      {
        question: 'Quels connecteurs prévoir ?',
        answer: 'Identifiez les appareils concernés et les ports nécessaires.',
      },
      {
        question: 'Quels documents vérifier ?',
        answer: 'Les spécifications de sécurité et de transport applicables à la batterie.',
      },
    ],
  },
  {
    // Parapluies personnalisés
    slug: 'parapluies-personnalises',
    seo: {
      title: 'Parapluies personnalisés au Maroc – Printcom',
      description:
        'Parapluies personnalisés pour entreprises au Maroc : cadeaux clients ; équipes terrain ; opérations saisonnières. Demandez votre devis Printcom.',
    },
    intro: 'Donnez à votre marque une présence visible sur un accessoire utilisé en déplacement.',
    description: {
      paragraphs: [
        'Le diamètre ouvert, le format plié et le mécanisme déterminent la facilité de transport. La personnalisation se réfléchit par panneau de toile afin de conserver une lecture cohérente lorsque le parapluie est ouvert. Les caractéristiques de résistance doivent être vérifiées sur le modèle choisi.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Cadeaux clients.', 'équipes terrain.', 'opérations saisonnières.'],
      },
    },
    faq: [
      {
        question: 'Compact ou grand format ?',
        answer: 'Le compact privilégie le transport ; le grand format la couverture.',
      },
      {
        question: 'Où placer le logo ?',
        answer: 'Sur les panneaux de toile selon la zone de marquage du modèle.',
      },
      {
        question: 'Est-il résistant au vent ?',
        answer: 'Cette propriété doit être vérifiée sur la référence proposée.',
      },
    ],
  },
  {
    // Lanyards et tours de cou
    slug: 'lanyards-et-tours-de-cou',
    seo: {
      title: 'Lanyards et tours de cou au Maroc – Printcom',
      description:
        'Lanyards et tours de cou pour entreprises au Maroc : salons ; conférences ; identification du personnel. Demandez votre devis Printcom.',
    },
    intro:
      'Identifiez les participants ou collaborateurs avec un tour de cou adapté à leur badge et à leur environnement.',
    description: {
      paragraphs: [
        "La largeur du ruban, le système d'attache et la lisibilité du motif doivent être étudiés ensemble. Dans certains environnements, une attache de sécurité détachable peut être requise. Le type de badge ou d'accessoire détermine la fixation utile.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Salons.', 'conférences.', 'identification du personnel.'],
      },
    },
    faq: [
      {
        question: 'Quelle attache choisir ?',
        answer: "Identifiez le badge et les conditions d'utilisation.",
      },
      {
        question: 'Faut-il une attache de sécurité ?',
        answer: 'Le responsable du site doit définir les exigences liées aux risques.',
      },
      {
        question: 'Comment placer le logo ?',
        answer: 'Adaptez le motif à la largeur et au sens de lecture du ruban.',
      },
    ],
  },
  {
    // Clés USB personnalisées
    slug: 'cles-usb-personnalisees',
    seo: {
      title: 'Clés USB personnalisées au Maroc – Printcom',
      description:
        'Clés USB personnalisées pour entreprises au Maroc : documentation de salon ; dossiers de présentation ; cadeaux professionnels. Demandez votre devis Printcom.',
    },
    intro:
      'Remettez un support de stockage identifiable dans un contexte professionnel ou événementiel.',
    description: {
      paragraphs: [
        "La capacité, le connecteur et les performances doivent être vérifiés sur la référence choisie. Si des fichiers sont préchargés, leur version et leur sécurité doivent être contrôlées. La personnalisation ne doit pas gêner l'accès au connecteur.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Documentation de salon.', 'dossiers de présentation.', 'cadeaux professionnels.'],
      },
    },
    faq: [
      {
        question: 'Quelle capacité choisir ?',
        answer: "Estimez le volume des fichiers et l'usage attendu.",
      },
      { question: 'USB-A ou USB-C ?', answer: 'Vérifiez les ports des appareils destinataires.' },
      {
        question: 'Peut-on précharger des fichiers ?',
        answer: 'Le périmètre et les contrôles de sécurité doivent être étudiés.',
      },
    ],
  },
  {
    // Porte-clés personnalisés
    slug: 'porte-cles-personnalises',
    seo: {
      title: 'Porte-clés personnalisés au Maroc – Printcom',
      description:
        'Porte-clés personnalisés pour entreprises au Maroc : remise de clés ; cadeaux clients ; opérations promotionnelles. Demandez votre devis Printcom.',
    },
    intro: 'Offrez un objet compact qui associe votre identité à un usage quotidien.',
    description: {
      paragraphs: [
        "Le poids, la forme et le système d'attache influencent le confort d'utilisation. La zone de marquage doit conserver un logo lisible malgré sa petite taille. Les matériaux et finitions dépendent de la référence et du rendu recherché.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Remise de clés.', 'cadeaux clients.', 'opérations promotionnelles.'],
      },
    },
    faq: [
      {
        question: 'Quel matériau choisir ?',
        answer: 'Comparez poids, toucher et rendu du marquage.',
      },
      {
        question: 'Comment adapter un logo complexe ?',
        answer: 'Une version simplifiée peut être nécessaire sur une petite surface.',
      },
      {
        question: 'Peut-on choisir une forme spécifique ?',
        answer: 'La faisabilité dépend de la référence et du procédé étudié.',
      },
    ],
  },
  {
    // Casquettes personnalisées
    slug: 'casquettes-personnalisees',
    seo: {
      title: 'Casquettes personnalisées au Maroc – Printcom',
      description:
        'Casquettes personnalisées pour entreprises au Maroc : équipes terrain ; événements ; cadeaux promotionnels. Demandez votre devis Printcom.',
    },
    intro:
      'Identifiez vos équipes ou diffusez votre marque sur un accessoire textile adapté aux activités extérieures.',
    description: {
      paragraphs: [
        'La forme de la visière, le réglage et la matière influencent le confort. La zone frontale et les coutures limitent certaines compositions graphiques. Un logo brodé et un marquage imprimé produisent des rendus différents à examiner sur le modèle retenu.',
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Équipes terrain.', 'événements.', 'cadeaux promotionnels.'],
      },
    },
    faq: [
      {
        question: 'Broderie ou impression ?',
        answer: 'Comparez relief, détail du logo et construction de la casquette.',
      },
      {
        question: 'Comment gérer les tailles ?',
        answer: 'Vérifiez le système de réglage et les dimensions du modèle.',
      },
      {
        question: 'Où placer le logo ?',
        answer: 'La zone disponible dépend des panneaux et coutures.',
      },
    ],
  },
  {
    // Polos personnalisés
    slug: 'polos-personnalises',
    seo: {
      title: 'Polos personnalisés au Maroc – Printcom',
      description:
        'Polos personnalisés pour entreprises au Maroc : accueil ; commerciaux ; équipes de service. Demandez votre devis Printcom.',
    },
    intro:
      'Donnez une identité commune à vos équipes avec un vêtement adapté aux contacts professionnels.',
    description: {
      paragraphs: [
        "Le polo associe un col structuré à une matière dont le poids et la coupe influencent le confort. Le choix du marquage doit tenir compte du tissu et de l'entretien. Une répartition des tailles par équipe facilite la préparation du besoin.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Accueil.', 'commerciaux.', 'équipes de service.'],
      },
    },
    faq: [
      {
        question: 'Comment choisir les tailles ?',
        answer: 'Utilisez le guide de mesures de la référence retenue.',
      },
      {
        question: 'Quel marquage sur piqué ?',
        answer: 'La texture et le niveau de détail du logo orientent le procédé.',
      },
      {
        question: "Comment prévoir l'entretien ?",
        answer: 'Vérifiez les consignes du textile et du marquage.',
      },
    ],
  },
  {
    // T-shirts personnalisés
    slug: 't-shirts-personnalises',
    seo: {
      title: 'T-shirts personnalisés au Maroc – Printcom',
      description:
        "T-shirts personnalisés pour entreprises au Maroc : événements ; campagnes de marque ; tenues d'équipe. Demandez votre devis Printcom.",
    },
    intro: 'Créez un vêtement identifiable pour vos campagnes, événements ou équipes.',
    description: {
      paragraphs: [
        "La coupe, le grammage et la composition du textile influencent le confort et le rendu du visuel. Un grand motif et un petit logo n'imposent pas les mêmes contraintes de marquage. La couleur du vêtement intervient dans le contraste final.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Événements.', 'campagnes de marque.', "tenues d'équipe."],
      },
    },
    faq: [
      {
        question: 'Quel grammage choisir ?',
        answer: "Comparez tenue, confort et conditions d'utilisation.",
      },
      {
        question: 'Comment imprimer sur textile foncé ?',
        answer: "Le procédé doit tenir compte de l'opacité nécessaire du motif.",
      },
      {
        question: 'Comment répartir les tailles ?',
        answer: 'Recensez les besoins par taille et utilisez le guide du modèle.',
      },
    ],
  },
  {
    // Tote bags personnalisés
    slug: 'tote-bags-personnalises',
    seo: {
      title: 'Tote bags personnalisés au Maroc – Printcom',
      description:
        'Tote bags personnalisés pour entreprises au Maroc : salons ; boutiques ; cadeaux collaborateurs. Demandez votre devis Printcom.',
    },
    intro:
      "Prolongez la visibilité de votre marque avec un sac textile destiné au transport d'objets du quotidien.",
    description: {
      paragraphs: [
        "La capacité, la longueur des anses et le poids du tissu déterminent l'usage. La surface imprimable doit rester lisible lorsque le sac est porté. Le choix du marquage dépend de la texture et de la complexité du visuel.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Salons.', 'boutiques.', 'cadeaux collaborateurs.'],
      },
    },
    faq: [
      {
        question: "Quelle longueur d'anses ?",
        answer: "Elle dépend du port à la main ou à l'épaule.",
      },
      {
        question: 'Quel tissu pour des objets lourds ?',
        answer: 'La construction et la résistance doivent être vérifiées sur le modèle.',
      },
      {
        question: 'Le sac est-il écologique ?',
        answer:
          'Une telle allégation nécessite des preuves adaptées au produit et à son cycle de vie.',
      },
    ],
  },
  {
    // Gourdes et bouteilles personnalisées
    slug: 'gourdes-et-bouteilles-personnalisees',
    seo: {
      title: 'Gourdes et bouteilles personnalisées au Maroc – Printcom',
      description:
        'Gourdes et bouteilles personnalisées pour entreprises au Maroc : équipes mobiles ; événements sportifs ; cadeaux professionnels. Demandez votre devis Printcom.',
    },
    intro:
      'Associez votre identité à un contenant réutilisable adapté aux habitudes de vos destinataires.',
    description: {
      paragraphs: [
        "La capacité, le bouchon et la matière influencent l'utilisation et l'entretien. Les caractéristiques d'isolation ou d'étanchéité doivent être vérifiées sur la référence. Les documents d'aptitude au contact alimentaire sont à examiner avant sélection.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Équipes mobiles.', 'événements sportifs.', 'cadeaux professionnels.'],
      },
    },
    faq: [
      {
        question: 'Isotherme ou simple paroi ?',
        answer:
          'Choisissez selon le besoin de conservation de température et les données du modèle.',
      },
      {
        question: 'Quel marquage sur métal ?',
        answer: "La gravure ou l'impression peuvent être étudiées selon le revêtement.",
      },
      {
        question: "Comment vérifier l'aptitude alimentaire ?",
        answer: "Demandez les documents correspondant à la référence et à l'usage prévu.",
      },
    ],
  },
  {
    // Mugs personnalisés
    slug: 'mugs-personnalises',
    seo: {
      title: 'Mugs personnalisés au Maroc – Printcom',
      description:
        'Mugs personnalisés pour entreprises au Maroc : cadeaux clients ; bureaux ; accueil collaborateurs. Demandez votre devis Printcom.',
    },
    intro:
      'Installez votre identité dans les espaces de pause et de travail avec une tasse à usage quotidien.',
    description: {
      paragraphs: [
        "La forme, la contenance et la zone de marquage influencent la prise en main et la visibilité du logo. Un motif panoramique doit tenir compte de l'anse et de la courbure. Les consignes de lavage et l'aptitude au contact alimentaire doivent être vérifiées sur la référence.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Cadeaux clients.', 'bureaux.', 'accueil collaborateurs.'],
      },
    },
    faq: [
      {
        question: 'Le mug passe-t-il au lave-vaisselle ?',
        answer: 'Vérifiez les consignes du modèle et du marquage retenus.',
      },
      {
        question: 'Comment placer le logo ?',
        answer: "Tenez compte de l'anse et du sens de prise en main.",
      },
      {
        question: 'Quelle contenance choisir ?',
        answer: "Elle dépend de l'usage et des dimensions du modèle.",
      },
    ],
  },
  {
    // Stylos personnalisés
    slug: 'stylos-personnalises',
    seo: {
      title: 'Stylos personnalisés au Maroc – Printcom',
      description:
        "Stylos personnalisés pour entreprises au Maroc : réunions ; salons ; kits d'accueil. Demandez votre devis Printcom.",
    },
    intro:
      "Remettez un objet d'écriture identifiable qui accompagne les échanges et les tâches quotidiennes.",
    description: {
      paragraphs: [
        "Le mécanisme, la prise en main et la qualité d'écriture comptent autant que le marquage. La surface étroite impose un logo ou texte adapté à la taille réelle. Les références de recharge et les couleurs disponibles doivent être vérifiées sur le modèle.",
      ],
      applications: {
        title: 'Applications professionnelles',
        items: ['Réunions.', 'salons.', "kits d'accueil."],
      },
    },
    faq: [
      { question: 'Quel stylo choisir ?', answer: 'Comparez confort, mécanisme et usage prévu.' },
      {
        question: 'Comment rendre le logo lisible ?',
        answer: 'Utilisez une version adaptée à la petite zone de marquage.',
      },
      {
        question: "Peut-on choisir la couleur d'encre ?",
        answer: 'Les options dépendent de la référence retenue.',
      },
    ],
  },
]
