/**
 * Mode de validation structurelle de la landing Expo : même mécanisme que « À propos »
 * (`src/lib/about-content/structure.ts`, `?validation=structure`, hors production seulement, jamais
 * indexable). Il rend inspectables les dix sections de l'architecture V5 dans leur ordre, avec les
 * textes à fournir et les données à documenter identifiés comme placeholders.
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
      ['implemented', 'Split Hero, H1 unique (provisoire), CTA principal et CTA secondaire'],
      ['placeholder', 'Proposition de valeur : texte à fournir'],
      ['placeholder', 'Visuel : aplat neutre 4/3 (phase médias)'],
      ['real', 'CTA principal : demande de devis unifiée avec contexte Expo'],
    ],
  },
  {
    id: '02',
    name: 'Commercial Solutions',
    component: 'Cards Grid 4 × 1',
    notes: [
      [
        'implemented',
        'Quatre solutions en H3 ; grille 4 × 1 desktop, 2 × 2 tablette, 1 × 4 mobile',
      ],
      ['placeholder', 'H2 et descriptions commerciales : textes à fournir'],
      ['placeholder', 'Visuels : aplats neutres 4/3'],
      ['gap', 'Masquée dans le rendu public tant que son H2 manque ; aucune sous-page'],
    ],
  },
  {
    id: '03',
    name: 'Scope of Services',
    component: 'Icon Grid 3 × 2',
    notes: [
      ['implemented', 'Six prestations en H3, grille 3 × 2'],
      ['placeholder', 'H2 et descriptions : textes à fournir ; icônes Streamline différées'],
      ['gap', 'Masquée dans le rendu public tant que son H2 manque'],
    ],
  },
  {
    id: '04',
    name: 'Use Cases',
    component: 'Media List',
    notes: [
      ['implemented', 'Quatre cas d’usage en H3, liste média'],
      ['placeholder', 'H2 et descriptions : textes à fournir ; visuels : aplats neutres 4/3'],
      ['gap', 'Masquée dans le rendu public tant que son H2 manque'],
    ],
  },
  {
    id: '05',
    name: 'Brand Value',
    component: 'Benefits Grid 2 × 2',
    notes: [
      ['implemented', 'H2 et quatre bénéfices en H3, grille 2 × 2'],
      ['placeholder', 'Descriptions des bénéfices : textes à fournir'],
    ],
  },
  {
    id: '06',
    name: 'Portfolio',
    component: 'Project Grid 2 × 2',
    notes: [
      ['implemented', 'H2 et quatre emplacements structurels, grille 2 × 2'],
      ['placeholder', 'Nom du projet, événement, secteur et superficie : à documenter'],
      ['gap', 'Masquée dans le rendu public sans réalisation documentée ; rien n’est inventé'],
    ],
  },
  {
    id: '07',
    name: 'Cross-selling Print × Expo',
    component: 'Category Grid 3 × 1',
    notes: [
      ['implemented', 'H2 et trois familles en H3, grille 3 × 1'],
      ['real', 'Liens vers les familles publiées lues dans Payload ; sinon carte sans lien'],
      ['placeholder', 'Descriptions : textes à fournir'],
    ],
  },
  {
    id: '08',
    name: 'Commercial Conversion',
    component: 'Dual CTA Block',
    notes: [
      ['implemented', 'H2, CTA devis Expo et courriel direct sales@printcom.ma'],
      ['real', 'Devis unifié existant avec contexte Expo, sans tunnel indépendant'],
      ['placeholder', 'Texte d’accompagnement : à fournir'],
    ],
  },
  {
    id: '09',
    name: 'FAQ',
    component: 'Accordion',
    notes: [
      ['implemented', 'Accordéon natif, cinq sujets du mandat'],
      ['placeholder', 'H2, questions rédigées et réponses : à fournir (aucun prix public)'],
      ['gap', 'Masquée dans le rendu public tant que les réponses manquent ; aucune FAQPage'],
    ],
  },
  {
    id: '10',
    name: 'Global Footer',
    component: 'Shared Footer',
    notes: [['implemented', 'Pied de page global existant, réutilisé sans modification']],
  },
]
