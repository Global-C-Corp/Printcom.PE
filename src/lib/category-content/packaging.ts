import type { CategoryContent } from './types.ts'

// Textes approuvés par le propriétaire (fichier Markdown du 23/12/2026), recopiés sans modification.
export const packaging: CategoryContent = {
  slug: 'packaging',
  seo: {
    title: 'Packaging personnalisé au Maroc – Printcom',
    description:
      'Boîtes, étuis, sacs et emballages personnalisés pour entreprises. Présentez votre produit et demandez un devis packaging adapté à votre projet.',
  },
  hero: {
    title: 'Packaging personnalisé pour entreprises',
    intro: [
      'Présentez vos produits dans un emballage qui traduit votre identité et répond à leurs conditions d’utilisation. Communiquez les caractéristiques de votre produit et vos besoins pour définir le packaging à étudier.',
    ],
  },
  discovery: {
    title: 'Nos emballages et packagings personnalisés',
    intro: [
      'Des solutions de présentation, de conditionnement et d’emballage pour vos gammes de produits.',
    ],
  },
  applications: {
    title: 'Un emballage adapté à votre produit et à sa présentation',
    intro: [
      'Le packaging associe dimensions, fonction, identité visuelle et contraintes de conditionnement.',
    ],
    items: [
      {
        title: 'Structurez la présentation de vos gammes',
        text: [
          'Les ',
          { product: 'boites-pliantes', text: 'boîtes pliantes' },
          ', ',
          { product: 'etuis-produits', text: 'étuis produits' },
          ' et ',
          { product: 'fourreaux', text: 'fourreaux' },
          ' permettent de distinguer vos références. Transmettez les dimensions du produit, les variantes et les informations à imprimer.',
        ],
      },
      {
        title: 'Tenez compte des exigences de votre secteur',
        text: [
          'Les ',
          { product: 'boites-alimentaires', text: 'boîtes alimentaires' },
          ', ',
          { product: 'boites-cosmetiques', text: 'boîtes cosmétiques' },
          ' et ',
          { product: 'boites-pharmaceutiques', text: 'boîtes pharmaceutiques' },
          ' nécessitent une attention particulière aux contraintes d’usage et aux mentions applicables. Précisez les exigences réglementaires et de contact éventuel avec le produit ; leur conformité doit être vérifiée avant fabrication.',
        ],
      },
      {
        title: 'Soignez la remise et la présentation des achats',
        text: [
          'Les ',
          { product: 'sacs-en-papier', text: 'sacs en papier' },
          ', ',
          { product: 'pochettes', text: 'pochettes' },
          ' et ',
          { product: 'papier-d-emballage', text: 'papiers d’emballage' },
          ' prolongent votre identité lors de la remise du produit. Pour une forme spécifique, décrivez votre besoin de ',
          { product: 'packaging-sur-mesure', text: 'packaging sur mesure' },
          '.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Donnez forme à votre packaging',
    text: 'Vous lancez une gamme ou renouvelez un emballage existant ? Transmettez les dimensions, un visuel ou un exemplaire de référence et les quantités envisagées.',
  },
  faq: {
    title: 'Questions fréquentes sur le packaging personnalisé',
    items: [
      {
        question: 'Quelles dimensions transmettre pour un emballage ?',
        answer:
          'Indiquez les dimensions du produit, son poids et les contraintes de conditionnement. Si vous disposez d’un emballage existant, ajoutez ses dimensions ou son plan.',
      },
      {
        question: 'Puis-je demander un packaging sans plan de découpe ?',
        answer:
          'Vous pouvez présenter votre produit et la forme recherchée. La faisabilité et les éléments techniques nécessaires devront être précisés avant fabrication.',
      },
      {
        question: 'Comment traiter plusieurs références d’une même gamme ?',
        answer:
          'Distinguez les formats, les visuels, les mentions et les quantités par référence, même si l’identité graphique est commune.',
      },
      {
        question: 'Un emballage alimentaire convient-il automatiquement au contact direct ?',
        answer:
          'Non. Le contact direct, les conditions d’usage et les exigences applicables doivent être précisés et la conformité du matériau vérifiée.',
      },
      {
        question: 'Comment renouveler un emballage existant ?',
        answer:
          'Transmettez le modèle ou le plan de référence, les fichiers graphiques et les changements souhaités. Les caractéristiques précédentes doivent être confirmées.',
      },
    ],
  },
}
