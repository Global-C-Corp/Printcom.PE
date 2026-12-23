import type { CampaignContent } from './types.ts'

/**
 * Collection Ramadan : textes de la version éditoriale V7 (« SEO Content × Hormozi », brief du
 * propriétaire du 23/12/2026), recopiés à l'identique. Proposition à valider avant publication :
 * la collection reste en brouillon. Offres, packs, produits, dates et visuels dans Payload ; les six
 * offres et douze packs du brief sont des propositions non validées commercialement.
 * Clés de `offers.cards` : slug du nom de chaque offre dans Payload.
 */
export const ramadan: CampaignContent = {
  slug: 'ramadan',
  seo: {
    title: 'Impression Ramadan 2027 au Maroc | Printcom',
    description:
      'PLV, packaging personnalisé, supports publicitaires et cadeaux d’entreprise pour Ramadan. Regroupez vos besoins d’impression dans une seule demande.',
  },
  hero: {
    eyebrow: 'COLLECTION RAMADAN 2027',
    title: 'Vos impressions Ramadan. Une campagne, pas dix commandes.',
    intro: [
      'PLV, supports publicitaires, packaging personnalisé et cadeaux d’entreprise : regroupez vos besoins d’impression pour vos opérations Ramadan au Maroc dans une seule demande.',
    ],
    secondaryCta: 'Découvrir les offres',
    note: 'Vos exigences restent les mêmes. Vos démarches se simplifient.',
  },
  opportunity: {
    title: 'Faites de Ramadan un temps fort commercial.',
    intro: [
      'De la vitrine au packaging, donnez à chaque point de contact avec vos clients une identité Ramadan. Concentrez-vous sur vos promotions, sans multiplier les démarches d’achat.',
    ],
    benefits: [
      {
        title: 'Attirez l’attention.',
        text: ['Affichage, vitrines et communication extérieure.'],
        visual: 'opportunite-1',
      },
      {
        title: 'Stimulez vos ventes.',
        text: ['PLV et supports promotionnels.'],
        visual: 'opportunite-2',
      },
      {
        title: 'Valorisez vos produits.',
        text: ['Emballages et étiquettes personnalisés.'],
        visual: 'opportunite-3',
      },
      {
        title: 'Marquez les esprits.',
        text: ['Cadeaux d’entreprise et objets publicitaires.'],
        visual: 'opportunite-4',
      },
    ],
  },
  offers: {
    title: 'Six offres d’impression pour réussir votre campagne Ramadan.',
    intro: [
      'Six objectifs commerciaux. Une seule demande d’impression. Choisissez les supports adaptés à votre campagne ; nous vous accompagnons dans les choix techniques.',
    ],
    cards: {
      'plv-et-supports-promotionnels': {
        eyebrow: 'Ramadan Retail Activation',
        hook: 'Donnez à vos promotions la visibilité qu’elles méritent.',
        text: 'Communiquez sur vos offres de la vitrine jusqu’au rayon.',
      },
      'packaging-personnalise': {
        eyebrow: 'Ramadan Packaging Edition',
        hook: 'Faites de vos emballages un argument de vente.',
        text: 'Adaptez la présentation de vos produits à vos éditions saisonnières.',
      },
      'impression-pour-hotels-et-restaurants': {
        eyebrow: 'Ramadan Hospitality',
        hook: 'Donnez envie de réserver avant de passer à table.',
        text: 'Mettez en valeur vos menus Ftour et vos offres à emporter.',
      },
      'cadeaux-d-entreprise-personnalises': {
        eyebrow: 'Ramadan Corporate Gifts',
        hook: 'Offrez plus qu’un cadeau. Marquez les esprits.',
        text: 'Personnalisez vos attentions pour vos partenaires et collaborateurs.',
      },
      'supports-evenementiels': {
        eyebrow: 'Ramadan Events',
        hook: 'Donnez à votre événement une identité reconnaissable.',
        text: 'Habillez vos rencontres professionnelles et orientez vos invités.',
      },
      'supports-de-marketing-direct': {
        eyebrow: 'Ramadan Direct Marketing',
        hook: 'Placez vos offres directement entre les mains de vos clients.',
        text: 'Diffusez vos promotions saisonnières auprès de vos clients et prospects.',
      },
    },
    note: 'Des compositions proposées, adaptables à vos besoins sur étude.',
  },
  catalogue: {
    title: 'Tous les supports pour votre campagne Ramadan.',
    intro: [
      'Complétez vos packs avec des supports de communication, des emballages ou des cadeaux personnalisés, ou composez votre propre demande d’impression.',
    ],
    cta: 'Explorer le catalogue',
  },
  customization: {
    title: 'Votre demande est déjà prête ? Pourquoi la refaire ?',
    text: ['Une liste de produits, un fichier Excel, des références ou un cahier des charges.'],
    followUp: [
      'Envoyez-nous ce que vous avez. Inutile de tout ressaisir ou de configurer chaque impression.',
    ],
  },
  process: {
    title: 'De vos besoins d’impression à votre devis.',
    steps: [
      {
        title: 'Votre besoin.',
        text: [
          'Communiquez-nous vos produits, quantités et date de déploiement, si elles sont définies.',
        ],
      },
      {
        title: 'Notre expertise.',
        text: [
          'Précisons ensemble les formats, matières, finitions et contraintes de votre projet.',
        ],
      },
      {
        title: 'Votre décision.',
        text: ['Étudiez votre devis et gardez la maîtrise de vos achats.'],
      },
    ],
    signature: 'Simplifiez vos achats. Pas vos exigences.',
  },
  conversion: {
    title: 'Concentrez-vous sur votre campagne. Simplifions vos impressions.',
    text: 'Consacrez votre énergie à vos objectifs commerciaux. Regroupez vos besoins d’impression avec Printcom.',
    tagline: 'Une campagne. Une demande.',
  },
  emailSubject: 'Demande de devis Ramadan 2027',
  faq: {
    title: 'Vos questions sur les impressions Ramadan.',
    items: [
      {
        question: 'Quels supports publicitaires imprimer pour Ramadan ?',
        answer:
          'Les affiches, flyers, bâches, habillages de vitrines et supports PLV permettent de communiquer sur vos promotions en magasin et à l’extérieur.',
      },
      {
        question: 'Comment personnaliser ses emballages pour Ramadan ?',
        answer:
          'Vous pouvez étudier une édition saisonnière de vos étuis, boîtes, fourreaux, sacs et étiquettes selon votre identité visuelle et les caractéristiques de vos produits.',
      },
      {
        question: 'Quels supports utiliser pour promouvoir une offre Ftour ?',
        answer:
          'Les affiches, dépliants et roll-ups permettent de présenter vos menus et vos offres. Les emballages personnalisés complètent la communication pour la vente à emporter.',
      },
      {
        question: 'Puis-je regrouper plusieurs packs dans une seule demande ?',
        answer:
          'Oui. Vous pouvez réunir plusieurs packs, transmettre votre propre liste de produits ou envoyer directement votre cahier des charges à sales@printcom.ma. Notre équipe vous accompagne dans les choix techniques à préciser.',
      },
      {
        question: 'Quand préparer ses impressions pour Ramadan ?',
        answer:
          'Communiquez-nous votre date de déploiement, vos quantités et vos besoins dès que possible. Les délais seront étudiés selon les caractéristiques de votre projet.',
      },
    ],
  },
}
