import type { CategoryContent } from './types.ts'

export const packaging: CategoryContent = {
  slug: 'packaging',
  seo: {
    title: 'Packaging personnalisé : boîtes, étuis et sacs',
    description:
      'Boîtes pliantes, étuis, boîtes alimentaires, cosmétiques et pharmaceutiques, sacs en papier et packaging sur mesure pour les marques et entreprises au Maroc.',
  },
  hero: {
    title: 'Packaging personnalisé',
    intro: [
      'L’emballage est souvent le premier contact physique entre votre produit et votre client. Boîtes pliantes, étuis, sacs en papier ou packaging sur mesure : Printcom accompagne les entreprises au Maroc dans la réalisation d’emballages qui contiennent, présentent et identifient leurs produits.',
    ],
    value: 'Un emballage à l’image de votre marque, pensé pour votre produit et son usage.',
  },
  discovery: {
    title: 'Nos solutions de packaging',
    intro: [
      'Boîtes, étuis, sacs ou papier d’emballage : explorez les formats à personnaliser selon votre produit et votre secteur.',
    ],
  },
  applications: {
    title: 'Un packaging qui travaille pour votre produit',
    intro: [
      'Un bon emballage répond à plusieurs attentes à la fois : contenir, protéger, informer et donner envie.',
    ],
    items: [
      {
        title: 'Présenter et valoriser vos produits',
        text: [
          { product: 'boites-pliantes', text: 'Boîtes pliantes' },
          ', ',
          { product: 'etuis-produits', text: 'étuis produits' },
          ' et ',
          { product: 'fourreaux', text: 'fourreaux' },
          ' mettent en valeur votre produit en rayon comme à l’ouverture. Leur impression porte votre identité visuelle et les informations utiles à votre client.',
        ],
      },
      {
        title: 'Tenir compte des exigences de votre secteur',
        text: [
          { product: 'boites-alimentaires', text: 'Boîtes alimentaires' },
          ', ',
          { product: 'boites-cosmetiques', text: 'boîtes cosmétiques' },
          ' et ',
          { product: 'boites-pharmaceutiques', text: 'boîtes pharmaceutiques' },
          ' obéissent à des contraintes propres à chaque usage : mentions obligatoires, contact avec le produit, lisibilité des informations. Précisez ces exigences dans votre demande afin qu’elles soient prises en compte dès l’étude.',
        ],
      },
      {
        title: 'Accompagner la vente et la remise',
        text: [
          { product: 'sacs-en-papier', text: 'Sacs en papier' },
          ', ',
          { product: 'pochettes', text: 'pochettes' },
          ' et ',
          { product: 'papier-d-emballage', text: 'papier d’emballage' },
          ' prolongent l’expérience client en boutique, lors d’un événement ou d’une remise de cadeau.',
        ],
      },
      {
        title: 'Créer un emballage unique',
        text: [
          'Pour un format, une ouverture ou une structure spécifique, le ',
          { product: 'packaging-sur-mesure', text: 'packaging sur mesure' },
          ' part de votre produit et de ses contraintes. Pour compléter vos emballages, découvrez nos ',
          { family: 'etiquettes-et-stickers', text: 'étiquettes et stickers' },
          '.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Donnez forme à votre packaging',
    text: 'Décrivez votre produit, ses dimensions, le type d’emballage envisagé, les quantités et les contraintes de votre secteur. Nous étudions la faisabilité de votre projet et revenons vers vous avec une proposition.',
  },
  faq: {
    title: 'Questions fréquentes sur le packaging personnalisé',
    items: [
      {
        question: 'Quelles informations fournir pour un devis de packaging ?',
        answer:
          'Indiquez le produit à emballer, ses dimensions et son poids si nécessaire, le type d’emballage souhaité, les quantités et l’état de vos fichiers. Une description précise de l’usage (rayon, vitrine, expédition, cadeau) aide à orienter l’étude.',
      },
      {
        question: 'Quelle différence entre une boîte pliante, un étui et un fourreau ?',
        answer:
          'La boîte pliante se présente à plat avant d’être montée ; elle contient et protège le produit. L’étui enveloppe un produit ou son contenant, comme un flacon ou un tube. Le fourreau glisse autour d’une boîte ou d’un produit pour l’habiller ou le présenter.',
      },
      {
        question: 'Qui définit les mentions de mon emballage alimentaire ou pharmaceutique ?',
        answer:
          'Les mentions à faire figurer sur l’emballage sont définies par votre entreprise selon la réglementation de votre secteur. Précisez dans votre demande l’usage de l’emballage, le type de produit et les exigences à respecter : la faisabilité est étudiée au regard de ces éléments.',
      },
      {
        question: 'Comment choisir le format de ma boîte ?',
        answer:
          'Le format dépend des dimensions et de la fragilité du produit, de son mode de présentation (rayon, vitrine, vente en ligne, cadeau) et de son transport. Décrivez ces usages dans votre demande pour orienter le choix.',
      },
      {
        question: 'Faut-il penser l’emballage et l’étiquetage ensemble ?',
        answer:
          'C’est préférable pour une présentation homogène : couleurs, informations et emplacement des étiquettes se décident ensemble. Vous pouvez décrire les deux besoins dans la même demande.',
      },
    ],
  },
}
