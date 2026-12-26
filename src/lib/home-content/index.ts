import type { ConfigImage } from '../configurator/index.ts'
import { EXPO, expoAvailable } from '../expo-content/index.ts'
import { paths } from '../urls.ts'

/**
 * Homepage V7 (chantier ouvert le 24/12/2026, CDC Partie V) : contenu éditorial verrouillé par le
 * propriétaire, recopié à l'identique de `docs/homepage-v7/editorial.md` (sections 01 à 07 ;
 * apostrophes et ponctuation du document conservées), et métadonnées de
 * `docs/homepage-v7/technical-seo.md`. Tout changement passe par Git et une preview ; le test
 * `content.test.ts` vérifie la correspondance exacte avec les deux documents, dans les deux sens.
 *
 * Architecture hybride : les textes sont ici ; les familles, les collections publiées et leurs
 * visuels viennent de Payload. Les titres techniques du document (« Hero », « Brand Value »,
 * « Collections », « Footer global ») ne sont pas des titres publics. Le pied de page (section 08)
 * reste le composant global existant.
 *
 * Aucun prix, délai, capacité, garantie ni engagement commercial n'est ajouté à ces textes.
 */

export type HomeFamily = { slug: string; title: string; text: string }
export type HomeCollection = { slug: string; title: string; text: string; cta: string }

export const HOME = {
  seo: {
    title: 'Impression professionnelle au Maroc | Printcom',
    description:
      "Papeterie, packaging, PLV, affichage et objets publicitaires. Découvrez nos solutions d'impression professionnelle et regroupez vos besoins dans un seul devis.",
    ogTitle: "Printcom — L'impression professionnelle, pensée pour votre entreprise",
  },
  hero: {
    eyebrow: 'VOTRE PARTENAIRE EN IMPRESSION PROFESSIONNELLE AU MAROC',
    title: "L'impression professionnelle, pensée pour votre entreprise.",
    intro:
      "Papeterie, supports publicitaires, packaging, PLV, signalétique et objets personnalisés. Retrouvez les solutions d'impression adaptées à vos besoins professionnels, de vos achats courants à vos projets spécifiques.",
    tagline: 'Simplifiez vos achats. Pas vos exigences.',
    primaryCta: 'Obtenir mon devis',
    secondaryCta: 'Découvrir les produits',
  },
  families: {
    title: 'Toutes vos impressions. Un seul catalogue.',
    intro:
      'Explorez 92 produits répartis en neuf familles pour accompagner votre activité, votre communication et vos opérations commerciales.',
    /** Ordre et textes du document ; slug = famille de la Partie III dans Payload. */
    items: [
      {
        slug: 'papeterie-d-entreprise',
        title: "Papeterie d'entreprise",
        text: 'Cartes de visite, papier à en-tête, enveloppes, carnets et documents professionnels personnalisés.',
      },
      {
        slug: 'supports-marketing',
        title: 'Supports marketing',
        text: 'Flyers, dépliants, brochures, catalogues et supports de communication commerciale.',
      },
      {
        slug: 'edition-et-documents',
        title: 'Édition et documents',
        text: 'Livres, magazines, rapports annuels, manuels et publications institutionnelles.',
      },
      {
        slug: 'packaging',
        title: 'Packaging',
        text: 'Boîtes, étuis, sacs en papier et emballages personnalisés selon les caractéristiques de vos produits.',
      },
      {
        slug: 'etiquettes-et-stickers',
        title: 'Étiquettes et stickers',
        text: "Étiquettes produits, adhésifs personnalisés et supports d'identification.",
      },
      {
        slug: 'plv-et-supports-de-vente',
        title: 'PLV et supports de vente',
        text: 'Présentoirs, stop-rayons, roll-ups et supports promotionnels pour vos espaces commerciaux.',
      },
      {
        slug: 'affichage-et-grand-format',
        title: 'Affichage et grand format',
        text: 'Affiches, bâches, banderoles, vinyles et habillages de surfaces.',
      },
      {
        slug: 'signaletique',
        title: 'Signalétique',
        text: 'Enseignes, plaques professionnelles, signalétique intérieure, extérieure et directionnelle.',
      },
      {
        slug: 'goodies',
        title: 'Goodies et objets publicitaires',
        text: 'Coffrets cadeaux, accessoires, textiles et objets promotionnels personnalisés.',
      },
    ] satisfies HomeFamily[],
    cta: 'Explorer tout le catalogue',
  },
  brand: {
    eyebrow: "L'IMPRESSION SANS LA COMPLEXITÉ DES ACHATS",
    title: "Vos besoins d'impression sont multiples. Votre démarche d'achat peut rester simple.",
    intro:
      "Entre la recherche de produits, les spécifications techniques et les demandes de devis, vos achats d'impression mobilisent du temps et de l'attention. Printcom vous propose une autre approche : partez de votre besoin, regroupez vos références et appuyez-vous sur notre expertise pour préciser les conditions de réalisation.",
    /** Indicateurs 9/1/0 : la valeur et le libellé forment le texte en gras du document. */
    indicators: [
      {
        value: '9',
        label: 'familles de produits',
        text: 'Pour couvrir différents besoins professionnels.',
      },
      {
        value: '1',
        label: 'demande de devis',
        text: 'Pour réunir plusieurs produits et références.',
      },
      {
        value: '0',
        label: 'configuration obligatoire',
        text: 'Pour nous consulter sans devoir tout spécifier.',
      },
    ],
    benefits: [
      {
        title: 'Regroupez vos besoins.',
        text: "Réunissez vos documents professionnels, vos emballages et vos supports de communication dans une même demande d'impression.",
      },
      {
        title: 'Identifiez les solutions adaptées.',
        text: "Explorez les matières, les formats, les technologies d'impression et les finitions selon les possibilités de chaque produit.",
      },
      {
        title: 'Simplifiez vos démarches.',
        text: "Commencez avec les informations dont vous disposez. Les caractéristiques techniques manquantes sont précisées pendant l'étude de votre demande.",
      },
      {
        title: 'Achetez selon vos exigences.',
        text: "Vos quantités, vos spécifications, votre identité visuelle et vos contraintes d'achat restent au centre de notre proposition commerciale.",
      },
    ],
    email: {
      title: 'Votre cahier des charges est déjà prêt ?',
      lead: 'Ne recommencez pas votre demande.',
      text: 'Transmettez directement votre liste de produits, vos références ou vos spécifications à notre équipe commerciale.',
      cta: 'Envoyer ma demande par e-mail',
      address: 'sales@printcom.ma',
    },
  },
  universes: {
    title: 'De vos supports imprimés à vos espaces de communication.',
    intro:
      'Deux univers pour donner une présence physique à votre entreprise, à vos produits et à votre marque.',
    print: {
      title: 'Print',
      subtitle: 'Impression et personnalisation de supports professionnels.',
      text: 'Retrouvez les produits imprimés nécessaires à votre activité : documents, emballages, supports marketing, affichage et objets publicitaires.',
      cta: 'Découvrir Print',
    },
    expo: {
      title: 'Expo',
      subtitle: "Solutions de communication pour vos espaces d'exposition.",
      text: "Explorez les supports destinés à la présentation de votre marque lors de salons professionnels, d'expositions et de rencontres commerciales.",
      cta: 'Découvrir Expo',
    },
  },
  collections: {
    eyebrow: 'DES SOLUTIONS POUR VOS TEMPS FORTS COMMERCIAUX',
    title: 'À chaque campagne, ses impressions.',
    intro:
      'Découvrez nos collections de supports imprimés, organisées autour de vos occasions commerciales, de vos événements et de vos campagnes saisonnières.',
    /** Ordre et textes du document ; slug = collection dans Payload, affichée seulement si publiée. */
    items: [
      {
        slug: 'ramadan',
        title: 'Ramadan',
        text: "Supports publicitaires, PLV, packaging saisonnier et cadeaux d'entreprise pour vos campagnes Ramadan.",
        cta: 'Découvrir la collection Ramadan',
      },
      {
        slug: 'nouvel-an-amazigh',
        title: 'Nouvel An amazigh',
        text: 'Supports de communication, éditions personnalisées et imprimés pour vos célébrations du Nouvel An amazigh.',
        cta: 'Découvrir la collection',
      },
      {
        slug: 'coupe-du-monde',
        title: 'Coupe du monde',
        text: 'Affichage, supports promotionnels et communication événementielle pour accompagner les grands rendez-vous du football.',
        cta: 'Découvrir la collection',
      },
      {
        slug: 'brand-activation',
        title: 'Brand Activation',
        text: 'PLV, supports événementiels, packaging et objets publicitaires pour vos lancements et activations de marque.',
        cta: 'Découvrir Brand Activation',
      },
    ] satisfies HomeCollection[],
    cta: 'Explorer toutes les collections',
  },
  conversion: {
    title: "Demandez votre devis d'impression professionnelle.",
    question:
      'Un produit à renouveler, plusieurs références à commander ou un nouveau projet à concrétiser ?',
    text: 'Communiquez-nous vos besoins, vos quantités et vos exigences. Nous étudions votre demande pour vous soumettre une proposition adaptée.',
    points: [
      'Une demande pour plusieurs produits.',
      'Un accompagnement dans vos choix techniques.',
      'Une proposition commerciale à examiner avant de vous engager.',
    ],
    primaryCta: 'Obtenir mon devis',
    emailCta: 'Envoyer ma demande par e-mail',
  },
  faq: {
    title: 'Tout savoir avant de commander vos impressions.',
    items: [
      {
        question: 'Quels types de produits Printcom propose-t-il aux entreprises ?',
        answer:
          "Printcom propose des supports d'impression professionnelle répartis en neuf familles : papeterie d'entreprise, supports marketing, édition et documents, packaging, étiquettes et stickers, PLV, affichage grand format, signalétique et objets publicitaires.",
      },
      {
        question: "Comment obtenir un devis d'impression au Maroc ?",
        answer:
          'Sélectionnez les produits qui vous intéressent dans notre catalogue ou décrivez directement votre besoin dans une demande de devis. Précisez les quantités, les dimensions et les caractéristiques dont vous disposez. Vous pouvez également transmettre votre demande par e-mail à sales@printcom.ma.',
      },
      {
        question: 'Peut-on personnaliser les matières, les formats et les finitions ?',
        answer:
          'Les possibilités de personnalisation dépendent du produit, de son utilisation et des contraintes de fabrication. Consultez les caractéristiques techniques présentées sur chaque fiche produit. Les spécifications définitives sont étudiées dans le cadre de votre demande de devis.',
      },
      {
        question: 'Puis-je regrouper plusieurs produits dans un même devis ?',
        answer:
          "Oui. Notre parcours de demande de devis permet de réunir plusieurs produits et de communiquer vos besoins dans une seule demande. Vous n'avez pas à remplir un formulaire distinct pour chaque référence.",
      },
      {
        question: "Comment sont calculés les prix et les délais d'impression ?",
        answer:
          "Les prix et les délais dépendent notamment des quantités, des dimensions, des matières, des techniques d'impression et des finitions demandées. Ils sont étudiés selon les caractéristiques de votre projet et précisés dans votre proposition commerciale.",
      },
    ],
  },
} as const

/**
 * Destinations (propositions techniques du document, 24/12/2026). `/print` n'existe pas : « Découvrir
 * Print » mène au catalogue en preview, écart signalé. Expo : lien vers la landing `/expo` là où elle
 * est servie (hors production avant la validation de ses contenus, 24/12/2026) ; sinon `null`, panneau
 * affiché sans lien actif.
 */
export const HOME_LINKS: {
  quote: string
  catalogue: string
  print: string
  expo: string | null
  email: string
} = {
  quote: paths.quote(),
  catalogue: paths.catalogue(),
  print: paths.catalogue(),
  expo: expoAvailable() ? paths.expo() : null,
  email: `mailto:${HOME.brand.email.address}`,
}

/**
 * Homepage V8 (brief du propriétaire du 26/12/2026, « Homepage V8 Design Implementation ») : libellés
 * d'action de Product Discovery V3 fixés par le brief, solutions Expo reprises de la landing Expo
 * (Editorial V2, mêmes titres), destinations existantes. Aucun texte éditorial nouveau : les titres,
 * descriptions et CTA des sections restent ceux de `HOME`.
 */
export const HOME_V8 = {
  discovery: {
    tabsLabel: 'Familles de produits et Expo',
    categoryCta: 'Découvrir la catégorie',
    expoCta: 'Découvrir Printcom Expo',
    expoSolutions: EXPO.solutions.items.map((item) => item.title),
    /** Solutions Expo : section « Nos solutions » de la landing, là où elle est servie ; sinon sans lien. */
    expoSolutionsHref: expoAvailable() ? `${paths.expo()}#solutions` : null,
  },
} as const

/**
 * Visuels de la homepage V8 sans emplacement dans Payload (aucun champ ni migration) : image de fond
 * du hero, pleine largeur. `null` tant qu'aucune photographie validée (droits compris) n'est fournie :
 * aplat sombre des tokens, texte lisible. À renseigner par Git et une preview (fichier servi par le
 * site ou média de la médiathèque, URL, dimensions et texte alternatif réels).
 */
export const HOME_MEDIA: { hero: ConfigImage | null } = { hero: null }

/**
 * Produits de Product Discovery V3, groupés par slug de famille dans l'ordre reçu (ordre du
 * catalogue). Produit sans famille publiée ignoré ; fiche [DÉMO] exclue par sécurité.
 */
export const discoveryGroups = <C extends { title: string }>(
  products: readonly { family: string | null; card: C }[],
): Record<string, C[]> => {
  const groups: Record<string, C[]> = {}
  for (const { family, card } of products) {
    if (!family || card.title.startsWith('[DÉMO]')) continue
    ;(groups[family] ??= []).push(card)
  }
  return groups
}

type Published<T> = { slug: string; href: string; image: T | null }

/**
 * Familles de la section 02 : les neuf textes du document, dans son ordre. Lien et visuel seulement
 * pour une famille publiée dans Payload (aucun lien vers un contenu non publié) ; sinon carte sans lien.
 */
export const homeFamilies = <T>(published: readonly Published<T>[]) =>
  HOME.families.items.map((item) => {
    const family = published.find((entry) => entry.slug === item.slug)
    return { ...item, href: family?.href ?? null, image: family?.image ?? null }
  })

/**
 * Collections de la section 05 : seulement celles publiées dans Payload et complètes (contenu de la
 * landing dans le code, décision C4 A), dans l'ordre du document. Une collection publiée sans texte
 * dans le document n'est pas présentée. Liste vide : la section est masquée ; jamais de publication
 * pour la remplir.
 */
export const homeCollections = <T>(
  published: readonly Published<T>[],
  complete: (slug: string) => boolean,
) =>
  HOME.collections.items.flatMap((item) => {
    const collection = published.find((entry) => entry.slug === item.slug)
    return collection && complete(item.slug)
      ? [{ ...item, href: collection.href, image: collection.image }]
      : []
  })
