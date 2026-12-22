import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

import { buildSearchText } from '../lib/search'

/**
 * Goodies, famille standard (CDC Partie III §10 et Partie V, décision du 22/12/2026, MOD-002.A.R1).
 *
 * - Migration de données seule : aucun changement de schéma (modèle Products existant).
 * - Données figées dans ce fichier : noms et routes exacts du CDC, dans l'ordre du tableau.
 * - Idempotent par slug : crée uniquement ce qui manque, ne modifie jamais une fiche existante.
 * - Tout est créé en brouillon : rien n'est publié automatiquement.
 * - Aucune relation technique, aucun synonyme, aucun texte ni média déduits.
 */

const GOODIES = { slug: 'goodies', title: 'Goodies et objets publicitaires', order: 9 }

const PRODUCTS: [slug: string, title: string][] = [
  ['coffrets-cadeaux-d-entreprise', 'Coffrets cadeaux d’entreprise'],
  ['batteries-externes-personnalisees', 'Batteries externes personnalisées'],
  ['parapluies-personnalises', 'Parapluies personnalisés'],
  ['lanyards-et-tours-de-cou', 'Lanyards et tours de cou'],
  ['cles-usb-personnalisees', 'Clés USB personnalisées'],
  ['porte-cles-personnalises', 'Porte-clés personnalisés'],
  ['casquettes-personnalisees', 'Casquettes personnalisées'],
  ['polos-personnalises', 'Polos personnalisés'],
  ['t-shirts-personnalises', 'T-shirts personnalisés'],
  ['tote-bags-personnalises', 'Tote bags personnalisés'],
  ['gourdes-et-bouteilles-personnalisees', 'Gourdes et bouteilles personnalisées'],
  ['mugs-personnalises', 'Mugs personnalisés'],
  ['stylos-personnalises', 'Stylos personnalisés'],
]

// Les 79 produits du seed Phase 02 occupent les ordres 1 à 79 ; Goodies, neuvième famille, suit.
const FIRST_ORDER = 80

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
    table: 'categories' | 'products',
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

  const family = await ensure('categories', GOODIES)
  let created = 0
  for (const [index, [slug, title]] of PRODUCTS.entries()) {
    const product = await ensure('products', {
      slug,
      title,
      category: family.id,
      order: FIRST_ORDER + index,
      // Texte cherchable (nom seul, aucun synonyme) : même calcul que le hook du champ searchText.
      searchText: buildSearchText(title, []),
    })
    if (product.created) created += 1
  }

  payload.logger.info(
    `Goodies vérifiée : ${PRODUCTS.length} produits attendus, ${created} créé(s) en brouillon, ${PRODUCTS.length - created} déjà présent(s).`,
  )
}

/**
 * Sans effet volontairement : les fiches ont pu être éditées, liées ou publiées depuis leur création.
 * Les supprimer détruirait du contenu. Toute suppression passe par l'admin (contrôle des références).
 */
export async function down(_args: MigrateDownArgs): Promise<void> {}
