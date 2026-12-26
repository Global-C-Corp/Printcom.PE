# Homepage — V8 non retenue, Product Discovery V3 intégrée à la V7 (preview)

## Décision du propriétaire (26/12/2026)

Le propriétaire ne valide pas la refonte visuelle V8 (mandat « Homepage V8 Design Implementation » du même jour, code `fb93297`). Décision : conserver la homepage V7 telle qu'elle était et remplacer uniquement la section catalogue (02) par les onglets de la V8 (Product Discovery V3).

Conséquences :

- Hero, Brand Value, Print & Expo, Collections, Conversion, FAQ, en-tête, barre d'annonce, navigation des familles et pied de page : restaurés à l'identique de la V7 (état du commit `5d67ea7`).
- Tokens de la grille V8 (1600 px, 12 colonnes, marges, sections 112 px), surfaces inversées, voile du hero, tailles display et emplacement d'image du hero : retirés. La refonte V8 reste consultable dans l'historique Git (`fb93297`).
- Section 02 : Product Discovery V3 remplace Product Discovery V2 (une carte par famille). Titre, introduction et CTA « Explorer tout le catalogue » de la V7 inchangés.

État : validé visuellement par le propriétaire le 26/12/2026 sur la preview (code `faa219a`) : homepage V7 avec section 02 en Product Discovery V3, référence de la homepage. Aucune publication en production, aucun merge dans `main` : mise en production avec le lancement global.

## Product Discovery V3 dans la V7

- Onglets verticaux sur ordinateur et tablette (3 colonnes sur 12 du conteneur V7 de 1200 px), rangée horizontale défilante sur mobile. Ordre : Papeterie d'entreprise, Supports marketing, Édition et documents, Packaging, Étiquettes et stickers, PLV et supports de vente, Affichage et grand format, Signalétique, Goodies et objets publicitaires, puis Expo séparé par un espace, sans numéro et sans nouvelle taxonomie.
- Onglet actif : texte en gras, filet vertical noir ; clavier complet (flèches, Début, Fin, bouclage).
- Panneau : titre complet en H3, description de la famille, tous les produits publiés de la famille en cartes (photo 4:3, largeur 256 px, nom dessous, lien HTML natif vers la fiche), « Découvrir la catégorie ». Panneau Expo : sous-titre et texte de l'univers Expo, quatre solutions de la landing Expo liées à `/expo#solutions`, « Découvrir Printcom Expo » vers `/expo` ; aucune page créée ; sans lien en production tant que `EXPO_VALIDATED` vaut `false`.
- Typographie du panneau alignée sur la V7 (H3 28 px semi-gras, texte 17 px), pour garder la hiérarchie de la page.
- Marquee : une seule ligne, défilement CSS lent et continu (environ 30 px par seconde), pause au survol, prise de main au toucher, au défilement horizontal, au focus et par les boutons Précédent, Pause et Suivant, reprise à la position atteinte ; copie de boucle ajoutée après l'hydratation, `aria-hidden` et `inert` ; mouvement réduit : rangée statique défilante.
- Tous les panneaux et tous les liens produits dans le HTML initial ; aucune URL par onglet ; métadonnées et données structurées inchangées.

Tokens ajoutés à `src/styles/tokens.css` : `--pc-card-w` (256 px, utilitaire `w-card`), `--pc-marquee-item-duration` (9 s par carte), `--aspect-photo` (4:3).

Fichiers : `src/components/home/HomeSections.tsx` (section 02 seulement), `src/components/home/ProductDiscoveryTabs.tsx`, `src/components/home/ProductMarquee.tsx`, `src/app/(frontend)/globals.css` (règles du marquee), `src/app/(frontend)/page.tsx` (lecture des produits), `src/lib/data/index.ts` (`getDiscoveryProducts`), `src/lib/home-content/index.ts` (`HOME_DISCOVERY`, `discoveryGroups`), `src/lib/home-content/content.test.ts`. Aucun changement de schéma, de taxonomie, de RFQ, de GA4 ni de GTM.

## Contrôles locaux (build de production, base de démonstration locale)

- `pnpm typecheck`, `pnpm lint`, `pnpm test` (116 tests), `pnpm build` : réussis ; homepage statique.
- Aucun débordement horizontal à 1600, 1440, 1024, 768 et 390 px.
- HTML initial : un H1, dix panneaux, 92 liens produits uniques, aucune liste dupliquée, `noindex` avant lancement, JSON-LD Organization et WebSite.
- Interactions : défilement automatique, pause au survol, pause et reprise sans saut, Suivant, clavier des onglets, focus des cartes, copie non focalisable, prise de main au toucher sur mobile, mouvement réduit statique ; aucune erreur dans la console.
- axe-core : 0 violation à 1600 et 390 px, onglets Papeterie et Expo, avec et sans mouvement réduit.
- Lighthouse mobile, laboratoire : performance 98–99, LCP 2,0 s, TBT 60–120 ms, CLS 0, accessibilité 100.

## Limites

1. Aucune photographie produit dans Payload : aplats neutres dans les cartes.
2. Pause du marquee : décalage de l'ordre de 1 px (arrondi de la position de défilement).
3. Les défauts mineurs et décisions ouvertes de la V7 restent ceux de `docs/homepage-v7/integration.md`.
