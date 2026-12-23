import {
  BenefitBento,
  CollectionHero,
  ContextualCatalogue,
  ConversionBlock,
  EmailConversion,
  OfferGrid,
  PurchaseProcess,
} from '@/components/campaign/CampaignSections'
import { Faq } from '@/components/Faq'
import type { CampaignContent } from '@/lib/campaign-content'
import type { CampaignPage, Card } from '@/lib/data'

/** Données communes passées à toute landing de collection (référence ou dédiée). */
export type LandingProps = {
  campaign: CampaignPage
  /** Textes de la landing dans Git ; null : landing réduite, non indexable. */
  content: CampaignContent | null
  /** Produits du catalogue contextuel (mis en avant, puis produits des packs). */
  products: Card[]
  /** Dates réelles de la saison, mises en forme. */
  period: string | null
  /** Demande de devis avec la collection ; `offerQuote` y ajoute l'offre. */
  quote: string
  offerQuote: (offerTitle: string) => string
  /** Courriel commercial avec l'objet de la collection. */
  email: { href: string; label: string }
  /** URL des fiches et familles publiées : cibles des liens contextuels des textes. */
  published: ReadonlySet<string>
}

const DEFAULT_CONVERSION =
  'Décrivez votre besoin dans une demande de devis : nous l’étudions et revenons vers vous avec une proposition adaptée.'

/**
 * Composition de référence (CDC T10, 23/12/2026) : 01 Hero, 02 Opportunité commerciale, 03 Offres et
 * packs, 04 Catalogue contextuel, 05 Personnalisation, 06 Processus d'achat, 07 Conversion, 08 FAQ.
 * Utilisée par une collection sans landing dédiée ; une section sans contenu n'est pas affichée.
 * Sans texte dans Git : hero, offres, catalogue et conversion seulement (landing réduite).
 */
export function ReferenceLanding({
  campaign,
  content,
  products,
  period,
  quote,
  offerQuote,
  email,
  published,
}: LandingProps) {
  // Visuels des blocs : emplacements stables nommés dans les textes Git, médias saisis dans Payload.
  const visual = (slot?: string) => (slot ? (campaign.visuals[slot] ?? null) : null)
  return (
    <>
      <CollectionHero
        eyebrow={content?.hero.eyebrow}
        title={content?.hero.title ?? campaign.title}
        intro={content?.hero.intro}
        note={period}
        image={campaign.image}
        actions={[{ href: quote, label: 'Obtenir mon devis' }]}
        published={published}
      />
      {content?.opportunity && (
        <BenefitBento
          title={content.opportunity.title}
          intro={content.opportunity.intro}
          benefits={content.opportunity.benefits.map((benefit) => ({
            ...benefit,
            image: visual(benefit.visual),
          }))}
          published={published}
        />
      )}
      <OfferGrid
        title={content?.offers?.title ?? 'Offres'}
        intro={content?.offers?.intro}
        offers={campaign.offers}
        hooks={content?.offers?.hooks}
        quoteHref={offerQuote}
        published={published}
      />
      <ContextualCatalogue
        title={content?.catalogue?.title ?? 'Produits de la collection'}
        intro={content?.catalogue?.intro}
        products={products}
        published={published}
      />
      {content?.customization && (
        <EmailConversion
          title={content.customization.title}
          text={content.customization.text}
          email={email}
          image={visual(content.customization.visual)}
          published={published}
        />
      )}
      {content?.process && (
        <PurchaseProcess
          title={content.process.title}
          intro={content.process.intro}
          steps={content.process.steps}
          reassurance={content.process.reassurance}
          image={visual(content.process.visual)}
          published={published}
        />
      )}
      <ConversionBlock
        title={content?.conversion?.title ?? 'Parlons de votre projet'}
        text={content?.conversion?.text ?? DEFAULT_CONVERSION}
        actions={[{ href: quote, label: 'Obtenir mon devis' }, email]}
      />
      {content?.faq && <Faq id="faq" title={content.faq.title} items={content.faq.items} />}
    </>
  )
}
