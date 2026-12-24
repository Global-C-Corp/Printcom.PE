# « À propos » — Locked Baseline V5 : suivi d'intégration

Chantier ouvert le 24/12/2026 par le propriétaire (Implementation Mandate « À propos — Locked Baseline V5 »). Preview uniquement : aucune publication en production, aucun changement GA4/GTM, aucune refonte graphique. Chantier non clôturé : attend la validation visuelle de la preview par le propriétaire. Première preview (`5173ab5`) non validée le 24/12/2026 : architecture V5 pas entièrement inspectable ; achèvement structurel demandé le même jour (voir « Audit différentiel » et « Mode de validation structurelle »).

## Sources verrouillées

Versionnées à l'identique le 24/12/2026 :

- `architecture-v5.md` : neuf sections, positionnement 50 % Print / 50 % Expo, section 06 avec bannière logistique, sections 05 et 07 conditionnelles.
- `editorial-v3.md` : textes des sections 01 à 09, intégrés mot pour mot (sections 01 à 08 ; la section 09 relève du pied de page global).
- `technical-seo-v1.md` : intention, métadonnées, HTML et maillage, données structurées, composants et confiance, rendu et indexation, 20 critères d'acceptation.

Décisions du propriétaire du 24/12/2026 : les ID 027, 030 et 048 sont des modèles de composants, pas des produits ; sections 05 et 07 construites et masquées sans données authentiques, aucune nouvelle collection Payload ; noms des transporteurs en texte et secteurs sans icônes acceptés provisoirement ; aucune route supplémentaire, destinations existantes et pertinentes seulement, liens vers les pages indisponibles différés ; canonical du Technical SEO V1, écart avec la convention globale documenté sans modifier les autres pages ; mention de GCC dans le texte seulement, aucune relation `parentOrganization` non vérifiée.

## Architecture

| ID  | Section                   | Implémentation                                                                                                                                                                                                | État                                                                                                                   |
| --- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 01  | Corporate Introduction    | `AboutIntro` : split 50/50 (texte, visuel), empilé sur mobile ; H1 unique ; affiliation GCC dans le texte                                                                                                     | Rendue ; visuel : emplacement 4/3 réservé, aplat neutre (phase médias)                                                 |
| 02  | Our Expertise             | `AboutExpertise` : grille unique 3 × 2 (2 colonnes en tablette, 1 en mobile), trois expertises Print puis trois Expo, sans séparation structurelle ; carte = emplacement média 4/3, H3, texte, CTA ; 6 H3     | Rendue ; médias des six cartes en aplats neutres à dimensions réservées ; CTA Expo différés en texte simple            |
| 03  | Industries We Serve       | `AboutIndustries` : Compact Icon Tags, 12 étiquettes non cliquables, emplacement d'icône 20 × 20 px réservé                                                                                                   | Rendue ; icônes différées (disque neutre)                                                                              |
| 04  | Brand Value               | `AboutApproach` : grille des bénéfices 3 × 2 ; 6 H3                                                                                                                                                           | Rendue                                                                                                                 |
| 05  | Social Validation         | `AboutPreferences` : cartes produit (`ProofCard`), modèles ID 027 (Star Rating), 030 (Best Seller), 048 (Most Popular), CTA « Découvrir » vers la fiche publiée                                               | Masquée dans le rendu public : aucune donnée authentique ; inspectable en mode de validation (placeholders identifiés) |
| 06  | Order Process & Logistics | `AboutProcess` : liste ordonnée des six étapes (3 × 2), puis bannière logistique dans la même section (titre à gauche et marquee à droite sur desktop, titre au-dessus en tablette et mobile) ; `LogoMarquee` | Rendue ; noms des transporteurs en texte                                                                               |
| 07  | Customer Testimonials     | `AboutTestimonials` : cartes de témoignages (`TestimonialCard` : citation, auteur, fonction, entreprise)                                                                                                      | Masquée dans le rendu public : aucun témoignage authentique autorisé ; inspectable en mode de validation (squelettes)  |
| 08  | Commercial Conversion     | `AboutConversion` : bloc CTA unique, devis, contact différé, courriel direct                                                                                                                                  | Rendue                                                                                                                 |
| 09  | Global Footer             | Pied de page global du layout, inchangé                                                                                                                                                                       | Écart avec l'Editorial V3 détaillé ci-dessous ; refonte hors de ce chantier                                            |

Fichiers : `src/lib/about-content/index.ts` (textes, métadonnées, destinations), `src/lib/about-content/content.test.ts` (correspondance exacte avec l'Editorial V3 et le Technical SEO V1, équilibre Print / Expo, destinations), `src/components/about/AboutSections.tsx` (sections, Server Components), `src/components/about/LogoMarquee.tsx` (seul composant client : pause du bandeau), `src/components/about/AboutStructure.tsx` (mode de validation structurelle : bandeau, repères, modèles 05 et 07), `src/lib/about-content/structure.ts` et `structure.test.ts` (interrupteur du mode, repères des neuf sections), `src/app/(frontend)/a-propos/page.tsx` (composition, métadonnées, JSON-LD), `src/lib/seo/jsonld.ts` (`aboutPage`), `src/app/sitemap.ts` (entrée après le lancement seulement), `src/app/(frontend)/globals.css` (animation `pc-marquee`). Aucun champ, collection ni migration.

## Destinations

| Libellé verrouillé                                                                                | Destination                | Motif                                                                                |
| ------------------------------------------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------ |
| Découvrir Print                                                                                   | `/catalogue`               | `/print` n'existe pas ; même choix que « Découvrir Print » sur la homepage V7        |
| Découvrir nos solutions packaging                                                                 | `/catalogue/packaging`     | Famille correspondante ; lien seulement si la famille est publiée, sinon aucun lien  |
| Découvrir nos supports de communication                                                           | `/catalogue`               | La carte couvre quatre familles (affichage, signalétique, PLV, objets publicitaires) |
| Découvrir Expo ; Découvrir nos solutions d'exposition ; Découvrir la communication événementielle | Différées : texte simple   | `/expo` n'existe pas ; libellé conservé, sans lien, forme, rôle ni focus de bouton   |
| Obtenir mon devis                                                                                 | `/demande-de-devis`        | Parcours de devis existant                                                           |
| Nous contacter                                                                                    | Différé : texte simple     | Page Contact inexistante                                                             |
| sales@printcom.ma                                                                                 | `mailto:sales@printcom.ma` | Contact direct du Technical SEO V1                                                   |
| Découvrir (section 05)                                                                            | Fiche produit publiée      | Section masquée                                                                      |

Étiquettes sectorielles non cliquables. Navigation globale vers `/a-propos` déjà présente (en-tête et pied de page).

## Rendu, SEO et données structurées

- Production : rendu statique (build de production vérifié : `○ /a-propos`), paramètres d'URL jamais lus. Local et previews : rendu partiel (`◐`), le mode de validation lisant `?validation=structure` dans de petites zones différées ; le rendu public y garde tout son contenu dans le HTML initial. Seule lecture de base : familles publiées (lien packaging), en cache.
- Métadonnées du Technical SEO V1 : title affiché tel quel, description, canonical `https://printcom.ma/a-propos`, `lang` `fr-MA`, Open Graph `website`, `fr_MA`, titre et description propres, carte Twitter `summary_large_image`.
- JSON-LD : `AboutPage` (`https://printcom.ma/a-propos#webpage`, nom et description du référentiel, `fr-MA`) reliée par `isPartOf` et `mainEntity` aux entités `WebSite` et `Organization` réelles du layout, sans doublon. Aucune note, avis, offre ni relation non vérifiée.
- Bandeau des transporteurs : défilement CSS `transform` (40 s par boucle), copie de boucle `aria-hidden`, bouton de pause au clavier, mouvement réduit statique (sans copie ni bouton, noms sur plusieurs lignes), hauteur réservée.

## Audit différentiel (24/12/2026)

Comparaison de la baseline verrouillée et de la première preview (`5173ab5`), puis correction.

| Élément de la baseline                                                                           | Première preview                                  | Correction                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------- | ------------------------------------------------------------------------------- |
| 02 : grille unique 3 × 2, six expertises                                                         | Conforme                                          | Inchangée                                                                       |
| 02 : emplacements médias des cartes                                                              | Absents (cartes texte seul)                       | Emplacement 4/3 en tête de chaque carte, aplat neutre, dimensions réservées     |
| 02 et 08 : CTA indisponibles                                                                     | Pilule en pointillés, proche du bouton secondaire | Texte simple atténué : ni lien, ni forme, ni rôle, ni focus de bouton           |
| 03 : Compact Icon Tags                                                                           | Étiquettes texte sans emplacement d'icône         | Emplacement d'icône 20 × 20 px réservé, disque neutre ; icônes différées        |
| 05 : modèles ID 027, 030, 048                                                                    | Construits, masqués, non inspectables             | Inspectables en mode de validation, placeholders identifiés ; masqués en public |
| 06 : stepper, bannière, quatre transporteurs, pause, mouvement réduit, noms dans le HTML initial | Conforme                                          | Inchangée, recontrôlée                                                          |
| 07 : Testimonial Cards                                                                           | Construites, masquées, non inspectables           | Inspectables en mode de validation, squelettes identifiés ; masquées en public  |
| 09 : pied de page global                                                                         | Écart signalé brièvement                          | Écart détaillé (tableau ci-dessous), composant inchangé                         |
| Neuf sections dans l'ordre                                                                       | Sept visibles, aucun repère                       | Mode de validation : bandeau, repères 01 à 09 dans l'ordre, 05 et 07 rendues    |
| Editorial V3, 50 % Print / 50 % Expo, Technical SEO V1                                           | Conformes                                         | Inchangés (tests de correspondance exacte)                                      |

Aucun wireframe détaillé n'a été transmis avec les référentiels : l'emplacement média des cartes 02 suit le gabarit des cartes familles de la homepage (média en tête, ratio 4/3). À confirmer à la direction artistique.

## Mode de validation structurelle

- Adresse : `/a-propos?validation=structure`, sur la preview protégée (et en local). Le rendu public `/a-propos` reste inchangé.
- Contenu : bandeau (statut, légende), repère avant chaque section (identifiant, section et composant du tableau de l'Architecture V5 à l'identique, statut de chaque élément : implémenté, placeholder, donnée réelle, écart documenté), sections 05 et 07 rendues avec leur en-tête Editorial V3 et les gabarits de cartes réels (`ProofCard`, `TestimonialCard`).
- Placeholders : trois cartes 05, une par modèle (ID 027 Star Rating, 030 Best Seller Badge, 048 Most Popular Badge), libellé « Placeholder », étoiles vides sans note, aucun produit, aucune vente, aucune popularité, « Découvrir » sans lien ; trois cartes 07 en squelette, sans citation, nom, fonction ni entreprise.
- Isolement : actif seulement avec le paramètre et hors production (`VERCEL_ENV` différent de `production`) ; en production, les paramètres d'URL ne sont jamais lus et la page est statique (vérifié sur un build de production local : paramètre sans effet) ; `noindex, nofollow` en preview par le Launch Gate ; canonical inchangée, sans paramètre ; aucune donnée structurée ajoutée ; aucun lien vers ce mode depuis le site.

## Section 09 — écart du pied de page

| Editorial V3 (section 09)                                                                        | Pied de page global actuel                                                                    |
| ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| Printcom.ma                                                                                      | « Printcom »                                                                                  |
| Solutions d'impression professionnelle et de communication événementielle au Maroc.              | Absent                                                                                        |
| Nos univers : Print · Expo · Collections                                                         | Catalogue, Collections (pas de `/print` ni de `/expo`)                                        |
| Printcom : À propos · Contact · Demande de devis                                                 | « À propos de nous », Demande de devis ; page Contact inexistante                             |
| Contact : contact@printcom.ma · sales@printcom.ma                                                | Absent                                                                                        |
| Informations légales : Mentions légales · Politique de confidentialité · Conditions commerciales | Pages légales publiées seulement ; conditions commerciales hors site (étape 2 de la Phase 05) |
| —                                                                                                | Lien « Mesure d'audience » (réglage du consentement)                                          |

Composant global commun à toutes les pages : aucune refonte dans ce chantier ; même écart que la homepage (point 8 de `docs/homepage-v7/integration.md`).

## Écarts et décisions ouvertes

1. **Canonical** : le Technical SEO V1 fixe `https://printcom.ma/a-propos`, appliqué aussi en preview et en production avant le lancement ; les autres pages construisent leur canonical sur `SITE_URL` (domaine du déploiement). Cohérent au lancement, quand `SITE_URL` vaut `https://printcom.ma` ; d'ici là, printcom.ma sert l'ancien site. Autres pages inchangées (décision du 24/12/2026).
2. **Robots en preview** : le Technical SEO V1 indique `noindex, follow` ; le Launch Gate existant applique `noindex, nofollow` à tout le site avant le lancement (balise et en-tête `X-Robots-Tag`). Gate conservé, sans règle propre à cette page ; après le lancement, la page est `index, follow`.
3. **Sitemap** : `/a-propos` n'y figure qu'après le lancement, comme le demande le Technical SEO V1 ; les autres pages y figurent dès maintenant (le `robots.txt` n'annonce le sitemap qu'après le lancement).
4. **Identifiants JSON-LD** : `AboutPage` porte l'adresse de production ; `isPartOf` et `mainEntity` reprennent les `@id` réels du layout, construits sur `SITE_URL`. En preview, ils portent le domaine du déploiement ; identiques en production après le lancement.
5. **Organization** : la référence du Technical SEO V1 ajoute `description` et `areaServed`. Non ajoutés : l'entité est commune à toutes les pages et le contrat JSON-LD du projet exclut la zone desservie. À confirmer avant le lancement.
6. **Fil d'Ariane** : retiré de la page, la structure HTML du Technical SEO V1 ne comportant que les sections listées ; aucune donnée `BreadcrumbList`.
7. **Pied de page (section 09)** : écart détaillé dans « Section 09 — écart du pied de page » ; composant global inchangé.
8. **Apostrophes** : l'Editorial V3 utilise l'apostrophe droite ('), reprise à l'identique ; le reste du site utilise l'apostrophe typographique (’).
9. **« Nous contacter »** : différé faute de page Contact. Option à arbitrer : `mailto:contact@printcom.ma` (adresse citée dans la section 09 de l'Editorial V3) ou future page Contact.
10. **Preuves à documenter avant publication** (Technical SEO V1, « Périmètre ») : prestations Expo, affiliation juridique à GCC, processus, droits des logos des transporteurs.
11. **Icônes sectorielles** : aucun jeu d'icônes dans le projet ; Streamline, normatif au CDC (MOD-003, design system), n'a pas été fourni. Structure prête (emplacement réservé) ; intégration différée, sans nouvelle dépendance, avec la correspondance secteur–icône à valider.
12. **Médias des cartes** : emplacements prêts (hero, six cartes 02, cartes 05) ; aucune source de média dédiée sans nouveau champ, soumis à accord. Ratio et sujets à fixer à la direction artistique.

## Éléments conditionnels et médias reportés

- Section 05 : affichable seulement avec des notes authentiques associées au produit, des ventes réelles (pas les demandes de devis) et un indicateur de popularité documenté, pour des produits publiés. Aucune de ces données n'existe dans Payload ; leur stockage demanderait un ajout au modèle, soumis à accord.
- Section 07 : affichable seulement avec des témoignages authentiques, autorisés et à l'attribution vérifiable ; aucune collection de témoignages sans accord.
- Médias : visuel du hero (section 01, 4/3), six visuels des cartes d'expertise (section 02, 4/3), image Open Graph 1 200 × 630 px, logos officiels des transporteurs (droits vérifiés), douze icônes sectorielles (20 × 20 px réservés). Phase médias, après la refonte graphique.

## Contrôles

Local (base de travail, 24/12/2026) : `pnpm typecheck`, `pnpm lint`, `pnpm test` (82 tests, dont 4 propres à la page) et `pnpm build` réussis. Contrôle Playwright en desktop, tablette et mobile : statut 200 ; 85 textes visibles de l'Editorial V3 présents, textes des sections 05 et 07 absents ; un H1, cinq H2 (expertises, secteurs, approche, processus, contact), 19 H3 ; grilles en 3, 2 et 1 colonnes ; bannière : titre à gauche sur desktop, au-dessus en tablette et mobile ; bandeau : défilement, pause et reprise ; mouvement réduit : aucune animation, copie et bouton masqués, noms visibles sans coupure ; aucun débordement horizontal ; 106 liens internes en 200 ; CTA de devis vers `/demande-de-devis` ; aucune erreur dans la console. Deux défauts corrigés pendant ce contrôle : pause sans effet (raccourci `animation` prioritaire) et noms coupés en mouvement réduit sur mobile.

Preview (commit `5173ab5`, 24/12/2026) : même contrôle Playwright aux trois largeurs, résultats identiques au local (85 textes présents, sections 05 et 07 absentes, un H1, cinq H2, 19 H3, grilles 3/2/1, bannière conforme, bandeau : défilement, pause et reprise ; mouvement réduit statique ; aucun débordement ; 106 liens internes en 200 ; CTA de devis fonctionnel ; aucune erreur dans la console). HTML initial : `lang` `fr-MA`, title, description, canonical `https://printcom.ma/a-propos`, Open Graph (titre, description, `website`, `fr_MA`, URL) et carte `summary_large_image` conformes ; `noindex, nofollow` (balise et en-tête, Launch Gate) ; sections `printcom`, `expertises`, `secteurs`, `notre-approche`, `processus`, `contact` ; liste ordonnée de six étapes, liste de 12 secteurs ; noms des quatre transporteurs dans le HTML initial ; JSON-LD `AboutPage` reliée aux `@id` Organization et WebSite du layout, sans offre, avis, note ni `parentOrganization` ; aucun `[DÉMO]` ; `/a-propos` absent du sitemap ; `pnpm seo:check` sans problème. Lighthouse (laboratoire) : mobile performance 96, LCP 2,3 s, CLS 0, TBT 160 ms ; desktop performance 100, LCP 0,7 s, CLS 0, TBT 0 ms ; accessibilité 100 ; bonnes pratiques 96 (même ressource 404 propre à la preview que sur la homepage) ; SEO 58, attendu avec le `noindex` avant le lancement. INP non mesurable en laboratoire (TBT en indicateur) ; aucune donnée terrain avant le lancement.
