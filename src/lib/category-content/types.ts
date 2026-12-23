/**
 * Contenu éditorial des landing pages familles V5 (CDC MOD-002.A.R1), versionné dans Git.
 * Payload reste la source de la taxonomie, des produits, des médias et des statuts de publication.
 *
 * Règles de rédaction : aucun prix, délai, capacité de production, garantie, avis ni engagement
 * commercial ; caractéristiques techniques seulement comme éléments à préciser dans la demande.
 */

/**
 * Segment de texte : texte simple, ou lien contextuel vers un produit ou une famille.
 * Le lien n'est rendu que si sa cible est publiée ; sinon le texte reste affiché sans lien.
 */
export type Inline = string | { product: string; text: string } | { family: string; text: string }

/** Paragraphe composé de segments (liens contextuels intégrés au texte). */
export type Paragraph = readonly Inline[]

export type FaqItem = { question: string; answer: string }

/** Les six sections obligatoires, dans l'ordre du CDC, et les métadonnées propres à la famille. */
export type CategoryContent = {
  /** Slug de la famille dans Payload (taxonomie Partie III). */
  slug: string
  /**
   * Title complet, tel qu'approuvé (« … – Printcom », sans le suffixe ajouté ailleurs par le site),
   * et meta description ; reprises à l'identique en Open Graph.
   */
  seo: { title: string; description: string }
  /** 1. Hero : H1 descriptif et introduction commerciale (proposition de valeur comprise). */
  hero: { title: string; intro: Paragraph }
  /** 2. Product Discovery : H2 et introduction ; les produits viennent de Payload. */
  discovery: { title: string; intro: Paragraph }
  /** 3. Benefits & Business Applications : H2, introduction et blocs H3. */
  applications: { title: string; intro: Paragraph; items: readonly { title: string; text: Paragraph }[] }
  /** 4. Brand Value & Trust : composant partagé, aucun champ propre à la famille. */
  /** 5. Conversion CTA : titre et texte propres à la famille. */
  conversion: { title: string; text: string }
  /** 6. FAQ : questions et réponses propres à la famille, rendues dans le HTML. */
  faq: { title: string; items: readonly FaqItem[] }
}
