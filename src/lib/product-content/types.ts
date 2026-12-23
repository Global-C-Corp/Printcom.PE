import type { FaqItem } from '../category-content/types.ts'

/**
 * Contenu éditorial des 92 fiches produits V5.1 (CDC MOD-002.A.R2, architecture hybride du
 * 23/12/2026), versionné dans Git et indexé par slug. Payload reste la source de l'identité du
 * produit (nom, slug, famille, publication), des supports, finitions et technologies, des produits
 * associés, des collections et des images, Open Graph comprise.
 *
 * Règles : textes validés par le propriétaire, intégrés sans réécriture ; aucun prix, délai,
 * capacité de production, garantie ni engagement commercial. Tout changement passe par Git et une
 * preview.
 */
export type ProductContent = {
  /** Slug du produit dans Payload (taxonomie Partie III). */
  slug: string
  /** Title complet, affiché tel quel (« … – Printcom »), et meta description ; repris en Open Graph. */
  seo: { title: string; description: string }
  /** 1. Hero : introduction sous le nom du produit (H1 = nom du produit dans Payload). */
  intro: string
  /** 2. Description et applications : paragraphes, puis bloc H3 des applications professionnelles. */
  description: {
    paragraphs: readonly string[]
    applications: { title: string; items: readonly string[] }
  }
  /** 7. FAQ propre au produit, rendue dans le HTML. */
  faq: readonly FaqItem[]
}
