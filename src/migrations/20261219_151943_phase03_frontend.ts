import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_products_configuration_steps_dimension" AS ENUM('format', 'orientation', 'support', 'grammage', 'impression', 'finition', 'quantite', 'option');
  CREATE TYPE "public"."enum__products_v_version_configuration_steps_dimension" AS ENUM('format', 'orientation', 'support', 'grammage', 'impression', 'finition', 'quantite', 'option');
  CREATE TYPE "public"."enum_quote_requests_status" AS ENUM('nouveau', 'qualifie', 'devis-envoye', 'negociation', 'gagne', 'perdu', 'differe', 'non-qualifie', 'annule');
  CREATE TYPE "public"."enum_expertise_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__expertise_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "products_configuration_steps_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"key" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "products_configuration_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dimension" "enum_products_configuration_steps_dimension",
  	"label" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "products_configuration_exclusions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"first" varchar,
  	"second" varchar
  );
  
  CREATE TABLE "_products_v_version_configuration_steps_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"key" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v_version_configuration_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dimension" "enum__products_v_version_configuration_steps_dimension",
  	"label" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v_version_configuration_exclusions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"first" varchar,
  	"second" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "campaigns_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "_campaigns_v_version_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "quote_requests" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"reference" varchar,
  	"status" "enum_quote_requests_status" DEFAULT 'nouveau' NOT NULL,
  	"submission_id" varchar,
  	"name" varchar NOT NULL,
  	"company" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"message" varchar,
  	"product_id" integer,
  	"configuration" jsonb,
  	"source" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "quote_requests_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tags_id" integer
  );
  
  CREATE TABLE "expertise" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"solutions" jsonb,
  	"services" jsonb,
  	"supports" jsonb,
  	"finitions" jsonb,
  	"technologies" jsonb,
  	"_status" "enum_expertise_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_expertise_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_solutions" jsonb,
  	"version_services" jsonb,
  	"version_supports" jsonb,
  	"version_finitions" jsonb,
  	"version_technologies" jsonb,
  	"version__status" "enum__expertise_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "quote_requests_id" integer;
  ALTER TABLE "products_configuration_steps_options" ADD CONSTRAINT "products_configuration_steps_options_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_configuration_steps_options" ADD CONSTRAINT "products_configuration_steps_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_configuration_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_configuration_steps" ADD CONSTRAINT "products_configuration_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_configuration_steps" ADD CONSTRAINT "products_configuration_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_configuration_exclusions" ADD CONSTRAINT "products_configuration_exclusions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_configuration_steps_options" ADD CONSTRAINT "_products_v_version_configuration_steps_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v_version_configuration_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_configuration_steps_options" ADD CONSTRAINT "_products_v_version_configuration_steps_options_ima_195f4cc7_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_configuration_steps" ADD CONSTRAINT "_products_v_version_configuration_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_configuration_steps" ADD CONSTRAINT "_products_v_version_configuration_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_configuration_exclusions" ADD CONSTRAINT "_products_v_version_configuration_exclusions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "campaigns_faq" ADD CONSTRAINT "campaigns_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."campaigns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_campaigns_v_version_faq" ADD CONSTRAINT "_campaigns_v_version_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_campaigns_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "quote_requests" ADD CONSTRAINT "quote_requests_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quote_requests_rels" ADD CONSTRAINT "quote_requests_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."quote_requests"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "quote_requests_rels" ADD CONSTRAINT "quote_requests_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "products_configuration_steps_options_order_idx" ON "products_configuration_steps_options" USING btree ("_order");
  CREATE INDEX "products_configuration_steps_options_parent_id_idx" ON "products_configuration_steps_options" USING btree ("_parent_id");
  CREATE INDEX "products_configuration_steps_options_image_idx" ON "products_configuration_steps_options" USING btree ("image_id");
  CREATE INDEX "products_configuration_steps_order_idx" ON "products_configuration_steps" USING btree ("_order");
  CREATE INDEX "products_configuration_steps_parent_id_idx" ON "products_configuration_steps" USING btree ("_parent_id");
  CREATE INDEX "products_configuration_steps_image_idx" ON "products_configuration_steps" USING btree ("image_id");
  CREATE INDEX "products_configuration_exclusions_order_idx" ON "products_configuration_exclusions" USING btree ("_order");
  CREATE INDEX "products_configuration_exclusions_parent_id_idx" ON "products_configuration_exclusions" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_configuration_steps_options_order_idx" ON "_products_v_version_configuration_steps_options" USING btree ("_order");
  CREATE INDEX "_products_v_version_configuration_steps_options_parent_id_idx" ON "_products_v_version_configuration_steps_options" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_configuration_steps_options_image_idx" ON "_products_v_version_configuration_steps_options" USING btree ("image_id");
  CREATE INDEX "_products_v_version_configuration_steps_order_idx" ON "_products_v_version_configuration_steps" USING btree ("_order");
  CREATE INDEX "_products_v_version_configuration_steps_parent_id_idx" ON "_products_v_version_configuration_steps" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_configuration_steps_image_idx" ON "_products_v_version_configuration_steps" USING btree ("image_id");
  CREATE INDEX "_products_v_version_configuration_exclusions_order_idx" ON "_products_v_version_configuration_exclusions" USING btree ("_order");
  CREATE INDEX "_products_v_version_configuration_exclusions_parent_id_idx" ON "_products_v_version_configuration_exclusions" USING btree ("_parent_id");
  CREATE INDEX "campaigns_faq_order_idx" ON "campaigns_faq" USING btree ("_order");
  CREATE INDEX "campaigns_faq_parent_id_idx" ON "campaigns_faq" USING btree ("_parent_id");
  CREATE INDEX "_campaigns_v_version_faq_order_idx" ON "_campaigns_v_version_faq" USING btree ("_order");
  CREATE INDEX "_campaigns_v_version_faq_parent_id_idx" ON "_campaigns_v_version_faq" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "quote_requests_reference_idx" ON "quote_requests" USING btree ("reference");
  CREATE UNIQUE INDEX "quote_requests_submission_id_idx" ON "quote_requests" USING btree ("submission_id");
  CREATE INDEX "quote_requests_product_idx" ON "quote_requests" USING btree ("product_id");
  CREATE INDEX "quote_requests_updated_at_idx" ON "quote_requests" USING btree ("updated_at");
  CREATE INDEX "quote_requests_created_at_idx" ON "quote_requests" USING btree ("created_at");
  CREATE INDEX "quote_requests_rels_order_idx" ON "quote_requests_rels" USING btree ("order");
  CREATE INDEX "quote_requests_rels_parent_idx" ON "quote_requests_rels" USING btree ("parent_id");
  CREATE INDEX "quote_requests_rels_path_idx" ON "quote_requests_rels" USING btree ("path");
  CREATE INDEX "quote_requests_rels_tags_id_idx" ON "quote_requests_rels" USING btree ("tags_id");
  CREATE INDEX "expertise__status_idx" ON "expertise" USING btree ("_status");
  CREATE INDEX "_expertise_v_version_version__status_idx" ON "_expertise_v" USING btree ("version__status");
  CREATE INDEX "_expertise_v_created_at_idx" ON "_expertise_v" USING btree ("created_at");
  CREATE INDEX "_expertise_v_updated_at_idx" ON "_expertise_v" USING btree ("updated_at");
  CREATE INDEX "_expertise_v_latest_idx" ON "_expertise_v" USING btree ("latest");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_quote_requests_fk" FOREIGN KEY ("quote_requests_id") REFERENCES "public"."quote_requests"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_quote_requests_id_idx" ON "payload_locked_documents_rels" USING btree ("quote_requests_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "products_configuration_steps_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_configuration_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_configuration_exclusions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_configuration_steps_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_configuration_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_configuration_exclusions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "campaigns_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_campaigns_v_version_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "quote_requests" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "quote_requests_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "expertise" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_expertise_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "products_configuration_steps_options" CASCADE;
  DROP TABLE "products_configuration_steps" CASCADE;
  DROP TABLE "products_configuration_exclusions" CASCADE;
  DROP TABLE "_products_v_version_configuration_steps_options" CASCADE;
  DROP TABLE "_products_v_version_configuration_steps" CASCADE;
  DROP TABLE "_products_v_version_configuration_exclusions" CASCADE;
  DROP TABLE "campaigns_faq" CASCADE;
  DROP TABLE "_campaigns_v_version_faq" CASCADE;
  DROP TABLE "quote_requests" CASCADE;
  DROP TABLE "quote_requests_rels" CASCADE;
  DROP TABLE "expertise" CASCADE;
  DROP TABLE "_expertise_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_quote_requests_fk";
  
  DROP INDEX "payload_locked_documents_rels_quote_requests_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "quote_requests_id";
  DROP TYPE "public"."enum_products_configuration_steps_dimension";
  DROP TYPE "public"."enum__products_v_version_configuration_steps_dimension";
  DROP TYPE "public"."enum_quote_requests_status";
  DROP TYPE "public"."enum_expertise_status";
  DROP TYPE "public"."enum__expertise_v_version_status";`)
}
