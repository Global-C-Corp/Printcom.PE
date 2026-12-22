import type { CategoryContent } from './types.ts'

export const goodies: CategoryContent = {
  slug: 'goodies',
  seo: {
    title: 'Goodies et objets publicitaires personnalisés',
    description:
      'Stylos, mugs, gourdes, tote bags, textiles, clés USB, lanyards et coffrets cadeaux personnalisés à votre marque pour vos salons, équipes et clients au Maroc.',
  },
  hero: {
    title: 'Goodies et objets publicitaires personnalisés',
    intro: [
      'Un objet utile, aux couleurs de votre marque, reste présent au quotidien chez vos clients, partenaires et collaborateurs. Stylos, mugs, textiles, tote bags ou coffrets cadeaux : Printcom accompagne les entreprises au Maroc dans le choix et la personnalisation de leurs goodies.',
    ],
    value: 'Des objets utiles qui prolongent la présence de votre marque bien après leur remise.',
  },
  discovery: {
    title: 'Nos goodies personnalisés',
    intro: [
      'Objets du quotidien, textiles, accessoires high-tech ou coffrets : choisissez les goodies adaptés à votre cible, à votre événement et à votre image.',
    ],
  },
  applications: {
    title: 'Des goodies pour chaque occasion',
    intro: [
      'Un objet publicitaire est d’autant plus apprécié qu’il est utile à celui qui le reçoit et cohérent avec votre marque.',
    ],
    items: [
      {
        title: 'Marquer les esprits sur un salon ou un événement',
        text: [
          { product: 'stylos-personnalises', text: 'Stylos' },
          ', ',
          { product: 'tote-bags-personnalises', text: 'tote bags' },
          ', ',
          { product: 'porte-cles-personnalises', text: 'porte-clés' },
          ' et ',
          { product: 'lanyards-et-tours-de-cou', text: 'lanyards' },
          ' se distribuent facilement aux visiteurs et accompagnent badges, documentations et échantillons.',
        ],
      },
      {
        title: 'Équiper et fédérer vos équipes',
        text: [
          { product: 'polos-personnalises', text: 'Polos' },
          ', ',
          { product: 't-shirts-personnalises', text: 't-shirts' },
          ' et ',
          { product: 'casquettes-personnalisees', text: 'casquettes' },
          ' personnalisés rendent vos équipes visibles sur le terrain, en boutique ou lors d’un événement. ',
          { product: 'gourdes-et-bouteilles-personnalisees', text: 'Gourdes' },
          ' et ',
          { product: 'mugs-personnalises', text: 'mugs' },
          ' complètent un kit d’accueil pour vos nouveaux collaborateurs.',
        ],
      },
      {
        title: 'Remercier vos clients et partenaires',
        text: [
          'Les ',
          { product: 'coffrets-cadeaux-d-entreprise', text: 'coffrets cadeaux d’entreprise' },
          ' réunissent plusieurs objets autour d’une occasion : fin d’année, anniversaire de l’entreprise, partenariat. Pour accompagner vos envois, pensez aussi à votre ',
          { family: 'papeterie-d-entreprise', text: 'papeterie d’entreprise' },
          '.',
        ],
      },
      {
        title: 'Offrir un objet utile au quotidien',
        text: [
          { product: 'batteries-externes-personnalisees', text: 'Batteries externes' },
          ', ',
          { product: 'cles-usb-personnalisees', text: 'clés USB' },
          ' et ',
          { product: 'parapluies-personnalises', text: 'parapluies' },
          ' personnalisés sont des objets que l’on garde sur soi ou à portée de main : votre marque reste sous les yeux de celui qui les reçoit.',
        ],
      },
    ],
  },
  conversion: {
    title: 'Composez vos goodies personnalisés',
    text: 'Indiquez les objets souhaités, les quantités, l’occasion et la date de votre événement. Nous étudions votre demande et revenons vers vous avec une proposition.',
  },
  faq: {
    title: 'Questions fréquentes sur les goodies personnalisés',
    items: [
      {
        question: 'Quels goodies choisir pour un salon professionnel ?',
        answer:
          'Privilégiez des objets légers, faciles à distribuer et utiles : stylos, tote bags, porte-clés ou lanyards. Un objet plus durable, comme une gourde ou une batterie externe, peut être réservé à vos contacts les plus qualifiés.',
      },
      {
        question: 'Comment les objets sont-ils personnalisés ?',
        answer:
          'La technique de personnalisation dépend de l’objet, de sa matière et de votre logo. Elle est définie lors de l’étude de votre demande, avec l’emplacement et les dimensions du marquage.',
      },
      {
        question: 'Quelles informations fournir pour un devis de goodies ?',
        answer:
          'Précisez les objets, les quantités par modèle, les couleurs et les tailles souhaitées pour les textiles, l’emplacement du logo et la date à laquelle vous en avez besoin. Indiquez aussi l’état de vos fichiers.',
      },
      {
        question: 'Peut-on réunir plusieurs objets dans un coffret ?',
        answer:
          'C’est le principe du coffret cadeau d’entreprise : il rassemble plusieurs objets autour d’une occasion ou d’un thème. Indiquez la composition envisagée et le nombre de coffrets dans votre demande.',
      },
      {
        question: 'Comment prévoir les tailles de textiles personnalisés ?',
        answer:
          'Recensez les tailles nécessaires auprès de vos équipes avant votre demande et indiquez la répartition par taille et par couleur. La commande étudiée correspond ainsi à vos besoins réels.',
      },
    ],
  },
}
