import type { CategoryContent } from './types.ts'

export const papeterieDEntreprise: CategoryContent = {
  slug: 'papeterie-d-entreprise',
  seo: {
    title: 'Papeterie d’entreprise personnalisée',
    description:
      'Cartes de visite, papier à en-tête, enveloppes, carnets, calendriers et documents commerciaux personnalisés pour les entreprises au Maroc. Demandez votre devis.',
  },
  hero: {
    title: 'Papeterie d’entreprise personnalisée',
    intro: [
      'Cartes de visite, papier à en-tête, enveloppes, carnets ou documents commerciaux : votre papeterie accompagne chaque échange avec vos clients, partenaires et collaborateurs. Printcom réunit la papeterie des entreprises au Maroc en une seule demande de devis, aux couleurs de leur marque.',
    ],
    value: 'Une image de marque cohérente sur chaque document, de la carte de visite à la facture.',
  },
  discovery: {
    title: 'Nos produits de papeterie d’entreprise',
    intro: [
      'Supports de correspondance, d’organisation et de gestion : chaque fiche présente le produit et vous permet de préparer votre demande de devis.',
    ],
  },
  applications: {
    title: 'Une papeterie au service de votre activité',
    intro: [
      'La papeterie d’entreprise ne se limite pas à l’image : elle structure vos échanges commerciaux et votre gestion quotidienne.',
    ],
    items: [
      {
        title: 'Affirmer votre identité de marque',
        text: [
          'Des ',
          { product: 'cartes-de-visite', text: 'cartes de visite' },
          ', un ',
          { product: 'papier-a-en-tete', text: 'papier à en-tête' },
          ' et des ',
          { product: 'enveloppes', text: 'enveloppes' },
          ' déclinés à partir de la même charte donnent une image professionnelle et reconnaissable à chaque envoi et à chaque rencontre.',
        ],
      },
      {
        title: 'Présenter vos offres et vos dossiers',
        text: [
          'Les ',
          { product: 'chemises-a-rabats', text: 'chemises à rabats' },
          ' regroupent devis, propositions et documents remis en rendez-vous ou en salon. Pour des supports de présentation plus complets, consultez aussi nos ',
          { family: 'supports-marketing', text: 'supports marketing' },
          '.',
        ],
      },
      {
        title: 'Simplifier la gestion quotidienne',
        text: [
          'Les ',
          { product: 'factures-et-bons', text: 'factures et bons' },
          ' et les ',
          { product: 'formulaires-autocopiants', text: 'formulaires autocopiants' },
          ' personnalisés facilitent la saisie, la remise d’un double et l’archivage. Précisez dans votre demande le format, le nombre d’exemplaires par jeu et la numérotation éventuelle.',
        ],
      },
      {
        title: 'Rester présent toute l’année',
        text: [
          { product: 'blocs-notes', text: 'Blocs-notes' },
          ', ',
          { product: 'carnets-personnalises', text: 'carnets personnalisés' },
          ', ',
          { product: 'calendriers', text: 'calendriers' },
          ' et ',
          { product: 'agendas', text: 'agendas' },
          ' s’utilisent au quotidien, au bureau comme chez vos clients. Ils prolongent la visibilité de votre marque bien après leur remise.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Préparez votre papeterie d’entreprise',
    text: 'Indiquez les documents souhaités, les quantités et l’état de vos fichiers. Nous étudions votre demande et revenons vers vous avec une proposition adaptée.',
  },
  faq: {
    title: 'Questions fréquentes sur la papeterie d’entreprise',
    items: [
      {
        question: 'Quels documents composent la papeterie d’entreprise ?',
        answer:
          'Elle regroupe les supports de correspondance (cartes de visite, papier à en-tête, enveloppes), de présentation (chemises à rabats), d’organisation (blocs-notes, carnets, calendriers, agendas) et de gestion (factures, bons, formulaires autocopiants).',
      },
      {
        question: 'Puis-je regrouper plusieurs documents dans une même demande ?',
        answer:
          'Oui. Décrivez l’ensemble de vos besoins dans votre demande de devis : chaque document est étudié en tenant compte de la cohérence de votre charte graphique.',
      },
      {
        question: 'Quelles informations préparer pour un devis de papeterie ?',
        answer:
          'Précisez les documents concernés, les quantités envisagées, le format, le papier ou la finition souhaités si vous les connaissez, ainsi que l’état de vos fichiers : prêts, à contrôler, à adapter ou à créer.',
      },
      {
        question: 'Comment commander des cartes de visite pour plusieurs collaborateurs ?',
        answer:
          'Indiquez le nombre de collaborateurs concernés et préparez la liste des noms, fonctions et coordonnées. Le modèle commun et les variations de contenu sont examinés lors de l’étude de votre demande.',
      },
      {
        question: 'Comment gérer un besoin récurrent de factures ou de formulaires ?',
        answer:
          'Signalez-le dans votre demande en rappelant les caractéristiques de la commande précédente : format, papier, nombre d’exemplaires, numérotation et quantités. Cela facilite la préparation de chaque réimpression.',
      },
    ],
  },
}
