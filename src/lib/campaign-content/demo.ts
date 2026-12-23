import type { CampaignContent } from './types.ts'

/**
 * Contenu [DÉMO] de la collection de démonstration (src/scripts/demo-seed.ts) : sert seulement à
 * vérifier les huit sections sur les previews protégées et en local. Jamais enregistré en production
 * (voir index.ts) ; aucun texte commercial, prix, délai ni capacité.
 */
export const demoCollection: CampaignContent = {
  slug: 'demo-collection-de-demonstration',
  seo: {
    title: '[DÉMO] Collection de démonstration',
    description: '[DÉMO] Description de démonstration, sans contenu commercial.',
  },
  hero: {
    title: '[DÉMO] Collection de démonstration',
    intro: ['[DÉMO] Accroche de démonstration de la section 01.'],
  },
  opportunity: {
    title: '[DÉMO] Opportunité',
    paragraphs: [
      [
        '[DÉMO] Texte de démonstration de la section 02, avec un lien vers le ',
        { product: 'demo-produit-configurable', text: '[DÉMO] produit configurable' },
        '.',
      ],
    ],
  },
  offers: {
    title: '[DÉMO] Offres',
    intro: ['[DÉMO] Introduction de démonstration de la section 03.'],
  },
  customization: {
    title: '[DÉMO] Personnalisation sur étude',
    paragraphs: [['[DÉMO] Texte de démonstration de la section 04.']],
  },
  reassurance: {
    title: '[DÉMO] Réassurance',
    items: [
      { title: '[DÉMO] Élément A', text: ['[DÉMO] Texte de démonstration de la section 05.'] },
      { title: '[DÉMO] Élément B', text: ['[DÉMO] Texte de démonstration de la section 05.'] },
    ],
  },
  products: {
    title: '[DÉMO] Produits',
    intro: ['[DÉMO] Introduction de démonstration de la section 06.'],
  },
  faq: {
    title: '[DÉMO] Questions fréquentes',
    items: [
      {
        question: '[DÉMO] Question de démonstration ?',
        answer: '[DÉMO] Réponse de démonstration.',
      },
    ],
  },
  conversion: {
    title: '[DÉMO] Appel au devis',
    text: '[DÉMO] Texte de démonstration de la section 08.',
  },
}
