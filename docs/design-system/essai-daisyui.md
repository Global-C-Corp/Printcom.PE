# Essai de design system : daisyUI sur la homepage

Demande du propriétaire du 26/12/2026 : expérimenter de nouveaux design systems pour le site, en commençant par la homepage, avec daisyUI (https://github.com/saadeghi/daisyui) à la place du design actuel.

État : essai sur la branche de travail et la preview, soumis à l'avis du propriétaire. Aucune production, aucun merge dans `main`. La homepage `/` (V7 avec Product Discovery V3, validée le 26/12/2026) reste la référence et n'est pas modifiée.

## Où le voir

- Preview : `/essais/daisyui` (accès Vercel du propriétaire), en local : `http://localhost:3000/essais/daisyui`.
- Page de travail : 404 en production (décidé au build par `isProduction()`, `src/lib/launch.ts`), toujours `noindex, nofollow`, absente du sitemap et de la navigation, bandeau « Essai de design system » en tête.
- Une page séparée plutôt que le remplacement de `/` : la homepage validée reste consultable sur la même preview pour comparer, et l'essai ne peut pas partir en production avec le lancement par oubli.

## Ce qui change et ce qui ne change pas

Change, sur la seule page d'essai :

- composants daisyUI 5 : `hero` (01), `menu` pour les onglets verticaux de Product Discovery V3 (02), `card` pour les cartes produits, les bénéfices, le bloc e-mail, les univers Print et Expo et les collections, `stats` pour les indicateurs 9 / 1 / 0 (03), `card` sur fond `neutral` pour la conversion (06), `collapse` sur `<details>` natif pour la FAQ (07), `btn`, `badge`, `link`, `join` ;
- thème « light » de daisyUI (thème par défaut), sans personnalisation : couleurs, rayons et bordures de daisyUI.

Ne change pas :

- textes de `src/lib/home-content` (recopiés à l'identique), liens, ordre des sections, hiérarchie des titres (1 H1, 5 H2, 22 H3 en local sans collection publiée), 10 panneaux et 92 liens produits dans le HTML initial ;
- comportement des onglets (clavier, activation automatique, rangée horizontale sur mobile) et du marquee (même composant `ProductMarquee`, boutons au style daisyUI par une option facultative) ;
- typographie du site (Rubik et échelle T11) : daisyUI ne fournit ni police ni échelle typographique ;
- en-tête, barre d'annonce, navigation des familles et pied de page globaux : communs à toutes les pages, hors du périmètre de cette première étape.

## Choix du thème

Contraste WCAG 2.2 AA (4,5:1) calculé sur les 35 thèmes livrés par daisyUI. « corporate », le plus proche d'un site B2B, échoue sur ses boutons principaux (texte blanc sur bleu : 4,14:1). « light », thème par défaut de daisyUI, passe partout : bouton principal 6,76:1, texte sur fond 17,7:1, bloc sombre 15,7:1. Changer de thème se fait en un mot (`themes:` dans `globals.css` et `data-theme` de la page), après le même contrôle de contraste.

## Isolation technique

- Dépendance de développement `daisyui` 5.8.3 (licence MIT, aucune dépendance), version exacte, ajoutée à la demande du propriétaire ; plugin Tailwind CSS 4 déclaré dans `src/app/(frontend)/globals.css`, aucun JavaScript envoyé aux visiteurs.
- Préfixe `d-` : aucune classe daisyUI ne peut coïncider avec une classe du site ou un utilitaire Tailwind (`table`, `collapse`, `filter`…).
- Thème appliqué seulement sous `data-theme="light"` (contrôleur de thème exclu) : les couleurs de daisyUI qui portent le même nom que nos tokens (`success`, `error`) ne s'appliquent qu'à la page d'essai.
- Liste `include` limitée aux composants utilisés : les styles de base globaux de daisyUI (couleur de la racine, barre de défilement, verrouillage du défilement) ne sont pas chargés. Sans cette liste, le préfixe produit aussi une animation invalide (`89.d-9999%`, composant `textrotate`), écartée de fait.
- Feuille de style du site compilée avant et après : aucune règle existante retirée ni modifiée ; ajouts limités aux classes `d-*`, aux utilitaires de couleur du thème utilisés par l'essai, au bloc `[data-theme=light]`, à deux animations du menu (`menu`, `menu-paged-page-in`, sans homonyme dans le site) et à deux propriétés préfixées. La homepage `/` ne contient aucune classe daisyUI.
- Fichiers de l'essai : `src/app/(frontend)/essais/daisyui/page.tsx`, `src/components/experiments/daisyui/` (`HomeDaisy.tsx`, `DaisyDiscoveryTabs.tsx`, copie des onglets validés au style daisyUI). Seul fichier partagé modifié : `src/components/home/ProductMarquee.tsx`, option facultative `buttonClassName` (sans elle, rendu V7 identique).
- Retrait complet : supprimer ces deux dossiers, le bloc `@plugin 'daisyui'` de `globals.css`, l'option `buttonClassName` si elle n'a plus d'usage et la dépendance.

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
- En-tête et pied de page restent ceux du site : leur passage à daisyUI est l'étape suivante possible, à décider.
- Les autres pages ne sont pas concernées.
