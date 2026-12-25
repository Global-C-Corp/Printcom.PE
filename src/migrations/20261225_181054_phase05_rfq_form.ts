import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * RFQ recentré (décision du propriétaire du 25/12/2026, option A) : migration additive. Trois colonnes
 * facultatives pour les réponses du formulaire public (statut fichier, délai, date souhaitée), aucune
 * donnée existante modifiée, aucun remplissage. Remplace la migration du lot 1, jamais appliquée en
 * production ; aucune colonne de gestion commerciale (reportée au futur chantier Dolibarr).
 */

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_quote_requests_file_status" AS ENUM('pret', 'en-preparation', 'accompagnement', 'indetermine');
  CREATE TYPE "public"."enum_quote_requests_timing" AS ENUM('aucune-date', 'des-que-possible', 'date-precise');
  ALTER TABLE "quote_requests" ADD COLUMN "file_status" "enum_quote_requests_file_status";
  ALTER TABLE "quote_requests" ADD COLUMN "timing" "enum_quote_requests_timing";
  ALTER TABLE "quote_requests" ADD COLUMN "desired_date" timestamp(3) with time zone;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "quote_requests" DROP COLUMN "file_status";
  ALTER TABLE "quote_requests" DROP COLUMN "timing";
  ALTER TABLE "quote_requests" DROP COLUMN "desired_date";
  DROP TYPE "public"."enum_quote_requests_file_status";
  DROP TYPE "public"."enum_quote_requests_timing";`)
}
