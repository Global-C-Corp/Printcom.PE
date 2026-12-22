import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

/**
 * Seed de la taxonomie validée (CDC v1.1, Partie III §10–11), décision propriétaire D1.
 *
 * - Données figées dans ce fichier : elles ne suivent pas les évolutions ultérieures du code.
 * - Idempotent par slug : crée uniquement ce qui manque, ne modifie jamais un terme existant.
 * - Tout est créé en brouillon : rien n'est publié automatiquement.
 * - Aucune relation technique (support, finition, technologie, tag) n'est déduite.
 * - Aucune donnée de démonstration.
 */

type Term = { slug: string; title: string; group?: string; description?: string }

// Familles et produits : noms et routes exacts du CDC (§10). Produits Goodies : migration phase05_goodies_products.
const FAMILIES: { slug: string; title: string; products: [slug: string, title: string][] }[] = [
  {
    slug: 'papeterie-d-entreprise',
    title: 'Papeterie d’entreprise',
    products: [
      ['cartes-de-visite', 'Cartes de visite'],
      ['papier-a-en-tete', 'Papier à en-tête'],
      ['enveloppes', 'Enveloppes'],
      ['chemises-a-rabats', 'Chemises à rabats'],
      ['blocs-notes', 'Blocs-notes'],
      ['carnets-personnalises', 'Carnets personnalisés'],
      ['factures-et-bons', 'Factures et bons'],
      ['formulaires-autocopiants', 'Formulaires autocopiants'],
      ['calendriers', 'Calendriers'],
      ['agendas', 'Agendas'],
    ],
  },
  {
    slug: 'supports-marketing',
    title: 'Supports marketing',
    products: [
      ['flyers', 'Flyers'],
      ['depliants', 'Dépliants'],
      ['plaquettes-commerciales', 'Plaquettes commerciales'],
      ['brochures', 'Brochures'],
      ['catalogues', 'Catalogues'],
      ['fiches-produits', 'Fiches produits'],
      ['prospectus', 'Prospectus'],
      ['coupons', 'Coupons'],
      ['cartes-promotionnelles', 'Cartes promotionnelles'],
      ['mailings-imprimes', 'Mailings imprimés'],
    ],
  },
  {
    slug: 'edition-et-documents',
    title: 'Édition et documents',
    products: [
      ['livres', 'Livres'],
      ['magazines', 'Magazines'],
      ['rapports-annuels', 'Rapports annuels'],
      ['rapports-institutionnels', 'Rapports institutionnels'],
      ['manuels', 'Manuels'],
      ['guides', 'Guides'],
      ['livrets', 'Livrets'],
      ['journaux', 'Journaux'],
      ['theses-et-memoires', 'Thèses et mémoires'],
      ['documents-de-formation', 'Documents de formation'],
    ],
  },
  {
    slug: 'packaging',
    title: 'Packaging',
    products: [
      ['boites-pliantes', 'Boîtes pliantes'],
      ['etuis-produits', 'Étuis produits'],
      ['boites-alimentaires', 'Boîtes alimentaires'],
      ['boites-cosmetiques', 'Boîtes cosmétiques'],
      ['boites-pharmaceutiques', 'Boîtes pharmaceutiques'],
      ['fourreaux', 'Fourreaux'],
      ['pochettes', 'Pochettes'],
      ['sacs-en-papier', 'Sacs en papier'],
      ['papier-d-emballage', 'Papier d’emballage'],
      ['packaging-sur-mesure', 'Packaging sur mesure'],
    ],
  },
  {
    slug: 'etiquettes-et-stickers',
    title: 'Étiquettes et stickers',
    products: [
      ['etiquettes-produits', 'Étiquettes produits'],
      ['etiquettes-alimentaires', 'Étiquettes alimentaires'],
      ['etiquettes-cosmetiques', 'Étiquettes cosmétiques'],
      ['etiquettes-pharmaceutiques', 'Étiquettes pharmaceutiques'],
      ['etiquettes-en-rouleau', 'Étiquettes en rouleau'],
      ['etiquettes-en-planche', 'Étiquettes en planche'],
      ['stickers-personnalises', 'Stickers personnalisés'],
      ['stickers-vitrine', 'Stickers vitrine'],
      ['etiquettes-transparentes', 'Étiquettes transparentes'],
      ['etiquettes-de-securite', 'Étiquettes de sécurité'],
    ],
  },
  {
    slug: 'plv-et-supports-de-vente',
    title: 'PLV et supports de vente',
    products: [
      ['presentoirs-de-comptoir', 'Présentoirs de comptoir'],
      ['presentoirs-de-sol', 'Présentoirs de sol'],
      ['stop-rayons', 'Stop-rayons'],
      ['frontons', 'Frontons'],
      ['totems', 'Totems'],
      ['chevalets', 'Chevalets'],
      ['kakemonos', 'Kakémonos'],
      ['roll-ups', 'Roll-ups'],
      ['displays', 'Displays'],
      ['habillage-de-lineaires', 'Habillage de linéaires'],
    ],
  },
  {
    slug: 'affichage-et-grand-format',
    title: 'Affichage et grand format',
    products: [
      ['affiches', 'Affiches'],
      ['posters', 'Posters'],
      ['baches', 'Bâches'],
      ['banderoles', 'Banderoles'],
      ['panneaux-publicitaires', 'Panneaux publicitaires'],
      ['vinyles-adhesifs', 'Vinyles adhésifs'],
      ['habillage-de-vitrines', 'Habillage de vitrines'],
      ['habillage-mural', 'Habillage mural'],
      ['habillage-de-vehicules', 'Habillage de véhicules'],
      ['impression-evenementielle', 'Impression événementielle'],
    ],
  },
  {
    slug: 'signaletique',
    title: 'Signalétique',
    products: [
      ['enseignes', 'Enseignes'],
      ['plaques-professionnelles', 'Plaques professionnelles'],
      ['signaletique-interieure', 'Signalétique intérieure'],
      ['signaletique-exterieure', 'Signalétique extérieure'],
      ['signaletique-directionnelle', 'Signalétique directionnelle'],
      ['signaletique-de-securite', 'Signalétique de sécurité'],
      ['panneaux-de-chantier', 'Panneaux de chantier'],
      ['marquage-au-sol', 'Marquage au sol'],
      ['signaletique-sur-mesure', 'Signalétique sur mesure'],
    ],
  },
  { slug: 'goodies', title: 'Goodies et objets publicitaires', products: [] },
]

// Supports et matériaux (§11).
const MATERIALS: Term[] = [
  ...[
    'Couché mat',
    'Couché brillant',
    'Offset',
    'Bristol',
    'Kraft',
    'Recyclé',
    'Texturé',
    'Autocollant',
    'Papier synthétique',
  ].map((title) => ({ title, group: 'papier' })),
  ...['Carton compact', 'Carton ondulé', 'Microcannelure', 'Carton gris', 'Carton kraft'].map(
    (title) => ({
      title,
      group: 'carton',
    }),
  ),
  ...['Vinyle', 'Bâche', 'Toile', 'Textile', 'Film transparent'].map((title) => ({
    title,
    group: 'supports_souples',
  })),
  ...['PVC Forex', 'Plexiglas', 'Dibond', 'Akilux', 'Carton plume', 'Bois', 'Métal'].map(
    (title) => ({
      title,
      group: 'supports_rigides',
    }),
  ),
].map((term) => ({ ...term, slug: toSlug(term.title) }))

// Finitions (§11).
const FINISHES: Term[] = [
  ...[
    'Pelliculage mat',
    'Pelliculage brillant',
    'Pelliculage soft touch',
    'Pelliculage anti-rayures',
  ].map((title) => ({
    title,
    group: 'pelliculage',
  })),
  ...['Vernis machine', 'Vernis UV', 'Vernis sélectif', 'Vernis sélectif 3D'].map((title) => ({
    title,
    group: 'vernis',
  })),
  ...['Dorure à chaud', 'Dorure argent', 'Gaufrage', 'Débossage', 'Marquage holographique'].map(
    (title) => ({
      title,
      group: 'ennoblissement',
    }),
  ),
  ...['Coupe droite', 'Coins arrondis', 'Forme personnalisée', 'Découpe laser', 'Mi-chair'].map(
    (title) => ({
      title,
      group: 'decoupe',
    }),
  ),
  ...['Agrafage', 'Dos carré collé', 'Spirale', 'Couture', 'Wire-O', 'Couverture rigide'].map(
    (title) => ({
      title,
      group: 'reliure',
    }),
  ),
].map((term) => ({ ...term, slug: toSlug(term.title) }))

// Technologies (§11).
const TECHNOLOGIES: Term[] = [
  'Impression offset',
  'Impression numérique',
  'Impression grand format',
  'Impression sur supports rigides',
  'Sérigraphie',
  'Flexographie',
  'Impression UV',
  'Sublimation',
].map((title) => ({ title, slug: toSlug(title) }))

// Tags contrôlés (§11) : libellés, slugs et descriptions du CDC. Quantité et délai : slugs dérivés
// des libellés (absents du CDC), sans seuil numérique ([À CONFIRMER]).
const TAGS: Term[] = [
  [
    'objectif',
    'Présenter',
    'presenter',
    'Expliquer une entreprise, une offre, un produit ou un contenu.',
  ],
  [
    'objectif',
    'Promouvoir',
    'promouvoir',
    'Attirer l’attention sur une offre, une opération ou un événement.',
  ],
  [
    'objectif',
    'Informer',
    'informer',
    'Transmettre des données, consignes ou éléments de référence.',
  ],
  [
    'objectif',
    'Identifier',
    'identifier',
    'Nommer une marque, un produit, un lieu ou un équipement.',
  ],
  ['objectif', 'Orienter', 'orienter', 'Aider une personne à se déplacer ou prendre une décision.'],
  [
    'objectif',
    'Protéger',
    'proteger',
    'Préserver un produit ou un document pendant son usage ou son transport.',
  ],
  ['objectif', 'Emballer', 'emballer', 'Contenir, présenter ou remettre un produit.'],
  [
    'objectif',
    'Organiser',
    'organiser',
    'Regrouper des documents, pages, produits ou informations.',
  ],
  [
    'objectif',
    'Déployer',
    'deployer',
    'Distribuer plusieurs supports, versions ou kits sur différents sites.',
  ],
  [
    'contexte',
    'Usage intérieur',
    'usage-interieur',
    'Support destiné principalement à un environnement intérieur.',
  ],
  [
    'contexte',
    'Usage extérieur',
    'usage-exterieur',
    'Support exposé à des conditions extérieures à préciser.',
  ],
  ['contexte', 'Usage temporaire', 'usage-temporaire', 'Installation ou campagne de courte durée.'],
  [
    'contexte',
    'Usage durable',
    'usage-durable',
    'Support destiné à une utilisation prolongée, selon matière confirmée.',
  ],
  [
    'contexte',
    'Manipulation fréquente',
    'manipulation-frequente',
    'Produit souvent touché, ouvert, transporté ou consulté.',
  ],
  ['contexte', 'Lecture à distance', 'lecture-distance', 'Message vu à plusieurs mètres.'],
  [
    'contexte',
    'Lecture rapprochée',
    'lecture-rapprochee',
    'Contenu lu en main ou à courte distance.',
  ],
  ['contexte', 'Multi-sites', 'multi-sites', 'Projet réparti sur plusieurs destinations.'],
  [
    'contexte',
    'Personnalisation variable',
    'personnalisation-variable',
    'Contenu qui change selon le destinataire, le site ou la version.',
  ],
  [
    'statut_fichier',
    'Fichier prêt',
    'fichier-pret',
    'Fichier annoncé comme final par le demandeur, sous réserve de contrôle.',
  ],
  [
    'statut_fichier',
    'Fichier à contrôler',
    'fichier-a-controler',
    'Fichier existant nécessitant une vérification.',
  ],
  [
    'statut_fichier',
    'Adaptation nécessaire',
    'adaptation-necessaire',
    'Fichier à redimensionner ou décliner.',
  ],
  [
    'statut_fichier',
    'Création nécessaire',
    'creation-necessaire',
    'Aucun fichier final n’est disponible.',
  ],
  [
    'statut_fichier',
    'Gabarit requis',
    'gabarit-requis',
    'Le produit nécessite un gabarit validé avant exécution.',
  ],
  [
    'statut_fichier',
    'BAT requis',
    'bat-requis',
    'Une validation formelle doit précéder la production.',
  ],
  ['quantite', 'Petite série', 'petite-serie', ''],
  ['quantite', 'Série intermédiaire', 'serie-intermediaire', ''],
  ['quantite', 'Volume important', 'volume-important', ''],
  ['delai', 'Standard', 'standard', ''],
  ['delai', 'Prioritaire', 'prioritaire', ''],
  ['delai', 'Urgent', 'urgent', ''],
  ['delai', 'Date impérative', 'date-imperative', ''],
].map(([group, title, slug, description]) => ({
  group,
  title,
  slug,
  description: description || undefined,
}))

// Collections commerciales initiales (§8, routes T6) : titres seuls, aucun contenu ni offre inventés.
const CAMPAIGNS: Term[] = [
  { slug: 'coupe-du-monde', title: 'Coupe du monde' },
  { slug: 'ramadan', title: 'Ramadan' },
  { slug: 'nouvel-an-amazigh', title: 'Nouvel An amazigh' },
  { slug: 'brand-activation', title: 'Brand Activation' },
]

function toSlug(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

type SeedCollection =
  'categories' | 'products' | 'materials' | 'finishes' | 'technologies' | 'tags' | 'campaigns'

/** Colonne SQL d'un champ fourni (relation `category` stockée dans `category_id`). */
const column = (key: string): string =>
  key === 'category' ? 'category_id' : key.replace(/[A-Z]/g, (char) => `_${char.toLowerCase()}`)

export async function up({ db, payload }: MigrateUpArgs): Promise<void> {
  /**
   * Renvoie l'id du terme existant (publié ou brouillon), sinon le crée en brouillon, avec sa version
   * la plus récente : résultat identique à un brouillon créé par l'API locale. Écriture SQL limitée
   * aux colonnes fournies, qui existent à cette étape de la chaîne de migrations : la migration reste
   * exécutable sur une base vierge quand des champs sont ajoutés plus tard à ces collections.
   */
  const ensure = async (
    table: SeedCollection,
    data: Record<string, string | number | undefined>,
  ): Promise<{ id: number; created: boolean }> => {
    const versions = sql.identifier(`_${table}_v`)
    const existing = await db.execute(sql`
      SELECT id FROM ${sql.identifier(table)} WHERE slug = ${data.slug}
      UNION SELECT parent_id FROM ${versions} WHERE version_slug = ${data.slug} AND latest
      LIMIT 1`)
    const found = existing.rows[0] as { id: number } | undefined
    if (found) return { id: found.id, created: false }
    const keys = Object.keys(data).filter((key) => data[key] !== undefined)
    const values = sql.join(keys.map((key) => sql`${data[key]}`), sql`, `)
    const now = new Date().toISOString()
    const inserted = await db.execute(sql`
      INSERT INTO ${sql.identifier(table)}
        (${sql.join(keys.map((key) => sql.identifier(column(key))), sql`, `)}, "_status", "created_at", "updated_at")
      VALUES (${values}, 'draft', ${now}, ${now}) RETURNING id`)
    const id = (inserted.rows[0] as { id: number }).id
    await db.execute(sql`
      INSERT INTO ${versions}
        ("parent_id", ${sql.join(keys.map((key) => sql.identifier(`version_${column(key)}`)), sql`, `)},
         "version__status", "version_created_at", "version_updated_at", "created_at", "updated_at", "latest")
      VALUES (${id}, ${values}, 'draft', ${now}, ${now}, ${now}, ${now}, true)`)
    return { id, created: true }
  }

  let productOrder = 0
  for (const [index, family] of FAMILIES.entries()) {
    const { id: categoryId } = await ensure('categories', {
      slug: family.slug,
      title: family.title,
      order: index + 1,
    })
    for (const [slug, title] of family.products) {
      productOrder += 1
      await ensure('products', { slug, title, category: categoryId, order: productOrder })
    }
  }
  for (const term of MATERIALS) await ensure('materials', term)
  for (const term of FINISHES) await ensure('finishes', term)
  for (const term of TECHNOLOGIES) await ensure('technologies', term)
  for (const term of TAGS) await ensure('tags', term)
  for (const term of CAMPAIGNS) await ensure('campaigns', term)

  payload.logger.info(
    `Taxonomie Partie III vérifiée : ${FAMILIES.length} familles, ${productOrder} produits, ${MATERIALS.length} supports, ${FINISHES.length} finitions, ${TECHNOLOGIES.length} technologies, ${TAGS.length} tags, ${CAMPAIGNS.length} collections.`,
  )
}

/**
 * Sans effet volontairement : les termes ont pu être édités, liés ou publiés depuis le seed.
 * Les supprimer détruirait du contenu. Toute suppression passe par l'admin (contrôle des références).
 */
export async function down(_args: MigrateDownArgs): Promise<void> {}
