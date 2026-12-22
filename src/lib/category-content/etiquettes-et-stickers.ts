import type { CategoryContent } from './types.ts'

export const etiquettesEtStickers: CategoryContent = {
  slug: 'etiquettes-et-stickers',
  seo: {
    title: 'Étiquettes personnalisées et stickers',
    description:
      'Étiquettes produits, alimentaires, cosmétiques et pharmaceutiques, en rouleau ou en planche, stickers personnalisés et vitrine pour les entreprises au Maroc.',
  },
  hero: {
    title: 'Étiquettes et stickers personnalisés',
    intro: [
      'Identifier un produit, informer le consommateur, sécuriser un emballage ou habiller une vitrine : les étiquettes et stickers sont des supports discrets mais essentiels. Printcom accompagne les marques, producteurs et commerces au Maroc dans la réalisation de leurs étiquettes personnalisées.',
    ],
    value: 'Des étiquettes adaptées à votre produit, à son environnement et à votre mode de pose.',
  },
  discovery: {
    title: 'Nos étiquettes et stickers',
    intro: [
      'Étiquettes par secteur, par conditionnement ou par fonction : choisissez la solution adaptée à votre produit et à votre façon de l’étiqueter.',
    ],
  },
  applications: {
    title: 'Une étiquette pour chaque besoin',
    intro: [
      'Le choix d’une étiquette dépend du produit, de la surface d’application, de ses conditions d’utilisation et du mode de pose.',
    ],
    items: [
      {
        title: 'Identifier vos produits et informer vos clients',
        text: [
          { product: 'etiquettes-produits', text: 'Étiquettes produits' },
          ', ',
          { product: 'etiquettes-alimentaires', text: 'étiquettes alimentaires' },
          ', ',
          { product: 'etiquettes-cosmetiques', text: 'cosmétiques' },
          ' ou ',
          { product: 'etiquettes-pharmaceutiques', text: 'pharmaceutiques' },
          ' portent votre marque et les informations destinées à vos clients. Précisez la surface d’application et les conditions d’usage du produit : humidité, froid, manipulation.',
        ],
      },
      {
        title: 'Choisir le bon conditionnement',
        text: [
          'Les ',
          { product: 'etiquettes-en-rouleau', text: 'étiquettes en rouleau' },
          ' conviennent à une pose en série, manuelle ou avec un équipement d’étiquetage. Les ',
          { product: 'etiquettes-en-planche', text: 'étiquettes en planche' },
          ' facilitent une pose à la main ou une utilisation ponctuelle.',
        ],
      },
      {
        title: 'Valoriser un contenant ou protéger un produit',
        text: [
          'Les ',
          { product: 'etiquettes-transparentes', text: 'étiquettes transparentes' },
          ' laissent apparaître le contenant pour un rendu discret. Les ',
          { product: 'etiquettes-de-securite', text: 'étiquettes de sécurité' },
          ' répondent aux besoins d’inviolabilité et de traçabilité : précisez l’usage attendu dans votre demande.',
        ],
      },
      {
        title: 'Communiquer avec des stickers',
        text: [
          { product: 'stickers-personnalises', text: 'Stickers personnalisés' },
          ' et ',
          { product: 'stickers-vitrine', text: 'stickers vitrine' },
          ' servent à la promotion comme à l’information : kits d’accueil, horaires d’ouverture ou messages en vitrine. Pour vos emballages, découvrez notre gamme de ',
          { family: 'packaging', text: 'packaging personnalisé' },
          '.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Commandez vos étiquettes personnalisées',
    text: 'Indiquez le type d’étiquette, ses dimensions, la surface d’application, les quantités et le mode de pose. Nous étudions votre demande pour vous proposer une solution adaptée.',
  },
  faq: {
    title: 'Questions fréquentes sur les étiquettes et stickers',
    items: [
      {
        question: 'Étiquettes en rouleau ou en planche : que choisir ?',
        answer:
          'Le rouleau est privilégié pour des volumes réguliers et une pose en série, notamment avec un dérouleur ou une étiqueteuse. La planche est pratique pour une pose manuelle, de petites quantités ou des usages ponctuels. Indiquez votre mode de pose dans votre demande.',
      },
      {
        question: 'Quelles informations donner pour un devis d’étiquettes ?',
        answer:
          'Précisez la forme et les dimensions, la surface d’application (verre, plastique, carton…), l’environnement du produit (froid, humidité, extérieur), les quantités, le conditionnement souhaité et l’état de vos fichiers.',
      },
      {
        question: 'Puis-je décliner une étiquette en plusieurs versions ?',
        answer:
          'C’est fréquent pour une gamme de produits : parfums, références ou langues. Indiquez le nombre de versions et la quantité de chacune : ces éléments sont pris en compte dans l’étude de votre demande.',
      },
      {
        question: 'Quelle différence entre une étiquette et un sticker ?',
        answer:
          'L’étiquette sert surtout à identifier un produit ou un emballage et à informer sur son contenu. Le sticker est davantage un support de communication ou de décoration, collé sur un objet, un document ou une vitrine.',
      },
      {
        question: 'Qui définit les mentions obligatoires de mes étiquettes ?',
        answer:
          'Les mentions obligatoires (composition, allergènes, dates, numéros de lot, informations légales) relèvent de votre entreprise, selon la réglementation applicable à votre produit. Transmettez des fichiers comportant ces informations validées.',
      },
    ],
  },
}
