import type { CategoryContent } from './types.ts'

// Textes approuvés par le propriétaire (fichier Markdown du 23/12/2026), recopiés sans modification.
export const affichageEtGrandFormat: CategoryContent = {
  slug: 'affichage-et-grand-format',
  seo: {
    title: 'Impression grand format au Maroc – Printcom',
    description:
      'Affiches, bâches, panneaux et habillages personnalisés : préparez vos supports d’affichage intérieur ou extérieur et demandez un devis.',
  },
  hero: {
    title: 'Impression grand format et supports d’affichage',
    intro: [
      'Donnez de la visibilité à vos campagnes, vos espaces et vos événements avec des supports adaptés à leur environnement. Indiquez où votre communication sera affichée et les dimensions recherchées.',
    ],
  },
  discovery: {
    title: 'Nos supports d’affichage et d’impression grand format',
    intro: [
      'Des imprimés pour les campagnes visuelles, les surfaces de communication et les opérations événementielles.',
    ],
  },
  applications: {
    title: 'Une communication adaptée à son environnement',
    intro: [
      'La distance de lecture, la surface disponible et les conditions d’exposition orientent les choix de format et de support.',
    ],
    items: [
      {
        title: 'Diffusez vos messages à grande échelle',
        text: [
          'Les ',
          { product: 'affiches', text: 'affiches' },
          ', ',
          { product: 'baches', text: 'bâches' },
          ', ',
          { product: 'banderoles', text: 'banderoles' },
          ' et ',
          { product: 'panneaux-publicitaires', text: 'panneaux publicitaires' },
          ' permettent de communiquer sur des surfaces variées. Précisez l’emplacement, la durée d’exposition et les contraintes de fixation.',
        ],
      },
      {
        title: 'Transformez vos surfaces en espaces de communication',
        text: [
          'L’',
          { product: 'habillage-de-vitrines', text: 'habillage de vitrines' },
          ', l’',
          { product: 'habillage-mural', text: 'habillage mural' },
          ' et les ',
          { product: 'vinyles-adhesifs', text: 'vinyles adhésifs' },
          ' exploitent les surfaces existantes. Décrivez leur état, leur matière et les conditions de retrait souhaitées.',
        ],
      },
      {
        title: 'Préparez vos opérations événementielles',
        text: [
          'Pour une ',
          { product: 'impression-evenementielle', text: 'impression événementielle' },
          ', communiquez les dimensions des zones à habiller, le calendrier et les règles du lieu. Un relevé précis des besoins facilite la définition des différents imprimés.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Donnez de l’ampleur à votre communication',
    text: 'Un espace à habiller ou une campagne à déployer ? Transmettez les dimensions, les photos de l’emplacement si disponibles et vos contraintes d’exposition.',
  },
  faq: {
    title: 'Questions fréquentes sur l’impression grand format',
    items: [
      {
        question: 'Quel support choisir pour un affichage extérieur ?',
        answer:
          'Le choix dépend de l’exposition au vent, au soleil et à l’humidité, de la durée prévue et du système de fixation. Ces contraintes doivent être précisées avant sélection.',
      },
      {
        question: 'Quelle différence entre bâche et panneau ?',
        answer:
          'Une bâche est un support souple, tandis qu’un panneau repose sur un support rigide. Le choix dépend de l’emplacement et du mode de fixation.',
      },
      {
        question: 'Comment préparer un fichier grand format ?',
        answer:
          'Indiquez les dimensions finales et l’échelle du fichier. La résolution, les marges et les autres paramètres doivent être confirmés selon le support et la distance de lecture.',
      },
      {
        question: 'Que transmettre pour un habillage de vitrine ?',
        answer:
          'Fournissez les dimensions des surfaces vitrées, des photos et les zones à couvrir, ainsi que les contraintes de visibilité et de retrait.',
      },
      {
        question: 'La pose est-elle comprise dans le devis ?',
        answer:
          'Précisez si votre demande concerne l’impression seule ou inclut un besoin de pose. Le périmètre et la faisabilité doivent être confirmés dans le devis.',
      },
    ],
  },
}
