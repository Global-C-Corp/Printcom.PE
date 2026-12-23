import type { CategoryContent } from './types.ts'

// Textes approuvés par le propriétaire (fichier Markdown du 23/12/2026), recopiés sans modification.
export const etiquettesEtStickers: CategoryContent = {
  slug: 'etiquettes-et-stickers',
  seo: {
    title: 'Étiquettes et stickers personnalisés au Maroc – Printcom',
    description:
      'Étiquettes produits, rouleaux, planches et stickers personnalisés. Décrivez vos besoins d’identification et demandez un devis Printcom.',
  },
  hero: {
    title: 'Étiquettes et stickers personnalisés',
    intro: [
      'Identifiez vos produits, présentez les informations utiles et personnalisez vos supports avec des étiquettes adaptées à leur usage. Indiquez la surface, le contexte d’application et les quantités pour orienter votre demande.',
    ],
  },
  discovery: {
    title: 'Nos étiquettes et stickers professionnels',
    intro: [
      'Des supports d’identification, d’information et de communication pour vos produits et vos activités.',
    ],
  },
  applications: {
    title: 'Des étiquettes adaptées à vos conditions d’application',
    intro: ['Le choix d’une étiquette dépend autant de son usage que de son apparence.'],
    items: [
      {
        title: 'Identifiez vos produits et leurs variantes',
        text: [
          'Les ',
          { product: 'etiquettes-produits', text: 'étiquettes produits' },
          ', ',
          { product: 'etiquettes-alimentaires', text: 'étiquettes alimentaires' },
          ' et ',
          { product: 'etiquettes-cosmetiques', text: 'étiquettes cosmétiques' },
          ' distinguent les références et portent les informations utiles. Pour les produits réglementés, transmettez les mentions validées par votre entreprise.',
        ],
      },
      {
        title: 'Adaptez la présentation à votre mode de pose',
        text: [
          'Les ',
          { product: 'etiquettes-en-rouleau', text: 'étiquettes en rouleau' },
          ' et ',
          { product: 'etiquettes-en-planche', text: 'étiquettes en planche' },
          ' répondent à des modes de manipulation différents. Précisez si la pose est manuelle ou mécanisée, ainsi que les contraintes de votre équipement.',
        ],
      },
      {
        title: 'Personnalisez vos supports de communication',
        text: [
          'Les ',
          { product: 'stickers-personnalises', text: 'stickers personnalisés' },
          ', ',
          { product: 'stickers-vitrine', text: 'stickers vitrine' },
          ' et ',
          { product: 'etiquettes-transparentes', text: 'étiquettes transparentes' },
          ' permettent d’intégrer un message ou une identité graphique à une surface. Indiquez la matière de cette surface, son exposition et le rendu recherché.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Simplifiez vos achats d’étiquettes',
    text: 'Une nouvelle référence ou un réapprovisionnement ? Communiquez vos dimensions, votre support d’application et les quantités. Les autres caractéristiques pourront être précisées avec votre demande.',
  },
  faq: {
    title: 'Questions fréquentes sur les étiquettes et stickers',
    items: [
      {
        question: 'Rouleau ou planche : quelle présentation choisir ?',
        answer:
          'Le choix dépend du mode de pose, de la quantité et de l’équipement utilisé. Pour une machine, transmettez ses spécifications de compatibilité.',
      },
      {
        question: 'Comment choisir un adhésif ?',
        answer:
          'Précisez la surface, sa texture, les températures et l’exposition éventuelle à l’humidité, ainsi que le besoin de retrait. La compatibilité doit être vérifiée.',
      },
      {
        question: 'Puis-je prévoir plusieurs visuels au même format ?',
        answer:
          'Oui, indiquez les références graphiques et les quantités par variante afin de définir précisément la demande.',
      },
      {
        question: 'Qui fournit les mentions réglementaires ?',
        answer:
          'Votre entreprise doit transmettre les textes et informations validés pour son produit. Leur impression ne constitue pas une validation réglementaire.',
      },
      {
        question: 'Comment renouveler des étiquettes existantes ?',
        answer:
          'Transmettez la référence, un exemplaire ou les fichiers précédents, puis indiquez les changements de dimensions, visuels ou quantités.',
      },
    ],
  },
}
