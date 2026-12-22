import type { CategoryContent } from './types.ts'

export const supportsMarketing: CategoryContent = {
  slug: 'supports-marketing',
  seo: {
    title: 'Impression de supports marketing : flyers, brochures',
    description:
      'Flyers, dépliants, brochures, plaquettes, catalogues et mailings imprimés pour vos campagnes, salons et actions commerciales au Maroc. Demandez votre devis.',
  },
  hero: {
    title: 'Impression de supports marketing',
    intro: [
      'Flyers, dépliants, brochures, catalogues ou mailings : les supports marketing imprimés donnent une présence concrète à vos offres, en boutique, en rendez-vous, en salon ou dans la boîte aux lettres de vos prospects. Printcom accompagne les entreprises au Maroc dans l’impression de leurs supports de communication commerciale.',
    ],
    value: 'Des supports pensés pour votre objectif : faire connaître, présenter ou faire agir.',
  },
  discovery: {
    title: 'Nos supports marketing',
    intro: [
      'Du flyer distribué en nombre au catalogue qui présente toute votre gamme, choisissez le support adapté à votre message et à votre mode de diffusion.',
    ],
  },
  applications: {
    title: 'Le bon support pour chaque action commerciale',
    intro: [
      'Un support marketing efficace part de son usage : le message à transmettre, la cible visée et la façon dont il sera diffusé.',
    ],
    items: [
      {
        title: 'Promouvoir une offre ou un événement',
        text: [
          { product: 'flyers', text: 'Flyers' },
          ', ',
          { product: 'prospectus', text: 'prospectus' },
          ' et ',
          { product: 'coupons', text: 'coupons' },
          ' portent un message court et une incitation claire : lancement, promotion, ouverture ou invitation. Ils se distribuent en main propre, en boutique ou avec vos commandes.',
        ],
      },
      {
        title: 'Présenter votre entreprise et vos offres',
        text: [
          { product: 'depliants', text: 'Dépliants' },
          ', ',
          { product: 'plaquettes-commerciales', text: 'plaquettes commerciales' },
          ' et ',
          { product: 'brochures', text: 'brochures' },
          ' développent votre argumentaire : activités, références, services et contacts. Ils accompagnent vos rendez-vous commerciaux et vos salons.',
        ],
      },
      {
        title: 'Détailler votre gamme',
        text: [
          { product: 'catalogues', text: 'Catalogues' },
          ' et ',
          { product: 'fiches-produits', text: 'fiches produits' },
          ' donnent à vos clients et distributeurs les informations utiles pour choisir : visuels, références, caractéristiques. Une fiche produit se met à jour plus simplement qu’un catalogue complet.',
        ],
      },
      {
        title: 'Toucher vos clients directement',
        text: [
          { product: 'mailings-imprimes', text: 'Mailings imprimés' },
          ' et ',
          { product: 'cartes-promotionnelles', text: 'cartes promotionnelles' },
          ' créent un contact physique avec vos clients et prospects. Pour prolonger votre campagne sur le lieu de vente, découvrez nos ',
          { family: 'plv-et-supports-de-vente', text: 'PLV et supports de vente' },
          '.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Lancez l’impression de votre prochaine campagne',
    text: 'Précisez le support, les quantités, le mode de diffusion et la date de votre action. Nous étudions votre demande pour vous proposer une solution adaptée.',
  },
  faq: {
    title: 'Questions fréquentes sur les supports marketing',
    items: [
      {
        question: 'Quelle différence entre un flyer, un dépliant et une brochure ?',
        answer:
          'Le flyer est un support court, recto ou recto verso, pour un message simple. Le dépliant se plie en plusieurs volets pour développer une offre. La brochure, composée de plusieurs pages reliées, présente une entreprise ou une gamme de manière plus complète.',
      },
      {
        question: 'Quels supports prévoir pour un salon professionnel ?',
        answer:
          'Les plaquettes commerciales et les brochures présentent votre entreprise aux visiteurs, tandis que les flyers et les cartes promotionnelles diffusent une offre ou une invitation. Le choix dépend de votre message et de la quantité à distribuer.',
      },
      {
        question: 'Peut-on décliner un même support en plusieurs versions ?',
        answer:
          'C’est un besoin courant : une version par langue, par point de vente ou par offre, par exemple. Indiquez le nombre de versions et la quantité de chacune dans votre demande afin qu’elles soient prises en compte dans l’étude.',
      },
      {
        question: 'Comment préparer un devis pour un catalogue ou une brochure ?',
        answer:
          'Indiquez le nombre de pages, le format fini, les quantités et, si vous les connaissez, le papier et le mode de reliure souhaités. Précisez aussi l’état de vos fichiers et la date à laquelle vous avez besoin des documents.',
      },
      {
        question: 'Mes supports doivent-ils suivre ma charte graphique ?',
        answer:
          'C’est recommandé : des supports cohérents avec votre papeterie, votre PLV et votre site renforcent la reconnaissance de votre marque. Mentionnez votre charte dans votre demande et respectez-la dans vos fichiers.',
      },
    ],
  },
}
