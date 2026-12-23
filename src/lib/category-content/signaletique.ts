import type { CategoryContent } from './types.ts'

// Textes approuvés par le propriétaire (fichier Markdown du 23/12/2026), recopiés sans modification.
export const signaletique: CategoryContent = {
  slug: 'signaletique',
  seo: {
    title: 'Signalétique personnalisée au Maroc – Printcom',
    description:
      'Enseignes, plaques, panneaux et signalétique directionnelle pour entreprises. Décrivez vos espaces et demandez un devis Printcom.',
  },
  hero: {
    title: 'Signalétique personnalisée pour entreprises',
    intro: [
      'Identifiez vos espaces, orientez vos visiteurs et rendez les informations utiles visibles au bon endroit. Décrivez vos locaux et vos besoins de signalétique pour préciser les supports adaptés.',
    ],
  },
  discovery: {
    title: 'Nos produits de signalétique professionnelle',
    intro: [
      'Des supports d’identification, d’orientation et d’information pour vos espaces intérieurs et extérieurs.',
    ],
  },
  applications: {
    title: 'Des espaces plus faciles à identifier et à parcourir',
    intro: [
      'Une signalétique pertinente tient compte du parcours des personnes, des distances de lecture et des contraintes du site.',
    ],
    items: [
      {
        title: 'Identifiez votre entreprise et vos espaces',
        text: [
          'Les ',
          { product: 'enseignes', text: 'enseignes' },
          ' et ',
          { product: 'plaques-professionnelles', text: 'plaques professionnelles' },
          ' rendent les accès et les fonctions des locaux reconnaissables. Indiquez les dimensions, le lieu d’installation et les contraintes de fixation.',
        ],
      },
      {
        title: 'Orientez les visiteurs et les équipes',
        text: [
          'La ',
          { product: 'signaletique-directionnelle', text: 'signalétique directionnelle' },
          ' et la ',
          { product: 'signaletique-interieure', text: 'signalétique intérieure' },
          ' accompagnent les déplacements dans les bureaux, sites industriels ou espaces recevant des visiteurs. Transmettez les destinations, les points de décision et les messages à afficher.',
        ],
      },
      {
        title: 'Communiquez les consignes propres à votre site',
        text: [
          'La ',
          { product: 'signaletique-de-securite', text: 'signalétique de sécurité' },
          ', les ',
          { product: 'panneaux-de-chantier', text: 'panneaux de chantier' },
          ' et le ',
          { product: 'marquage-au-sol', text: 'marquage au sol' },
          ' répondent à des besoins d’information spécifiques. Fournissez les consignes, pictogrammes et exigences validés par les responsables du site ; la conformité doit être examinée avant réalisation.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Simplifiez vos projets de signalétique',
    text: 'Un nouveau site, une réorganisation ou des panneaux à remplacer ? Transmettez les messages, les emplacements et les contraintes connues.',
  },
  faq: {
    title: 'Questions fréquentes sur la signalétique professionnelle',
    items: [
      {
        question: 'Quelle différence entre signalétique et affichage publicitaire ?',
        answer:
          'La signalétique identifie, oriente ou informe dans un espace. L’affichage publicitaire vise principalement à diffuser un message promotionnel.',
      },
      {
        question: 'Comment définir la taille d’un panneau directionnel ?',
        answer:
          'La distance de lecture, le volume de texte, l’emplacement et les exigences d’accessibilité orientent le format.',
      },
      {
        question: 'Quels éléments fournir pour une enseigne ?',
        answer:
          'Indiquez le logo, les dimensions disponibles, des photos de la façade et les contraintes du site, notamment les autorisations applicables.',
      },
      {
        question: 'La signalétique de sécurité est-elle automatiquement conforme ?',
        answer:
          'Non. Les messages, pictogrammes, dimensions et conditions d’implantation doivent répondre aux exigences applicables au site et être validés par les responsables compétents.',
      },
      {
        question: 'Comment préparer un projet multisite ?',
        answer:
          'Listez les emplacements, les messages communs, les variantes et les quantités par site. Les contraintes locales doivent être distinguées.',
      },
    ],
  },
}
