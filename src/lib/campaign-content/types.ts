import type { FaqItem, Paragraph } from '../category-content/types.ts'

export type { FaqItem, Paragraph } from '../category-content/types.ts'

/**
 * Contenu éditorial des landing pages Collections (CDC §8, T10, décisions C3 A et C4 A du
 * 23/12/2026), versionné dans Git : textes approuvés par le propriétaire, recopiés à l'identique.
 * Payload reste la source des offres, bundles, produits, dates, médias et statuts de publication.
 *
 * Règles de rédaction : aucun prix, remise, délai, capacité de production, garantie, certification
 * ni engagement commercial non validé ; réassurance limitée aux faits vérifiés ; noms et visuels
 * d'événements seulement avec des droits vérifiés.
 */
export type CampaignContent = {
  /** Slug de la collection dans Payload (adresse /collections/[slug], inchangée). */
  slug: string
  /** Title complet, affiché tel quel, et meta description ; reprises en Open Graph. */
  seo: { title: string; description: string }
  /** 01. Hero orienté résultat : H1 et accroche ; dates, visuel et bouton de devis depuis Payload et le code. */
  hero: { title: string; intro: Paragraph }
  /** 02. Opportunité : H2 et texte (contexte de la saison ou du besoin, utile hors saison). */
  opportunity: { title: string; paragraphs: readonly Paragraph[] }
  /** 03. Offres et bundles : H2 et introduction facultatifs ; offres et bundles depuis Payload. */
  offers?: { title?: string; intro?: Paragraph }
  /** 04. Personnalisation sur étude, sans capacité ni délai non validés. */
  customization?: { title: string; paragraphs: readonly Paragraph[] }
  /** 05. Réassurance vérifiée : faits vérifiables seulement. */
  reassurance?: {
    title: string
    intro?: Paragraph
    items: readonly { title: string; text: Paragraph }[]
  }
  /** 06. Produits de la collection : H2 et introduction facultatifs ; produits depuis Payload. */
  products?: { title?: string; intro?: Paragraph }
  /** 07. FAQ propre à la collection, rendue dans le HTML. */
  faq?: { title: string; items: readonly FaqItem[] }
  /** 08. Appel au devis final ; sans contenu, texte générique du site. */
  conversion?: { title: string; text: string }
}

/** Hub /collections : H1, introduction, title complet et meta description, approuvés. */
export type CampaignsHubContent = {
  seo: { title: string; description: string }
  title: string
  intro: Paragraph
}
