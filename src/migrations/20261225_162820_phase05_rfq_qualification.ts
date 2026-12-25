import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * RFQ Commercial Qualification, lot 1 (arbitrages du 25/12/2026) : migration additive. Sept colonnes
 * facultatives sur les demandes de devis, aucune donnée existante modifiée, aucun remplissage : le
 * canal de réception des demandes existantes reste non renseigné, leur origine n'étant pas établie.
 */

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_quote_requests_loss_reason" AS ENUM('prix', 'delai', 'faisabilite-technique', 'concurrent-retenu', 'conditions-commerciales', 'projet-abandonne', 'absence-reponse', 'autre', 'inconnue');
  CREATE TYPE "public"."enum_quote_requests_channel" AS ENUM('site', 'email');
  CREATE TYPE "public"."enum_quote_requests_declared_source" AS ENUM('google', 'linkedin', 'prospection-directe', 'recommandation', 'client-existant', 'autre', 'inconnue');
  CREATE TYPE "public"."enum_quote_requests_file_status" AS ENUM('pret', 'en-preparation', 'accompagnement', 'indetermine');
  CREATE TYPE "public"."enum_quote_requests_timing" AS ENUM('aucune-date', 'des-que-possible', 'date-precise');
  ALTER TABLE "quote_requests" ADD COLUMN "loss_reason" "enum_quote_requests_loss_reason";
  ALTER TABLE "quote_requests" ADD COLUMN "channel" "enum_quote_requests_channel";
  ALTER TABLE "quote_requests" ADD COLUMN "declared_source" "enum_quote_requests_declared_source";
  ALTER TABLE "quote_requests" ADD COLUMN "file_status" "enum_quote_requests_file_status";
  ALTER TABLE "quote_requests" ADD COLUMN "timing" "enum_quote_requests_timing";
  ALTER TABLE "quote_requests" ADD COLUMN "desired_date" timestamp(3) with time zone;
  ALTER TABLE "quote_requests" ADD COLUMN "internal_notes" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "quote_requests" DROP COLUMN "loss_reason";
  ALTER TABLE "quote_requests" DROP COLUMN "channel";
  ALTER TABLE "quote_requests" DROP COLUMN "declared_source";
  ALTER TABLE "quote_requests" DROP COLUMN "file_status";
  ALTER TABLE "quote_requests" DROP COLUMN "timing";
  ALTER TABLE "quote_requests" DROP COLUMN "desired_date";
  ALTER TABLE "quote_requests" DROP COLUMN "internal_notes";
  DROP TYPE "public"."enum_quote_requests_loss_reason";
  DROP TYPE "public"."enum_quote_requests_channel";
  DROP TYPE "public"."enum_quote_requests_declared_source";
  DROP TYPE "public"."enum_quote_requests_file_status";
  DROP TYPE "public"."enum_quote_requests_timing";`)
}
