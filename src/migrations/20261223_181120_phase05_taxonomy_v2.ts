import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_products_technical_details_conditions" AS ENUM('selon_modele', 'selon_reference', 'selon_etude', 'selon_structure', 'selon_usage', 'adapte', 'adapte_contact_alimentaire', 'specification_validee', 'reserve_documentaire', 'zones_accessibles');
  CREATE TYPE "public"."enum__products_v_version_technical_details_conditions" AS ENUM('selon_modele', 'selon_reference', 'selon_etude', 'selon_structure', 'selon_usage', 'adapte', 'adapte_contact_alimentaire', 'specification_validee', 'reserve_documentaire', 'zones_accessibles');
  ALTER TYPE "public"."enum_finishes_group" ADD VALUE 'faconnage';
  ALTER TYPE "public"."enum__finishes_v_version_group" ADD VALUE 'faconnage';
  CREATE TABLE "products_technical_details_conditions" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_products_technical_details_conditions",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "products_technical_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" varchar
  );
  
  CREATE TABLE "_products_v_version_technical_details_conditions" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__products_v_version_technical_details_conditions",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_products_v_version_technical_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "materials_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "_materials_v_version_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "finishes_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "_finishes_v_version_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "technologies_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "_technologies_v_version_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "products_technical_details_conditions" ADD CONSTRAINT "products_technical_details_conditions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products_technical_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_technical_details" ADD CONSTRAINT "products_technical_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_technical_details_conditions" ADD CONSTRAINT "_products_v_version_technical_details_conditions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_products_v_version_technical_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_technical_details" ADD CONSTRAINT "_products_v_version_technical_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "materials_variants" ADD CONSTRAINT "materials_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_materials_v_version_variants" ADD CONSTRAINT "_materials_v_version_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_materials_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "finishes_variants" ADD CONSTRAINT "finishes_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."finishes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_finishes_v_version_variants" ADD CONSTRAINT "_finishes_v_version_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_finishes_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "technologies_variants" ADD CONSTRAINT "technologies_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."technologies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_technologies_v_version_variants" ADD CONSTRAINT "_technologies_v_version_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_technologies_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "products_technical_details_conditions_order_idx" ON "products_technical_details_conditions" USING btree ("order");
  CREATE INDEX "products_technical_details_conditions_parent_idx" ON "products_technical_details_conditions" USING btree ("parent_id");
  CREATE INDEX "products_technical_details_order_idx" ON "products_technical_details" USING btree ("_order");
  CREATE INDEX "products_technical_details_parent_id_idx" ON "products_technical_details" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_technical_details_conditions_order_idx" ON "_products_v_version_technical_details_conditions" USING btree ("order");
  CREATE INDEX "_products_v_version_technical_details_conditions_parent_idx" ON "_products_v_version_technical_details_conditions" USING btree ("parent_id");
  CREATE INDEX "_products_v_version_technical_details_order_idx" ON "_products_v_version_technical_details" USING btree ("_order");
  CREATE INDEX "_products_v_version_technical_details_parent_id_idx" ON "_products_v_version_technical_details" USING btree ("_parent_id");
  CREATE INDEX "materials_variants_order_idx" ON "materials_variants" USING btree ("_order");
  CREATE INDEX "materials_variants_parent_id_idx" ON "materials_variants" USING btree ("_parent_id");
  CREATE INDEX "_materials_v_version_variants_order_idx" ON "_materials_v_version_variants" USING btree ("_order");
  CREATE INDEX "_materials_v_version_variants_parent_id_idx" ON "_materials_v_version_variants" USING btree ("_parent_id");
  CREATE INDEX "finishes_variants_order_idx" ON "finishes_variants" USING btree ("_order");
  CREATE INDEX "finishes_variants_parent_id_idx" ON "finishes_variants" USING btree ("_parent_id");
  CREATE INDEX "_finishes_v_version_variants_order_idx" ON "_finishes_v_version_variants" USING btree ("_order");
  CREATE INDEX "_finishes_v_version_variants_parent_id_idx" ON "_finishes_v_version_variants" USING btree ("_parent_id");
  CREATE INDEX "technologies_variants_order_idx" ON "technologies_variants" USING btree ("_order");
  CREATE INDEX "technologies_variants_parent_id_idx" ON "technologies_variants" USING btree ("_parent_id");
  CREATE INDEX "_technologies_v_version_variants_order_idx" ON "_technologies_v_version_variants" USING btree ("_order");
  CREATE INDEX "_technologies_v_version_variants_parent_id_idx" ON "_technologies_v_version_variants" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "products_technical_details_conditions" CASCADE;
  DROP TABLE "products_technical_details" CASCADE;
  DROP TABLE "_products_v_version_technical_details_conditions" CASCADE;
  DROP TABLE "_products_v_version_technical_details" CASCADE;
  DROP TABLE "materials_variants" CASCADE;
  DROP TABLE "_materials_v_version_variants" CASCADE;
  DROP TABLE "finishes_variants" CASCADE;
  DROP TABLE "_finishes_v_version_variants" CASCADE;
  DROP TABLE "technologies_variants" CASCADE;
  DROP TABLE "_technologies_v_version_variants" CASCADE;
  ALTER TABLE "finishes" ALTER COLUMN "group" SET DATA TYPE text;
  DROP TYPE "public"."enum_finishes_group";
  CREATE TYPE "public"."enum_finishes_group" AS ENUM('pelliculage', 'vernis', 'ennoblissement', 'decoupe', 'reliure');
  ALTER TABLE "finishes" ALTER COLUMN "group" SET DATA TYPE "public"."enum_finishes_group" USING "group"::"public"."enum_finishes_group";
  ALTER TABLE "_finishes_v" ALTER COLUMN "version_group" SET DATA TYPE text;
  DROP TYPE "public"."enum__finishes_v_version_group";
  CREATE TYPE "public"."enum__finishes_v_version_group" AS ENUM('pelliculage', 'vernis', 'ennoblissement', 'decoupe', 'reliure');
  ALTER TABLE "_finishes_v" ALTER COLUMN "version_group" SET DATA TYPE "public"."enum__finishes_v_version_group" USING "version_group"::"public"."enum__finishes_v_version_group";
  DROP TYPE "public"."enum_products_technical_details_conditions";
  DROP TYPE "public"."enum__products_v_version_technical_details_conditions";`)
}
