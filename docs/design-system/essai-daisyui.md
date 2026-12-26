# Essai de design system : daisyUI sur la homepage

Demande du propriétaire du 26/12/2026 : expérimenter de nouveaux design systems pour le site, en commençant par la homepage, avec daisyUI (https://github.com/saadeghi/daisyui) à la place du design actuel.

État : essai sur la branche de travail et la preview, soumis à l'avis du propriétaire. Aucune production, aucun merge dans `main`. La homepage `/` (V7 avec Product Discovery V3, validée le 26/12/2026) reste la référence et n'est pas modifiée.

## Où le voir

- Preview : `/essais/daisyui` (accès Vercel du propriétaire), en local : `http://localhost:3000/essais/daisyui`.
- Page de travail : 404 en production (décidé au build par `isProduction()`, `src/lib/launch.ts`), toujours `noindex, nofollow`, absente du sitemap et de la navigation, bandeau « Essai de design system » en tête du contenu.
- En-tête et pied de page propres à l'essai depuis la troisième passe du 26/12/2026 (voir plus bas) ; en production, la page répond par la même page 404 qu'une adresse inconnue, sans aucun élément de l'essai.
- Une page séparée plutôt que le remplacement de `/` : la homepage validée reste consultable sur la même preview pour comparer, et l'essai ne peut pas partir en production avec le lancement par oubli.

## Ce qui change et ce qui ne change pas

Change, sur la seule page d'essai :

- composants daisyUI 5 : `hero` (01), `menu` pour les onglets verticaux de Product Discovery V3 (02), `card` pour les cartes produits, les bénéfices, le bloc e-mail, les univers Print et Expo et les collections, `stats` pour les indicateurs 9 / 1 / 0 (03), `card` sur fond `neutral` pour la conversion (06), accordéon `d-collapse` sur `<details>` natif pour la FAQ (07), `btn`, `badge`, `link`, `join` ;
- thème « light » de daisyUI (thème par défaut), sans personnalisation : couleurs, rayons et bordures de daisyUI ;
- primitives de mise en page propres à l'essai (deuxième passe du 26/12/2026, voir plus bas) : sections en bandes pleine largeur, grille de 12 colonnes, échelle typographique et espacements de Tailwind CSS ;
- en-tête et pied de page de l'essai (troisième passe du 26/12/2026, voir plus bas) : `navbar`, `menu`, `btn`, `input` et `join`, `badge`, `footer`.

Ne change pas :

- textes de `src/lib/home-content` (recopiés à l'identique), liens, ordre des sections, hiérarchie des titres (1 H1, 5 H2, 22 H3 en local sans collection publiée), 10 panneaux et 92 liens produits dans le HTML initial ;
- comportement des onglets (clavier, activation automatique) et du marquee (même composant `ProductMarquee`, boutons au style daisyUI par une option facultative) ;
- police Rubik, et typographie (échelle T11) de toutes les autres pages : daisyUI ne fournit ni police ni échelle typographique ;
- en-tête, barre d'annonce, navigation des familles et pied de page du site, servis à toutes les autres pages : inchangés ; ceux de l'essai en reprennent les textes, les liens et le comportement.

## Choix du thème

Contraste WCAG 2.2 AA (4,5:1) calculé sur les 35 thèmes livrés par daisyUI. « corporate », le plus proche d'un site B2B, échoue sur ses boutons principaux (texte blanc sur bleu : 4,14:1). « light », thème par défaut de daisyUI, passe partout : bouton principal 6,76:1, texte sur fond 17,7:1, bloc sombre 15,7:1. Changer de thème se fait en un mot (`themes:` dans `globals.css` et `data-theme` de la page), après le même contrôle de contraste.

## Isolation technique

- Dépendance de développement `daisyui` 5.8.3 (licence MIT, aucune dépendance), version exacte, ajoutée à la demande du propriétaire ; plugin Tailwind CSS 4 déclaré dans `src/app/(frontend)/globals.css`, aucun JavaScript envoyé aux visiteurs.
- Préfixe `d-` : aucune classe daisyUI ne peut coïncider avec une classe du site ou un utilitaire Tailwind (noms génériques de daisyUI : tableau, accordéon, filtre…).
- Thème appliqué seulement sous `data-theme="light"` (contrôleur de thème exclu) : les couleurs de daisyUI qui portent le même nom que nos tokens (`success`, `error`) ne s'appliquent qu'à la page d'essai.
- Liste `include` limitée aux composants utilisés : les styles de base globaux de daisyUI (couleur de la racine, barre de défilement, verrouillage du défilement) ne sont pas chargés. Sans cette liste, le préfixe produit aussi une animation invalide (`89.d-9999%`, composant `textrotate`), écartée de fait.
- Feuille de style du site compilée avant et après : aucune règle existante retirée ni modifiée ; ajouts limités aux classes `d-*`, aux utilitaires de couleur du thème utilisés par l'essai, au bloc `[data-theme=light]`, à deux animations du menu (`menu`, `menu-paged-page-in`, sans homonyme dans le site) et à deux propriétés préfixées. La homepage `/` ne contient aucune classe daisyUI.
- Fichiers de l'essai : groupe de routes `src/app/(essais)/` (mise en page propre et page `essais/daisyui/page.tsx`), `src/components/experiments/daisyui/` (`HomeDaisy.tsx`, `DaisyDiscoveryTabs.tsx`, copie des onglets validés au style daisyUI, `DaisySiteChrome.tsx` et `DaisyChrome.tsx` pour l'en-tête et le pied de page, `primitives.ts`), `src/styles/experiments/daisyui.css` (primitives). Fichiers partagés modifiés : `src/components/home/ProductMarquee.tsx`, option facultative `buttonClassName` (sans elle, rendu V7 identique) ; `src/components/SiteHeader.tsx`, liste des liens de navigation exportée (`LINKS`) pour que l'en-tête de l'essai reprenne exactement les mêmes, sans autre changement.
- Tailwind CSS lit aussi le code et la documentation du dépôt : un mot qui est également le nom d'un utilitaire générique y fait générer une classe globale. Contrôle à refaire à chaque passe : feuille compilée avant et après, aucun utilitaire générique ajouté hors de ceux employés par l'essai.
- Retrait complet : supprimer `src/app/(essais)`, `src/components/experiments/daisyui` et `src/styles/experiments`, le bloc `@plugin 'daisyui'` et l'import des primitives dans `globals.css`, l'option `buttonClassName` et l'export de `LINKS` s'ils n'ont plus d'usage, puis la dépendance.

## Primitives de l'essai (deuxième passe du 26/12/2026)

Demande du propriétaire : reprendre la mise en page, l'échelle typographique, la grille et toutes les primitives de l'essai, et corriger les débordements.

Débordements constatés avant la passe : contenu plus large que l'écran à 320 px (59 px) et 360 px (19 px), en-tête de page et bloc de devis coupés à 390 px. Causes : titre principal de 40 px avec un mot plus large qu'un écran de 320 px, boutons daisyUI sur une seule ligne (« Envoyer ma demande par e-mail »), éléments de grille sans largeur minimale nulle. Les onglets du catalogue défilaient aussi horizontalement sur mobile, avec des onglets coupés au bord de l'écran.

Primitives, toutes reprises de Tailwind CSS (le socle de daisyUI) ou des largeurs T11 existantes, aucune valeur Printcom inventée, préfixe `dx-` (`src/styles/experiments/daisyui.css`) :

- mise en page : sections en bandes pleine largeur alternées (fond de base, fond atténué, bande sombre pour la conversion), espacement vertical de 64 px puis 96 px à partir de `md` ;
- conteneur : aligné sur l'en-tête et le pied de page globaux (largeur T11 « wide » de 1200 px, marges 16 puis 24 px), bords gauche et droit communs à toute la page ;
- grille : 12 colonnes à partir de `md`, gouttière 24 px puis 32 px à partir de `lg`, une colonne sur mobile ; en-tête de page 7 + 5 colonnes, univers 6 + 6, conversion 7 + 5, FAQ 4 + 8, onglets du catalogue 3 + 9 ;
- échelle typographique de Tailwind CSS (12 à 60 px) : H1 30, 48 puis 60 px ; H2 30 puis 36 px ; H3 24 puis 30 px ; titres de cartes 20 px ; introductions 18 puis 20 px ; texte courant 16 px ; mentions 14 px ; interligne serré des titres 1,25, approche −0,025 em ; titres équilibrés et paragraphes sans mot isolé en fin de bloc ;
- largeurs de lecture : introductions et textes limités à 65 caractères, en-têtes de section à 768 px ;
- espacements : multiples de 4 px ;
- boutons : hauteur 48 px minimum ; sur mobile, pleine largeur, texte de 16 px replié en lignes équilibrées ; à partir de `md`, largeur du texte et 18 px ;
- onglets du catalogue : tous visibles, sans défilement horizontal ; une colonne sur mobile, deux colonnes au-dessus du panneau sur tablette, liste verticale sur 3 des 12 colonnes à partir de `lg` ; Expo sur sa propre ligne ; orientation annoncée aux lecteurs d'écran selon la disposition ;
- rangée de produits : bords en fondu à la place d'une carte coupée net (fondu à droite seulement au départ, aucun fondu quand une carte a le focus clavier) ;
- visuel de l'en-tête de page : 16:9 sous `lg`, 4:3 ensuite.

Contrôles locaux de la deuxième passe (build de production, base locale de test) :

- typecheck, lint, build : page statique ;
- débordements recherchés élément par élément à 320, 360, 390, 414, 768, 1024, 1280, 1440 et 1920 px, onglets compris : aucun ;
- HTML : 1 H1, 5 H2, 22 H3, 10 panneaux, 92 liens produits uniques, `noindex, nofollow`, aucun contenu `[DÉMO]` ; homepage `/` sans classe daisyUI ;
- feuille de style compilée comparée à celle d'avant l'essai : aucune règle existante retirée ni modifiée, ajouts limités aux classes de l'essai, aux utilitaires qu'il emploie et à des variables préfixées ; deux utilitaires génériques produits par des mots de cette fiche et d'un commentaire, sans effet (aucune page n'emploie ces noms), retirés en reformulant ces textes ;
- axe-core : 0 violation (1600 et 390 px, onglets Papeterie et Expo, avec et sans mouvement réduit) ;
- interactions inchangées (défilement automatique, pause et reprise sans saut, clavier, focus des cartes, copies inertes, glissement tactile), aucun message dans la console ; orientation des onglets : verticale sur mobile et desktop, horizontale sur tablette ;
- Lighthouse mobile, laboratoire, deux mesures : performance 98 et 97, accessibilité 100, LCP 2,2 et 2,6 s, TBT 130 et 60 ms, CLS 0 ; seul message de console : favicon absent (404 connu sur tout le site).

Preview de la deuxième passe (code `c33d59f`, déploiement prêt) :

- garde-fou de la base confirmé dans le journal de build (contexte preview, branche Neon de preview, identité vérifiée) ; page d'essai statique ;
- aucun débordement aux neuf largeurs, onglets compris ; orientation des onglets conforme (verticale à 390 et 1440 px, horizontale à 768 et 1024 px) ;
- axe-core : 0 violation (1600 et 390 px, onglets Papeterie et Expo, avec et sans mouvement réduit) ; interactions identiques au contrôle local, aucun message dans la console ;
- HTML : 1 H1, 6 H2, 26 H3, 10 panneaux, 92 liens produits, 4 collections, `noindex, nofollow`, aucun contenu `[DÉMO]`, absente du sitemap ; homepage `/` sans classe daisyUI.

## En-tête et pied de page (troisième passe du 26/12/2026)

Demande du propriétaire du 26/12/2026 (« Étendre à l'en-tête ») : passer l'en-tête et le pied de page de la page d'essai aux composants daisyUI et aux primitives de l'essai, sans toucher à ceux du site.

Isolation : la page d'essai est déplacée dans un groupe de routes séparé, `src/app/(essais)`, avec sa propre mise en page. Celle-ci reprend le socle de la mise en page du site (police Rubik, feuille de style, mesure d'audience et consentement inchangés, entités JSON-LD, zone d'annonce de « Ma demande ») et applique le thème « light » à tout le document. L'en-tête et le pied de page du site restent servis, sans changement, par `src/app/(frontend)/layout.tsx` à toutes les autres pages. La page 404 des adresses inconnues n'est pas concernée (mise en page intégrée de Next.js, vérifiée dans le build). En production, la mise en page de l'essai ne rend que le document minimal : la page répond 404 avec la même page qu'une adresse inconnue (contrôlé par un build local en mode production).

En-tête, mêmes textes, mêmes liens et même comportement que l'en-tête du site (logique recopiée dans `DaisyChrome.tsx`, pour que l'essai se retire en supprimant son dossier) :

- bandeau d'annonce commerciale (local et previews) : texte approuvé, bouton « Envoyer ma demande » en `btn` contour, masqué en descendant et réaffiché en remontant ;
- barre globale fixe en `navbar` daisyUI, hauteur 64 px : « Printcom », navigation principale en boutons `btn` « ghost » sur une ligne, recherche en `input` et `btn` joints (`join`), « Obtenir mon devis » en `btn` principal avec le nombre de produits de « Ma demande » en `badge` ;
- barre des familles et mega menu : boutons `btn` « ghost » de 14 px, ouverture au clic et au survol, Échap et clic extérieur referment, focus rendu au bouton ; produits en `menu` daisyUI sur 3 puis 4 colonnes ;
- menu mobile (sous `lg`) : `<details>` natif, utilisable sans JavaScript, recherche, liens, familles en sous-menus repliables du composant `menu`, noms longs repliés sur plusieurs lignes, « Obtenir mon devis » pleine largeur ;
- conteneur commun à toute la page (`primitives.ts`, 1200 px, marges 16 puis 24 px) : le texte de « Printcom », de la première famille de chaque rangée, des titres et du pied de page commence au même bord (144 px à 1440 px) ;
- écarts volontaires avec l'en-tête du site, limités à l'essai : « À propos de nous » ne passe plus sur deux lignes à 1100 px, et la deuxième rangée des familles commence au même bord que la première.

Pied de page : composant `footer` de daisyUI, mêmes liens que le pied de page du site (pages légales publiées seulement, « Mesure d'audience » quand la mesure est active), une colonne sur mobile, deux à partir de `md`.

Feuille de style compilée avant et après la passe : aucune règle existante retirée ni modifiée ; ajouts limités aux composants `navbar`, `input` et `footer` (ajoutés à la liste `include`), aux tailles `btn-sm`, `badge-sm`, `link-hover` et à douze utilitaires employés par l'en-tête de l'essai.

Contrôles locaux de la troisième passe (build de production, base locale de test) :

- typecheck, lint, 116 tests sur 116, build : page statique ;
- HTML : 1 H1, 5 H2, 22 H3, un seul en-tête de page, `noindex, nofollow`, aucune canonical, aucun contenu `[DÉMO]`, identifiants de recherche uniques ; homepage `/`, catalogue, À propos, Contact et devis : en-tête et pied de page du site, aucune classe daisyUI ;
- débordements recherchés élément par élément à 320, 360, 390, 414, 768, 1024, 1069, 1100, 1280, 1440 et 1920 px : aucun, y compris chaque panneau du mega menu ouvert (1069 à 1920 px) et le menu mobile ouvert avec toutes les familles dépliées (320 à 1024 px) ;
- mega menu : clic, survol, Échap avec retour du focus, clic extérieur, Tab vers le panneau ; recherche vers `/catalogue?q=` ; compteur « Ma demande » (2 produits, annoncé aux lecteurs d'écran) ; bandeau masqué en descendant et réaffiché en remontant ; aucun message dans la console ;
- axe-core : 0 violation (1600 et 390 px, onglets Papeterie et Expo, avec et sans mouvement réduit ; chaque panneau du mega menu ouvert ; menu mobile ouvert, familles dépliées) ;
- interactions des sections inchangées (défilement automatique, clavier des onglets, copies inertes, glissement tactile) ;
- build local en mode production : la page d'essai répond 404, page identique à celle d'une adresse inconnue, sans thème ni classe daisyUI ; homepage `/` inchangée.

Preview de la troisième passe (code `4a5afe5`, déploiement prêt) :

- garde-fou de la base confirmé dans le journal de build (contexte preview, branche Neon de preview, identité vérifiée) ; page d'essai statique ;
- aucun débordement aux onze largeurs, menus ouverts compris ; mega menu, menu mobile, recherche, compteur « Ma demande » et bandeau conformes au contrôle local, aucun message dans la console ;
- axe-core : 0 violation (1600 et 390 px, onglets Papeterie et Expo, avec et sans mouvement réduit ; mega menu et menu mobile ouverts) ; interactions des sections inchangées ;
- HTML : 1 H1, 6 H2, 26 H3, un seul en-tête de page, `noindex, nofollow`, aucune canonical, aucun contenu `[DÉMO]`, absente du sitemap ; homepage `/` : en-tête et pied de page du site, aucune classe daisyUI.

## Contrôles du 26/12/2026

Local, build de production sur la base locale de test :

- typecheck, lint, 116 tests sur 116, build : page statique ;
- HTML : 1 H1, 5 H2, 22 H3, 10 panneaux, 92 liens produits uniques, `noindex, nofollow`, aucune canonical, aucun contenu `[DÉMO]` ;
- aucun débordement horizontal à 1600, 1440, 1024, 768 et 390 px ;
- axe-core (WCAG 2.0 à 2.2 A et AA, bonnes pratiques) : 0 violation à 1600 et 390 px, onglets Papeterie et Expo, avec et sans mouvement réduit ;
- interactions : défilement automatique (environ 32 px/s), pause au survol, pause et reprise sans saut, « Suivant », clavier des onglets avec bouclage, focus visible des cartes, copies du marquee inertes (24 liens sur 24), glissement tactile sur mobile, aucun message dans la console ;
- Lighthouse mobile, laboratoire : performance 97, accessibilité 100, LCP 2,0 s, TBT 160 ms, CLS 0 ; seul message de console : favicon absent (404 connu sur tout le site).

Preview (code `3e9b6b8`, déploiement prêt) :

- garde-fou de la base confirmé dans le journal de build (contexte preview, branche Neon de preview, identité vérifiée) ; page d'essai statique ;
- HTML : 1 H1, 6 H2, 26 H3 (collections publiées sur la preview), 10 panneaux, 92 liens produits, 4 collections, `noindex, nofollow`, aucun contenu `[DÉMO]`, absente du sitemap ; homepage `/` : même structure, aucune classe daisyUI ;
- axe-core : 0 violation (1600 et 390 px, onglets Papeterie et Expo, avec et sans mouvement réduit) ; aucun débordement aux cinq largeurs ; interactions identiques au contrôle local, aucun message dans la console.

## Limites

- Essai visuel, pas une direction artistique : aucun token Printcom, aucune icône Streamline, aucun logo ; aplats du thème à la place des visuels.
- En-tête et pied de page de l'essai passés à daisyUI (troisième passe) ; ceux du site, servis à toutes les autres pages, restent inchangés.
- Les autres pages ne sont pas concernées.
