/**
 * Mode de validation structurelle de « À propos » (demande du propriétaire du 24/12/2026) : rend
 * inspectables les neuf sections de l'Architecture V5 dans leur ordre, y compris les modèles des
 * sections conditionnelles 05 et 07 avec des placeholders identifiés.
 *
 * Isolement :
 * - activé seulement par `?validation=structure`, jamais par défaut : le rendu public reste inchangé
 *   (sections 05 et 07 masquées) ;
 * - impossible en production : hors production seulement (local et previews Vercel), toujours
 *   `noindex` par le Launch Gate ; en production le paramètre n'est jamais lu et la page reste statique ;
 * - aucune donnée inventée : aucune note, vente, popularité, nom de client ni citation ; aucune
 *   donnée structurée supplémentaire.
 *
 * Les libellés de section et de composant reprennent le tableau de l'Architecture V5 à l'identique
 * (test `structure.test.ts`) ; les autres textes de ce module sont des annotations de contrôle
 * réservées à ce mode, jamais affichées dans le rendu public.
 */

import { isProduction } from '../launch.ts'

export const STRUCTURE_QUERY = { name: 'validation', value: 'structure' } as const

/** Disponible hors production seulement (local, previews). */
export const structureModeAvailable = (): boolean => !isProduction()

type Params = Record<string, string | string[] | undefined>

/** Actif seulement hors production et sur demande explicite. */
export const structureModeActive = (params: Params): boolean =>
  structureModeAvailable() && params[STRUCTURE_QUERY.name] === STRUCTURE_QUERY.value

/** Adresse du mode de validation, relative à la page. */
export const structureModeHref = (path: string): string =>
  `${path}?${STRUCTURE_QUERY.name}=${STRUCTURE_QUERY.value}`

/** Nature de chaque élément : composant implémenté, placeholder, donnée réelle ou écart documenté. */
export type StructureKind = 'implemented' | 'placeholder' | 'real' | 'gap'

export const STRUCTURE_KINDS: Record<StructureKind, string> = {
  implemented: 'Implémenté',
  placeholder: 'Placeholder',
  real: 'Donnée réelle',
  gap: 'Écart documenté',
}

export type StructureSection = {
  id: string
  /** Section et composant : tableau de l'Architecture V5, à l'identique. */
  name: string
  component: string
  notes: readonly (readonly [StructureKind, string])[]
}

export const STRUCTURE_SECTIONS: readonly StructureSection[] = [
  {
    id: '01',
    name: 'Corporate Introduction',
    component: 'Split Hero + affiliation GCC dans le texte',
    notes: [
      ['implemented', 'Split Hero, H1 unique, textes Editorial V3, affiliation GCC dans le texte'],
      ['placeholder', 'Visuel : aplat neutre 4/3 (phase médias)'],
    ],
  },
  {
    id: '02',
    name: 'Our Expertise',
    component: 'Grille unique 3 × 2, trois expertises Print et trois Expo',
    notes: [
      ['implemented', 'Six cartes Editorial V3 (trois Print puis trois Expo), H3, CTA'],
      ['placeholder', 'Médias des six cartes : aplats neutres 4/3 à dimensions réservées'],
      ['real', 'Lien packaging : famille publiée lue dans Payload'],
      [
        'implemented',
        'Trois CTA Expo vers /expo hors production ; en production, texte sans lien avant validation',
      ],
    ],
  },
  {
    id: '03',
    name: 'Industries We Serve',
    component: 'Compact Icon Tags',
    notes: [
      ['implemented', 'Douze étiquettes Editorial V3, non cliquables, emplacement d’icône réservé'],
      ['placeholder', 'Icônes : disques neutres, intégration différée (aucun jeu d’icônes fourni)'],
    ],
  },
  {
    id: '04',
    name: 'Brand Value',
    component: 'Benefits Grid 3 × 2',
    notes: [['implemented', 'Six bénéfices Editorial V3, H3']],
  },
  {
    id: '05',
    name: 'Social Validation',
    component: 'Product Cards — modèles ID 027 Star Rating, 030 Best Seller, 048 Most Popular',
    notes: [
      ['implemented', 'En-tête Editorial V3 et gabarit de carte ; masquée dans le rendu public'],
      ['placeholder', 'Trois cartes modèles identifiées, sans produit, note, vente ni popularité'],
    ],
  },
  {
    id: '06',
    name: 'Order Process & Logistics',
    component: 'Stepper six blocs 3 × 2 + Logistics Banner',
    notes: [
      ['implemented', 'Six étapes en liste ordonnée, bannière logistique dans la section'],
      ['implemented', 'Bandeau des transporteurs : défilement, pause, mouvement réduit'],
      ['placeholder', 'Transporteurs : noms en texte, logos officiels différés'],
    ],
  },
  {
    id: '07',
    name: 'Customer Testimonials',
    component: 'Testimonial Cards',
    notes: [
      ['implemented', 'En-tête Editorial V3 et gabarit de carte ; masquée dans le rendu public'],
      ['placeholder', 'Trois cartes en squelette, sans citation, nom, fonction ni entreprise'],
    ],
  },
  {
    id: '08',
    name: 'Commercial Conversion',
    component: 'CTA Block unique',
    notes: [
      ['implemented', 'Textes Editorial V3, devis vers /demande-de-devis, courriel direct'],
      ['implemented', '« Nous contacter » différé en texte sans lien (page Contact absente)'],
    ],
  },
  {
    id: '09',
    name: 'Global Footer',
    component: 'Composant global existant',
    notes: [
      ['implemented', 'Pied de page global du site, ci-dessous, inchangé'],
      ['real', 'Pages légales publiées lues dans Payload'],
      [
        'gap',
        'Contenu différent de l’Editorial V3 (docs/a-propos/integration.md), refonte hors chantier',
      ],
    ],
  },
]
