import type { CategoryContent } from './types.ts'

// Textes approuvés par le propriétaire (fichier Markdown du 23/12/2026), recopiés sans modification.
export const plvEtSupportsDeVente: CategoryContent = {
  slug: 'plv-et-supports-de-vente',
  seo: {
    title: 'PLV personnalisée au Maroc – Printcom',
    description:
      'Présentoirs, stop-rayons, roll-ups et supports de vente personnalisés. Préparez votre communication en magasin et demandez un devis.',
  },
  hero: {
    title: 'PLV et supports de vente personnalisés',
    intro: [
      'Rendez vos offres visibles là où vos clients découvrent et choisissent vos produits. Présentez votre opération commerciale, vos espaces de vente et vos contraintes pour définir les supports PLV à étudier.',
    ],
  },
  discovery: {
    title: 'Nos produits de publicité sur le lieu de vente',
    intro: [
      'Des supports pour présenter une gamme, signaler une offre et organiser la communication en magasin.',
    ],
  },
  applications: {
    title: 'Valorisez vos offres dans les espaces de vente',
    intro: [
      'La PLV s’inscrit dans un environnement concret : emplacement, circulation, mobilier et durée de campagne.',
    ],
    items: [
      {
        title: 'Présentez vos produits au bon emplacement',
        text: [
          'Les ',
          { product: 'presentoirs-de-comptoir', text: 'présentoirs de comptoir' },
          ' et ',
          { product: 'presentoirs-de-sol', text: 'présentoirs de sol' },
          ' mettent en scène une sélection de produits. Précisez leur nombre, leurs dimensions, leur poids et l’espace disponible.',
        ],
      },
      {
        title: 'Rendez vos promotions repérables en rayon',
        text: [
          'Les ',
          { product: 'stop-rayons', text: 'stop-rayons' },
          ', ',
          { product: 'frontons', text: 'frontons' },
          ' et ',
          { product: 'habillage-de-lineaires', text: 'habillages de linéaires' },
          ' distinguent une offre au sein du mobilier commercial. Indiquez les dimensions du rayon et les règles d’implantation.',
        ],
      },
      {
        title: 'Accompagnez les animations commerciales',
        text: [
          'Les ',
          { product: 'totems', text: 'totems' },
          ', ',
          { product: 'roll-ups', text: 'roll-ups' },
          ' et ',
          { product: 'chevalets', text: 'chevalets' },
          ' portent vos messages lors d’une animation ou d’un lancement. Le choix dépend notamment de l’emplacement et des conditions de manipulation.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Valorisez vos espaces de vente',
    text: 'Vous préparez une promotion, un lancement ou une opération dans plusieurs magasins ? Transmettez le contexte, les dimensions disponibles et le nombre de supports par emplacement.',
  },
  faq: {
    title: 'Questions fréquentes sur la PLV',
    items: [
      {
        question: 'Qu’est-ce que la PLV ?',
        answer:
          'La publicité sur le lieu de vente regroupe les supports qui présentent des produits ou communiquent une offre dans un espace commercial.',
      },
      {
        question: 'Présentoir de comptoir ou de sol ?',
        answer:
          'Le choix dépend de la place disponible, des produits à présenter et de leur poids. Les contraintes de stabilité doivent être examinées.',
      },
      {
        question: 'Comment préparer une campagne dans plusieurs magasins ?',
        answer:
          'Recensez les formats d’emplacement, les quantités par site et les variantes graphiques éventuelles.',
      },
      {
        question: 'Quelles informations fournir pour un habillage de rayon ?',
        answer:
          'Indiquez les dimensions du mobilier, les zones à couvrir, les restrictions de fixation et, si possible, des photos de l’emplacement.',
      },
      {
        question: 'Puis-je réutiliser une PLV pour une autre campagne ?',
        answer:
          'Cela dépend de la structure, de son état et de la possibilité de remplacer les éléments graphiques. Précisez le support existant pour étudier cette option.',
      },
    ],
  },
}
