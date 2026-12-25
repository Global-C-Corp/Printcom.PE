/**
 * Mode de validation structurelle de la landing Expo : même mécanisme que « À propos »
 * (`src/lib/about-content/structure.ts`, `?validation=structure`, hors production seulement, jamais
 * indexable). Il rend inspectables les dix sections de l'architecture V5 dans leur ordre, avec les
 * textes de l'Editorial V2 et le Portfolio (masqué du rendu public sans réalisation documentée).
 *
 * Les libellés de section et de composant reprennent le tableau du mandat à l'identique
 * (test `content.test.ts`) ; les notes sont des annotations de contrôle réservées à ce mode.
 */

import type { StructureSection } from '../about-content/structure.ts'

export const EXPO_STRUCTURE_SECTIONS: readonly StructureSection[] = [
  {
    id: '01',
    name: 'Commercial Hero',
    component: 'Split Hero',
    notes: [
      ['implemented', 'Split Hero : eyebrow, H1 unique, deux paragraphes, signature, deux CTA'],
      ['real', 'CTA principal : demande de devis unifiée avec contexte Expo'],
      ['real', 'CTA secondaire : ancre stable #solutions'],
      ['placeholder', 'Visuel : aplat neutre 4/3 (phase médias)'],
    ],
  },
  {
    id: '02',
    name: 'Commercial Solutions',
    component: 'Cards Grid 4 × 1',
    notes: [
      ['implemented', 'H2, introduction, quatre solutions en H3 ; grille 4 / 2 / 1 colonnes'],
      ['placeholder', 'Visuels : aplats neutres 4/3 (phase médias)'],
      ['real', 'Aucune sous-page'],
    ],
  },
  {
    id: '03',
    name: 'Scope of Services',
    component: 'Icon Grid 3 × 2',
    notes: [
      ['implemented', 'H2, introduction, six prestations en H3, grille 3 × 2'],
      ['placeholder', 'Icônes : emplacements neutres (icônes Streamline différées)'],
    ],
  },
  {
    id: '04',
    name: 'Use Cases',
    component: 'Media List',
    notes: [
      ['implemented', 'H2, quatre cas d’usage en H3, liste média'],
      ['placeholder', 'Visuels : aplats neutres 4/3 (phase médias)'],
    ],
  },
  {
    id: '05',
    name: 'Brand Value',
    component: 'Benefits Grid 2 × 2',
    notes: [
      ['implemented', 'H2, deux paragraphes, quatre bénéfices en H3, grille 2 × 2, signature'],
    ],
  },
  {
    id: '06',
    name: 'Portfolio',
    component: 'Project Grid 2 × 2',
    notes: [
      ['implemented', 'H2, introduction et quatre emplacements structurels, grille 2 × 2'],
      [
        'placeholder',
        'Nom du projet et événement, secteur, superficie, objectifs, solution : à documenter',
      ],
      ['gap', 'Masquée dans le rendu public sans réalisation documentée et autorisée'],
    ],
  },
  {
    id: '07',
    name: 'Cross-selling Print × Expo',
    component: 'Category Grid 3 × 1',
    notes: [
      ['implemented', 'H2, introduction, trois familles en H3 avec CTA, grille 3 × 1'],
      ['real', 'CTA vers les familles publiées lues dans Payload ; sinon texte sans lien'],
    ],
  },
  {
    id: '08',
    name: 'Commercial Conversion',
    component: 'Dual CTA Block',
    notes: [
      ['implemented', 'H2, deux paragraphes, CTA devis Expo ; alternative commerciale par e-mail'],
      [
        'real',
        'Devis unifié existant avec contexte Expo, sans tunnel indépendant ; sales@printcom.ma',
      ],
    ],
  },
  {
    id: '09',
    name: 'FAQ',
    component: 'Accordion',
    notes: [
      ['implemented', 'H2, cinq questions en H3, réponses dans le HTML, accordéon natif'],
      ['real', 'Aucun prix public ; aucune donnée structurée FAQPage'],
    ],
  },
  {
    id: '10',
    name: 'Global Footer',
    component: 'Shared Footer',
    notes: [['implemented', 'Pied de page global existant, réutilisé sans modification']],
  },
]
