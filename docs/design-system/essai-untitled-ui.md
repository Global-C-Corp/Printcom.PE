# Essai de design system : Untitled UI React sur la homepage (V1, deuxième passe)

Demande du propriétaire du 26/12/2026 (« Untitled UI Free Experiment V1 ») : créer une version expérimentale de la homepage en adoptant le design system open-source Untitled UI React (https://github.com/untitleduico/react, documentation Next.js : https://www.untitledui.com/react/integrations/nextjs), version gratuite seulement.

État : essai sur la branche de travail et la preview, soumis à la validation visuelle du propriétaire. Untitled UI n'est pas le design system définitif de Printcom. Aucune généralisation au reste du site sans validation. Aucune production, aucun merge dans `main`. La homepage `/` (V7 avec Product Discovery V3, validée le 26/12/2026) reste la référence et n'est pas modifiée. L'essai daisyUI (`/essais/daisyui`, `docs/design-system/essai-daisyui.md`) reste en place, sans changement.

## Où le voir

- Preview : `/essais/untitled-ui` (accès Vercel du propriétaire), en local : `http://localhost:3000/essais/untitled-ui`.
- Page de travail : 404 en production (décidé au build par `isProduction()`, `src/lib/launch.ts`), toujours `noindex, nofollow` (balise et en-tête `X-Robots-Tag`), absente du sitemap et de la navigation, bandeau « Essai de design system » en tête du contenu.

## Source, licence et dépendances

Source : dépôt `untitleduico/react`, commit `1d8cefc` du 25/12/2026, licence MIT (« Copyright (c) 2025 Untitled UI »). Le dépôt n'a pas été installé : seuls les fichiers nécessaires sont recopiés, avec la licence, et aucun script du dépôt n'a été exécuté.

Recopié à l'identique (seuls les chemins d'import sont adaptés) :

- fondations : `styles/theme.css`, `styles/typography.css` et `styles/globals.css` dans `src/styles/experiments/untitled-ui/` ;
- composants et utilitaires dans `src/components/experiments/untitled-ui/vendor/`, avec `LICENSE` : `Button`, `Badge` (et ses types), `DotIcon`, `Input` (avec `Label`, `HintText`, `Tooltip`), `Tabs`, `cx`, `isReactComponent`. `FeaturedIcon`, recopié en V1 pour les bénéfices de Brand Value, a été retiré avec cette section (deuxième passe).

Dépendances ajoutées (versions exactes, pnpm), les seules qu'exigent les fichiers recopiés :

| Dépendance | Version | Licence | Justification |
|---|---|---|---|
| `react-aria-components` | 1.23.0 | Apache-2.0 | Socle accessible des composants Untitled UI (bouton, lien, onglets, champ). |
| `tailwind-merge` | 3.7.3 | MIT | Utilitaire `cx` d'Untitled UI : fusion des classes des variantes. |
| `@untitledui/icons` | 0.0.23 | voir ci-dessous | Icônes gratuites officielles (flèches, menu, recherche, FAQ, familles). |
| `tailwindcss-react-aria-components` (développement) | 2.2.0 | Apache-2.0 | Variantes Tailwind des états React Aria (`selected:`, `focus-visible:`, `orientation-vertical:`…), utilisées par les composants. |

Non installées, bien que présentes dans le dépôt : `@tailwindcss/typography` et `tailwindcss-animate` (aucun texte riche ni composant animé sur la page), `embla-carousel-react` (voir Product Discovery V3), `next-themes` (pas de mode sombre), `motion`, `recharts`, `sonner`, `react-hook-form`, `zod` et les autres dépendances d'application.

Licence des icônes : le paquet `@untitledui/icons` se déclare MIT dans son `package.json`, mais son fichier `LICENSE` autorise l'usage dans des projets personnels et commerciaux et interdit de vendre, sous-licencier ou redistribuer les icônes et d'en tirer une bibliothèque dérivée. Elles restent donc une dépendance npm, sans aucun fichier d'icône recopié dans le dépôt, qui est public. À confirmer avant toute généralisation. Aucune ressource ni aucun modèle PRO n'est utilisé.

## Analyse préalable

- Versions : le dépôt Untitled UI cible Next.js 16.3, React 19.3, Tailwind CSS 4.3 et TypeScript 6. Printcom est en Next.js 16.4.6, React 19.2.9, Tailwind CSS 4.3.5 et TypeScript 5.7.3 : les fichiers recopiés passent le contrôle TypeScript et le build sans modification.
- Version gratuite : composants de base (boutons, badges, champs, listes déroulantes, onglets, infobulles…), composants d'application (navigation d'application, carrousel Embla, onglets, fenêtres, tableaux, graphiques…), fondations (icônes mises en avant, logos). Elle ne contient ni section marketing, ni en-tête ou pied de page marketing, ni FAQ, ni carte produit : ce sont des modèles PRO, non utilisés.
- Conflit de fondations : le site emploie une unité d'espacement de 1 px (`--spacing: 1px`) et ses propres points de rupture ; Untitled UI suppose l'unité standard de Tailwind (4 px), sa palette et son échelle typographique. Les deux ne peuvent pas cohabiter dans une même feuille : l'essai a sa propre compilation.

## Isolation

- Groupe de routes `src/app/(essai-untitled-ui)` avec sa propre mise en page racine : police Inter (`next/font`, variable `--font-inter` attendue par le thème), feuille `src/styles/experiments/untitled-ui/globals.css`, même socle que le site (mesure et consentement à la logique inchangée, entités JSON-LD, zone d'annonce de « Ma demande »). Passer d'une mise en page racine à l'autre recharge la page entière.
- Feuille de l'essai : `@import "tailwindcss" source(none)` et `@source` limité à `src/components/experiments/untitled-ui` ; elle ne lit aucun autre fichier du projet et n'est chargée par aucune autre page ni par l'administration.
- Feuille du site : `@source not` sur le dossier des composants de l'essai et sur celui de ses styles (Tailwind lit aussi les fichiers CSS du projet). Feuille compilée comparée avant et après : identique (690 règles, aucune ajoutée, retirée ou modifiée, thème identique).
- Le contenu de la page est dans `UuiPage.tsx`, dans le dossier de l'essai : la route ne porte aucune classe.
- `essai.css` reprend deux comportements de l'en-tête du site, sans valeur graphique : masquage du bandeau d'annonce par déplacement de l'en-tête, hauteur du menu mobile sous l'en-tête.

## Composants Untitled UI adoptés

- `Button` (lien et bouton, tailles `sm` à `xl`, couleurs `primary`, `secondary`, `tertiary`, `link-color`, `link-gray`, icône seule) : toutes les actions, navigation principale, liens fléchés, pied de page, commandes du marquee, bannière de consentement.
- `Tabs` (`TabList` vertical de type `button-gray`, `Tab`, `TabPanel`) : onglets de Product Discovery V3.
- `Input` : recherche (en-tête et menu mobile).
- `Badge` (`pill-color`, `brand`) : nombre de produits de « Ma demande » dans « Obtenir mon devis ».
- Fondations : thème (palette native, tokens sémantiques de texte, de fond et de bordure, fond de section de marque et textes « on-brand »), échelle typographique (`text-md` à `text-display-xl`), ombres, rayons, échelle d'espacement standard, animation `animate-marquee`, utilitaire `scrollbar-hide`, police Inter.
- Icônes gratuites `@untitledui/icons` : `ArrowRight`, `ChevronDown`, `ChevronLeft`, `ChevronRight`, `PauseCircle`, `PlayCircle`, `Menu02`, `XClose`, `SearchLg`, `PlusCircle`, `MinusCircle` et, pour les familles, `File06`, `Announcement02`, `BookOpen01`, `Package`, `StickerSquare`, `Stand`, `Image03`, `MarkerPin02`, `Gift01`, `LayoutGrid01` en repli (décoratives, en attendant Streamline ; correspondance par slug dans `FamilyIcon.tsx`).

## Compositions réalisées à partir des primitives gratuites

Faites des seuls tokens, composants et icônes ci-dessus (`primitives.ts` ne fait que nommer les combinaisons employées), sans valeur arbitraire ni seconde couche de tokens :

- en-tête marketing : bandeau d'annonce en couleurs inversées, barre de 72 px (identité, navigation, recherche, devis), barre des familles sur une seule rangée (icône au-dessus du nom) avec mega menu, menu mobile en `<details>` natif (icône devant chaque famille) ;
- pied de page à colonnes : Printcom (Expo là où elle est servie, À propos de nous, Contact, Demande de devis), Catalogue (les neuf familles avec leur icône), Collections (les collections publiées et complètes), puis pages légales publiées et réglage de la mesure d'audience ; titres de groupe = liens existants, aucun texte ajouté ;
- bannière de consentement : surface claire, ombre du thème, deux boutons identiques ;
- en-tête de section (sur-titre, titre, texte d'appui limité à 768 px) et sections de 64 puis 96 px ;
- hero « split image » : texte et actions, visuel 4:3 (16:9 sur tablette et mobile) ;
- cartes produits : visuel 4:3 sans bordure et nom, lien natif ;
- marquee des produits (`UuiProductMarquee`) ;
- liens fléchés soulignés (bouton `link-color`, soulignement permanent) : « Découvrir la catégorie », « Découvrir Print » et « Découvrir Expo », liens des collections ;
- Print & Expo : deux colonnes de même poids, visuel 16:9 ;
- cartes de collection en grammaire « blog card », carte entière cliquable ;
- section de conversion (« CTA section ») en couleurs inversées : carte sur le fond de section de marque, textes blancs, points et actions ;
- FAQ : accordéon natif `<details>` en liste séparée par des filets.

Visuels : aucune image de la médiathèque n'est disponible pour le hero et les univers ; aplats neutres du thème (`bg-tertiary`) aux proportions prévues. Les images des produits et des collections s'affichent quand elles existent dans Payload.

## Product Discovery V3

Fonctions conservées : navigation verticale par catégorie (index 01 à 09), onglet Expo distinct, titre et description de la catégorie active, cartes de tous les produits publiés, marquee horizontal, lien fléché souligné « Découvrir la catégorie » (« Découvrir Printcom Expo » pour Expo), action principale « Explorer tout le catalogue » en bouton primaire.

- Onglets : composant `Tabs` officiel, activation automatique au clavier (flèches, Début, Fin), comme la version validée. Les 10 panneaux et tous les liens produits sont dans le HTML initial (`shouldForceMount`) ; React Aria ne donne le rôle `tabpanel` qu'au panneau actif, les autres sont `inert` et masqués.
- Carrousel Embla d'Untitled UI étudié et non retenu : il fait défiler par diapositives, sans boucle continue (il faudrait le greffon `embla-carousel-auto-scroll`), remplace le défilement natif par un glissement piloté en script, et ne gère ni la pause, ni le mouvement réduit, ni la copie non focalisable de la boucle. Aucune dépendance Embla ajoutée.
- Marquee : logique de la version validée (`src/components/home/ProductMarquee.tsx`) recopiée dans l'essai, couche visuelle Untitled UI : animation officielle `animate-marquee`, vitesse constante (9 s par carte), pause au survol, prise de main au toucher, à la molette horizontale, au clavier et par les boutons Précédent, Pause/Reprise et Suivant sans saut visible, défilement natif sans boucle si le mouvement est réduit, copie de boucle `aria-hidden` et `inert` ajoutée après l'hydratation.

## Écarts et adaptations

- En-tête complet à partir de 1280 px (`xl`) : en dessous, les neuf familles et la recherche ne tiennent pas ; menu mobile jusque-là.
- Bouton de recherche à icône seule, nommé « Rechercher » comme celui du site, pour que le champ affiche son texte d'aide en entier.
- Boutons à icône créés côté client (`UuiLinks.tsx` : liens fléchés, liens des familles du pied de page, « Obtenir mon devis » de l'en-tête) : le composant `Button` n'affiche une icône reçue en élément que si `isValidElement` la reconnaît ; un élément créé dans un Server Component peut être transmis comme référence différée, que le bouton ignore (constaté sur la preview : flèche absente d'un seul lien de collection). Ces composants ne reçoivent que des valeurs simples ; aucune icône ne transite plus par les données du serveur.
- Pas de `RouterProvider` : les liens React Aria restent des liens HTML natifs ; ils mènent tous à une autre mise en page racine, donc à un chargement complet de page.
- Pas de mode sombre ni de `ThemeProvider` : thème clair par défaut, sans personnalisation (violet de la marque Untitled UI conservé pour cette première expérimentation ; l'identité Printcom viendra après validation de l'équilibre visuel).
- Textes de la homepage, liens et ordre des sections inchangés, hormis la section Brand Value, retirée de l'essai (deuxième passe) : 1 H1, 4 H2 et 17 H3 en local sans collection publiée.

## Deuxième passe (26/12/2026, demande du propriétaire)

Retours du propriétaire sur la V1, appliqués à l'essai seulement (la homepage `/` validée n'est pas modifiée) :

- Conteneur de page : contenu de 1680 px sur un écran de 1920 px, marges de 120 px ; largeur totale plafonnée à 1920 px, contenu centré au-delà. Marges de 16, 32, 80 puis 120 px à partir de 1536 px, dans l'échelle d'espacement standard, sans valeur arbitraire ni point de rupture ajouté. Contenu de 1280 px à 1440, de 1120 px à 1280. En-tête et pied de page suivent le même conteneur (la mention « 1600 px » du retour est comprise comme la largeur d'écran où l'en-tête et le pied de page étaient à retravailler).
- Section Brand Value supprimée (indicateurs, bénéfices et bloc e-mail « Votre cahier des charges est déjà prêt ? »).
- Product Discovery : « Découvrir la catégorie » en lien fléché souligné, sans cadre ; « Explorer tout le catalogue » en bouton primaire. Par cohérence, les autres liens fléchés (Print, Expo, collections) prennent le même soulignement et « Explorer toutes les collections » passe aussi en bouton primaire.
- Bloc de conversion avant la FAQ et bandeau d'annonce en couleurs inversées : fond violet (fond de section de marque d'Untitled UI, prévu pour ces sections), textes blancs ; sur ce fond, « Obtenir mon devis » prend le bouton blanc (le plus contrasté) et l'e-mail le bouton primaire, comme dans les sections de marque d'Untitled UI. Contrastes AA (blanc sur ce violet : 8,7:1).
- Barre des familles sur une seule rangée de colonnes égales, icône au-dessus de chaque nom (jeu gratuit d'Untitled UI) ; état ouvert du mega menu signalé par la couleur de marque. Libellés sur deux lignes au plus, sauf « Goodies et objets publicitaires » sur trois lignes entre 1280 et environ 1340 px de large. Icônes aussi dans le menu mobile et le pied de page.
- Pied de page à colonnes (voir les compositions), sans texte ajouté.

Contrôles de la deuxième passe sur la preview : aucun débordement de 320 à 2560 px une fois les liens fléchés autorisés à se replier (le libellé « Découvrir la collection Ramadan » dépassait de sa carte à 1024 et 1280 px, défaut visible seulement là où les collections sont publiées) ; flèche manquante sur un lien de collection corrigée (voir les écarts) ; axe-core : 0 violation ; interactions identiques ; 1 H1, 5 H2, 21 H3 ; accueil, catalogue, À propos, Contact, Expo, essai daisyUI, landing Ramadan et administration sans aucune classe de l'essai ; captures pleine page fournies au propriétaire (1920 et 1440 px, mobile 390 px).

Contrôles locaux de la deuxième passe (build de production, base locale de test) : `pnpm typecheck` sans erreur, `pnpm lint` sans erreur (les 2 mêmes avertissements), `pnpm test` 116 sur 116, `pnpm build` réussi ; feuille du site identique (690 règles) ; aucune fuite sur les autres pages ; aucun débordement de 320 à 2560 px (320, 360, 390, 414, 768, 1024, 1280, 1366, 1440, 1536, 1920 et 2560 px) ; axe-core : 0 violation dans les mêmes états qu'en V1 ; interactions identiques à la V1 (mega menu, menu mobile, onglets, marquee, recherche, bandeau, « Ma demande ») ; HTML : 1 H1, 4 H2, 17 H3, `noindex, nofollow`, aucun `[DÉMO]`, aucun identifiant en double.

## Contrôles locaux de la V1 (build de production, base locale de test)

- `pnpm typecheck` sans erreur ; `pnpm lint` sans erreur (2 avertissements dans `badges.tsx`, code Untitled UI recopié tel quel : variantes à image, non utilisées) ; `pnpm test` : 116 tests sur 116 ; `pnpm build` réussi, `/essais/untitled-ui` statique.
- Feuille du site identique avant et après ; accueil, catalogue, À propos, Contact, demande de devis, essai daisyUI et connexion à l'administration ne chargent ni la feuille ni aucune classe de l'essai.
- Aucun débordement horizontal de 320 à 1920 px (320, 360, 390, 414, 768, 1024, 1280, 1440 et 1920 px).
- Interactions : onglets au clavier (flèches, Début, Fin, boucle), boucle du marquee (environ 31 px/s), pause au survol, pause et reprise sans saut, Précédent et Suivant, focus clavier des cartes toujours visible, liens de la copie non focalisables, mouvement réduit (défilement natif, sans copie ni bouton de pause), prise de main au toucher ; mega menu (clic, survol, Échap avec retour du focus, clic extérieur) ; menu mobile (ouverture, accordéons des familles, défilement interne, fermeture au choix d'un lien) ; recherche vers `/catalogue?q=` ; bandeau masqué en descendant et réaffiché en remontant ; badge « Ma demande » ; aucune erreur dans la console.
- axe-core (WCAG 2.2 AA et bonnes pratiques) : 0 violation, en desktop et en mobile, bannière de consentement affichée, onglets Papeterie et Expo, mega menu ou menu mobile ouvert, FAQ ouverte.
- HTML initial : 1 H1, 10 panneaux, 92 liens produits et 4 solutions Expo, 5 questions de FAQ, `noindex, nofollow`, aucun contenu `[DÉMO]`, aucun identifiant en double ; page absente du sitemap.
- Build local en mode production : la page répond 404, avec le même texte qu'une adresse inconnue ; la réponse référence encore la feuille de l'essai (import de la mise en page, inclus par Next.js dès que la route existe), sans aucun contenu de l'essai ; homepage `/` inchangée.

## Preview de la V1 (code `e143e75`, déploiement prêt)

- Build Vercel réussi : garde-fou de base de données en contexte preview, identité de la base de preview vérifiée ; `/essais/untitled-ui` statique.
- Page en 200, `noindex, nofollow` (balise et en-tête), absente du sitemap ; 1 H1, 6 H2, 26 H3 (quatre collections publiées sur la preview : Ramadan, Nouvel An amazigh, Coupe du monde, Brand Activation), 10 panneaux, aucun contenu `[DÉMO]`.
- Aucun débordement horizontal de 320 à 1920 px ; axe-core : 0 violation dans les mêmes états qu'en local ; interactions identiques au contrôle local, aucune erreur dans la console.
- Accueil, catalogue, À propos, Contact, Expo, essai daisyUI, landing Ramadan et connexion à l'administration : ni la feuille ni aucune classe de l'essai.
- Captures pleine page fournies au propriétaire : desktop 1440 px et mobile 390 px. Aucune demande de devis envoyée.

## Limitations

- Licence des icônes à confirmer avant toute généralisation (voir plus haut).
- Version gratuite sans sections marketing : en-tête, pied de page, cartes, FAQ et sections sont des compositions faites des primitives, non des modèles officiels.
- Palette, typographie et icônes d'Untitled UI, non celles de Printcom : tokens Printcom, logo et icônes Streamline toujours attendus, aucun token inventé.
- Aucun visuel du hero ni des univers : aplats neutres.
- Collections en brouillon dans la base locale : la section Collections et la colonne Collections du pied de page ne listent des collections que là où elles sont publiées et complètes (preview).
- Barre des familles : « Goodies et objets publicitaires » sur trois lignes entre 1280 et environ 1340 px (taille de texte de l'échelle Untitled UI conservée).
- Feuille de l'essai d'environ 118 Ko (thème complet d'Untitled UI), chargée par cette seule page.

## Retrait

Supprimer `src/app/(essai-untitled-ui)`, `src/components/experiments/untitled-ui`, `src/styles/experiments/untitled-ui`, les deux lignes `@source not` de `src/app/(frontend)/globals.css`, puis les quatre dépendances (`@untitledui/icons`, `react-aria-components`, `tailwind-merge`, `tailwindcss-react-aria-components`).
