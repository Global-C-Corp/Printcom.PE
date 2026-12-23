import type { CategoryContent } from './types.ts'

// Textes approuvés par le propriétaire (fichier Markdown du 23/12/2026), recopiés sans modification.
export const goodies: CategoryContent = {
  slug: 'goodies',
  seo: {
    title: 'Goodies et objets publicitaires au Maroc – Printcom',
    description:
      'Stylos, mugs, textiles et cadeaux d’entreprise personnalisés. Préparez vos objets publicitaires pour vos équipes et événements, sur devis.',
  },
  hero: {
    title: 'Goodies et objets publicitaires personnalisés',
    intro: [
      'Faites vivre votre identité au-delà de vos supports imprimés. Pour vos équipes, vos clients ou vos événements, présentez votre besoin d’objets personnalisés et les quantités envisagées.',
    ],
  },
  discovery: {
    title: 'Nos goodies et cadeaux d’entreprise',
    intro: [
      'Des objets du quotidien, textiles et accessoires pour vos actions de communication et vos relations professionnelles.',
    ],
  },
  applications: {
    title: 'Des objets personnalisés pour chaque occasion professionnelle',
    intro: [
      'Le choix d’un objet publicitaire commence par son destinataire, son usage et le contexte dans lequel il sera remis.',
    ],
    items: [
      {
        title: 'Inscrivez votre marque dans le quotidien',
        text: [
          'Les ',
          { product: 'stylos-personnalises', text: 'stylos personnalisés' },
          ', ',
          { product: 'mugs-personnalises', text: 'mugs personnalisés' },
          ', ',
          {
            product: 'gourdes-et-bouteilles-personnalisees',
            text: 'gourdes et bouteilles personnalisées',
          },
          ' et ',
          { product: 'porte-cles-personnalises', text: 'porte-clés personnalisés' },
          ' accompagnent des usages courants. Précisez le public et le rendu souhaité.',
        ],
      },
      {
        title: 'Identifiez vos équipes et accompagnez vos événements',
        text: [
          'Les ',
          { product: 't-shirts-personnalises', text: 't-shirts' },
          ', ',
          { product: 'polos-personnalises', text: 'polos' },
          ', ',
          { product: 'casquettes-personnalisees', text: 'casquettes' },
          ', ',
          { product: 'tote-bags-personnalises', text: 'tote bags' },
          ' et ',
          { product: 'lanyards-et-tours-de-cou', text: 'lanyards et tours de cou' },
          ' permettent de décliner une identité commune. Indiquez les tailles, variantes et quantités lorsqu’elles sont connues.',
        ],
      },
      {
        title: 'Préparez vos cadeaux et attentions professionnelles',
        text: [
          'Les ',
          { product: 'coffrets-cadeaux-d-entreprise', text: 'coffrets cadeaux d’entreprise' },
          ', ',
          { product: 'cles-usb-personnalisees', text: 'clés USB' },
          ', ',
          { product: 'batteries-externes-personnalisees', text: 'batteries externes' },
          ' et ',
          { product: 'parapluies-personnalises', text: 'parapluies' },
          ' répondent à différents contextes de remise. Précisez le destinataire, le budget indicatif et les exigences fonctionnelles ; les modèles et possibilités de marquage restent à confirmer.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Donnons forme à vos idées',
    text: 'Un événement, un cadeau client ou un besoin pour vos équipes ? Communiquez les objets recherchés, les quantités et votre identité graphique.',
  },
  faq: {
    title: 'Questions fréquentes sur les goodies personnalisés',
    items: [
      {
        question: 'Quels objets choisir pour un événement professionnel ?',
        answer:
          'Le choix dépend du public, du contexte de remise, de l’usage attendu et du budget. Les tours de cou, tote bags et stylos sont des pistes à examiner selon l’événement.',
      },
      {
        question: 'Comment préparer une demande de textiles personnalisés ?',
        answer:
          'Indiquez le type de vêtement, les tailles, les quantités par taille, les couleurs souhaitées et les emplacements de marquage.',
      },
      {
        question: 'Quelles techniques de personnalisation sont possibles ?',
        answer:
          'Elles dépendent du modèle, de la matière, de la surface disponible et du visuel. Les techniques compatibles doivent être confirmées pour chaque référence.',
      },
      {
        question: 'Puis-je demander plusieurs objets dans un coffret ?',
        answer:
          'Décrivez la composition souhaitée, les quantités et la présentation recherchée. La disponibilité et la faisabilité de l’ensemble devront être confirmées.',
      },
      {
        question: 'Quelles informations préciser pour les accessoires électroniques ?',
        answer:
          'Indiquez les capacités ou caractéristiques recherchées, les usages et les exigences de sécurité ou de compatibilité. Les références disponibles doivent être vérifiées avant chiffrage.',
      },
      {
        question: 'Faut-il fournir un logo définitif pour demander un devis ?',
        answer:
          'Vous pouvez commencer avec le type d’objet, les quantités et un aperçu du visuel. Les fichiers et caractéristiques de marquage seront à préciser avant réalisation.',
      },
    ],
  },
}
