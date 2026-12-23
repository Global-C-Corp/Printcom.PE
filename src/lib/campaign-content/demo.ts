import type { CampaignContent } from './types.ts'

/**
 * Contenu [DÉMO] de la collection de démonstration (src/scripts/demo-seed.ts) : sert seulement à
 * vérifier les huit sections de référence sur les previews protégées et en local. Jamais enregistré
 * en production (voir index.ts) ; aucun texte commercial, prix, délai ni capacité.
 */
export const demoCollection: CampaignContent = {
  slug: 'demo-collection-de-demonstration',
  seo: {
    title: '[DÉMO] Collection de démonstration',
    description: '[DÉMO] Description de démonstration, sans contenu commercial.',
  },
  hero: {
    eyebrow: '[DÉMO] Surtitre',
    title: '[DÉMO] Collection de démonstration',
    intro: ['[DÉMO] Accroche de démonstration de la section 01.'],
  },
  opportunity: {
    title: '[DÉMO] Opportunité commerciale',
    intro: [
      '[DÉMO] Introduction de la section 02, avec un lien vers le ',
      { product: 'demo-produit-configurable', text: '[DÉMO] produit configurable' },
      '.',
    ],
    benefits: [
      {
        title: '[DÉMO] Bénéfice A',
        text: ['[DÉMO] Texte de démonstration.'],
        visual: 'benefice-1',
      },
      { title: '[DÉMO] Bénéfice B', text: ['[DÉMO] Texte de démonstration.'] },
      { title: '[DÉMO] Bénéfice C', text: ['[DÉMO] Texte de démonstration.'] },
      { title: '[DÉMO] Bénéfice D', text: ['[DÉMO] Texte de démonstration.'] },
    ],
  },
  offers: {
    title: '[DÉMO] Offres et packs',
    intro: ['[DÉMO] Introduction de démonstration de la section 03.'],
    cards: {
      'demo-offre-a': { eyebrow: '[DÉMO] Surtitre', hook: '[DÉMO] Hook de démonstration.' },
    },
  },
  catalogue: {
    title: '[DÉMO] Catalogue contextuel',
    intro: ['[DÉMO] Introduction de la section 04.'],
  },
  customization: {
    title: '[DÉMO] Personnalisation',
    text: ['[DÉMO] Texte de démonstration de la section 05.'],
    visual: 'personnalisation',
  },
  process: {
    title: '[DÉMO] Processus d’achat',
    steps: [
      { title: '[DÉMO] Étape 1', text: ['[DÉMO] Texte de démonstration.'] },
      { title: '[DÉMO] Étape 2', text: ['[DÉMO] Texte de démonstration.'] },
      { title: '[DÉMO] Étape 3', text: ['[DÉMO] Texte de démonstration.'] },
    ],
    reassurance: [{ title: '[DÉMO] Réassurance', text: ['[DÉMO] Texte de démonstration.'] }],
  },
  conversion: {
    title: '[DÉMO] Conversion',
    text: '[DÉMO] Texte de démonstration de la section 07.',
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
}
