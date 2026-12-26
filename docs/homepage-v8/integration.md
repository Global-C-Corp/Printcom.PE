# Homepage V8 — Refonte visuelle et Product Discovery V3 (preview)

Mandat du propriétaire du 26/12/2026 (« PRINTCOM — Homepage V8 Design Implementation ») : refonte visuelle complète de la homepage, direction Corporate Serious × Swiss Layout × identité Printcom. Material UI et Apple Design abandonnés comme références, aucune nouvelle bibliothèque, Rubik conservée. Architecture V7 conservée (en-tête, 01 Hero, 02 Product Discovery V3, 03 Brand Value, 04 Print & Expo, 05 Collections, 06 Conversion, 07 FAQ, 08 pied de page), textes validés inchangés.

État : validée visuellement par le propriétaire le 26/12/2026 sur la preview (code `fb93297`). La V8 devient la référence visuelle de la homepage. Les limites ci-dessous restent ouvertes et sont traitées dans leurs chantiers (médias, tokens Printcom, logo et favicon, pied de page définitif, ouverture d'Expo avec le lancement global). Aucune publication en production, aucun merge dans `main` : mise en production avec le lancement global.

## Système de mise en page

Valeurs fixées par le propriétaire, centralisées dans `src/styles/tokens.css` (aucune valeur arbitraire répétée dans les composants) :

| Token | Mobile | ≥ 735 px | ≥ 1069 px | ≥ 1440 px | Utilitaire |
|---|---|---|---|---|---|
| `--pc-page-x` (marge extérieure) | 16 px | 32 px | 48 px | 64 px | `px-page` |
| `--pc-gutter` (gouttière) | 16 px | 24 px | 32 px | 32 px | `gap-x-gutter` |
| `--pc-section-y` (espacement des sections) | 64 px | 88 px | 112 px | 112 px | `py-section` |
| `--container-grid` | 1600 px | | | | `max-w-grid` |
| `--pc-card-w` / `--pc-card-gap` | 256 px / 24 px | | | | `w-card` |

- Grille de 12 colonnes à partir de 735 px, une colonne en dessous ; unité de base 8 px (`--spacing: 1px`, multiples de 8).
- Surfaces inversées (`surface-inverse`, `on-inverse`, `on-inverse-muted`, `border-inverse`) construites sur les gris existants : aucune couleur de marque inventée.
- Voile du hero `--pc-scrim` (gris 900 à 72 %) : contraste AA garanti même sur une image blanche (texte blanc 6,9:1, texte secondaire 4,9:1).
- Ratios photographiques : `aspect-photo` 4:3 (produits), `aspect-landscape` 3:2 (collections), `aspect-portrait` 4:5 (Expo).
- Tailles display `text-72` et `text-120` : valeurs de travail pour le titre du hero et les indicateurs 9 / 1 / 0, pas des tokens Printcom. Les tokens Printcom (DTCG), les icônes Streamline et le logo restent attendus.
- Défilement automatique : `--pc-marquee-item-duration` 9 s par carte, environ 30 px par seconde.

## Composants

| Fichier | Changement |
|---|---|
| `src/styles/tokens.css` | Tokens de grille, surfaces inversées, voile, ratios, tailles display |
| `src/app/(frontend)/globals.css` | Règles du marquee : défilement CSS, pause au survol, mouvement réduit |
| `src/app/(frontend)/page.tsx` | Composition V8, lecture des produits publiés par famille ; métadonnées inchangées |
| `src/components/home/HomeSections.tsx` | Toutes les sections réécrites sur la grille V8 |
| `src/components/home/ProductDiscoveryTabs.tsx` | Onglets verticaux (rangée horizontale sur mobile), clavier complet |
| `src/components/home/ProductMarquee.tsx` | Nouveau : marquee d'une ligne, pause et reprise, prise de main manuelle |
| `src/lib/home-content/index.ts` | `HOME_V8` (libellés d'interface et solutions Expo reprises de la landing), `HOME_MEDIA` (emplacement de l'image du hero), `discoveryGroups` |
| `src/lib/data/index.ts` | `getDiscoveryProducts()` : produits publiés regroupés par famille, cache public et tags existants |
| `src/components/SiteFooter.tsx` | Pied de page sur la grille de 12 colonnes, mêmes destinations |
| `SiteHeader.tsx`, `CategoryNav.tsx`, `AnnouncementBar.tsx`, `MobileNav.tsx` | Conteneurs alignés sur la grille de 1600 px ; boutons à angles droits |

Non modifiés : textes de la homepage V7 (test de correspondance exacte inchangé), composant `Faq` partagé, schéma Payload, taxonomies, migrations, RFQ, GA4, GTM. `AutoCarousel.tsx` n'est plus utilisé par la homepage.

## Sections

- **01 Hero** : pleine largeur sur fond sombre, titre éditorial, deux CTA (devis, catalogue). Emplacement d'image de fond `HOME_MEDIA.hero`, vide tant qu'aucune photographie validée avec ses droits n'est fournie ; l'image s'affiche sous le voile, texte lisible quelle que soit l'image (essai local avec un visuel `[DÉMO]`, retiré).
- **02 Product Discovery V3** : H2, onglets verticaux sur 3 colonnes et panneau sur 9 colonnes. Ordre : les neuf familles, puis Expo séparé par un espace (sans numéro, sans nouvelle taxonomie). Chaque panneau : titre complet en H3, description de la famille, tous les produits publiés de la famille en cartes (photo 4:3, 256 px, nom dessous, lien natif vers la fiche), CTA « Découvrir la catégorie ». Panneau Expo : les quatre solutions de la landing Expo, liées à `/expo#solutions`, CTA « Découvrir Printcom Expo » vers `/expo` ; aucune page créée.
- **03 Brand Value** : composition typographique 9 / 1 / 0 sur une règle, quatre bénéfices en colonnes, bloc e-mail.
- **04 Print & Expo** : deux compositions photographiques asymétriques (7 et 5 colonnes, Expo décalé), destinations inchangées.
- **05 Collections** : grille 2 × 2, visuels dominants 3:2, carte entièrement cliquable ; seules les collections publiées et complètes, section masquée sans collection.
- **06 Conversion** : bloc sombre, trois points numérotés, devis et e-mail.
- **07 FAQ** : accordéon natif (`details`), séparateurs fins.
- **08 Pied de page** : grille de 12 colonnes, mêmes destinations, pages légales seulement si publiées.

## Marquee

- Une seule ligne, tous les produits publiés de la famille, jamais de grille ni de sélection.
- Défilement CSS (`transform`) lent et continu, boucle sans couture par une copie de la liste ajoutée après l'hydratation, `aria-hidden` et `inert` (hors arbre d'accessibilité et hors clavier, absente du HTML initial).
- Pause au survol ; prise de main au toucher, au défilement horizontal, au focus d'une carte et par les boutons Précédent, Pause, Suivant ; reprise par le bouton, à la position atteinte.
- `prefers-reduced-motion` : rangée statique défilante, sans copie ni animation, boutons Précédent et Suivant.
- Cartes en liens HTML natifs (`<a>`) : aucun préchargement déclenché par le défilement. Ce choix a ramené le TBT mobile de laboratoire de 640 ms à 50–140 ms.

## Contrôles

Local (base de démonstration locale, build de production) :

- `pnpm typecheck`, `pnpm lint`, `pnpm test` (116 tests, dont deux nouveaux pour `HOME_V8` et `discoveryGroups`), `pnpm build` : réussis.
- Aucun débordement horizontal à 1600, 1440, 1024, 768 et 390 px.
- axe-core (WCAG 2.0/2.1/2.2 A et AA, bonnes pratiques) : 0 violation à 1600 et 390 px, onglets Papeterie et Expo, avec et sans mouvement réduit.

Preview (commit `fb93297`, données réelles de la preview) :

- Build Vercel : garde-fou « contexte preview, branche Neon br-super-hall-bgb06qmz, identité vérifiée » avant la migration et la démo ; homepage statique (revalidation 1 h).
- HTML initial : un H1, six H2, 26 H3 ; dix panneaux présents (neuf masqués) ; 92 liens produits uniques ; quatre collections ; canonical inchangée ; `noindex, nofollow` (avant lancement) ; JSON-LD Organization et WebSite seulement ; aucune liste dupliquée ; aucun `[DÉMO]`.
- Interactions : défilement automatique (environ 31 px/s), pause au survol, pause et reprise sans saut, Suivant, flèches, Début et Fin des onglets avec bouclage, focus visible des cartes, copie de boucle non focalisable, prise de main au toucher sur mobile, mouvement réduit en mode statique ; aucune erreur dans la console.
- Aucun débordement horizontal aux cinq largeurs ; `/contact`, `/catalogue/papeterie-d-entreprise` et `/a-propos` sans débordement après l'alignement de l'en-tête et du pied de page.
- axe-core : 0 violation (mêmes cas qu'en local).
- Lighthouse 12, laboratoire (pas des données terrain) : mobile performance 98–99, LCP 2,0–2,1 s, TBT 50–140 ms, CLS 0, accessibilité 100 ; desktop performance 100, LCP 0,5 s, CLS 0. SEO 66 et bonnes pratiques 96 attendus : `noindex` avant lancement et favicon absent (404). INP non mesurable en laboratoire, à suivre en données terrain après le lancement (Speed Insights).

## Limites et décisions ouvertes

1. Photographies : aucun média réel dans Payload ; aplats neutres pour les produits, les univers et les collections ; image du hero à fournir avec ses droits (emplacement `HOME_MEDIA.hero`, réglé par Git).
2. Expo : liens absents en production tant que `EXPO_VALIDATED` vaut `false` ; panneau Expo alors sans cartes cliquables vers la landing.
3. « Découvrir Print » toujours vers `/catalogue` tant que `/print` n'existe pas.
4. Contact non ajouté au pied de page (lien prévu pour le pied de page définitif).
5. En-tête : conteneurs alignés sur 1600 px sur toutes les pages ; bouton « Obtenir mon devis » et bouton du bandeau à angles droits. La barre des familles passe sur deux lignes à 1440 et 1600 px (comportement antérieur).
6. Tailles display 72 et 120 px : valeurs de travail en attendant les tokens Printcom.
7. Pause du marquee : décalage de l'ordre de 1 px (arrondi de la position de défilement).
8. Favicon absent (404 en console), traité avec le logo.
