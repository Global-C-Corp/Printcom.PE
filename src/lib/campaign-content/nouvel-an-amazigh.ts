import type { CampaignContent } from './types.ts'

/**
 * Collection Nouvel An amazigh : textes de la version éditoriale V1 (proposition SEO Content du
 * propriétaire, 23/12/2026), recopiés à l'identique ; liens produits des packs et du catalogue
 * portés par les relations Payload. À valider avant publication (date de la prochaine édition, textes
 * en amazigh et en tifinagh, motifs et contexte culturel par une personne compétente) : la
 * collection reste en brouillon. Offres et packs proposés, non approuvés.
 * Clés de `offers.cards` : slug du nom de chaque offre dans Payload.
 */
export const nouvelAnAmazigh: CampaignContent = {
  slug: 'nouvel-an-amazigh',
  seo: {
    title: 'Impression Nouvel An amazigh et Yennayer au Maroc | Printcom',
    description:
      'Préparez vos impressions pour Yennayer au Maroc : affichage, PLV, packaging, supports événementiels et cadeaux personnalisés. Demandez votre devis.',
  },
  hero: {
    eyebrow: 'COLLECTION YENNAYER',
    title: 'Nouvel An amazigh : donnez forme à vos célébrations.',
    intro: [
      'Affichage, packaging personnalisé, supports événementiels et cadeaux d’entreprise : préparez vos impressions pour Yennayer au Maroc, dans le respect de votre identité et du sens de cette célébration.',
    ],
    secondaryCta: 'Découvrir les offres',
    note: 'Vos idées, vos références, une seule demande.',
  },
  opportunity: {
    title: 'Célébrez Yennayer à travers vos espaces et vos produits.',
    intro: [
      'Qu’il s’agisse d’une rencontre professionnelle, d’une opération en magasin ou d’une édition saisonnière, choisissez des supports adaptés à votre public et à votre message.',
    ],
    benefits: [
      {
        title: 'Accueillez vos visiteurs.',
        text: ['Affiches et signalétique pour identifier les espaces et présenter le programme.'],
        visual: 'opportunite-1',
      },
      {
        title: 'Valorisez vos éditions saisonnières.',
        text: ['Boîtes, sacs et étiquettes pour décliner votre identité graphique.'],
        visual: 'opportunite-2',
      },
      {
        title: 'Partagez le sens de la célébration.',
        text: ['Dépliants et livrets pour présenter les contenus culturels que vous avez validés.'],
        visual: 'opportunite-3',
      },
      {
        title: 'Marquez votre attention.',
        text: ['Coffrets et objets personnalisés pour vos partenaires et collaborateurs.'],
        visual: 'opportunite-4',
      },
    ],
  },
  offers: {
    title: 'Des offres d’impression pour vos célébrations de Yennayer.',
    intro: [
      'Choisissez les compositions adaptées à votre projet ou transmettez votre propre liste de supports. Les packs sont des propositions, sans prix prédéfini.',
    ],
    cards: {
      'plv-et-communication-en-magasin': {
        eyebrow: 'Yennayer Retail',
        hook: 'Donnez une identité à vos espaces de vente.',
        text: 'Présentez votre opération dès la vitrine et identifiez les produits concernés en rayon.',
      },
      'emballages-et-etiquettes-personnalises': {
        eyebrow: 'Yennayer Packaging',
        hook: 'Une édition saisonnière qui porte votre identité.',
        text: 'Adaptez la présentation de vos produits à vos créations graphiques.',
      },
      'impression-pour-evenements-culturels': {
        eyebrow: 'Yennayer Rencontres',
        hook: 'Accueillez, informez et orientez.',
        text: 'Identifiez les espaces et présentez le programme de vos rencontres.',
      },
      'cadeaux-d-entreprise-personnalises': {
        eyebrow: 'Yennayer Entreprise',
        hook: 'Une attention qui exprime votre reconnaissance.',
        text: 'Choisissez des objets adaptés aux destinataires et à votre identité.',
      },
    },
  },
  catalogue: {
    title: 'Les supports imprimés pour votre célébration de Yennayer.',
    intro: [
      'Complétez votre sélection avec les supports adaptés à vos espaces, vos produits et vos contenus.',
    ],
    cta: 'Explorer le catalogue',
  },
  customization: {
    title: 'Votre identité est prête ? Transmettez-la directement.',
    text: [
      'Vous disposez déjà de visuels, de textes en amazigh ou d’un cahier des charges ? Envoyez vos références et les fichiers validés par votre organisation. Inutile de ressaisir votre demande.',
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
    title: 'Célébrez Yennayer. Simplifiez vos impressions.',
    text: 'Réunissez vos besoins d’affichage, de packaging, de communication et de cadeaux dans une seule demande.',
  },
  faq: {
    title: 'Vos questions sur les impressions Nouvel An amazigh.',
    items: [
      {
        question: 'Quels supports imprimer pour le Nouvel An amazigh ?',
        answer:
          'Les affiches, dépliants, roll-ups et supports de signalétique peuvent présenter une célébration ou un programme. Les emballages et cadeaux personnalisés complètent les opérations en entreprise ou en magasin.',
      },
      {
        question: 'Puis-je utiliser des textes en tifinagh ?',
        answer:
          'Transmettez les textes et fichiers graphiques validés, ainsi que les polices nécessaires si vous en disposez. La compatibilité technique et le rendu doivent être étudiés avant production.',
      },
      {
        question: 'Comment personnaliser une édition de produits pour Yennayer ?',
        answer:
          'Précisez vos références, dimensions, quantités et visuels. Les possibilités de personnalisation des étuis, sacs, boîtes et étiquettes seront étudiées selon votre projet.',
      },
      {
        question: 'Puis-je regrouper les supports d’un événement et les cadeaux ?',
        answer:
          'Oui, vous pouvez réunir ces besoins dans une même demande de devis ou transmettre votre liste par e-mail.',
      },
      {
        question: 'Quand préparer mes impressions pour Yennayer ?',
        answer:
          'Indiquez la date de votre événement ou de votre mise en vente. Les délais seront étudiés selon les quantités, les fichiers et les caractéristiques techniques.',
      },
    ],
  },
}
