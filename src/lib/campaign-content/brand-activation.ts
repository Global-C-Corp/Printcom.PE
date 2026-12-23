import type { CampaignContent } from './types.ts'

/**
 * Collection Brand Activation : textes de la version éditoriale V1 (proposition SEO Content du
 * propriétaire, 23/12/2026), recopiés à l'identique ; liens produits des packs et du catalogue
 * portés par les relations Payload. En brouillon jusqu'à validation commerciale (décision C1 B) ;
 * jamais présentée comme un troisième univers ni comme une prestation d'agence, de staffing, de
 * distribution, de conception graphique ou d'installation. Offres et packs proposés, non approuvés.
 * Clés de `offers.cards` : slug du nom de chaque offre dans Payload.
 */
export const brandActivation: CampaignContent = {
  slug: 'brand-activation',
  seo: {
    title: 'Activation de marque : PLV et impression au Maroc | Printcom',
    description:
      'Préparez vos activations de marque au Maroc : PLV, supports événementiels, packaging et objets publicitaires. Regroupez vos impressions dans un devis.',
  },
  hero: {
    eyebrow: 'COLLECTION BRAND ACTIVATION',
    title: 'Activation de marque : donnez une présence physique à votre communication.',
    intro: [
      'PLV, supports événementiels, packaging et objets publicitaires personnalisés : réunissez les impressions nécessaires à vos lancements de produits, animations commerciales et opérations de marque au Maroc.',
    ],
    secondaryCta: 'Découvrir les offres',
    note: 'Votre activation. Vos exigences. Une seule demande.',
  },
  opportunity: {
    title: 'De la découverte de votre marque à l’expérience sur le terrain.',
    intro: [
      'Choisissez les supports selon les points de contact de votre opération : visibilité, présentation, interaction et prolongement du message.',
    ],
    benefits: [
      {
        title: 'Créez un point de contact.',
        text: ['Affichage et signalétique pour identifier votre espace de marque.'],
        visual: 'opportunite-1',
      },
      {
        title: 'Présentez votre offre.',
        text: ['PLV et fiches produits pour expliquer les bénéfices de vos produits.'],
        visual: 'opportunite-2',
      },
      {
        title: 'Donnez forme à votre lancement.',
        text: ['Packaging et supports imprimés pour présenter vos nouveautés.'],
        visual: 'opportunite-3',
      },
      {
        title: 'Prolongez la rencontre.',
        text: ['Objets personnalisés et supports de contact pour accompagner vos échanges.'],
        visual: 'opportunite-4',
      },
    ],
  },
  offers: {
    title: 'Des offres d’impression pour vos activations de marque.',
    intro: [
      'Choisissez les compositions adaptées à votre projet ou transmettez votre propre liste de supports. Les packs sont des propositions, sans prix prédéfini.',
    ],
    cards: {
      'plv-et-activation-en-magasin': {
        eyebrow: 'Retail Activation',
        hook: 'Donnez à votre marque une place identifiable en rayon.',
        text: 'Associez visibilité en magasin et présentation de vos produits.',
      },
      'impression-pour-lancement-de-produit': {
        eyebrow: 'Product Launch',
        hook: 'Présentez votre nouveauté dans un univers cohérent.',
        text: 'Associez emballages personnalisés et supports d’information produit.',
      },
      'supports-pour-animations-terrain': {
        eyebrow: 'Field Marketing',
        hook: 'Emportez votre identité là où vous rencontrez vos clients.',
        text: 'Préparez les supports de visibilité et de distribution de vos animations.',
      },
      'impression-evenementielle-professionnelle': {
        eyebrow: 'Corporate Events',
        hook: 'Donnez une identité à chaque rencontre.',
        text: 'Identifiez les espaces et fournissez des supports aux participants.',
      },
      'supports-de-marketing-direct': {
        eyebrow: 'Direct Activation',
        hook: 'Prolongez votre message au-delà de la rencontre.',
        text: 'Préparez les documents et supports promotionnels à remettre ou envoyer.',
      },
      'objets-publicitaires-et-cadeaux-personnalises': {
        eyebrow: 'Brand Gifts',
        hook: 'Faites de votre identité un objet du quotidien.',
        text: 'Sélectionnez les objets selon les usages et les destinataires.',
      },
    },
  },
  catalogue: {
    title: 'Les supports imprimés pour vos activations de marque.',
    intro: [
      'Complétez votre sélection selon les lieux, les formats et les objectifs de votre opération.',
    ],
    cta: 'Explorer le catalogue',
  },
  customization: {
    title: 'Votre brief d’activation est prêt ? Inutile de le refaire.',
    text: [
      'Envoyez votre brief agence, vos plans, vos références ou votre liste de supports. Nous étudions les besoins d’impression sans configuration technique obligatoire.',
    ],
  },
  process: {
    title: 'De vos besoins d’impression à votre devis.',
    intro: [
      'Vous gardez la maîtrise de vos spécifications. Nous vous accompagnons dans leur qualification technique.',
    ],
    steps: [
      {
        title: 'Partagez votre besoin.',
        text: ['Vos références, quantités, fichiers disponibles et date de déploiement.'],
      },
      {
        title: 'Précisons votre projet.',
        text: ['Formats, matières, finitions, faisabilité et contraintes à étudier ensemble.'],
      },
      {
        title: 'Étudiez votre devis.',
        text: [
          'Examinez les caractéristiques proposées et les conditions commerciales avant validation.',
        ],
      },
    ],
    signature: 'Précision · Expertise · Simplicité · Performance.',
  },
  conversion: {
    title: 'Concentrez-vous sur votre activation. Simplifions vos impressions.',
    text: 'Regroupez les supports de vos lancements, animations et événements dans une seule demande de devis.',
  },
  faq: {
    title: 'Vos questions sur les impressions Brand Activation.',
    items: [
      {
        question: 'Quels supports imprimés utiliser pour une activation de marque ?',
        answer:
          'Les supports dépendent du lieu et du parcours du public : affiches, PLV, signalétique, documents de présentation et objets personnalisés peuvent être associés selon le projet.',
      },
      {
        question: 'Comment préparer les impressions d’un lancement de produit ?',
        answer:
          'Définissez les points de contact, les références de packaging, les documents de présentation et les supports de visibilité. Transmettez vos quantités et fichiers disponibles pour étude.',
      },
      {
        question: 'Quels supports prévoir pour une animation terrain ?',
        answer:
          'Les roll-ups, banderoles, totems, flyers et objets personnalisés peuvent accompagner une animation. Le choix dépend de l’espace, des contraintes d’installation et du public.',
      },
      {
        question: 'Printcom organise-t-il les activations de marque ?',
        answer:
          'Cette collection concerne les supports imprimés et personnalisés nécessaires à votre opération. Les prestations d’organisation, de staffing ou de gestion événementielle ne sont pas incluses dans cette proposition.',
      },
      {
        question: 'Puis-je envoyer un brief agence directement ?',
        answer:
          'Oui. Transmettez votre brief, les références, les quantités et les contraintes de déploiement par e-mail ou via la demande de devis.',
      },
    ],
  },
}
