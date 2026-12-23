/**
 * Compositions commerciales PROPOSÉES par les briefs éditoriaux des collections (Ramadan V7,
 * Nouvel An amazigh, Brand Activation et Coupe du monde V1, 23/12/2026) : offres, packs et produits
 * (slugs canoniques des 92 produits), sélection du catalogue contextuel. NON VALIDÉES : en attente
 * de validation commerciale, comme les dates et les droits des visuels (absents ici).
 *
 * Source d'import seulement, jamais lue par le site : la landing affiche les offres, packs et
 * produits saisis dans Payload. `src/scripts/collection-proposals.ts` les charge dans le brouillon
 * d'une collection encore sans offre ni produit, en local et sur les previews seulement (étape de
 * démonstration du build), jamais en production ; aucune publication. Après validation, la saisie en
 * production passe par l'administrateur (ou un import validé par le propriétaire).
 */
export type CollectionProposal = {
  /** Produits mis en avant : carrousel du catalogue contextuel (section 04 du brief). */
  featured: readonly string[]
  /** Offres dans l'ordre du brief : nom (H3 de la carte), packs et produits. */
  offers: readonly {
    title: string
    bundles: readonly { title: string; products: readonly string[] }[]
  }[]
}

export const COLLECTION_PROPOSALS: Readonly<Record<string, CollectionProposal>> = {
  ramadan: {
    featured: [
      'affiches',
      'flyers',
      'roll-ups',
      'boites-pliantes',
      'sacs-en-papier',
      'etiquettes-produits',
      'coffrets-cadeaux-d-entreprise',
    ],
    offers: [
      {
        title: 'PLV et supports promotionnels',
        bundles: [
          { title: 'Pack Visibilité', products: ['affiches', 'baches', 'habillage-de-vitrines'] },
          {
            title: 'Pack Promotion',
            products: ['flyers', 'stop-rayons', 'presentoirs-de-comptoir'],
          },
        ],
      },
      {
        title: 'Packaging personnalisé',
        bundles: [
          {
            title: 'Pack Édition',
            products: ['etuis-produits', 'fourreaux', 'etiquettes-produits'],
          },
          {
            title: 'Pack Présentation',
            products: ['boites-pliantes', 'sacs-en-papier', 'stickers-personnalises'],
          },
        ],
      },
      {
        title: 'Impression pour hôtels et restaurants',
        bundles: [
          { title: 'Pack Ftour', products: ['depliants', 'affiches', 'roll-ups'] },
          {
            title: 'Pack À emporter',
            products: ['boites-alimentaires', 'sacs-en-papier', 'etiquettes-alimentaires'],
          },
        ],
      },
      {
        title: 'Cadeaux d’entreprise personnalisés',
        bundles: [
          {
            title: 'Pack Business',
            products: [
              'coffrets-cadeaux-d-entreprise',
              'carnets-personnalises',
              'stylos-personnalises',
            ],
          },
          {
            title: 'Pack Équipe',
            products: ['tote-bags-personnalises', 'mugs-personnalises', 'cartes-promotionnelles'],
          },
        ],
      },
      {
        title: 'Supports événementiels',
        bundles: [
          { title: 'Pack Événement', products: ['roll-ups', 'banderoles', 'kakemonos'] },
          {
            title: 'Pack Accueil',
            products: ['totems', 'signaletique-directionnelle', 'lanyards-et-tours-de-cou'],
          },
        ],
      },
      {
        title: 'Supports de marketing direct',
        bundles: [
          { title: 'Pack Acquisition', products: ['flyers', 'prospectus', 'coupons'] },
          {
            title: 'Pack Fidélisation',
            products: ['mailings-imprimes', 'enveloppes', 'cartes-promotionnelles'],
          },
        ],
      },
    ],
  },
  'nouvel-an-amazigh': {
    featured: [
      'affiches',
      'habillage-de-vitrines',
      'boites-pliantes',
      'etiquettes-produits',
      'livrets',
      'roll-ups',
      'coffrets-cadeaux-d-entreprise',
    ],
    offers: [
      {
        title: 'PLV et communication en magasin',
        bundles: [
          { title: 'Pack Visibilité', products: ['affiches', 'habillage-de-vitrines', 'baches'] },
          {
            title: 'Pack Rayon',
            products: ['stop-rayons', 'presentoirs-de-comptoir', 'cartes-promotionnelles'],
          },
        ],
      },
      {
        title: 'Emballages et étiquettes personnalisés',
        bundles: [
          {
            title: 'Pack Édition',
            products: ['etuis-produits', 'fourreaux', 'etiquettes-produits'],
          },
          {
            title: 'Pack Présentation',
            products: ['boites-pliantes', 'sacs-en-papier', 'stickers-personnalises'],
          },
        ],
      },
      {
        title: 'Impression pour événements culturels',
        bundles: [
          {
            title: 'Pack Accueil',
            products: ['roll-ups', 'totems', 'signaletique-directionnelle'],
          },
          { title: 'Pack Programme', products: ['depliants', 'livrets', 'affiches'] },
        ],
      },
      {
        title: 'Cadeaux d’entreprise personnalisés',
        bundles: [
          {
            title: 'Pack Partenaires',
            products: [
              'coffrets-cadeaux-d-entreprise',
              'carnets-personnalises',
              'stylos-personnalises',
            ],
          },
          {
            title: 'Pack Collaborateurs',
            products: ['tote-bags-personnalises', 'mugs-personnalises', 'cartes-promotionnelles'],
          },
        ],
      },
    ],
  },
  'brand-activation': {
    featured: [
      'presentoirs-de-sol',
      'stop-rayons',
      'roll-ups',
      'etuis-produits',
      'fiches-produits',
      'totems',
      'tote-bags-personnalises',
    ],
    offers: [
      {
        title: 'PLV et activation en magasin',
        bundles: [
          { title: 'Pack Visibilité', products: ['habillage-de-vitrines', 'affiches', 'frontons'] },
          {
            title: 'Pack Activation',
            products: ['presentoirs-de-sol', 'stop-rayons', 'habillage-de-lineaires'],
          },
        ],
      },
      {
        title: 'Impression pour lancement de produit',
        bundles: [
          {
            title: 'Pack Packaging',
            products: ['etuis-produits', 'fourreaux', 'etiquettes-produits'],
          },
          {
            title: 'Pack Présentation',
            products: ['fiches-produits', 'plaquettes-commerciales', 'presentoirs-de-comptoir'],
          },
        ],
      },
      {
        title: 'Supports pour animations terrain',
        bundles: [
          { title: 'Pack Visibilité', products: ['roll-ups', 'banderoles', 'totems'] },
          { title: 'Pack Contact', products: ['flyers', 'coupons', 'tote-bags-personnalises'] },
        ],
      },
      {
        title: 'Impression événementielle professionnelle',
        bundles: [
          {
            title: 'Pack Accueil',
            products: ['kakemonos', 'signaletique-directionnelle', 'roll-ups'],
          },
          {
            title: 'Pack Participants',
            products: ['lanyards-et-tours-de-cou', 'carnets-personnalises', 'stylos-personnalises'],
          },
        ],
      },
      {
        title: 'Supports de marketing direct',
        bundles: [
          { title: 'Pack Acquisition', products: ['prospectus', 'depliants', 'coupons'] },
          {
            title: 'Pack Relation',
            products: ['mailings-imprimes', 'enveloppes', 'cartes-promotionnelles'],
          },
        ],
      },
      {
        title: 'Objets publicitaires et cadeaux personnalisés',
        bundles: [
          {
            title: 'Pack Découverte',
            products: ['tote-bags-personnalises', 'mugs-personnalises', 'porte-cles-personnalises'],
          },
          {
            title: 'Pack Relation',
            products: [
              'coffrets-cadeaux-d-entreprise',
              'carnets-personnalises',
              'gourdes-et-bouteilles-personnalisees',
            ],
          },
        ],
      },
    ],
  },
  'coupe-du-monde': {
    featured: [
      'affiches',
      'banderoles',
      'roll-ups',
      'stop-rayons',
      'signaletique-directionnelle',
      't-shirts-personnalises',
      'casquettes-personnalisees',
    ],
    offers: [
      {
        title: 'Communication pour cafés et restaurants',
        bundles: [
          { title: 'Pack Accueil', products: ['affiches', 'banderoles', 'roll-ups'] },
          {
            title: 'Pack Offres',
            products: ['depliants', 'chevalets', 'cartes-promotionnelles'],
          },
        ],
      },
      {
        title: 'PLV et promotions en magasin',
        bundles: [
          { title: 'Pack Vitrine', products: ['habillage-de-vitrines', 'affiches', 'baches'] },
          {
            title: 'Pack Rayon',
            products: ['stop-rayons', 'presentoirs-de-sol', 'habillage-de-lineaires'],
          },
        ],
      },
      {
        title: 'Signalétique et supports événementiels',
        bundles: [
          {
            title: 'Pack Accueil',
            products: ['totems', 'roll-ups', 'signaletique-directionnelle'],
          },
          {
            title: 'Pack Animation',
            products: ['banderoles', 'kakemonos', 'impression-evenementielle'],
          },
        ],
      },
      {
        title: 'Objets publicitaires personnalisés',
        bundles: [
          {
            title: 'Pack Équipe',
            products: [
              't-shirts-personnalises',
              'casquettes-personnalisees',
              'gourdes-et-bouteilles-personnalisees',
            ],
          },
          {
            title: 'Pack Souvenir',
            products: ['tote-bags-personnalises', 'mugs-personnalises', 'porte-cles-personnalises'],
          },
        ],
      },
    ],
  },
}
