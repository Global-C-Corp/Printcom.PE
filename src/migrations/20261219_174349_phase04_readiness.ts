import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

import { buildSearchText } from '../lib/search'

type Row = { id: number; title: string | null; synonyms: { value: string }[] }

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "products" ADD COLUMN "search_text" varchar;
  ALTER TABLE "_products_v" ADD COLUMN "version_search_text" varchar;
  ALTER TABLE "quote_requests" ADD COLUMN "entry_page" varchar;
  ALTER TABLE "quote_requests" ADD COLUMN "referrer_host" varchar;`)

  // Phase 04 : texte cherchable des fiches existantes (nom + synonymes), même calcul que le hook
  // du champ searchText. Fiches publiées ou brouillons, et leurs versions. Aucune donnée supprimée.
  const products = await db.execute(sql`
    SELECT p.id, p.title, coalesce(json_agg(json_build_object('value', s.value) ORDER BY s._order)
      FILTER (WHERE s.value IS NOT NULL), '[]') AS synonyms
    FROM "products" p LEFT JOIN "products_synonyms" s ON s._parent_id = p.id GROUP BY p.id`)
  const productValues = JSON.stringify(
    (products.rows as Row[]).map((row) => ({ id: row.id, t: buildSearchText(row.title, row.synonyms) })),
  )
  await db.execute(sql`
    UPDATE "products" AS p SET "search_text" = v.t
    FROM json_to_recordset(${productValues}::json) AS v(id integer, t varchar) WHERE p.id = v.id`)

  const versions = await db.execute(sql`
    SELECT p.id, p.version_title AS title, coalesce(json_agg(json_build_object('value', s.value) ORDER BY s._order)
      FILTER (WHERE s.value IS NOT NULL), '[]') AS synonyms
    FROM "_products_v" p LEFT JOIN "_products_v_version_synonyms" s ON s._parent_id = p.id GROUP BY p.id`)
  const versionValues = JSON.stringify(
    (versions.rows as Row[]).map((row) => ({ id: row.id, t: buildSearchText(row.title, row.synonyms) })),
  )
  await db.execute(sql`
    UPDATE "_products_v" AS p SET "version_search_text" = v.t
    FROM json_to_recordset(${versionValues}::json) AS v(id integer, t varchar) WHERE p.id = v.id`)
  payload.logger.info(
    `Texte cherchable rempli : ${products.rows.length} fiche(s), ${versions.rows.length} version(s).`,
  )
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "products" DROP COLUMN "search_text";
  ALTER TABLE "_products_v" DROP COLUMN "version_search_text";
  ALTER TABLE "quote_requests" DROP COLUMN "entry_page";
  ALTER TABLE "quote_requests" DROP COLUMN "referrer_host";`)
}
