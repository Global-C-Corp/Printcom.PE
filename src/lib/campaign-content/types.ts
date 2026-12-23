import type { FaqItem, Paragraph } from '../category-content/types.ts'

export type { FaqItem, Paragraph } from '../category-content/types.ts'

/**
 * Contenu éditorial d'une landing page Collection (CDC §8, T10 ; architecture de référence du
 * 23/12/2026), versionné dans Git : textes approuvés par le propriétaire, recopiés à l'identique.
 * Payload reste la source de l'identité, du statut, des dates, des offres, des packs, des produits et
 * de tous les visuels (médiathèque) : le code les place par emplacement stable (`visual`), sans
 * jamais dépendre d'un titre éditorial.
 *
 * Les huit sections de référence (01 Hero, 02 Opportunité commerciale, 03 Offres et packs,
 * 04 Catalogue contextuel, 05 Personnalisation, 06 Processus d'achat, 07 Conversion, 08 FAQ) ne
 * sont pas un gabarit imposé : une landing dédiée compose les sections utiles, dans son ordre, avec
 * sa direction artistique. Une section sans contenu n'est pas affichée.
 *
 * Règles de rédaction : aucun prix, remise, délai, capacité de production, garantie, certification
 * ni engagement commercial non validé ; réassurance limitée aux faits vérifiés ; noms et visuels
 * d'événements seulement avec des droits vérifiés.
 */

/**
 * Emplacement d'un visuel de bloc : identifiant stable (minuscules, chiffres, tirets), saisi tel quel
 * dans « Visuels de la landing » de la collection (Payload). Sans visuel saisi : aucune image.
 */
export type VisualSlot = string

export type CampaignContent = {
  /** Slug de la collection dans Payload (adresse /collections/[slug], inchangée). */
  slug: string
  /** Title complet, affiché tel quel, et meta description ; reprises en Open Graph. */
  seo: { title: string; description: string }
  /** 01. Hero : surtitre facultatif, H1 et accroche ; visuel et dates depuis Payload. */
  hero: { eyebrow?: string; title: string; intro: Paragraph }
  /** 02. Opportunité commerciale : bénéfices présentés en grille Bento (H3 par bénéfice). */
  opportunity?: {
    title: string
    intro?: Paragraph
    benefits: readonly { title: string; text: Paragraph; visual?: VisualSlot }[]
  }
  /**
   * 03. Offres et packs : titre et introduction facultatifs ; offres, packs, produits et visuels
   * depuis Payload. `hooks` : accroche courte par offre, indexée par le slug du nom de l'offre ;
   * sans accroche, la carte reprend le besoin saisi dans Payload.
   */
  offers?: { title?: string; intro?: Paragraph; hooks?: Readonly<Record<string, string>> }
  /** 04. Catalogue contextuel : titre et introduction facultatifs ; produits depuis Payload. */
  catalogue?: { title?: string; intro?: Paragraph }
  /** 05. Personnalisation : bloc de conversion directe par e-mail (sales@printcom.ma). */
  customization?: { title: string; text: Paragraph; visual?: VisualSlot }
  /** 06. Processus d'achat : étapes ordonnées et réassurance vérifiée. */
  process?: {
    title: string
    intro?: Paragraph
    visual?: VisualSlot
    steps: readonly { title: string; text: Paragraph }[]
    reassurance?: readonly { title: string; text: Paragraph }[]
  }
  /** 07. Conversion : titre et texte ; sans contenu, texte générique du site. */
  conversion?: { title: string; text: string }
  /** 08. FAQ propre à la collection, rendue dans le HTML. */
  faq?: { title: string; items: readonly FaqItem[] }
}

/** Hub /collections : H1, introduction, title complet et meta description, approuvés. */
export type CampaignsHubContent = {
  seo: { title: string; description: string }
  title: string
  intro: Paragraph
}
