import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

/**
 * Produits associés des 92 fiches produits V5.1 (CDC MOD-002.A.R2, décision du propriétaire du
 * 23/12/2026) : relations du fichier validé « PRINTCOM-92-produits-contenu-SEO-VALIDE », dans son
 * ordre.
 *
 * - Migration de données seule : aucun changement de schéma (relation `relatedProducts` existante).
 * - Une fiche n'est complétée que si ses produits associés sont vides, dans la fiche et dans sa
 *   dernière version : aucun lien saisi dans l'admin n'est remplacé. Idempotent.
 * - Statut de publication inchangé : le site n'affiche que les produits associés publiés.
 * - Lien vers un produit absent de la base : ignoré et signalé dans le journal.
 */
const RELATED: [slug: string, related: string[]][] = [
  ['cartes-de-visite', ['papier-a-en-tete', 'enveloppes', 'chemises-a-rabats']],
  ['papier-a-en-tete', ['cartes-de-visite', 'enveloppes', 'chemises-a-rabats']],
  ['enveloppes', ['papier-a-en-tete', 'factures-et-bons', 'mailings-imprimes']],
  ['chemises-a-rabats', ['cartes-de-visite', 'papier-a-en-tete', 'plaquettes-commerciales']],
  ['blocs-notes', ['carnets-personnalises', 'stylos-personnalises', 'documents-de-formation']],
  ['carnets-personnalises', ['blocs-notes', 'agendas', 'stylos-personnalises']],
  ['factures-et-bons', ['formulaires-autocopiants', 'papier-a-en-tete', 'enveloppes']],
  ['formulaires-autocopiants', ['factures-et-bons', 'blocs-notes', 'papier-a-en-tete']],
  ['calendriers', ['agendas', 'carnets-personnalises', 'coffrets-cadeaux-d-entreprise']],
  ['agendas', ['calendriers', 'carnets-personnalises', 'stylos-personnalises']],
  ['flyers', ['depliants', 'affiches', 'cartes-promotionnelles']],
  ['depliants', ['flyers', 'brochures', 'plaquettes-commerciales']],
  ['plaquettes-commerciales', ['chemises-a-rabats', 'fiches-produits', 'cartes-de-visite']],
  ['brochures', ['depliants', 'livrets', 'plaquettes-commerciales']],
  ['catalogues', ['fiches-produits', 'plaquettes-commerciales', 'brochures']],
  ['fiches-produits', ['catalogues', 'chemises-a-rabats', 'plaquettes-commerciales']],
  ['prospectus', ['flyers', 'coupons', 'mailings-imprimes']],
  ['coupons', ['cartes-promotionnelles', 'flyers', 'mailings-imprimes']],
  ['cartes-promotionnelles', ['coupons', 'flyers', 'cartes-de-visite']],
  ['mailings-imprimes', ['enveloppes', 'papier-a-en-tete', 'coupons']],
  ['livres', ['magazines', 'livrets', 'guides']],
  ['magazines', ['journaux', 'livres', 'brochures']],
  ['rapports-annuels', ['rapports-institutionnels', 'chemises-a-rabats', 'livres']],
  ['rapports-institutionnels', ['rapports-annuels', 'guides', 'brochures']],
  ['manuels', ['guides', 'documents-de-formation', 'fiches-produits']],
  ['guides', ['manuels', 'livrets', 'depliants']],
  ['livrets', ['brochures', 'guides', 'documents-de-formation']],
  ['journaux', ['magazines', 'rapports-institutionnels', 'prospectus']],
  ['theses-et-memoires', ['livres', 'rapports-institutionnels', 'documents-de-formation']],
  ['documents-de-formation', ['blocs-notes', 'manuels', 'chemises-a-rabats']],
  ['boites-pliantes', ['etuis-produits', 'etiquettes-produits', 'papier-d-emballage']],
  ['etuis-produits', ['boites-pliantes', 'etiquettes-produits', 'fourreaux']],
  ['boites-alimentaires', ['etiquettes-alimentaires', 'sacs-en-papier', 'papier-d-emballage']],
  [
    'boites-cosmetiques',
    ['etiquettes-cosmetiques', 'etuis-produits', 'coffrets-cadeaux-d-entreprise'],
  ],
  ['boites-pharmaceutiques', ['etiquettes-pharmaceutiques', 'etuis-produits', 'livrets']],
  ['fourreaux', ['boites-pliantes', 'etuis-produits', 'coffrets-cadeaux-d-entreprise']],
  ['pochettes', ['sacs-en-papier', 'etuis-produits', 'etiquettes-produits']],
  ['sacs-en-papier', ['papier-d-emballage', 'etiquettes-produits', 'boites-pliantes']],
  [
    'papier-d-emballage',
    ['sacs-en-papier', 'coffrets-cadeaux-d-entreprise', 'stickers-personnalises'],
  ],
  ['packaging-sur-mesure', ['boites-pliantes', 'etuis-produits', 'fourreaux']],
  ['etiquettes-produits', ['etiquettes-en-rouleau', 'etiquettes-en-planche', 'etuis-produits']],
  [
    'etiquettes-alimentaires',
    ['boites-alimentaires', 'etiquettes-en-rouleau', 'etiquettes-produits'],
  ],
  [
    'etiquettes-cosmetiques',
    ['boites-cosmetiques', 'etiquettes-transparentes', 'etiquettes-en-rouleau'],
  ],
  [
    'etiquettes-pharmaceutiques',
    ['boites-pharmaceutiques', 'etiquettes-de-securite', 'etiquettes-en-rouleau'],
  ],
  [
    'etiquettes-en-rouleau',
    ['etiquettes-produits', 'etiquettes-alimentaires', 'etiquettes-en-planche'],
  ],
  [
    'etiquettes-en-planche',
    ['etiquettes-en-rouleau', 'stickers-personnalises', 'etiquettes-produits'],
  ],
  [
    'stickers-personnalises',
    ['etiquettes-en-planche', 'stickers-vitrine', 'cartes-promotionnelles'],
  ],
  ['stickers-vitrine', ['habillage-de-vitrines', 'vinyles-adhesifs', 'affiches']],
  [
    'etiquettes-transparentes',
    ['etiquettes-cosmetiques', 'etiquettes-produits', 'etiquettes-en-rouleau'],
  ],
  [
    'etiquettes-de-securite',
    ['etiquettes-produits', 'etiquettes-pharmaceutiques', 'stickers-personnalises'],
  ],
  ['presentoirs-de-comptoir', ['stop-rayons', 'displays', 'cartes-promotionnelles']],
  ['presentoirs-de-sol', ['frontons', 'totems', 'habillage-de-lineaires']],
  ['stop-rayons', ['habillage-de-lineaires', 'frontons', 'coupons']],
  ['frontons', ['presentoirs-de-sol', 'habillage-de-lineaires', 'stop-rayons']],
  ['totems', ['signaletique-directionnelle', 'roll-ups', 'presentoirs-de-sol']],
  ['chevalets', ['affiches', 'presentoirs-de-comptoir', 'signaletique-directionnelle']],
  ['kakemonos', ['roll-ups', 'banderoles', 'totems']],
  ['roll-ups', ['kakemonos', 'totems', 'impression-evenementielle']],
  ['displays', ['presentoirs-de-comptoir', 'presentoirs-de-sol', 'chevalets']],
  ['habillage-de-lineaires', ['frontons', 'stop-rayons', 'presentoirs-de-sol']],
  ['affiches', ['flyers', 'posters', 'chevalets']],
  ['posters', ['affiches', 'habillage-mural', 'documents-de-formation']],
  ['baches', ['banderoles', 'panneaux-publicitaires', 'panneaux-de-chantier']],
  ['banderoles', ['baches', 'impression-evenementielle', 'kakemonos']],
  ['panneaux-publicitaires', ['baches', 'enseignes', 'panneaux-de-chantier']],
  ['vinyles-adhesifs', ['habillage-de-vitrines', 'habillage-de-vehicules', 'stickers-vitrine']],
  ['habillage-de-vitrines', ['stickers-vitrine', 'vinyles-adhesifs', 'enseignes']],
  ['habillage-mural', ['posters', 'signaletique-interieure', 'vinyles-adhesifs']],
  ['habillage-de-vehicules', ['vinyles-adhesifs', 'enseignes', 'cartes-de-visite']],
  ['impression-evenementielle', ['roll-ups', 'banderoles', 'signaletique-directionnelle']],
  ['enseignes', ['plaques-professionnelles', 'signaletique-exterieure', 'habillage-de-vitrines']],
  [
    'plaques-professionnelles',
    ['enseignes', 'signaletique-interieure', 'signaletique-directionnelle'],
  ],
  [
    'signaletique-interieure',
    ['plaques-professionnelles', 'signaletique-directionnelle', 'signaletique-de-securite'],
  ],
  ['signaletique-exterieure', ['enseignes', 'signaletique-directionnelle', 'panneaux-de-chantier']],
  ['signaletique-directionnelle', ['signaletique-interieure', 'signaletique-exterieure', 'totems']],
  [
    'signaletique-de-securite',
    ['marquage-au-sol', 'signaletique-interieure', 'panneaux-de-chantier'],
  ],
  ['panneaux-de-chantier', ['signaletique-de-securite', 'baches', 'panneaux-publicitaires']],
  [
    'marquage-au-sol',
    ['signaletique-de-securite', 'signaletique-directionnelle', 'signaletique-interieure'],
  ],
  [
    'signaletique-sur-mesure',
    ['signaletique-directionnelle', 'signaletique-interieure', 'signaletique-exterieure'],
  ],
  [
    'coffrets-cadeaux-d-entreprise',
    ['carnets-personnalises', 'mugs-personnalises', 'stylos-personnalises'],
  ],
  [
    'batteries-externes-personnalisees',
    ['cles-usb-personnalisees', 'coffrets-cadeaux-d-entreprise', 'lanyards-et-tours-de-cou'],
  ],
  [
    'parapluies-personnalises',
    ['coffrets-cadeaux-d-entreprise', 'tote-bags-personnalises', 'casquettes-personnalisees'],
  ],
  [
    'lanyards-et-tours-de-cou',
    ['cartes-de-visite', 'impression-evenementielle', 'porte-cles-personnalises'],
  ],
  [
    'cles-usb-personnalisees',
    [
      'batteries-externes-personnalisees',
      'coffrets-cadeaux-d-entreprise',
      'plaquettes-commerciales',
    ],
  ],
  [
    'porte-cles-personnalises',
    ['lanyards-et-tours-de-cou', 'stylos-personnalises', 'coffrets-cadeaux-d-entreprise'],
  ],
  [
    'casquettes-personnalisees',
    ['polos-personnalises', 't-shirts-personnalises', 'parapluies-personnalises'],
  ],
  [
    'polos-personnalises',
    ['t-shirts-personnalises', 'casquettes-personnalisees', 'lanyards-et-tours-de-cou'],
  ],
  [
    't-shirts-personnalises',
    ['polos-personnalises', 'casquettes-personnalisees', 'tote-bags-personnalises'],
  ],
  [
    'tote-bags-personnalises',
    ['sacs-en-papier', 't-shirts-personnalises', 'coffrets-cadeaux-d-entreprise'],
  ],
  [
    'gourdes-et-bouteilles-personnalisees',
    ['mugs-personnalises', 'coffrets-cadeaux-d-entreprise', 'tote-bags-personnalises'],
  ],
  [
    'mugs-personnalises',
    [
      'gourdes-et-bouteilles-personnalisees',
      'coffrets-cadeaux-d-entreprise',
      'carnets-personnalises',
    ],
  ],
  ['stylos-personnalises', ['blocs-notes', 'carnets-personnalises', 'agendas']],
]

type Row = { id: number }

export async function up({ db, payload }: MigrateUpArgs): Promise<void> {
  const ids = new Map<string, number>()
  const products = await db.execute(sql`SELECT id, slug FROM products`)
  for (const row of products.rows as (Row & { slug: string })[]) ids.set(row.slug, row.id)

  let completed = 0
  let kept = 0
  let links = 0
  const missing: string[] = []
  for (const [slug, related] of RELATED) {
    const id = ids.get(slug)
    if (id === undefined) {
      missing.push(slug)
      continue
    }
    const latest = await db.execute(
      sql`SELECT id FROM _products_v WHERE parent_id = ${id} AND latest ORDER BY id DESC LIMIT 1`,
    )
    const version = latest.rows[0] as Row | undefined
    const existing = await db.execute(sql`
      SELECT 1 FROM products_rels WHERE parent_id = ${id} AND path = 'relatedProducts'
      UNION ALL
      SELECT 1 FROM _products_v_rels
        WHERE parent_id = ${version?.id ?? -1} AND path = 'version.relatedProducts'
      LIMIT 1`)
    if (existing.rows.length > 0) {
      kept += 1
      continue
    }
    const targets = related.flatMap((target) => {
      const targetId = ids.get(target)
      if (targetId === undefined) missing.push(`${slug} → ${target}`)
      return targetId === undefined ? [] : [targetId]
    })
    if (targets.length === 0) continue
    for (const [index, target] of targets.entries()) {
      await db.execute(sql`
        INSERT INTO products_rels ("order", parent_id, path, products_id)
        VALUES (${index + 1}, ${id}, 'relatedProducts', ${target})`)
      if (version) {
        await db.execute(sql`
          INSERT INTO _products_v_rels ("order", parent_id, path, products_id)
          VALUES (${index + 1}, ${version.id}, 'version.relatedProducts', ${target})`)
      }
    }
    const now = new Date().toISOString()
    await db.execute(sql`UPDATE products SET updated_at = ${now} WHERE id = ${id}`)
    if (version) {
      await db.execute(
        sql`UPDATE _products_v SET updated_at = ${now}, version_updated_at = ${now} WHERE id = ${version.id}`,
      )
    }
    completed += 1
    links += targets.length
  }

  payload.logger.info(
    `Produits associés : ${completed} fiche(s) complétée(s) (${links} lien(s)), ${kept} fiche(s) déjà renseignée(s) laissée(s) telle(s) quelle(s).`,
  )
  if (missing.length > 0)
    payload.logger.warn(`Produits absents, liens ignorés : ${missing.join(', ')}`)
}

/**
 * Sans effet volontairement : les produits associés ont pu être modifiés dans l'admin depuis
 * l'import. Les retirer détruirait du contenu ; toute suppression passe par l'admin.
 */
export async function down(_args: MigrateDownArgs): Promise<void> {}
