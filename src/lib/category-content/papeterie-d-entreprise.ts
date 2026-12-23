import type { CategoryContent } from './types.ts'

// Textes approuvés par le propriétaire (fichier Markdown du 23/12/2026), recopiés sans modification.
export const papeterieDEntreprise: CategoryContent = {
  slug: 'papeterie-d-entreprise',
  seo: {
    title: 'Papeterie d’entreprise personnalisée au Maroc – Printcom',
    description:
      'Simplifiez vos achats de papeterie d’entreprise au Maroc : cartes de visite, enveloppes, carnets et documents personnalisés. Demandez votre devis.',
  },
  hero: {
    title: 'Papeterie d’entreprise personnalisée',
    intro: [
      'Des cartes de visite aux documents administratifs, retrouvez les supports imprimés essentiels à votre activité. Exprimez votre besoin et simplifiez vos achats de papeterie professionnelle avec Printcom.',
    ],
  },
  discovery: {
    title: 'Nos produits de papeterie professionnelle',
    intro: [
      'Des supports personnalisés pour votre identité visuelle, vos échanges commerciaux et vos activités quotidiennes.',
    ],
  },
  applications: {
    title: 'Des imprimés adaptés aux besoins de votre entreprise',
    intro: [
      'Votre papeterie professionnelle accompagne chaque interaction, du premier contact commercial aux opérations quotidiennes.',
    ],
    items: [
      {
        title: 'Affirmez votre identité professionnelle',
        text: [
          'Associez vos ',
          { product: 'cartes-de-visite', text: 'cartes de visite' },
          ', votre ',
          { product: 'papier-a-en-tete', text: 'papier à en-tête' },
          ' et vos ',
          { product: 'enveloppes', text: 'enveloppes' },
          ' autour des mêmes références graphiques. Précisez les usages de chaque support pour orienter les choix de papier, de format et de finition.',
        ],
      },
      {
        title: 'Valorisez vos échanges commerciaux',
        text: [
          'Présentez vos offres dans des ',
          { product: 'chemises-a-rabats', text: 'chemises à rabats' },
          ' et accompagnez vos réunions de ',
          { product: 'carnets-personnalises', text: 'carnets personnalisés' },
          ' ou de ',
          { product: 'blocs-notes', text: 'blocs-notes' },
          '. Une identité cohérente facilite la reconnaissance de votre entreprise.',
        ],
      },
      {
        title: 'Équipez vos activités quotidiennes',
        text: [
          'Les ',
          { product: 'factures-et-bons', text: 'factures et bons' },
          ' et les ',
          { product: 'formulaires-autocopiants', text: 'formulaires autocopiants' },
          ' répondent aux besoins de suivi documentaire. Pour les achats récurrents, indiquez les références déjà utilisées et les éventuelles modifications.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Simplifiez vos achats de papeterie',
    text: 'Un nouveau projet ou un besoin récurrent ? Transmettez-nous votre demande, même si toutes les caractéristiques techniques ne sont pas encore définies.',
  },
  faq: {
    title: 'Questions fréquentes sur la papeterie d’entreprise',
    items: [
      {
        question: 'Quels supports prévoir pour une entreprise ?',
        answer:
          'Les cartes de visite, le papier à en-tête et les enveloppes couvrent les échanges courants. Les chemises, carnets et documents administratifs complètent cet ensemble selon vos activités.',
      },
      {
        question: 'Comment harmoniser plusieurs imprimés ?',
        answer:
          'Transmettez votre charte graphique, votre logo et les références de vos imprimés existants. Les adaptations de format et de support sont à examiner pour chaque produit.',
      },
      {
        question: 'Quel papier ou quelle finition choisir ?',
        answer:
          'Le choix dépend de la manipulation, de la présentation souhaitée et de votre budget. Indiquez l’usage prévu pour préciser les caractéristiques pertinentes.',
      },
      {
        question: 'Faut-il connaître toutes les spécifications avant le devis ?',
        answer:
          'Non. Commencez par les produits recherchés, les quantités envisagées et les contraintes connues. Les caractéristiques manquantes pourront être précisées avant le chiffrage.',
      },
      {
        question: 'Puis-je regrouper plusieurs besoins de papeterie ?',
        answer:
          'Vous pouvez décrire plusieurs supports dans une même demande, en distinguant les quantités et exigences de chacun.',
      },
      {
        question: 'Comment renouveler une commande précédente ?',
        answer:
          'Indiquez la référence ou transmettez un exemplaire de l’imprimé, puis précisez la quantité et les changements éventuels.',
      },
    ],
  },
}
