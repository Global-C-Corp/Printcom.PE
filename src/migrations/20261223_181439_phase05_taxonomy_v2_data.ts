import { randomBytes } from 'node:crypto'

import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

/**
 * Référentiel technique V2 (docs/proposition-taxonomie-technique-v2.md, référentiel canonique validé
 * par le propriétaire le 23/12/2026, décisions R1 à R5) : termes, libellés, synonymes, variantes et
 * les 558 relations validées des 92 fiches produits, avec leurs précisions (variantes, conditions).
 *
 * - Migration de données seule ; le schéma (variants, technicalDetails, groupe Façonnage) vient de
 *   phase05_taxonomy_v2.
 * - Termes : les 33 nouveaux termes sont créés en brouillon (un terme existant au même slug est
 *   réutilisé) ; identifiants, slugs et statuts existants inchangés ; un libellé n'est renommé que
 *   s'il porte encore l'ancien libellé ; synonymes et variantes ne sont ajoutés qu'à un terme qui
 *   n'en a pas. Aucune publication, aucune dépublication, aucune suppression.
 * - Produits : une fiche n'est complétée que si elle n'a ni relation technique ni précision, dans
 *   la fiche et dans sa dernière version : aucune saisie de l'admin n'est remplacée. Idempotent.
 *   Statut de publication inchangé : le site n'affiche que les termes publiés.
 * - Mentions non résolues, capacités à étudier et hors taxonomie : non importées (registre du
 *   référentiel). Boîtes alimentaires : aucun support importé (décision T2).
 */
type Collection = 'materials' | 'finishes' | 'technologies'
type TermSeed = {
  slug: string
  title: string
  /** Ancien libellé : renommé seulement si le terme le porte encore. */
  from?: string
  group?: string
  /** Terme nouveau du référentiel (créé en brouillon s'il n'existe pas). */
  created?: true
  synonyms?: string[]
  variants?: string[]
}
type Detail = [relation: Collection, term: string, variant: string | null, conditions: string[]]
type ProductSeed = [slug: string, relations: Record<Collection, string[]>, details: Detail[]]

const TERMS: Record<Collection, TermSeed[]> = {
  materials: [
    { slug: 'couche-mat', title: 'Couché mat', group: 'papier' },
    { slug: 'couche-brillant', title: 'Couché brillant', group: 'papier' },
    { slug: 'offset', title: 'Papier offset', from: 'Offset', group: 'papier', synonyms: ['Offset', 'Papier offset non couché'] },
    { slug: 'bristol', title: 'Bristol', group: 'papier' },
    { slug: 'kraft', title: 'Kraft', group: 'papier', synonyms: ['Papier kraft'] },
    { slug: 'recycle', title: 'Papier recyclé', from: 'Recyclé', group: 'papier', synonyms: ['Recyclé'] },
    { slug: 'texture', title: 'Papier texturé', from: 'Texturé', group: 'papier', synonyms: ['Texturé'] },
    { slug: 'autocollant', title: 'Autocollant', group: 'papier', synonyms: ['Papier adhésif'] },
    { slug: 'papier-synthetique', title: 'Papier synthétique', group: 'papier' },
    { slug: 'carton-compact', title: 'Carton compact', group: 'carton' },
    { slug: 'carton-ondule', title: 'Carton ondulé', group: 'carton' },
    { slug: 'microcannelure', title: 'Microcannelure', group: 'carton' },
    { slug: 'carton-gris', title: 'Carton gris', group: 'carton' },
    { slug: 'carton-kraft', title: 'Carton kraft', group: 'carton' },
    { slug: 'vinyle', title: 'Vinyle', group: 'supports_souples', synonyms: ['Vinyle adhésif'], variants: ['monomère', 'polymère', 'coulé', 'opaque', 'microperforé'] },
    { slug: 'bache', title: 'Bâche', group: 'supports_souples', variants: ['PVC', 'mesh'] },
    { slug: 'toile', title: 'Toile', group: 'supports_souples' },
    { slug: 'textile', title: 'Textile', group: 'supports_souples', variants: ['polyester', 'coton', 'coton piqué', 'mélange'] },
    { slug: 'film-transparent', title: 'Film transparent', group: 'supports_souples', variants: ['adhésif'] },
    { slug: 'pvc-forex', title: 'PVC expansé', from: 'PVC Forex', group: 'supports_rigides', synonyms: ['PVC Forex', 'PVC'] },
    { slug: 'plexiglas', title: 'Plexiglas', group: 'supports_rigides' },
    { slug: 'dibond', title: 'Aluminium composite', from: 'Dibond', group: 'supports_rigides', synonyms: ['Dibond'] },
    { slug: 'akilux', title: 'Polypropylène alvéolaire', from: 'Akilux', group: 'supports_rigides', synonyms: ['Akilux'] },
    { slug: 'carton-plume', title: 'Carton plume', group: 'supports_rigides' },
    { slug: 'bois', title: 'Bois', group: 'supports_rigides' },
    { slug: 'metal', title: 'Métal', group: 'supports_rigides', variants: ['aluminium', 'inox'] },
    { slug: 'papier-autocopiant', title: 'Papier autocopiant', group: 'papier', created: true, synonyms: ['Autocopiant'] },
    { slug: 'papier-journal', title: 'Papier journal', group: 'papier', created: true },
    { slug: 'papier-affiche', title: 'Papier affiche', group: 'papier', created: true },
    { slug: 'papier-photo', title: 'Papier photo', group: 'papier', created: true },
    { slug: 'papier-de-soie', title: 'Papier de soie', group: 'papier', created: true },
    { slug: 'papier-mural', title: 'Papier mural', group: 'papier', created: true },
    { slug: 'film-polypropylene', title: 'Film polypropylène', group: 'supports_souples', created: true, synonyms: ['Film PP'] },
    { slug: 'film-depoli', title: 'Film dépoli', group: 'supports_souples', created: true },
    { slug: 'film-de-sol', title: 'Film de sol', group: 'supports_souples', created: true },
    { slug: 'film-mural', title: 'Film mural', group: 'supports_souples', created: true },
    { slug: 'film-roll-up', title: 'Film roll-up', group: 'supports_souples', created: true },
    { slug: 'film-destructible', title: 'Film destructible', group: 'supports_souples', created: true },
    { slug: 'support-photoluminescent', title: 'Support photoluminescent', group: 'supports_rigides', created: true },
    { slug: 'ceramique', title: 'Céramique', group: 'supports_rigides', created: true },
    { slug: 'plastique', title: 'Plastique', group: 'supports_rigides', created: true, variants: ['PET'] },
  ],
  finishes: [
    { slug: 'pelliculage-mat', title: 'Pelliculage mat', group: 'pelliculage', variants: ['lamination'] },
    { slug: 'pelliculage-brillant', title: 'Pelliculage brillant', group: 'pelliculage', variants: ['lamination'] },
    { slug: 'pelliculage-soft-touch', title: 'Pelliculage soft touch', group: 'pelliculage' },
    { slug: 'pelliculage-anti-rayures', title: 'Pelliculage anti-rayures', group: 'pelliculage' },
    { slug: 'vernis-machine', title: 'Vernis machine', group: 'vernis' },
    { slug: 'vernis-uv', title: 'Vernis UV', group: 'vernis' },
    { slug: 'vernis-selectif', title: 'Vernis sélectif', group: 'vernis' },
    { slug: 'vernis-selectif-3d', title: 'Vernis sélectif 3D', group: 'vernis' },
    { slug: 'dorure-a-chaud', title: 'Dorure à chaud', group: 'ennoblissement' },
    { slug: 'dorure-argent', title: 'Dorure argent', group: 'ennoblissement' },
    { slug: 'gaufrage', title: 'Gaufrage', group: 'ennoblissement' },
    { slug: 'debossage', title: 'Débossage', group: 'ennoblissement' },
    { slug: 'marquage-holographique', title: 'Marquage holographique', group: 'ennoblissement' },
    { slug: 'coupe-droite', title: 'Coupe droite', group: 'decoupe', synonyms: ['Coupe'] },
    { slug: 'coins-arrondis', title: 'Coins arrondis', group: 'decoupe' },
    { slug: 'forme-personnalisee', title: 'Forme personnalisée', group: 'decoupe', synonyms: ['Découpe contour'] },
    { slug: 'decoupe-laser', title: 'Découpe laser', group: 'decoupe' },
    { slug: 'mi-chair', title: 'Mi-chair', group: 'decoupe', synonyms: ['Découpe mi-chair'] },
    { slug: 'agrafage', title: 'Agrafage', group: 'reliure' },
    { slug: 'dos-carre-colle', title: 'Dos carré collé', group: 'reliure', synonyms: ['Dos collé'] },
    { slug: 'spirale', title: 'Spirale', group: 'reliure' },
    { slug: 'couture', title: 'Couture', group: 'reliure' },
    { slug: 'wire-o', title: 'Wire-O', group: 'reliure' },
    { slug: 'couverture-rigide', title: 'Couverture rigide', group: 'reliure', synonyms: ['Reliure rigide'] },
    { slug: 'pliage', title: 'Pliage', group: 'faconnage', created: true },
    { slug: 'rainage', title: 'Rainage', group: 'faconnage', created: true },
    { slug: 'perforation', title: 'Perforation', group: 'faconnage', created: true },
    { slug: 'percage', title: 'Perçage', group: 'faconnage', created: true },
    { slug: 'numerotation', title: 'Numérotation', group: 'faconnage', created: true },
    { slug: 'collage', title: 'Collage', group: 'faconnage', created: true },
    { slug: 'assemblage', title: 'Assemblage', group: 'faconnage', created: true, synonyms: ['Montage'], variants: ['montage poignées', 'montage cassette', 'montage attache'] },
    { slug: 'ourlets', title: 'Ourlets', group: 'faconnage', created: true },
    { slug: 'oeillets', title: 'Œillets', group: 'faconnage', created: true },
    { slug: 'fourreaux', title: 'Fourreaux', group: 'faconnage', created: true },
    { slug: 'renforts', title: 'Renforts', group: 'faconnage', created: true },
    { slug: 'collage-en-tete', title: 'Collage en tête', group: 'reliure', created: true },
    { slug: 'decoupe-numerique', title: 'Découpe numérique', group: 'decoupe', created: true },
    { slug: 'protection-antiderapante', title: 'Protection antidérapante', group: 'pelliculage', created: true, variants: ['lamination'] },
  ],
  technologies: [
    { slug: 'impression-offset', title: 'Impression offset', synonyms: ['Offset'] },
    { slug: 'impression-numerique', title: 'Impression numérique', synonyms: ['Numérique'], variants: ['textile'] },
    { slug: 'impression-grand-format', title: 'Impression grand format', synonyms: ['Numérique grand format'] },
    { slug: 'impression-sur-supports-rigides', title: 'Impression sur supports rigides' },
    { slug: 'serigraphie', title: 'Sérigraphie' },
    { slug: 'flexographie', title: 'Flexographie' },
    { slug: 'impression-uv', title: 'Impression UV', synonyms: ['UV'] },
    { slug: 'sublimation', title: 'Sublimation' },
    { slug: 'tampographie', title: 'Tampographie', created: true },
    { slug: 'gravure', title: 'Gravure', created: true },
    { slug: 'transfert-textile', title: 'Transfert textile', created: true },
    { slug: 'broderie', title: 'Broderie', created: true },
  ],
}

const PRODUCTS: ProductSeed[] = [
  [
    'cartes-de-visite',
    { materials: ['offset', 'texture', 'couche-mat', 'couche-brillant'], finishes: ['gaufrage', 'pelliculage-mat', 'pelliculage-brillant', 'dorure-a-chaud'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'papier-a-en-tete',
    { materials: ['offset'], finishes: ['coupe-droite'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'enveloppes',
    { materials: ['offset', 'kraft'], finishes: [], technologies: ['impression-offset', 'impression-numerique'] },
    [
      ['technologies', 'impression-offset', null, ['zones_accessibles']],
      ['technologies', 'impression-numerique', null, ['zones_accessibles']],
    ],
  ],
  [
    'chemises-a-rabats',
    { materials: ['carton-compact'], finishes: ['rainage', 'forme-personnalisee', 'pelliculage-mat', 'pelliculage-brillant'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'blocs-notes',
    { materials: ['offset', 'carton-gris'], finishes: ['collage-en-tete', 'coupe-droite'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'carnets-personnalises',
    { materials: ['offset', 'carton-compact'], finishes: ['couture', 'spirale', 'dorure-a-chaud'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'factures-et-bons',
    { materials: ['offset', 'papier-autocopiant'], finishes: ['coupe-droite', 'numerotation', 'assemblage'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'formulaires-autocopiants',
    { materials: ['papier-autocopiant'], finishes: ['assemblage', 'collage', 'numerotation'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'calendriers',
    { materials: ['couche-mat', 'couche-brillant', 'carton-gris'], finishes: ['spirale', 'rainage'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'agendas',
    { materials: ['offset', 'carton-compact'], finishes: ['couture', 'spirale', 'dorure-a-chaud'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'flyers',
    { materials: ['offset', 'couche-mat', 'couche-brillant'], finishes: ['coupe-droite', 'pelliculage-mat', 'pelliculage-brillant'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'depliants',
    { materials: ['offset', 'couche-mat', 'couche-brillant'], finishes: ['rainage', 'pliage'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'plaquettes-commerciales',
    { materials: ['couche-mat', 'couche-brillant', 'carton-compact'], finishes: ['pliage', 'agrafage', 'pelliculage-mat', 'pelliculage-brillant'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'brochures',
    { materials: ['offset', 'couche-mat', 'couche-brillant'], finishes: ['agrafage', 'dos-carre-colle', 'pelliculage-mat', 'pelliculage-brillant'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'catalogues',
    { materials: ['offset', 'couche-mat', 'couche-brillant'], finishes: ['dos-carre-colle', 'couture', 'spirale'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'fiches-produits',
    { materials: ['offset', 'couche-mat', 'couche-brillant'], finishes: ['coupe-droite', 'pelliculage-mat', 'pelliculage-brillant'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'prospectus',
    { materials: ['offset', 'couche-mat', 'couche-brillant'], finishes: ['coupe-droite', 'pliage'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'coupons',
    { materials: ['offset', 'couche-mat', 'couche-brillant'], finishes: ['perforation', 'coupe-droite', 'numerotation'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'cartes-promotionnelles',
    { materials: ['bristol', 'carton-compact'], finishes: ['coins-arrondis', 'coupe-droite', 'pelliculage-mat', 'pelliculage-brillant'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'mailings-imprimes',
    { materials: ['offset', 'couche-mat', 'couche-brillant'], finishes: ['pliage', 'coupe-droite'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'livres',
    { materials: ['offset', 'couche-mat', 'couche-brillant', 'carton-compact'], finishes: ['dos-carre-colle', 'couture'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'magazines',
    { materials: ['offset', 'couche-mat', 'couche-brillant'], finishes: ['agrafage', 'dos-carre-colle'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'rapports-annuels',
    { materials: ['offset', 'couche-mat', 'couche-brillant'], finishes: ['dos-carre-colle', 'agrafage', 'pelliculage-mat', 'pelliculage-brillant'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'rapports-institutionnels',
    { materials: ['offset', 'couche-mat', 'couche-brillant'], finishes: ['agrafage', 'dos-carre-colle'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'manuels',
    { materials: ['offset', 'couche-mat', 'couche-brillant'], finishes: ['spirale', 'dos-carre-colle'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'guides',
    { materials: ['offset', 'couche-mat', 'couche-brillant'], finishes: ['agrafage', 'spirale', 'pliage'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'livrets',
    { materials: ['offset', 'couche-mat', 'couche-brillant'], finishes: ['agrafage', 'pliage'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'journaux',
    { materials: ['papier-journal', 'offset'], finishes: ['pliage', 'coupe-droite'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'theses-et-memoires',
    { materials: ['offset', 'carton-compact', 'carton-gris'], finishes: ['dos-carre-colle', 'couverture-rigide'], technologies: ['impression-numerique', 'impression-offset'] },
    [],
  ],
  [
    'documents-de-formation',
    { materials: ['offset', 'carton-compact'], finishes: ['spirale', 'agrafage', 'perforation'], technologies: ['impression-numerique', 'impression-offset'] },
    [],
  ],
  [
    'boites-pliantes',
    { materials: ['carton-compact', 'microcannelure'], finishes: ['rainage', 'collage', 'forme-personnalisee'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'etuis-produits',
    { materials: ['carton-compact'], finishes: ['rainage', 'collage', 'forme-personnalisee'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'boites-alimentaires',
    { materials: [], finishes: ['rainage', 'collage', 'forme-personnalisee'], technologies: ['impression-offset', 'flexographie'] },
    [
      ['finishes', 'collage', null, ['adapte']],
    ],
  ],
  [
    'boites-cosmetiques',
    { materials: ['carton-compact'], finishes: ['gaufrage', 'dorure-a-chaud', 'pelliculage-mat', 'pelliculage-brillant', 'forme-personnalisee'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'boites-pharmaceutiques',
    { materials: ['carton-compact'], finishes: ['rainage', 'forme-personnalisee'], technologies: ['impression-offset', 'impression-numerique'] },
    [
      ['materials', 'carton-compact', null, ['specification_validee']],
    ],
  ],
  [
    'fourreaux',
    { materials: ['carton-compact', 'bristol'], finishes: ['rainage', 'collage', 'forme-personnalisee'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'pochettes',
    { materials: ['offset', 'kraft', 'carton-compact'], finishes: ['pliage', 'collage', 'forme-personnalisee'], technologies: ['impression-offset', 'flexographie', 'impression-numerique'] },
    [],
  ],
  [
    'sacs-en-papier',
    { materials: ['kraft', 'couche-mat', 'couche-brillant'], finishes: ['pliage', 'collage', 'assemblage'], technologies: ['impression-offset', 'flexographie'] },
    [
      ['finishes', 'assemblage', 'montage poignées', []],
    ],
  ],
  [
    'papier-d-emballage',
    { materials: ['kraft', 'papier-de-soie'], finishes: ['coupe-droite'], technologies: ['flexographie', 'impression-offset'] },
    [],
  ],
  [
    'packaging-sur-mesure',
    { materials: ['carton-compact', 'carton-ondule'], finishes: ['rainage', 'assemblage', 'forme-personnalisee'], technologies: ['impression-offset', 'impression-numerique', 'flexographie'] },
    [],
  ],
  [
    'etiquettes-produits',
    { materials: ['autocollant', 'film-polypropylene'], finishes: ['mi-chair', 'vernis-uv'], technologies: ['flexographie', 'impression-numerique'] },
    [],
  ],
  [
    'etiquettes-alimentaires',
    { materials: ['autocollant', 'film-polypropylene'], finishes: ['mi-chair'], technologies: ['flexographie', 'impression-numerique'] },
    [
      ['materials', 'film-polypropylene', null, ['specification_validee']],
    ],
  ],
  [
    'etiquettes-cosmetiques',
    { materials: ['film-polypropylene', 'autocollant'], finishes: ['mi-chair', 'vernis-uv', 'dorure-a-chaud'], technologies: ['flexographie', 'impression-numerique'] },
    [],
  ],
  [
    'etiquettes-pharmaceutiques',
    { materials: ['autocollant'], finishes: ['mi-chair'], technologies: ['flexographie', 'impression-numerique'] },
    [],
  ],
  [
    'etiquettes-en-rouleau',
    { materials: ['autocollant', 'film-polypropylene'], finishes: ['mi-chair'], technologies: ['flexographie', 'impression-numerique'] },
    [],
  ],
  [
    'etiquettes-en-planche',
    { materials: ['autocollant'], finishes: ['mi-chair'], technologies: ['impression-numerique', 'impression-offset'] },
    [],
  ],
  [
    'stickers-personnalises',
    { materials: ['autocollant', 'vinyle'], finishes: ['forme-personnalisee', 'mi-chair', 'pelliculage-mat', 'pelliculage-brillant'], technologies: ['impression-numerique', 'serigraphie'] },
    [],
  ],
  [
    'stickers-vitrine',
    { materials: ['vinyle', 'film-transparent'], finishes: ['forme-personnalisee', 'decoupe-numerique'], technologies: ['impression-numerique'] },
    [],
  ],
  [
    'etiquettes-transparentes',
    { materials: ['film-transparent'], finishes: ['mi-chair', 'vernis-uv'], technologies: ['impression-numerique'] },
    [
      ['materials', 'film-transparent', 'adhésif', []],
    ],
  ],
  [
    'etiquettes-de-securite',
    { materials: ['film-destructible'], finishes: ['numerotation', 'mi-chair'], technologies: ['impression-numerique', 'flexographie'] },
    [],
  ],
  [
    'presentoirs-de-comptoir',
    { materials: ['carton-compact', 'microcannelure', 'pvc-forex'], finishes: ['rainage', 'assemblage'], technologies: ['impression-offset', 'impression-grand-format'] },
    [],
  ],
  [
    'presentoirs-de-sol',
    { materials: ['carton-ondule', 'pvc-forex', 'bois'], finishes: ['assemblage'], technologies: ['impression-grand-format', 'impression-offset'] },
    [
      ['materials', 'bois', null, ['selon_etude']],
    ],
  ],
  [
    'stop-rayons',
    { materials: ['pvc-forex', 'plastique'], finishes: ['forme-personnalisee'], technologies: ['impression-numerique', 'impression-offset'] },
    [
      ['materials', 'plastique', 'PET', []],
    ],
  ],
  [
    'frontons',
    { materials: ['pvc-forex', 'carton-plume'], finishes: ['assemblage'], technologies: ['impression-grand-format'] },
    [],
  ],
  [
    'totems',
    { materials: ['pvc-forex', 'dibond'], finishes: ['assemblage'], technologies: ['impression-grand-format', 'impression-uv'] },
    [],
  ],
  [
    'chevalets',
    { materials: ['pvc-forex', 'metal'], finishes: ['pliage', 'assemblage'], technologies: ['impression-numerique', 'impression-offset'] },
    [
      ['materials', 'metal', 'aluminium', ['selon_structure']],
    ],
  ],
  [
    'kakemonos',
    { materials: ['textile', 'bache'], finishes: ['ourlets', 'fourreaux'], technologies: ['impression-grand-format', 'sublimation'] },
    [],
  ],
  [
    'roll-ups',
    { materials: ['film-roll-up', 'textile'], finishes: ['coupe-droite', 'assemblage'], technologies: ['impression-grand-format'] },
    [
      ['materials', 'textile', null, ['adapte']],
      ['finishes', 'assemblage', 'montage cassette', []],
    ],
  ],
  [
    'displays',
    { materials: ['pvc-forex', 'plexiglas'], finishes: ['pliage', 'assemblage'], technologies: ['impression-numerique', 'impression-uv'] },
    [],
  ],
  [
    'habillage-de-lineaires',
    { materials: ['pvc-forex', 'vinyle'], finishes: ['assemblage'], technologies: ['impression-grand-format'] },
    [],
  ],
  [
    'affiches',
    { materials: ['papier-affiche', 'couche-mat', 'couche-brillant'], finishes: ['coupe-droite'], technologies: ['impression-grand-format', 'impression-offset'] },
    [],
  ],
  [
    'posters',
    { materials: ['papier-photo', 'couche-mat', 'couche-brillant'], finishes: ['coupe-droite', 'pelliculage-mat', 'pelliculage-brillant'], technologies: ['impression-grand-format'] },
    [],
  ],
  [
    'baches',
    { materials: ['bache'], finishes: ['ourlets', 'oeillets', 'renforts'], technologies: ['impression-grand-format'] },
    [
      ['materials', 'bache', 'PVC', []],
      ['materials', 'bache', 'mesh', []],
    ],
  ],
  [
    'banderoles',
    { materials: ['bache', 'textile'], finishes: ['ourlets', 'oeillets', 'fourreaux'], technologies: ['impression-grand-format', 'sublimation'] },
    [
      ['materials', 'bache', 'PVC', []],
    ],
  ],
  [
    'panneaux-publicitaires',
    { materials: ['pvc-forex', 'dibond', 'akilux'], finishes: ['percage'], technologies: ['impression-uv', 'impression-grand-format'] },
    [],
  ],
  [
    'vinyles-adhesifs',
    { materials: ['vinyle'], finishes: ['decoupe-numerique', 'pelliculage-mat', 'pelliculage-brillant'], technologies: ['impression-grand-format'] },
    [
      ['materials', 'vinyle', 'monomère', []],
      ['materials', 'vinyle', 'polymère', []],
      ['materials', 'vinyle', 'coulé', []],
      ['finishes', 'pelliculage-mat', 'lamination', []],
      ['finishes', 'pelliculage-brillant', 'lamination', []],
    ],
  ],
  [
    'habillage-de-vitrines',
    { materials: ['vinyle', 'film-depoli'], finishes: ['pelliculage-mat', 'pelliculage-brillant'], technologies: ['impression-grand-format'] },
    [
      ['materials', 'vinyle', 'opaque', []],
      ['materials', 'vinyle', 'microperforé', []],
      ['finishes', 'pelliculage-mat', 'lamination', []],
      ['finishes', 'pelliculage-brillant', 'lamination', []],
    ],
  ],
  [
    'habillage-mural',
    { materials: ['film-mural', 'papier-mural'], finishes: [], technologies: ['impression-grand-format'] },
    [],
  ],
  [
    'habillage-de-vehicules',
    { materials: ['vinyle'], finishes: ['decoupe-numerique', 'pelliculage-mat', 'pelliculage-brillant'], technologies: ['impression-grand-format'] },
    [
      ['materials', 'vinyle', 'polymère', []],
      ['materials', 'vinyle', 'coulé', []],
      ['finishes', 'pelliculage-mat', 'lamination', []],
      ['finishes', 'pelliculage-brillant', 'lamination', []],
    ],
  ],
  [
    'impression-evenementielle',
    { materials: ['textile', 'bache'], finishes: ['ourlets', 'assemblage'], technologies: ['impression-grand-format', 'impression-offset'] },
    [],
  ],
  [
    'enseignes',
    { materials: ['dibond', 'plexiglas', 'metal'], finishes: ['assemblage', 'decoupe-numerique'], technologies: ['impression-uv'] },
    [],
  ],
  [
    'plaques-professionnelles',
    { materials: ['plexiglas', 'dibond', 'metal'], finishes: ['percage'], technologies: ['gravure', 'impression-uv'] },
    [],
  ],
  [
    'signaletique-interieure',
    { materials: ['pvc-forex', 'plexiglas', 'dibond'], finishes: ['percage'], technologies: ['impression-uv', 'impression-grand-format'] },
    [],
  ],
  [
    'signaletique-exterieure',
    { materials: ['dibond', 'metal', 'pvc-forex'], finishes: ['percage'], technologies: ['impression-uv', 'impression-grand-format'] },
    [
      ['materials', 'pvc-forex', null, ['adapte']],
    ],
  ],
  [
    'signaletique-directionnelle',
    { materials: ['pvc-forex', 'dibond', 'plexiglas'], finishes: ['percage'], technologies: ['impression-uv', 'impression-grand-format'] },
    [],
  ],
  [
    'signaletique-de-securite',
    { materials: ['pvc-forex', 'metal', 'support-photoluminescent'], finishes: [], technologies: ['impression-uv', 'serigraphie'] },
    [
      ['materials', 'metal', 'aluminium', []],
    ],
  ],
  [
    'panneaux-de-chantier',
    { materials: ['akilux', 'dibond', 'pvc-forex'], finishes: ['percage'], technologies: ['impression-uv', 'impression-grand-format'] },
    [],
  ],
  [
    'marquage-au-sol',
    { materials: ['film-de-sol'], finishes: ['protection-antiderapante', 'decoupe-numerique'], technologies: ['impression-numerique'] },
    [
      ['finishes', 'protection-antiderapante', 'lamination', []],
    ],
  ],
  [
    'signaletique-sur-mesure',
    { materials: ['pvc-forex', 'plexiglas', 'metal', 'dibond'], finishes: ['assemblage'], technologies: ['impression-uv', 'impression-grand-format', 'gravure'] },
    [],
  ],
  [
    'coffrets-cadeaux-d-entreprise',
    { materials: [], finishes: ['assemblage'], technologies: ['impression-offset', 'impression-numerique'] },
    [],
  ],
  [
    'batteries-externes-personnalisees',
    { materials: ['plastique', 'metal'], finishes: [], technologies: ['tampographie', 'impression-uv'] },
    [
      ['materials', 'plastique', null, ['selon_reference']],
      ['materials', 'metal', null, ['selon_reference']],
    ],
  ],
  [
    'parapluies-personnalises',
    { materials: ['textile', 'metal'], finishes: [], technologies: ['serigraphie', 'transfert-textile'] },
    [
      ['materials', 'metal', null, ['selon_modele']],
    ],
  ],
  [
    'lanyards-et-tours-de-cou',
    { materials: ['textile'], finishes: ['assemblage'], technologies: ['sublimation', 'serigraphie'] },
    [
      ['materials', 'textile', 'polyester', []],
      ['finishes', 'assemblage', 'montage attache', []],
    ],
  ],
  [
    'cles-usb-personnalisees',
    { materials: ['plastique', 'metal', 'bois'], finishes: [], technologies: ['tampographie', 'gravure', 'impression-uv'] },
    [
      ['materials', 'plastique', null, ['selon_modele']],
      ['materials', 'metal', null, ['selon_modele']],
      ['materials', 'bois', null, ['selon_modele']],
    ],
  ],
  [
    'porte-cles-personnalises',
    { materials: ['metal', 'plastique', 'textile'], finishes: ['assemblage'], technologies: ['gravure', 'tampographie', 'impression-uv'] },
    [
      ['materials', 'metal', null, ['selon_modele']],
      ['materials', 'plastique', null, ['selon_modele']],
      ['materials', 'textile', null, ['selon_modele']],
    ],
  ],
  [
    'casquettes-personnalisees',
    { materials: ['textile'], finishes: [], technologies: ['broderie', 'transfert-textile', 'serigraphie'] },
    [
      ['materials', 'textile', 'coton', ['selon_modele']],
      ['materials', 'textile', 'polyester', ['selon_modele']],
    ],
  ],
  [
    'polos-personnalises',
    { materials: ['textile'], finishes: [], technologies: ['broderie', 'transfert-textile', 'serigraphie'] },
    [
      ['materials', 'textile', 'coton piqué', ['selon_modele']],
      ['materials', 'textile', 'polyester', ['selon_modele']],
      ['materials', 'textile', 'mélange', ['selon_modele']],
    ],
  ],
  [
    't-shirts-personnalises',
    { materials: ['textile'], finishes: [], technologies: ['serigraphie', 'transfert-textile', 'impression-numerique'] },
    [
      ['materials', 'textile', 'coton', ['selon_modele']],
      ['materials', 'textile', 'polyester', ['selon_modele']],
      ['technologies', 'impression-numerique', 'textile', []],
    ],
  ],
  [
    'tote-bags-personnalises',
    { materials: ['textile', 'toile'], finishes: [], technologies: ['serigraphie', 'transfert-textile'] },
    [
      ['materials', 'textile', 'coton', ['selon_modele']],
      ['materials', 'textile', 'polyester', ['selon_modele']],
      ['materials', 'toile', null, ['selon_modele']],
    ],
  ],
  [
    'gourdes-et-bouteilles-personnalisees',
    { materials: ['metal', 'plastique'], finishes: [], technologies: ['gravure', 'tampographie', 'impression-uv'] },
    [
      ['materials', 'metal', 'inox', ['selon_reference']],
      ['materials', 'metal', 'aluminium', ['selon_reference']],
      ['materials', 'plastique', null, ['selon_reference']],
    ],
  ],
  [
    'mugs-personnalises',
    { materials: ['ceramique', 'metal'], finishes: [], technologies: ['sublimation', 'tampographie'] },
    [
      ['materials', 'ceramique', null, ['selon_modele']],
      ['materials', 'metal', null, ['selon_modele']],
    ],
  ],
  [
    'stylos-personnalises',
    { materials: ['plastique', 'metal'], finishes: [], technologies: ['tampographie', 'gravure', 'impression-uv'] },
    [
      ['materials', 'plastique', null, ['selon_modele']],
      ['materials', 'metal', null, ['selon_modele']],
    ],
  ],
]

const COLLECTIONS: Collection[] = ['materials', 'finishes', 'technologies']
type Row = { id: number }

/** Identifiant d'une ligne de tableau Payload (24 caractères hexadécimaux, comme ObjectId). */
const rowId = () => randomBytes(12).toString('hex')

export async function up({ db, payload }: MigrateUpArgs): Promise<void> {
  const id = sql.identifier
  const now = new Date().toISOString()
  const log = { created: 0, renamed: 0, synonyms: 0, variants: 0, kept: [] as string[] }
  const termIds: Record<Collection, Map<string, number>> = {
    materials: new Map(),
    finishes: new Map(),
    technologies: new Map(),
  }

  // --- Termes ------------------------------------------------------------------------------------
  for (const collection of COLLECTIONS) {
    const versions = `_${collection}_v`
    const grouped = collection !== 'technologies'
    for (const term of TERMS[collection]) {
      const existing = await db.execute(sql`
        SELECT id, title FROM ${id(collection)} WHERE slug = ${term.slug}
        UNION SELECT parent_id, version_title FROM ${id(versions)}
          WHERE version_slug = ${term.slug} AND latest
        LIMIT 1`)
      let found = existing.rows[0] as (Row & { title: string | null }) | undefined
      if (!found && term.created) {
        const inserted = await db.execute(
          grouped
            ? sql`INSERT INTO ${id(collection)} (title, slug, "group", _status, created_at, updated_at)
                VALUES (${term.title}, ${term.slug}, ${term.group}, 'draft', ${now}, ${now}) RETURNING id`
            : sql`INSERT INTO ${id(collection)} (title, slug, _status, created_at, updated_at)
                VALUES (${term.title}, ${term.slug}, 'draft', ${now}, ${now}) RETURNING id`,
        )
        const newId = (inserted.rows[0] as Row).id
        await db.execute(
          grouped
            ? sql`INSERT INTO ${id(versions)} (parent_id, version_title, version_slug, version_group,
                  version__status, version_created_at, version_updated_at, created_at, updated_at, latest)
                VALUES (${newId}, ${term.title}, ${term.slug}, ${term.group}, 'draft', ${now}, ${now},
                  ${now}, ${now}, true)`
            : sql`INSERT INTO ${id(versions)} (parent_id, version_title, version_slug,
                  version__status, version_created_at, version_updated_at, created_at, updated_at, latest)
                VALUES (${newId}, ${term.title}, ${term.slug}, 'draft', ${now}, ${now}, ${now}, ${now}, true)`,
        )
        found = { id: newId, title: term.title }
        log.created += 1
      }
      if (!found) {
        log.kept.push(`${collection}/${term.slug} absent`)
        continue
      }
      termIds[collection].set(term.slug, found.id)
      const latest = await db.execute(
        sql`SELECT id FROM ${id(versions)} WHERE parent_id = ${found.id} AND latest ORDER BY id DESC LIMIT 1`,
      )
      const version = latest.rows[0] as Row | undefined

      if (term.from) {
        const renamed = await db.execute(sql`
          UPDATE ${id(collection)} SET title = ${term.title}, updated_at = ${now}
          WHERE id = ${found.id} AND title = ${term.from} RETURNING id`)
        await db.execute(sql`
          UPDATE ${id(versions)} SET version_title = ${term.title}, updated_at = ${now}
          WHERE id = ${version?.id ?? -1} AND version_title = ${term.from}`)
        if (renamed.rows.length > 0) log.renamed += 1
        else if (found.title !== term.title) log.kept.push(`${collection}/${term.slug} libellé modifié dans l'admin`)
      }

      // Synonymes puis variantes : ajoutés seulement à un terme qui n'en a aucun.
      for (const [field, values] of [
        ['synonyms', term.synonyms],
        ['variants', term.variants],
      ] as const) {
        if (!values?.length) continue
        const table = `${collection}_${field}`
        const versionTable = `${versions}_version_${field}`
        const filled = await db.execute(sql`
          SELECT 1 FROM ${id(table)} WHERE _parent_id = ${found.id}
          UNION ALL SELECT 1 FROM ${id(versionTable)} WHERE _parent_id = ${version?.id ?? -1}
          LIMIT 1`)
        if (filled.rows.length > 0) {
          log.kept.push(`${collection}/${term.slug} ${field} déjà renseignés`)
          continue
        }
        for (const [index, value] of values.entries()) {
          const uuid = rowId()
          await db.execute(sql`
            INSERT INTO ${id(table)} (_order, _parent_id, id, value)
            VALUES (${index + 1}, ${found.id}, ${uuid}, ${value})`)
          if (version) {
            await db.execute(sql`
              INSERT INTO ${id(versionTable)} (_order, _parent_id, value, _uuid)
              VALUES (${index + 1}, ${version.id}, ${value}, ${uuid})`)
          }
        }
        log[field] += 1
      }
    }
  }

  // --- Relations et précisions des fiches ----------------------------------------------------------
  const products = new Map<string, number>()
  const found = await db.execute(sql`SELECT id, slug FROM products`)
  for (const row of found.rows as (Row & { slug: string })[]) products.set(row.slug, row.id)

  let completed = 0
  let kept = 0
  let relations = 0
  let details = 0
  const missing: string[] = []
  for (const [slug, linked, rows] of PRODUCTS) {
    const productId = products.get(slug)
    if (productId === undefined) {
      missing.push(slug)
      continue
    }
    const latest = await db.execute(
      sql`SELECT id FROM _products_v WHERE parent_id = ${productId} AND latest ORDER BY id DESC LIMIT 1`,
    )
    const version = latest.rows[0] as Row | undefined
    const versionId = version?.id ?? -1
    const existing = await db.execute(sql`
      SELECT 1 FROM products_rels WHERE parent_id = ${productId}
        AND (path IN ('materials', 'finishes', 'technologies') OR path LIKE 'technicalDetails.%')
      UNION ALL SELECT 1 FROM _products_v_rels WHERE parent_id = ${versionId}
        AND (path IN ('version.materials', 'version.finishes', 'version.technologies')
          OR path LIKE 'version.technicalDetails.%')
      UNION ALL SELECT 1 FROM products_technical_details WHERE _parent_id = ${productId}
      UNION ALL SELECT 1 FROM _products_v_version_technical_details WHERE _parent_id = ${versionId}
      LIMIT 1`)
    if (existing.rows.length > 0) {
      kept += 1
      continue
    }
    const termId = (collection: Collection, term: string) => {
      const value = termIds[collection].get(term)
      if (value === undefined) missing.push(`${slug} → ${collection}/${term}`)
      return value
    }

    for (const collection of COLLECTIONS) {
      const column = id(`${collection}_id`)
      let order = 0
      for (const term of linked[collection]) {
        const target = termId(collection, term)
        if (target === undefined) continue
        order += 1
        relations += 1
        await db.execute(sql`
          INSERT INTO products_rels ("order", parent_id, path, ${column})
          VALUES (${order}, ${productId}, ${collection}, ${target})`)
        if (version) {
          await db.execute(sql`
            INSERT INTO _products_v_rels ("order", parent_id, path, ${column})
            VALUES (${order}, ${version.id}, ${`version.${collection}`}, ${target})`)
        }
      }
    }

    let index = 0
    for (const [collection, term, variant, conditions] of rows) {
      const target = termId(collection, term)
      if (target === undefined) continue
      const column = id(`${collection}_id`)
      const uuid = rowId()
      await db.execute(sql`
        INSERT INTO products_technical_details (_order, _parent_id, id, variant)
        VALUES (${index + 1}, ${productId}, ${uuid}, ${variant})`)
      await db.execute(sql`
        INSERT INTO products_rels (parent_id, path, ${column})
        VALUES (${productId}, ${`technicalDetails.${index}.term`}, ${target})`)
      for (const [position, condition] of conditions.entries()) {
        await db.execute(sql`
          INSERT INTO products_technical_details_conditions ("order", parent_id, value)
          VALUES (${position + 1}, ${uuid}, ${condition})`)
      }
      if (version) {
        const inserted = await db.execute(sql`
          INSERT INTO _products_v_version_technical_details (_order, _parent_id, variant, _uuid)
          VALUES (${index + 1}, ${version.id}, ${variant}, ${uuid}) RETURNING id`)
        const rowVersion = (inserted.rows[0] as Row).id
        await db.execute(sql`
          INSERT INTO _products_v_rels (parent_id, path, ${column})
          VALUES (${version.id}, ${`version.technicalDetails.${index}.term`}, ${target})`)
        for (const [position, condition] of conditions.entries()) {
          await db.execute(sql`
            INSERT INTO _products_v_version_technical_details_conditions ("order", parent_id, value)
            VALUES (${position + 1}, ${rowVersion}, ${condition})`)
        }
      }
      index += 1
      details += 1
    }

    await db.execute(sql`UPDATE products SET updated_at = ${now} WHERE id = ${productId}`)
    if (version) {
      await db.execute(
        sql`UPDATE _products_v SET updated_at = ${now}, version_updated_at = ${now} WHERE id = ${version.id}`,
      )
    }
    completed += 1
  }

  payload.logger.info(
    `Référentiel technique V2 : ${log.created} terme(s) créé(s) en brouillon, ${log.renamed} libellé(s) renommé(s), synonymes ajoutés à ${log.synonyms} terme(s), variantes à ${log.variants} terme(s).`,
  )
  payload.logger.info(
    `Relations techniques : ${completed} fiche(s) complétée(s) (${relations} relation(s), ${details} précision(s)), ${kept} fiche(s) déjà renseignée(s) laissée(s) telle(s) quelle(s).`,
  )
  if (log.kept.length > 0) payload.logger.info(`Laissés tels quels : ${log.kept.join(' ; ')}`)
  if (missing.length > 0) payload.logger.warn(`Absents, ignorés : ${missing.join(', ')}`)
}

/**
 * Sans effet volontairement : termes, relations et précisions ont pu être modifiés dans l'admin
 * depuis l'import. Les retirer détruirait du contenu ; toute suppression passe par l'admin, avec
 * l'accord du propriétaire.
 */
export async function down(_args: MigrateDownArgs): Promise<void> {}
