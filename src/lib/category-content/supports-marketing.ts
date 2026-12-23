import type { CategoryContent } from './types.ts'

// Textes approuvés par le propriétaire (fichier Markdown du 23/12/2026), recopiés sans modification.
export const supportsMarketing: CategoryContent = {
  slug: 'supports-marketing',
  seo: {
    title: 'Supports marketing imprimés au Maroc – Printcom',
    description:
      'Flyers, brochures, catalogues et plaquettes commerciales personnalisés : préparez vos supports marketing et demandez un devis Printcom.',
  },
  hero: {
    title: 'Supports marketing imprimés personnalisés',
    intro: [
      'Présentez vos offres, faites connaître vos produits et donnez à vos équipes commerciales les supports dont elles ont besoin. Décrivez votre campagne à Printcom pour préciser les imprimés adaptés à vos objectifs.',
    ],
  },
  discovery: {
    title: 'Nos supports de communication imprimés',
    intro: [
      'Des imprimés pour la prospection, la présentation commerciale et les opérations promotionnelles.',
    ],
  },
  applications: {
    title: 'Des supports qui accompagnent vos actions commerciales',
    intro: [
      'Chaque support répond à un moment différent de la relation avec vos prospects et clients.',
    ],
    items: [
      {
        title: 'Attirez l’attention sur vos offres',
        text: [
          'Les ',
          { product: 'flyers', text: 'flyers' },
          ', ',
          { product: 'prospectus', text: 'prospectus' },
          ' et ',
          { product: 'cartes-promotionnelles', text: 'cartes promotionnelles' },
          ' permettent de diffuser un message court. Indiquez le contexte de distribution, le public et la quantité envisagée.',
        ],
      },
      {
        title: 'Donnez à vos équipes les moyens de présenter votre offre',
        text: [
          'Une ',
          { product: 'plaquettes-commerciales', text: 'plaquette commerciale' },
          ' présente votre entreprise et ses arguments ; les ',
          { product: 'catalogues', text: 'catalogues' },
          ' et ',
          { product: 'fiches-produits', text: 'fiches produits' },
          ' détaillent les gammes. Précisez le volume d’information et les mises à jour prévues.',
        ],
      },
      {
        title: 'Prolongez vos campagnes auprès de vos clients',
        text: [
          'Les ',
          { product: 'mailings-imprimes', text: 'mailings imprimés' },
          ' et ',
          { product: 'coupons', text: 'coupons' },
          ' peuvent accompagner une opération ciblée. Communiquez le calendrier, les versions graphiques et les contraintes de diffusion pour définir les supports.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Donnez vie à vos communications',
    text: 'Une campagne, une nouvelle gamme ou un besoin régulier de supports commerciaux ? Présentez votre objectif, vos fichiers disponibles et les quantités souhaitées.',
  },
  faq: {
    title: 'Questions fréquentes sur les supports marketing imprimés',
    items: [
      {
        question: 'Quelle différence entre flyer et dépliant ?',
        answer:
          'Le flyer convient à un message synthétique ; le dépliant répartit davantage d’informations sur plusieurs volets.',
      },
      {
        question: 'Plaquette ou catalogue : lequel choisir ?',
        answer:
          'La plaquette présente une entreprise ou une offre de façon synthétique. Le catalogue organise une gamme de produits pour faciliter sa consultation.',
      },
      {
        question: 'Comment préparer plusieurs versions d’une campagne ?',
        answer:
          'Indiquez les variantes de texte ou de visuel et les quantités par version. Ces différences doivent être prises en compte dans le devis.',
      },
      {
        question: 'Puis-je demander un devis avant de choisir le papier ?',
        answer:
          'Oui. Décrivez le mode de distribution, le rendu recherché et la durée d’utilisation pour préciser le support.',
      },
      {
        question: 'Que transmettre pour réimprimer une brochure mise à jour ?',
        answer:
          'Fournissez la dernière version du fichier, la référence précédente si disponible et les modifications de pagination, format ou quantité.',
      },
    ],
  },
}
