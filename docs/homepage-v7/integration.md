# Homepage V7 — Suivi d'intégration (preview)

Chantier ouvert le 24/12/2026 (CDC, Partie V). Cette phase couvre l'architecture fonctionnelle, sémantique et responsive. Ce n'est pas une validation graphique : la direction artistique et la production des visuels attendent l'approbation de la preview par le propriétaire.

## Clôture du chantier (24/12/2026)

Chantier clôturé le 24/12/2026 sur la preview, à la demande du propriétaire : recette limitée aux vérifications fonctionnelles essentielles, aucun défaut fonctionnel bloquant ; refonte graphique et interactive (direction artistique, visuels, perfectionnement des interactions) reportée à la fin du projet. Homepage en preview seulement, aucune publication en production ; `noindex` et règles de lancement inchangés.

Recette sur la preview (commit `a634dac`, desktop 1440 × 900, tablette 810 × 1080, mobile 390 × 844) :

- Navigation et liens : 110 liens internes de la page, tous en 200 ; menu mobile ouvrable ; `seo:check` sans problème, aucune page orpheline, slug inconnu en 404.
- Carrousel des familles : 9 liens dans le HTML initial ; défilement automatique d'une page, flèche « Suivant » fonctionnelle, aux trois largeurs.
- CTA et parcours RFQ : deux CTA « Obtenir mon devis » vers `/demande-de-devis` ; « Ajouter à ma demande » depuis le catalogue, produit repris dans le formulaire ; envoi à vide refusé par le serveur (422, quatre erreurs par champ, aucune demande créée).
- FAQ : cinq questions, accordéons ouverts et refermés.
- Responsive : aucun débordement horizontal aux trois largeurs.
- SEO technique : HTML initial avec `lang` `fr-MA`, title, meta description, canonical, viewport, un H1 et six H2, Open Graph, JSON-LD Organization et WebSite sans offre ni prix, 127 Ko ; `noindex, nofollow` voulu avant le lancement (balise et en-tête) ; `robots.txt` (admin et API exclus, sans ligne Sitemap avant le lancement), sitemap valide ; HTTP redirigé vers HTTPS (308), HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy et Permissions-Policy présents ; aucun `[DÉMO]`, aucun `pushState`. Lighthouse mobile : performance 97, LCP 2,4 s, CLS 0, TBT 70 ms, accessibilité 100.

Défauts mineurs, non bloquants, reportés à la refonte graphique et interactive :

1. Interactions du carrousel non perfectionnées : rythme (6 secondes), apparence des contrôles et réglage des pauses (survol, toucher, focus).
2. Console de la preview : une ressource en 404 relevée par Lighthouse (bonnes pratiques 96), sans lien avec la homepage ; absente de la recette fonctionnelle.
3. Sur desktop, le menu déroulant de la navigation recouvre le haut du contenu pendant son survol (comportement du composant global).
4. Écarts et décisions ouverts ci-dessous (transcription, apostrophes, `/print`, Expo, visuels, pied de page, `CardCarousel`) : décisions de contenu ou de périmètre, non bloquantes pour l'architecture.

## Section 02 en Product Discovery V3 (26/12/2026)

Décision du propriétaire du 26/12/2026 : la V7 est conservée telle qu'elle était ; seule la section catalogue (02) est remplacée par les onglets de Product Discovery V3 (onglets verticaux, tous les produits publiés de chaque famille en marquee d'une ligne, Expo sans page créée). La refonte V8 n'est pas retenue. Résultat validé visuellement par le propriétaire le 26/12/2026 sur la preview (code `faa219a`). Détail et contrôles : `docs/homepage-v8/integration.md`.

## Sources

| Document | Statut | Usage |
|---|---|---|
| `editorial.md` | Contenu verrouillé par le propriétaire | Recopié à l'identique dans `src/lib/home-content/index.ts`, sections 01 à 07 |
| `technical-seo.md` | Spécifications de travail | Métadonnées, hiérarchie des titres, données structurées, performance, contrôles |
| `marketing-angle-research-paper.md` | Étude conceptuelle, validation empirique en attente | Contexte seulement ; aucune affirmation, aucun chiffre ni message repris sur le site |

Le test `src/lib/home-content/content.test.ts` compare les textes du code au document, dans l'ordre et dans les deux sens. Il échoue si un texte est ajouté, retiré ou reformulé. Les titres techniques du document (« Hero », « Brand Value », « Collections », « Footer global ») ne sont pas des titres publics.

## Architecture

| Section | Composant | Desktop | Mobile | Données |
|---|---|---|---|---|
| Barre d'annonce et navigation | Globaux (`SiteHeader`) | Inchangés | Inchangés | — |
| 01 Hero | `HomeHero` | Split 50/50 : texte, visuel | Empilé (texte, puis visuel) | Texte : Git ; visuel : aplat neutre |
| 02 Familles | `FamilyCarousel` et `AutoCarousel` | Carrousel à défilement automatique en boucle, flèches, pagination et bouton d'arrêt (décisions du 24/12/2026, remplacent la grille 3 × 3) : trois cartes entières | Une carte entière (deux sur tablette) | Textes : Git ; lien et image : familles publiées dans Payload |
| 03 Brand Value | `BrandValueHome` | Indicateurs 9/1/0 sur une ligne ; quatre bénéfices en 2 × 2 ; bloc e-mail pleine largeur (bouton et adresse à droite) | Empilé | Git |
| 04 Print & Expo | `Universes` | Deux panneaux de même poids | Empilés | Git ; visuels : aplats neutres |
| 05 Collections | `CollectionCards` | Quatre cartes | 2 × 2 | Textes : Git ; lien et image : collections publiées et complètes dans Payload |
| 06 Conversion | `HomeConversion` | Bloc pleine largeur, deux colonnes | Empilé | Git |
| 07 FAQ | `Faq` (partagé) | Accordéons natifs | 1 colonne | Git |
| 08 Pied de page | `SiteFooter` (global) | Inchangé | Inchangé | — |

Règles d'affichage :

- Familles : les neuf cartes du document, dans son ordre. Lien seulement vers une famille publiée ; sinon carte sans lien.
- Collections : seulement les collections publiées qui ont aussi leur landing dans le code (décision C4 A), dans l'ordre du document. Une collection publiée sans texte dans le document n'est pas présentée. Sans collection : section masquée, lien vers le hub compris. Aucune collection n'est publiée pour remplir la homepage.
- Visuels : image de la médiathèque quand elle existe (familles, collections), sinon aplat neutre décoratif à ratio fixe. Aucun visuel prioritaire tant que le hero n'a pas d'image.

## Destinations

| Bouton | Destination | Remarque |
|---|---|---|
| Obtenir mon devis (01, 06) | `/demande-de-devis` | Parcours existant, multiproduit avec « Ma demande », sans configuration |
| Découvrir les produits (01), Explorer tout le catalogue (02) | `/catalogue` | — |
| Familles (02) | `/catalogue/<famille>` | Familles publiées seulement |
| Envoyer ma demande par e-mail (03, 06) | `mailto:sales@printcom.ma` | Adresse affichée sous le bouton en 03 |
| Découvrir Print (04) | `/catalogue` | `/print` n'existe pas : écart signalé |
| Découvrir Expo (04) | `/expo` hors production ; aucun lien en production | Landing Expo V5 en preview depuis le 24/12/2026 ; en production, libellé sans lien actif jusqu'à la validation des contenus Expo |
| Collections (05) | `/collections/<slug>` | Collections publiées et complètes seulement |
| Explorer toutes les collections (05) | `/collections` | Affiché avec la section |

## SEO et technique

- Title « Impression professionnelle au Maroc | Printcom », meta description et titre Open Graph du document ; description reprise en Open Graph ; type `website` ; aucune image Open Graph tant qu'aucun média réel n'est validé.
- Canonical : la racine. Next.js l'écrit sans barre finale (`https://printcom.ma`), même adresse que `https://printcom.ma/` (RFC 3986, §6.2.3) ; le sitemap annonce `https://printcom.ma/`. Le contrôle `pnpm seo:check` compare désormais des adresses normalisées.
- Langue `fr-MA` sur tout le site (attribut `lang` du layout et `inLanguage` du WebSite), selon la locale proposée par le CDC T16. C'est le seul changement global.
- Un H1 (Hero), un H2 par section de 02 à 07, H3 pour les familles, les bénéfices, le bloc e-mail, les univers, les collections et les questions. Les indicateurs 9/1/0 ne sont pas des titres.
- Données structurées : le graphe Organization et WebSite du layout est réutilisé, avec ses `@id` ; aucune entité ajoutée, ni Product, Offer, FAQPage, avis, adresse ou capacité.
- Indexation : `noindex, nofollow` (balise et en-tête) jusqu'au lancement ; homepage ajoutée au sitemap, déclaré dans `robots.txt` seulement après le lancement.
- Rendu serveur et statique (cache d'une heure, invalidé par les publications), textes et réponses de la FAQ dans le HTML initial, liens natifs.

Familles en carrousel (décisions du propriétaire du 24/12/2026 : carrousel à la place de la grille 3 × 3 du brief, puis défilement automatique lent en boucle, flèches et pagination, sans carte coupée) :

- Rendu : les neuf cartes, leurs textes et leurs neuf liens `<a href>` vers `/catalogue/<famille>` sont rendus côté serveur, dans le HTML initial, sur mobile comme sur desktop ; les cartes hors champ restent dans la page (ni masquées, ni chargées à la demande). Les familles restent à un clic de la homepage.
- Comportement : petit composant client (`src/components/home/AutoCarousel.tsx`, sans bibliothèque) ajouté à la liste. Cartes entières à chaque largeur (trois sur desktop, deux sur tablette, une sur mobile), barre de défilement masquée ; avance d'une page toutes les 6 secondes, retour au début après la dernière page ; flèches « Précédent » et « Suivant » en boucle ; un point par page (3, 5 et 9 selon la largeur), rendus côté serveur. Animation propre au site (environ 0,7 s, aimantation des cartes suspendue pendant l'animation), identique dans tous les navigateurs, plutôt que le défilement doux natif. Sans script, la liste défile au toucher.
- Accessibilité (WCAG 2.2.2) : bouton d'arrêt et de reprise placé avant les cartes, seul arrêt durable ; pauses temporaires pendant le survol des cartes à la souris, le toucher des cartes et le focus clavier dans les cartes ; les flèches et les points relancent le délai sans arrêter le défilement ; aucun défilement automatique par défaut si l'utilisateur a réduit les animations sur son appareil (le bouton permet de le lancer) ; pause quand le carrousel est hors écran ou l'onglet masqué. Une carte qui reçoit le focus est amenée entièrement à l'écran.
- Correction du 24/12/2026 (« le défilement automatique ne marche pas ») : dans la première version, un clic sur une flèche ou un point, ou un simple toucher du carrousel en faisant défiler la page sur mobile, arrêtait définitivement le défilement ; la pause au survol couvrait aussi le titre et l'introduction ; le défilement doux natif dépendait du navigateur. Second défaut trouvé pendant la correction : la pause au survol se déclenchait quand la page défilait sous un curseur immobile (molette, curseur au centre de l'écran, donc sur les cartes) et, sur mobile, par le survol fictif que le navigateur laisse après un toucher ; le carrousel restait alors en pause. Corrigé : le survol ne compte que si la souris bouge au-dessus des cartes, sur un appareil à pointeur fin ; seule une molette horizontale interrompt l'animation.
- Stabilité et réactivité : largeurs fixes, visuels à ratio fixe, contrôles et points rendus côté serveur à taille fixe, aucun décalage de mise en page ; traitements légers (lecture de la position au défilement, une minuterie).

## Écarts et décisions ouvertes

1. **Transcription** : le document indique que le contenu a été transcrit sans comparaison mot à mot avec le bloc original verrouillé. Intégré tel quel ; une relecture du propriétaire confirme le texte de référence.
2. **Apostrophes** : le document utilise l'apostrophe droite ('), le reste du site et les noms des familles dans Payload l'apostrophe typographique (’), par exemple « Papeterie d'entreprise » sur la homepage et « Papeterie d’entreprise » dans la navigation. Conservé à l'identique ; harmonisation typographique possible sur accord, sans changer un mot.
3. **« 92 produits »** : 92 fiches publiées sur la preview ; 79 en production aujourd'hui. Les 13 produits Goodies arrivent en brouillon avec la fusion et seront publiés par l'administrateur. Le texte n'est exact en production qu'avec 92 fiches publiées : à vérifier avant le lancement.
4. **Découvrir Print** : `/print` n'existe pas ; le bouton mène au catalogue. À arbitrer : créer `/print` ou conserver le catalogue.
5. **Découvrir Expo** : lien vers `/expo` hors production depuis le 24/12/2026 (landing Expo V5, `docs/expo/integration.md`) ; libellé sans lien en production tant que les contenus Expo ne sont pas validés.
6. **Visuels de la homepage** : aucun emplacement dans l'admin pour le hero, les panneaux Print et Expo et l'image Open Graph. Les ajouter demande un petit ajout additif au modèle (par exemple un global « Homepage » avec emplacements de visuels), à autoriser. Sans cela, ces visuels seraient placés dans le code.
7. **Visuels des collections** : les cartes réutilisent le visuel principal de chaque collection (aussi utilisé par sa landing), recadré en 4:3. Un visuel propre aux cartes demanderait un champ supplémentaire.
8. **Pied de page** : écarts avec la section 08 du document, sans refonte globale dans ce chantier : signature « Printcom.ma — Impression professionnelle… » absente ; groupes « Nos univers » (Print, Expo, Collections) et « Catalogue » (neuf familles) absents ; page Contact inexistante ; adresses contact@printcom.ma et sales@printcom.ma absentes ; libellé « À propos de nous » au lieu de « À propos ». Les pages légales n'y figurent que publiées, comme demandé. Mise à jour du composant global à décider.
9. **Liens « Découvrir la collection »** (Nouvel An amazigh, Coupe du monde) : libellé générique hors contexte. Le nom de la carte leur est associé pour les technologies d'assistance (`aria-describedby`) ; l'ancre reste générique pour les moteurs.
10. **Cartes sur deux colonnes en mobile** (collections) : appliqué comme demandé ; densité de texte à évaluer sur la preview. Les familles sont passées en carrousel (décision du 24/12/2026).
11. **Carrousel des familles** : flèches, pagination et défilement automatique ajoutés sur demande du propriétaire (24/12/2026). Rythme (6 secondes par page) et apparence des contrôles à confirmer avec la direction artistique.
12. **Carrousel existant des fiches et des Collections** (`CardCarousel`, hors périmètre) : sa largeur tablette utilise un point de rupture `sm` absent des tokens du projet (seuls md, lg et xl existent) ; sur tablette, les cartes gardent la largeur mobile (78 %). Non modifié, car il sert aux landings Collections validées ; correction à autoriser.

## Inventaire des visuels manquants

| Emplacement | Nombre | Ratio affiché | Taille conseillée | Où le saisir | Sujet |
|---|---|---|---|---|---|
| Hero (01) | 1 | 4:3, colonne droite | 1600 × 1200 px | Aucun emplacement (décision 6) | À définir par la direction artistique ; deviendra l'image LCP, chargée en priorité |
| Familles (02) | 9 | 4:3 | 1200 × 900 px | Champ « Image » de chaque famille (existant) | Un produit représentatif de la famille |
| Print (04) | 1 | 16:9 | 1600 × 900 px | Aucun emplacement (décision 6) | Supports imprimés professionnels |
| Expo (04) | 1 | 16:9 | 1600 × 900 px | Aucun emplacement (décision 6) | Supports d'exposition, salon professionnel |
| Collections (05) | 4 | 4:3 | 1200 × 900 px | « Visuel principal » de chaque collection (existant, partagé avec la landing) | Visuel de la collection (droits vérifiés) |
| Open Graph | 1 | 1200 × 630 | 1200 × 630 px | Aucun emplacement (décision 6) | Image de partage validée |

Les formats d'image et la mention d'attribution suivent `docs/guide-preparation-contenus.md` (champ « Mention d'attribution (publique) », droits internes dans « Droits et licence (interne) »).

## Contrôles

Local, base de test (24/12/2026) :

- `pnpm typecheck`, `pnpm lint`, `pnpm test` (78 tests, dont six pour la homepage) et `pnpm build` : réussis ; `/` est rendue en statique.
- Zéro collection publiée : section 05 masquée, aucun lien vers le hub. Deux collections publiées (Ramadan, Brand Activation) : deux cartes dans l'ordre du document, liens en 200. Cas de une à quatre couverts par les tests.
- Desktop (1440 px), tablette (iPad) et mobile (iPhone 13) : tous les textes visibles, un H1, aucun débordement horizontal, aucune erreur dans la console, liens internes en 200, FAQ : cinq accordéons.
- `pnpm seo:check` : sitemap de 106 adresses dont la homepage, `noindex, nofollow` en balise et en en-tête, aucune page orpheline, aucun problème.

Preview déployée (adresse de la branche, commit du bloc e-mail en pleine largeur, 24/12/2026), quatre collections publiées sur la base de la preview :

- Les 97 textes du document présents dans le HTML initial, sans JavaScript, et visibles en desktop, tablette et mobile ; un H1 ; hiérarchie H2/H3 conforme ; sept sections ; quatre cartes de collections dans l'ordre du document.
- Grilles mesurées : familles 3 colonnes (desktop) et 2 (tablette, mobile) ; collections 4 et 2 ; univers 2, 2 et 1. Aucun débordement horizontal, aucune erreur dans la console de la page.
- Liens : 17 destinations internes uniques en 200 (devis, catalogue, neuf familles, quatre collections, hub) et `mailto:sales@printcom.ma`. « Découvrir Expo » affiché sans lien.
- Clavier : 26 éléments atteints dans l'ordre de lecture, focus visible sur chacun, « Découvrir Expo » non focalisable, accordéons de la FAQ ouverts avec Entrée.
- Métadonnées : title, meta description et Open Graph du document, langue `fr-MA`, `noindex, nofollow` en balise et en en-tête ; JSON-LD limité à Organization et WebSite (aucun Product, Offer, FAQPage, avis ni prix) ; aucun contenu [DÉMO].
- `pnpm seo:check` : robots.txt sans ligne Sitemap (avant lancement), sitemap de 108 adresses dont la homepage, 110 chemins parcourus, aucune page orpheline, aucun problème.
- Lighthouse 12 (laboratoire, réseau lent simulé, pas une mesure terrain) : mobile 90, 94 et 98 sur trois passages (LCP 2,4 à 3,4 s, CLS 0, TBT 60 à 110 ms) ; desktop 100 (LCP 0,8 s, CLS 0, TBT 0 ms) ; accessibilité 100 ; bonnes pratiques 96. L'élément LCP est le titre H1 ; pendant la mesure, il s'affiche en environ 0,6 s (TTFB 0,23 s). Score SEO 58 attendu : `noindex` avant le lancement, et robots.txt lu par Lighthouse sans l'accès à la preview protégée. Mêmes ordres de grandeur que les autres pages (README, « Lancement, SEO et mesure »).
- Non-régression : les quatre landings Collections restent identiques à leurs briefs (contrôle automatique section par section et dans l'ordre : conforme).
- Correction apportée pendant le contrôle : le bouton « Envoyer ma demande par e-mail » passait sur deux lignes dans la colonne étroite du desktop ; le bloc e-mail est passé en pleine largeur sous les bénéfices.

Première version du carrousel (défilement CSS, début de la carte suivante visible), local (24/12/2026) : `pnpm typecheck`, `pnpm lint`, `pnpm test` (78 tests) et `pnpm build` réussis. Mesuré en desktop, tablette et mobile : liste en `flex` avec défilement horizontal et `scroll-snap` obligatoire, neuf cartes de même hauteur, neuf liens dans le HTML initial ; cartes entièrement visibles : 3, 2 et 1, plus le début de la suivante ; aucun débordement de la page, aucune erreur dans la console, liens en 200 ; au clavier, neuf liens atteints dans l'ordre avec focus visible.

Première version du carrousel, preview déployée (24/12/2026) : les 97 textes du document dans le HTML initial ; les neuf liens vers les familles dans le HTML initial (`<a href>`, aucun contenu masqué : seuls les aplats décoratifs portent `aria-hidden`) ; un H1, six H2 ; cartes entièrement visibles 3, 2 et 1 en desktop, tablette et mobile, plus le début de la suivante ; aucun débordement, aucune erreur dans la console ; 17 liens en 200 et le `mailto` ; clavier : 26 éléments, focus visible sur chacun, neuf liens du carrousel, « Découvrir Expo » non focalisable ; `noindex, nofollow` en balise et en en-tête, canonical, `fr-MA`, JSON-LD Organization et WebSite seulement, aucun [DÉMO] ; `pnpm seo:check` sans problème (110 chemins, aucune page orpheline) ; Lighthouse mobile 93 et 94 (LCP 2,8 et 3,0 s, CLS 0, TBT 70 à 140 ms), desktop 100 (LCP 0,7 s, CLS 0, TBT 0 ms), accessibilité 100 (dont la règle des zones défilables accessibles au clavier). Mêmes ordres de grandeur qu'avec la grille. Le changement ne touche que la homepage ; les composants des landings Collections ne sont pas modifiés.

Carrousel à défilement automatique, local (24/12/2026) : `pnpm typecheck`, `pnpm lint`, `pnpm test` (78 tests) et `pnpm build` réussis. Mesuré en desktop, tablette et mobile (Playwright) : cartes entières 3, 2 et 1, aucune carte coupée, barre de défilement masquée ; points visibles 3, 5 et 9 ; défilement automatique d'une page en moins de 7 secondes ; flèches en boucle (« Suivant » après la dernière page revient à la première, « Précédent » depuis la première mène à la dernière) ; point de pagination : page choisie ; après un clic, plus de défilement automatique ; pause au survol et reprise à la sortie de la souris ; focus sur une flèche ou une carte : arrêt ; reprise au clavier par le bouton ; au clavier, chaque carte focalisée entièrement visible ; animations réduites : aucun défilement automatique ; aucune erreur dans la console.

Carrousel à défilement automatique, preview déployée (24/12/2026) : mêmes résultats de comportement qu'en local, sur les trois largeurs (cartes entières, points 3, 5 et 9, défilement automatique, boucle, flèches, points, arrêt au clic et au focus, pause au survol, reprise au clavier, animations réduites, aucune erreur dans la console). Les 97 textes et les neuf liens vers les familles dans le HTML initial ; contrôles et points présents dans le HTML initial ; un H1 ; aucun débordement ; 17 liens en 200 et le `mailto` ; `noindex, nofollow`, `fr-MA`, JSON-LD Organization et WebSite seulement, aucun [DÉMO] ; `pnpm seo:check` sans problème ; Lighthouse mobile 91 à 93 (LCP 3,0 à 3,1 s, CLS 0, TBT 90 à 180 ms), desktop 100 (LCP 0,8 s, CLS 0, TBT 0 ms), accessibilité 100. Bonnes pratiques 96 : une erreur 404 d'une ressource de la preview, déjà présente avant le carrousel.

Correction du défilement automatique, local (24/12/2026) : `pnpm typecheck`, `pnpm lint` et `pnpm build` réussis. Scénarios mesurés en desktop, tablette et mobile (Playwright, souris posée sur le titre comme un visiteur qui lit) : défilement automatique d'une page, aimantation rétablie après l'animation ; après un clic sur « Suivant », le défilement automatique reprend ; après la dernière page, retour automatique à la première ; survol des cartes (desktop) : pause, puis reprise à la sortie ; toucher (tablette, mobile) : pause pendant le toucher, reprise ensuite ; bouton d'arrêt : plus de défilement, reprise par le bouton ; focus clavier dans les cartes : pause, reprise à la sortie du focus ; animations réduites : aucun défilement automatique, lancement possible par le bouton ; aucune erreur dans la console.
