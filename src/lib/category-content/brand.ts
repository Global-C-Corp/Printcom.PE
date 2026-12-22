/**
 * Section 4 des landing pages familles (Brand Value & Trust, MOD-002.A.R1) : texte unique, partagé
 * par les neuf familles. Formulations du CDC ; descriptions des piliers limitées au parcours de
 * demande de devis existant, sans promesse de délai, de prix ni de capacité.
 */
export const BRAND_VALUE = {
  positioning: 'Tout ce dont votre entreprise a besoin d’imprimer.',
  title: 'Vous connaissez votre besoin. Nous connaissons l’impression.',
  subtitle: 'Simplifiez vos achats d’impression avec Printcom.',
  pillars: [
    {
      title: 'Moins de complexité',
      text: 'Une seule demande de devis pour décrire votre besoin : produit, quantités, état de vos fichiers.',
    },
    {
      title: 'Une expertise à vos côtés',
      text: 'Votre demande est étudiée pour vous orienter vers le support, le format et la finition adaptés à votre usage.',
    },
    {
      title: 'Vos exigences au centre',
      text: 'Votre usage, votre image de marque et vos contraintes guident chaque proposition.',
    },
  ],
  values: ['Précision', 'Expertise', 'Simplicité', 'Performance'],
} as const
