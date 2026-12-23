import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "campaigns_visuals" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"slot" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "_campaigns_v_version_visuals" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"slot" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  ALTER TABLE "campaigns_offers" ADD COLUMN "image_id" integer;
  ALTER TABLE "_campaigns_v_version_offers" ADD COLUMN "image_id" integer;
  ALTER TABLE "campaigns_visuals" ADD CONSTRAINT "campaigns_visuals_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "campaigns_visuals" ADD CONSTRAINT "campaigns_visuals_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."campaigns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_campaigns_v_version_visuals" ADD CONSTRAINT "_campaigns_v_version_visuals_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_campaigns_v_version_visuals" ADD CONSTRAINT "_campaigns_v_version_visuals_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_campaigns_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "campaigns_visuals_order_idx" ON "campaigns_visuals" USING btree ("_order");
  CREATE INDEX "campaigns_visuals_parent_id_idx" ON "campaigns_visuals" USING btree ("_parent_id");
  CREATE INDEX "campaigns_visuals_image_idx" ON "campaigns_visuals" USING btree ("image_id");
  CREATE INDEX "_campaigns_v_version_visuals_order_idx" ON "_campaigns_v_version_visuals" USING btree ("_order");
  CREATE INDEX "_campaigns_v_version_visuals_parent_id_idx" ON "_campaigns_v_version_visuals" USING btree ("_parent_id");
  CREATE INDEX "_campaigns_v_version_visuals_image_idx" ON "_campaigns_v_version_visuals" USING btree ("image_id");
  ALTER TABLE "campaigns_offers" ADD CONSTRAINT "campaigns_offers_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_campaigns_v_version_offers" ADD CONSTRAINT "_campaigns_v_version_offers_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "campaigns_offers_image_idx" ON "campaigns_offers" USING btree ("image_id");
  CREATE INDEX "_campaigns_v_version_offers_image_idx" ON "_campaigns_v_version_offers" USING btree ("image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "campaigns_visuals" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_campaigns_v_version_visuals" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "campaigns_visuals" CASCADE;
  DROP TABLE "_campaigns_v_version_visuals" CASCADE;
  ALTER TABLE "campaigns_offers" DROP CONSTRAINT "campaigns_offers_image_id_media_id_fk";
  
  ALTER TABLE "_campaigns_v_version_offers" DROP CONSTRAINT "_campaigns_v_version_offers_image_id_media_id_fk";
  
  DROP INDEX "campaigns_offers_image_idx";
  DROP INDEX "_campaigns_v_version_offers_image_idx";
  ALTER TABLE "campaigns_offers" DROP COLUMN "image_id";
  ALTER TABLE "_campaigns_v_version_offers" DROP COLUMN "image_id";`)
}
