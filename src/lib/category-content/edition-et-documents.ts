import type { CategoryContent } from './types.ts'

export const editionEtDocuments: CategoryContent = {
  slug: 'edition-et-documents',
  seo: {
    title: 'Impression de livres, magazines et rapports',
    description:
      'Livres, magazines, rapports annuels, manuels, guides, journaux, thèses et documents de formation imprimés pour les entreprises et institutions au Maroc.',
  },
  hero: {
    title: 'Édition et impression de documents',
    intro: [
      'Livres, magazines, rapports annuels, manuels ou documents de formation : un document de plusieurs pages demande une attention particulière au format, au papier et à la reliure. Printcom accompagne les entreprises, institutions, établissements d’enseignement et organismes de formation au Maroc dans l’impression de leurs publications.',
    ],
    value: 'Vos publications imprimées selon vos exigences de format, de papier et de reliure.',
  },
  discovery: {
    title: 'Nos produits d’édition et de documentation',
    intro: [
      'Publications périodiques, documents institutionnels, supports pédagogiques ou ouvrages : trouvez le produit qui correspond à votre projet éditorial.',
    ],
  },
  applications: {
    title: 'Des documents adaptés à chaque usage',
    intro: [
      'Le choix du format, du papier et de la reliure dépend de la façon dont le document sera lu, manipulé et conservé.',
    ],
    items: [
      {
        title: 'Valoriser votre communication institutionnelle',
        text: [
          { product: 'rapports-annuels', text: 'Rapports annuels' },
          ' et ',
          { product: 'rapports-institutionnels', text: 'rapports institutionnels' },
          ' présentent vos résultats, vos engagements et vos projets à vos actionnaires, partenaires et équipes. Leur présentation reflète directement l’image de votre organisation.',
        ],
      },
      {
        title: 'Publier régulièrement',
        text: [
          { product: 'magazines', text: 'Magazines' },
          ' et ',
          { product: 'journaux', text: 'journaux' },
          ' d’entreprise ou de marque entretiennent le lien avec vos clients, vos adhérents ou vos collaborateurs. Pour une parution récurrente, précisez la périodicité et les volumes envisagés dans votre demande.',
        ],
      },
      {
        title: 'Former et accompagner',
        text: [
          { product: 'manuels', text: 'Manuels' },
          ', ',
          { product: 'guides', text: 'guides' },
          ', ',
          { product: 'livrets', text: 'livrets' },
          ' et ',
          { product: 'documents-de-formation', text: 'documents de formation' },
          ' sont consultés souvent et longtemps. Le choix du papier et de la reliure doit tenir compte de cette manipulation fréquente.',
        ],
      },
      {
        title: 'Éditer un ouvrage ou un travail académique',
        text: [
          { product: 'livres', text: 'Livres' },
          ' et ',
          { product: 'theses-et-memoires', text: 'thèses et mémoires' },
          ' demandent une mise en forme et une reliure adaptées à leur nombre de pages et à leur usage. Pour présenter vos activités sous une forme plus courte, consultez aussi nos ',
          { family: 'supports-marketing', text: 'supports marketing' },
          '.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Parlons de votre projet d’impression',
    text: 'Indiquez le type de document, le nombre de pages, le format, les quantités et l’état de vos fichiers. Nous étudions votre projet pour vous proposer une réalisation adaptée.',
  },
  faq: {
    title: 'Questions fréquentes sur l’impression de documents',
    items: [
      {
        question: 'Quelle reliure choisir pour mon document ?',
        answer:
          'Le choix dépend surtout du nombre de pages et de l’usage. Un document court peut être agrafé, un document épais demande une reliure plus solide, et un manuel consulté à plat gagne à s’ouvrir facilement. La faisabilité est vérifiée lors de l’étude de votre demande.',
      },
      {
        question: 'Quelles informations sont nécessaires pour un devis d’édition ?',
        answer:
          'Précisez le nombre de pages intérieures, le format fini, le type de couverture, les quantités, le papier souhaité si vous le connaissez et l’état de vos fichiers. Ces éléments déterminent la faisabilité et le chiffrage.',
      },
      {
        question: 'Comment indiquer le volume de mon tirage ?',
        answer:
          'Indiquez la quantité exacte ou la plage envisagée (petite série, série intermédiaire ou volume important) dans votre demande de devis. La solution d’impression est étudiée en fonction de ce volume.',
      },
      {
        question: 'Mon rapport annuel doit paraître à une date précise : comment l’anticiper ?',
        answer:
          'Indiquez la date de diffusion souhaitée dès votre demande, ainsi que votre calendrier de validation des contenus. L’étude et la préparation de votre projet peuvent ainsi s’organiser en conséquence.',
      },
      {
        question: 'Mes fichiers doivent-ils être prêts au moment de la demande ?',
        answer:
          'Pas nécessairement. Indiquez si vos fichiers sont prêts, à contrôler ou à adapter : cette information est prise en compte dans l’étude de votre projet.',
      },
    ],
  },
}
