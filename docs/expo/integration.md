# Landing Expo : suivi d'intégration

Chantier ouvert le 24/12/2026 par le propriétaire (mandat « Implémentation Expo Landing Page V5 », `docs/expo/landing-v5.md`). Preview uniquement : aucune publication en production, aucun changement GA4/GTM, aucun merge dans `main`. Chantier clôturé le 25/12/2026 après la validation visuelle du propriétaire sur la preview (code `ab78d83`), pour le périmètre actuel de construction du socle fonctionnel, éditorial et technique. Aucune modification fonctionnelle ou graphique à la clôture.

## Clôture (25/12/2026)

- Baseline définitive : Architecture V5, Editorial V2, Technical SEO V1 actualisé avec les métadonnées V2.
- Mode de validation structurelle conservé exclusivement hors production.
- Éléments reportés, non résolus, traités dans leurs chantiers respectifs : réalisations documentées et autorisées du Portfolio, médias, icônes Streamline, image Open Graph et carte Twitter, design system et UI/UX définitifs, pied de page global, écart de LCP mobile en laboratoire (audit final), ouverture en production avec le lancement global (`EXPO_VALIDATED`, décision du 25/12/2026).
- Clôture structurelle confirmée par le propriétaire le 25/12/2026 ; nombre de H3 confirmé (26 hors Portfolio et navigation globale). Les autres points consignés ci-dessous (« Écarts et décisions ouvertes ») ne sont pas résolus par la clôture.

## Baselines définitives (25/12/2026)

Le propriétaire a validé, le 25/12/2026, la baseline définitive de Printcom Expo et confirmé le périmètre des prestations commerciales présenté dans l'Editorial V2 :

- **Architecture V5** : tableau des dix sections du mandat (`docs/expo/landing-v5.md`), dans l'ordre, sans section Project Process.
- **Editorial V2** : `docs/expo/editorial-v2.md`, versionné à l'identique (fichier transmis par le propriétaire), à une correction près demandée par le propriétaire le 25/12/2026 : nombre de H3 des instructions techniques porté à 26 hors Portfolio et navigation globale. Il remplace le contenu éditorial provisoire du mandat V5 et les emplacements « à fournir » de la décision du 24/12/2026.
- **Technical SEO V1**, actualisé avec les métadonnées de l'Editorial V2 : title, meta description, canonical, Open Graph, `lang` et `og:locale`.

En cas d'écart entre le mandat V5 et l'Editorial V2, l'exigence validée la plus récente prévaut : meta description, informations du Portfolio et règle de masquage du Portfolio suivent l'Editorial V2.

## Trois niveaux de statut

- **Architecture validée** : Architecture V5.
- **Contenu validé** : Editorial V2, intégré mot pour mot (test de correspondance exacte, dans l'ordre du document). Aucun texte rédigé, reformulé ni ajouté.
- **Éléments différés** : réalisations du Portfolio, médias, icônes, image Open Graph et carte Twitter, design system et UI/UX définitifs, ouverture en production (voir plus bas).

## Architecture et état de chaque section

| ID  | Section                    | Composant           | Intégration (Editorial V2)                                                                                                              | Rendu public (preview)                                             |
| --- | -------------------------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| 01  | Commercial Hero            | Split Hero          | `ExpoHero` : eyebrow, H1 unique, deux paragraphes, signature, CTA principal (devis Expo), CTA secondaire vers `#solutions`, visuel 4/3  | Affichée                                                           |
| 02  | Commercial Solutions       | Cards Grid 4 × 1    | `ExpoSolutions` : eyebrow, H2, introduction, 4 cartes (visuel 4/3, H3, description) ; 4 / 2 / 1 colonnes                                | Affichée ; ancre stable `#solutions` ; aucune sous-page            |
| 03  | Scope of Services          | Icon Grid 3 × 2     | `ExpoServices` : eyebrow, H2, introduction, 6 prestations (emplacement d'icône, H3, description)                                        | Affichée                                                           |
| 04  | Use Cases                  | Media List          | `ExpoUseCases` : eyebrow, H2, 4 cas d'usage (visuel 4/3, H3, description)                                                               | Affichée                                                           |
| 05  | Brand Value                | Benefits Grid 2 × 2 | `ExpoBrandValue` : eyebrow, H2, deux paragraphes, 4 bénéfices en H3, signature commerciale                                              | Affichée                                                           |
| 06  | Portfolio                  | Project Grid 2 × 2  | `ExpoPortfolio` : eyebrow, H2, introduction, 4 emplacements structurels                                                                 | Masquée intégralement : aucune réalisation documentée et autorisée |
| 07  | Cross-selling Print × Expo | Category Grid 3 × 1 | `ExpoCrossSelling` : eyebrow, H2, introduction, 3 familles (visuel, H3, description, CTA)                                               | Affichée ; CTA vers les trois familles publiées de la preview      |
| 08  | Commercial Conversion      | Dual CTA Block      | `ExpoConversion` : eyebrow, H2, deux paragraphes, « Obtenir mon devis Expo » ; alternative commerciale, CTA e-mail, `sales@printcom.ma` | Affichée                                                           |
| 09  | FAQ                        | Accordion           | `ExpoFaq` : composant partagé `Faq`, H2, 5 questions en H3, réponses dans le HTML                                                       | Affichée ; aucun prix public ; aucune FAQPage                      |
| 10  | Global Footer              | Shared Footer       | Pied de page global du layout, inchangé                                                                                                 | Affiché                                                            |

Hiérarchie du rendu public : un H1, sept H2 (huit avec le Portfolio), 26 H3. Eyebrows, signatures et CTA hors hiérarchie de titres. Les intitulés numérotés de l'Editorial V2 (« 01 — Commercial Hero »…) sont des repères éditoriaux, jamais des titres publics.

Portfolio (`portfolioVisible`, testé) : affiché dans le rendu public seulement avec au moins une réalisation documentée et autorisée ; sinon masqué intégralement, visible dans le seul mode de validation. Informations par réalisation (instruction de l'Editorial V2, non affichée) : nom du projet et événement ; secteur d'activité ; superficie si documentée ; objectifs du projet ; solution réalisée. Le type `ExpoProject` porte aussi une référence interne de l'autorisation de publication, jamais affichée.

## Navigation globale

Accès « Expo » dans la barre globale (CDC T7, « accès Print/Expo »), entre « Collections » et « À propos de nous », sur desktop et dans le menu mobile (`src/components/SiteHeader.tsx`). Affiché seulement là où `/expo` est servie (`expoAvailable()`) : local et previews ; absent en production tant que `EXPO_VALIDATED` vaut `false`. Pied de page global inchangé (chantier du pied de page global reporté).

## Mode de validation structurelle

`/expo?validation=structure` (preview ou local) : bandeau, repère avant chacune des dix sections (identifiant, section et composant du tableau du mandat, à l'identique, et statuts Implémenté, Placeholder, Donnée réelle, Écart documenté) et Portfolio avec ses quatre emplacements « À documenter » (25 éléments identifiés). Les placeholders éditoriaux ont été supprimés : tous les textes sont renseignés. Même mécanisme que « À propos » : jamais actif par défaut, jamais en production (paramètre non lu, page 404), `noindex` par le Launch Gate.

## Fichiers

- `docs/expo/landing-v5.md` : mandat V5 (architecture) ; `docs/expo/editorial-v2.md` : Editorial V2 (textes et métadonnées).
- `src/lib/expo-content/index.ts` : textes de l'Editorial V2, `EXPO_VALIDATED`, `expoAvailable()`, `portfolioVisible`, type `ExpoProject` ; `structure.ts` : repères des dix sections ; `content.test.ts` : correspondance exacte et ordonnée avec l'Editorial V2 (sections 01 à 09, instructions non affichées exclues), métadonnées, volumes, informations du Portfolio, familles existantes, tableau de l'architecture, route jamais servie en production avant autorisation.
- `src/components/expo/ExpoSections.tsx` (sections 01 à 09), `ExpoStructure.tsx` (bandeau, placeholder du Portfolio), page `src/app/(frontend)/expo/page.tsx`.
- `src/lib/seo/metadata.ts` : `pageMetadata` accepte un title et une description Open Graph propres (`ogTitle`, `ogDescription`), sans effet sur les autres pages.
- Réutilisés sans changement de rendu : primitives de « À propos » (en-tête de section, médias, action différée, `StructureGate`, `StructureMarker`, `KindTag`), actions des Collections, composant `Faq`, pied de page global.
- Liens Expo hors production : barre globale, homepage (« Découvrir Expo »), trois CTA Expo d'« À propos ». Devis : `?univers=expo` reconnu là où `/expo` est servie (« Univers : Expo », page d'origine `/expo`).

## Destinations

| Élément                                                     | Destination                           | Condition                                            |
| ----------------------------------------------------------- | ------------------------------------- | ---------------------------------------------------- |
| « Obtenir mon devis » (01), « Obtenir mon devis Expo » (08) | `/demande-de-devis?univers=expo`      | Toujours                                             |
| « Découvrir nos solutions » (01)                            | `#solutions`                          | Toujours (section 02 publique)                       |
| « Découvrir les supports marketing » (07)                   | `/catalogue/supports-marketing`       | Famille publiée dans Payload ; sinon texte sans lien |
| « Découvrir les objets publicitaires » (07)                 | `/catalogue/goodies`                  | Idem                                                 |
| « Découvrir les supports de vente » (07)                    | `/catalogue/plv-et-supports-de-vente` | Idem                                                 |
| « Envoyer ma demande par e-mail », `sales@printcom.ma` (08) | `mailto:sales@printcom.ma`            | Toujours                                             |
| « Expo » (barre globale)                                    | `/expo`                               | Hors production, ou après autorisation d'ouverture   |

## SEO (Technical SEO V1 actualisé)

- Title affiché tel quel (sans suffixe du layout) : « Stand d'exposition au Maroc – Conception & Réalisation | Printcom ».
- Meta description, title et description Open Graph de l'Editorial V2 ; `og:type` website ; `og:locale` fr_MA ; `lang` fr-MA ; canonical `https://printcom.ma/expo` (absolue aussi en preview, comme « À propos » : même écart documenté avec la convention des autres pages).
- Robots : Launch Gate inchangé (`noindex, nofollow` en balise et en en-tête avant le lancement). Hors sitemap tant que le lancement et l'ouverture d'Expo ne sont pas autorisés.
- JSON-LD : `WebPage` (`isPartOf` WebSite, `about` Service, `breadcrumb`), `Service` (intitulé tiré du H1, sans son point final ; prestataire : Organization du layout) et `BreadcrumbList` (Accueil, Expo, cohérent avec la barre globale), reliés aux `@id` Organization et WebSite existants. Jamais Offer, prix, avis, zone desservie, LocalBusiness ni FAQPage. Aucun Google Business Profile.
- Textes, FAQ et réponses dans le HTML initial rendu par le serveur ; liens natifs.

## Écarts et décisions ouvertes

1. **Nombre de H3** (résolu le 25/12/2026) : l'instruction technique de l'Editorial V2 indiquait « 22 H3 hors projets », alors que le document contient 26 titres de niveau 3 (4 solutions, 6 prestations, 4 cas d'usage, 4 bénéfices, 3 familles, 5 questions). Le propriétaire confirme 26 H3 hors Portfolio et navigation globale ; l'instruction est corrigée dans `docs/expo/editorial-v2.md`. Rendu inchangé.
2. **Image Open Graph et carte Twitter** : image 1 200 × 630 px et carte `summary_large_image` à finaliser avec les médias réels (instruction de l'Editorial V2). En attendant, la carte Twitter reste celle émise aujourd'hui (`summary`), sans image.
3. **Réalisations du Portfolio** : nom du projet et événement, secteur d'activité, superficie si documentée, objectifs du projet, solution réalisée, autorisation de publication et visuels. Le code accepte une liste de réalisations (`ExpoProject`) ; un stockage dans Payload demanderait un accord (aucune collection créée).
4. **Ouverture en production** : `/expo` répond 404 en production ; l'accès « Expo » de la barre globale, « Découvrir Expo » de la homepage et les trois CTA Expo d'« À propos » y restent absents ou sans lien, tant que `EXPO_VALIDATED` vaut `false`. Décision du propriétaire du 25/12/2026 : aucune ouverture en production à ce stade ; Expo ouvrira avec le lancement global du site (passage à `true` dans la PR de lancement, avec l'accord du propriétaire).
5. **Libellés techniques** (hors contenu commercial) : « Expo » dans la barre globale (nom de l'univers, CDC T7) ; « Univers : Expo » sur la page de devis ; « Accueil » et « Expo » dans le BreadcrumbList.
6. **Ponctuation** : textes repris tels quels, apostrophes droites de l'Editorial V2 comprises (même question typographique qu'« À propos », point ouvert).
7. **LCP mobile** : écart de laboratoire consigné pour l'audit final (objectif 2,5 s) ; mesures ci-dessous ; aucune prétention de validation terrain.

## Éléments différés

- Médias : visuel du hero (4/3), 4 visuels des solutions (4/3), 4 visuels des cas d'usage (4/3), 4 visuels du Portfolio, image Open Graph 1 200 × 630 px ; visuels des familles du cross-selling déjà lus dans Payload quand ils existent. Phase médias et direction artistique.
- Icônes Streamline des 6 prestations : design system (MOD-003), emplacements réservés.
- Design system, UI/UX définitif et direction artistique : hors périmètre (tokens et composants existants, aucune refonte).

## Contrôles

Local (25/12/2026, code `ab78d83`, Editorial V2) :

- typecheck, lint : OK ; `pnpm test` : 92 sur 92 (dont 7 tests Expo) ; build OK (`◐ /expo` hors production).
- Build en mode production (`VERCEL_ENV=production`) : `/expo` et `/expo?validation=structure` en 404 ; aucun lien `/expo` sur la homepage, « À propos », le catalogue ni le devis (barre globale comprise) ; `?univers=expo` ignoré ; Expo absent du sitemap.
- HTML initial : title, meta description, Open Graph (title, description, type, locale, url), canonical et `noindex, nofollow` conformes ; JSON-LD Organization, WebSite, WebPage, Service, BreadcrumbList ; aucun placeholder, repère ni bandeau ; aucun « À fournir ».
- Playwright à 1 440, 900 et 390 px :
  - rendu public : sections 01 à 05 et 07 à 09 puis pied de page ; Portfolio absent ; un H1, 7 H2, 26 H3, aucun saut de niveau ; 5 réponses de FAQ dans le HTML ; CTA du hero vers le devis Expo et `#solutions` ; CTA des trois familles publiées ; `mailto:sales@printcom.ma` ; accès « Expo » dans la barre globale ; médias au ratio 1,33 ; grilles : solutions 1, 2 et 4 rangées, prestations 2, 3 et 6, bénéfices 2, 2 et 4, familles 1, 1 et 3 (desktop, tablette, mobile) ; débordement 0 ; aucune erreur dans la console ;
  - mode de validation : bandeau, repères 01 à 10 dans l'ordre, Portfolio avec 4 emplacements (2, 2 et 4 rangées) ; 8 H2, 30 H3 ; 25 placeholders ; débordement 0 ;
  - 108 liens internes uniques en 200 ;
  - devis : depuis la section 08, page de devis avec « Univers : Expo » ; requête d'envoi interceptée et bloquée avant le serveur (aucune demande créée) : page d'origine `/expo`.

Preview (25/12/2026, déploiement du code `ab78d83`, READY) :

- `/expo`, `/expo?validation=structure`, `/demande-de-devis?univers=expo`, `/`, `/a-propos` et `/catalogue` en 200 ; `noindex, nofollow` en balise et en en-tête ; `lang` fr-MA ; meta description et Open Graph de l'Editorial V2 ; JSON-LD Organization, WebSite, WebPage, Service, BreadcrumbList, aucun Offer ; aucun [DÉMO] ni placeholder dans le rendu public ; accès « Expo » dans la barre globale ; Expo absent du sitemap.
- Playwright à 1 440, 900 et 390 px : mêmes résultats qu'en local (rendu public : 1 H1, 7 H2, 26 H3, Portfolio absent, grilles conformes, débordement 0 ; mode de validation : repères 01 à 10 chacun avant sa section, FAQ comprise, puis le pied de page, 25 placeholders ; aucune erreur dans la console) ; 108 liens internes uniques en 200 ; devis : « Univers : Expo » et page d'origine `/expo` (requête interceptée et bloquée, aucune demande envoyée).
- `pnpm seo:check` : aucun problème (111 chemins, aucune page orpheline, slug inconnu en 404).
- Lighthouse `/expo` : mobile performance 95 (LCP 2,8 s, élément LCP : le H1, CLS 0, TBT 60 ms), desktop 100 (LCP 0,7 s, CLS 0) ; accessibilité 100 ; bonnes pratiques 96 ; SEO 58 (`noindex` volontaire). Écart de LCP mobile en laboratoire inchangé (objectif 2,5 s) : consigné pour l'audit final, à mesurer sur le rendu statique à l'ouverture en production ; aucune validation terrain.
