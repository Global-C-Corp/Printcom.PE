import type { CategoryContent } from './types.ts'

// Textes approuvés par le propriétaire (fichier Markdown du 23/12/2026), recopiés sans modification.
export const editionEtDocuments: CategoryContent = {
  slug: 'edition-et-documents',
  seo: {
    title: 'Impression de livres et documents au Maroc – Printcom',
    description:
      'Livres, rapports, manuels et documents de formation : préparez vos projets d’édition professionnelle et demandez un devis d’impression.',
  },
  hero: {
    title: 'Impression de documents et supports d’édition',
    intro: [
      'Du rapport institutionnel au manuel de formation, donnez à vos contenus une forme adaptée à leur lecture et à leur diffusion. Présentez votre projet éditorial sans devoir arrêter seul tous les choix de fabrication.',
    ],
  },
  discovery: {
    title: 'Nos produits d’édition et documents imprimés',
    intro: [
      'Des publications pour transmettre des informations, documenter vos activités et partager des connaissances.',
    ],
  },
  applications: {
    title: 'Des publications conçues autour de leur usage',
    intro: [
      'La nature du contenu, le nombre de pages et les conditions de consultation orientent les choix d’impression.',
    ],
    items: [
      {
        title: 'Communiquez vos résultats et vos engagements',
        text: [
          'Les ',
          { product: 'rapports-annuels', text: 'rapports annuels' },
          ' et ',
          { product: 'rapports-institutionnels', text: 'rapports institutionnels' },
          ' structurent des informations destinées à vos parties prenantes. Précisez la pagination, les illustrations et le public destinataire.',
        ],
      },
      {
        title: 'Accompagnez la formation et la transmission des connaissances',
        text: [
          'Les ',
          { product: 'manuels', text: 'manuels' },
          ', ',
          { product: 'guides', text: 'guides' },
          ' et ',
          { product: 'documents-de-formation', text: 'documents de formation' },
          ' doivent rester pratiques à consulter. Indiquez la fréquence de manipulation, les mises à jour et le contexte pédagogique.',
        ],
      },
      {
        title: 'Donnez une forme à vos publications',
        text: [
          'Pour des ',
          { product: 'livres', text: 'livres' },
          ', ',
          { product: 'magazines', text: 'magazines' },
          ' ou ',
          { product: 'livrets', text: 'livrets' },
          ', le format, la pagination, la couverture et la reliure sont à examiner ensemble selon le projet.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Simplifiez vos projets d’édition',
    text: 'Transmettez votre projet, le nombre de pages estimé, le tirage envisagé et les fichiers disponibles. Les choix techniques pourront être précisés avant le devis.',
  },
  faq: {
    title: 'Questions fréquentes sur l’impression de documents',
    items: [
      {
        question: 'Quelles informations fournir pour imprimer un livre ?',
        answer:
          'Indiquez le format souhaité, le nombre de pages, la quantité, le type de contenu et vos attentes concernant la couverture et la reliure.',
      },
      {
        question: 'Comment choisir la reliure d’un manuel ?',
        answer:
          'La pagination, la fréquence d’ouverture et les conditions d’utilisation orientent ce choix. Les possibilités doivent être confirmées pour le projet.',
      },
      {
        question: 'Les pages couleur et noir et blanc doivent-elles être distinguées ?',
        answer:
          'Oui, précisez leur répartition si elle est connue, car elle fait partie des caractéristiques à examiner pour le chiffrage.',
      },
      {
        question: 'Puis-je demander un devis avant la pagination définitive ?',
        answer:
          'Vous pouvez transmettre une estimation en signalant que le contenu évolue encore. Le devis définitif dépendra des caractéristiques retenues.',
      },
      {
        question: 'Comment préparer une nouvelle édition ?',
        answer:
          'Identifiez l’édition précédente, les pages modifiées, la nouvelle pagination et le tirage prévu.',
      },
    ],
  },
}
