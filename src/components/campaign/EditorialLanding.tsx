import {
  BenefitBento,
  CollectionHero,
  ContextualCatalogue,
  ConversionBlock,
  EmailConversion,
  OfferGrid,
  PurchaseProcess,
} from '@/components/campaign/CampaignSections'
import { ReferenceLanding, type LandingProps } from '@/components/campaign/ReferenceLanding'
import { Faq } from '@/components/Faq'
import { paths } from '@/lib/urls'

/**
 * Composition éditoriale des briefs Collections validés (Ramadan V7, Nouvel An amazigh, Brand
 * Activation et Coupe du monde V1 ; architecture V5.2 des briefs, CDC T10) : huit blocs du socle dans
 * l'ordre des briefs, sans section supplémentaire. 01 Hero (devis et lien vers les offres,
 * microcopie), 02 Opportunité commerciale, 03 Offres et packs (surtitre, accroche et texte de chaque
 * carte depuis Git ; offres, packs et produits depuis Payload), 04 Catalogue contextuel (produits mis
 * en avant dans Payload, lien vers le catalogue), 05 Personnalisation par e-mail, 06 Processus
 * d'achat, 07 Conversion, 08 FAQ. Une section sans contenu n'est pas affichée.
 *
 * Direction artistique : tokens et composants existants, en attendant l'axe design system (reporté) ;
 * une collection dotée de sa propre direction validée reçoit son composant dans CollectionLanding.
 * Visuels des bénéfices : emplacements stables nommés dans le fichier de textes de la collection.
 */
export function EditorialLanding(props: LandingProps) {
  const { campaign, content, products, period, quote, offerQuote, email, published } = props
  if (!content) return <ReferenceLanding {...props} />
  const visual = (slot?: string) => (slot ? (campaign.visuals[slot] ?? null) : null)
  const hasOffers = campaign.offers.length > 0
  return (
    <>
      <CollectionHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        intro={content.hero.intro}
        note={content.hero.note}
        period={period}
        image={campaign.image}
        actions={[
          { href: quote, label: 'Obtenir mon devis' },
          ...(hasOffers && content.hero.secondaryCta
            ? [{ href: '#offres', label: content.hero.secondaryCta }]
            : []),
        ]}
        published={published}
      />
      {content.opportunity && (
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
        title={content.offers?.title ?? 'Offres'}
        intro={content.offers?.intro}
        offers={campaign.offers}
        cards={content.offers?.cards}
        note={content.offers?.note}
        quoteHref={offerQuote}
        published={published}
      />
      <ContextualCatalogue
        title={content.catalogue?.title ?? 'Produits de la collection'}
        intro={content.catalogue?.intro}
        // Sélection éditoriale du brief (produits mis en avant dans Payload), sinon produits des packs.
        products={campaign.products.length > 0 ? campaign.products : products}
        action={
          content.catalogue?.cta ? { href: paths.catalogue(), label: content.catalogue.cta } : null
        }
        published={published}
      />
      {content.customization && (
        <EmailConversion
          title={content.customization.title}
          text={content.customization.text}
          followUp={content.customization.followUp}
          email={email}
          image={visual(content.customization.visual)}
          published={published}
        />
      )}
      {content.process && (
        <PurchaseProcess
          title={content.process.title}
          intro={content.process.intro}
          steps={content.process.steps}
          reassurance={content.process.reassurance}
          signature={content.process.signature}
          image={visual(content.process.visual)}
          published={published}
        />
      )}
      {content.conversion && (
        <ConversionBlock
          title={content.conversion.title}
          text={content.conversion.text}
          tagline={content.conversion.tagline}
          actions={[{ href: quote, label: 'Obtenir mon devis' }, email]}
        />
      )}
      {content.faq && <Faq id="faq" title={content.faq.title} items={content.faq.items} />}
    </>
  )
}
