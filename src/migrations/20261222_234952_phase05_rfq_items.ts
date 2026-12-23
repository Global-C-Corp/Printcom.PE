import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Moteur de demande unifié (CDC T9, 22/12/2026) : lignes produits d'une demande de devis.
 * Migration additive : une table nouvelle, aucune colonne ni donnée existante modifiée. Les
 * demandes antérieures gardent leur produit et leur configuration. `down` retire seulement la table.
 */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "quote_requests_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"product_id" integer,
  	"title" varchar,
  	"quantity" varchar
  );
  
  ALTER TABLE "quote_requests_items" ADD CONSTRAINT "quote_requests_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quote_requests_items" ADD CONSTRAINT "quote_requests_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."quote_requests"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "quote_requests_items_order_idx" ON "quote_requests_items" USING btree ("_order");
  CREATE INDEX "quote_requests_items_parent_id_idx" ON "quote_requests_items" USING btree ("_parent_id");
  CREATE INDEX "quote_requests_items_product_idx" ON "quote_requests_items" USING btree ("product_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "quote_requests_items" CASCADE;`)
}
