# Landing Expo V5 : suivi d'intégration

Chantier ouvert le 24/12/2026 par le propriétaire (mandat « Implémentation Expo Landing Page V5 », versionné à l'identique dans `docs/expo/landing-v5.md`, source de vérité). Preview uniquement : aucune publication en production, aucun changement GA4/GTM, aucun merge dans `main`. Chantier en attente de la validation visuelle et commerciale du propriétaire.

Décision du propriétaire du 24/12/2026 sur les textes absents du mandat : « Emplacements à fournir ». Seuls les textes du mandat sont intégrés, mot pour mot ; chaque texte manquant apparaît comme « À fournir » dans le seul mode de validation structurelle, jamais dans le rendu public. Aucun texte n'a été rédigé.

## Trois niveaux de statut

- **Architecture validée** : dix sections et composants du tableau du mandat, dans l'ordre, sans section Project Process.
- **Contenu provisoire** : textes fournis par le mandat (H1 et title provisoires, intitulés, CTA, H2 des sections 05 à 08, meta description), intégrés à l'identique et provisoires jusqu'à validation explicite du propriétaire.
- **Éléments différés** : textes à fournir, réalisations à documenter, médias, icônes, accès Expo dans la navigation globale, ouverture en production (voir plus bas).

## Architecture et état de chaque section

| ID  | Section                    | Composant           | Intégration                                                                                                    | Rendu public (preview)                                                       |
| --- | -------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 01  | Commercial Hero            | Split Hero          | `ExpoHero` : H1 unique, CTA principal (devis avec contexte Expo), CTA secondaire vers `#solutions`, visuel 4/3 | Affichée ; proposition de valeur absente ; CTA secondaire en texte sans lien |
| 02  | Commercial Solutions       | Cards Grid 4 × 1    | `ExpoSolutions` : 4 cartes (visuel 4/3, H3, description) ; 4 × 1 desktop, 2 × 2 tablette, 1 × 4 mobile         | Masquée : H2 à fournir                                                       |
| 03  | Scope of Services          | Icon Grid 3 × 2     | `ExpoServices` : 6 prestations (emplacement d'icône, H3, description)                                          | Masquée : H2 à fournir                                                       |
| 04  | Use Cases                  | Media List          | `ExpoUseCases` : 4 cas d'usage (visuel 4/3, H3, description)                                                   | Masquée : H2 à fournir                                                       |
| 05  | Brand Value                | Benefits Grid 2 × 2 | `ExpoBrandValue` : H2 et 4 bénéfices en H3                                                                     | Affichée ; descriptions absentes                                             |
| 06  | Portfolio                  | Project Grid 2 × 2  | `ExpoPortfolio` : H2, 4 emplacements structurels (visuel, nom du projet, événement, secteur, superficie)       | Masquée : aucune réalisation documentée                                      |
| 07  | Cross-selling Print × Expo | Category Grid 3 × 1 | `ExpoCrossSelling` : H2, 3 familles en H3, lien et visuel si la famille est publiée                            | Affichée ; liens vers les trois familles publiées de la preview              |
| 08  | Commercial Conversion      | Dual CTA Block      | `ExpoConversion` : H2, « Obtenir mon devis Expo » (devis avec contexte Expo), `sales@printcom.ma` (mailto)     | Affichée ; texte d'accompagnement absent                                     |
| 09  | FAQ                        | Accordion           | `ExpoFaq` : accordéon natif ; composant partagé `Faq` dès que H2, questions et réponses sont fournis           | Masquée : H2, questions rédigées et réponses à fournir ; aucune FAQPage      |
| 10  | Global Footer              | Shared Footer       | Pied de page global du layout, inchangé                                                                        | Affiché                                                                      |

Règle du rendu public (`expoSectionComplete`, testée) : une section n'est affichée que complète (H2 fourni ; FAQ : H2, chaque question et sa réponse ; Portfolio : au moins une réalisation documentée). Une section incomplète n'apparaît que dans le mode de validation. Raison : un H2 manquant rendrait la hiérarchie H2/H3 incohérente et exposerait des prestations non confirmées (contrainte du mandat). Dès qu'un H2 est fourni, sa section apparaît dans le rendu public ; ses descriptions encore manquantes restent invisibles.

## Mode de validation structurelle

`/expo?validation=structure` (preview ou local) : bandeau, repère avant chacune des dix sections (identifiant, section et composant du tableau du mandat, à l'identique, et statuts Implémenté, Placeholder, Donnée réelle, Écart documenté), sections incomplètes affichées, 58 emplacements « À fournir » ou « À documenter » identifiés. Même mécanisme que « À propos » (`src/lib/about-content/structure.ts`) : jamais actif par défaut, jamais en production (paramètre non lu, page 404), `noindex` par le Launch Gate. Sujets de la FAQ ouverts dans ce mode. Aucune donnée inventée ni donnée structurée supplémentaire.

## Fichiers

- `docs/expo/landing-v5.md` : mandat recopié à l'identique.
- `src/lib/expo-content/index.ts` : textes (`null` pour les textes à fournir), `EXPO_VALIDATED`, `expoAvailable()`, `expoSectionComplete`, type `ExpoProject` ; `structure.ts` : repères des dix sections ; `content.test.ts` : correspondance exacte avec le mandat (section par section), métadonnées, textes manquants vides, règle du rendu public, familles existantes, tableau de l'architecture, route jamais servie en production avant validation.
- `src/components/expo/ExpoSections.tsx` (sections 01 à 09), `ExpoStructure.tsx` (bandeau, rendu public seul, placeholder), page `src/app/(frontend)/expo/page.tsx`.
- Réutilisés sans changement de rendu : primitives de « À propos » (section, médias, action différée, `StructureGate`, `StructureMarker` rendu paramétrable par ses repères, `KindTag` exporté), actions des Collections, composant `Faq`, pied de page global.
- Liens activés hors production : `HOME_LINKS.expo` (homepage, « Découvrir Expo »), `destinationHref` (trois CTA Expo d'« À propos »). En production, inchangés tant que `EXPO_VALIDATED` vaut `false`.
- Devis : `src/app/(frontend)/demande-de-devis/page.tsx` reconnaît `?univers=expo` là où `/expo` est servie (ligne de contexte « Univers : Expo », page d'origine `/expo` enregistrée avec la demande) ; `paths.quote({ univers: 'expo' })`.
- SEO : `expoPage` (`src/lib/seo/jsonld.ts`, testé), entrée du sitemap après le lancement et la validation seulement (`src/app/sitemap.ts`).

## Destinations

| Élément                                                                            | Destination                                                                                  | Condition                                            |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| « Obtenir mon devis » (01)                                                         | `/demande-de-devis?univers=expo`                                                             | Toujours                                             |
| « Découvrir nos solutions » (01)                                                   | `#solutions`                                                                                 | Section 02 affichée ; sinon texte sans lien          |
| Supports marketing, Goodies et objets publicitaires, PLV et supports de vente (07) | `/catalogue/supports-marketing`, `/catalogue/goodies`, `/catalogue/plv-et-supports-de-vente` | Famille publiée dans Payload ; sinon carte sans lien |
| « Obtenir mon devis Expo » (08)                                                    | `/demande-de-devis?univers=expo`                                                             | Toujours                                             |
| `sales@printcom.ma` (08)                                                           | `mailto:sales@printcom.ma`                                                                   | Toujours                                             |

## SEO

- Title provisoire affiché tel quel (sans suffixe du layout), meta description et canonical `https://printcom.ma/expo` du mandat. Canonical absolue aussi en preview, comme « À propos » : même écart documenté avec la convention des autres pages (construite sur `SITE_URL`).
- Robots : Launch Gate inchangé (`noindex, nofollow` en balise et en en-tête avant le lancement). Sitemap : seulement après le lancement et la validation des contenus.
- JSON-LD : `WebPage` (`isPartOf` WebSite, `about` Service, `breadcrumb`), `Service` (intitulé tiré du H1 provisoire, sans son point final ; prestataire : Organization du layout) et `BreadcrumbList` (Accueil, Expo), reliés aux `@id` Organization et WebSite existants. Jamais Offer, prix, zone desservie, avis ni FAQPage.
- Un H1 ; un H2 par section affichée ; H3 pour les éléments ; textes dans le HTML initial ; liens natifs.

## Écarts et décisions ouvertes

1. **Textes à fournir** (document éditorial Expo, comme l'Editorial V3 d'« À propos ») : proposition de valeur du hero ; H2 des sections 02, 03, 04 et 09 ; descriptions commerciales des 4 solutions ; descriptions des 6 prestations, des 4 cas d'usage, des 4 bénéfices et des 3 familles ; texte d'accompagnement de la section 08 ; formulation des 5 questions de la FAQ et leurs réponses. La réponse sur le prix ne peut contenir aucun prix public ; celle sur les délais aucun engagement non validé (CDC, limites de décision).
2. **Réalisations du Portfolio** : nom du projet, événement, secteur et superficie lorsque documentés, avec l'autorisation de publication et les visuels. Le code accepte une liste de réalisations (`ExpoProject`) ; un stockage dans Payload demanderait un accord (aucune collection créée).
3. **Ouverture en production** : `/expo` répond 404 en production et les liens Expo de la homepage et d'« À propos » y restent sans lien, tant que `EXPO_VALIDATED` vaut `false` (CDC T6, « Shell privé/preview »). Passage à `true` par une PR, avec l'accord du propriétaire, après validation des contenus.
4. **Accès Expo dans la navigation globale** (CDC T7, accès Print/Expo) : en-tête inchangé ; décision du propriétaire.
5. **Libellés techniques ajoutés** (hors contenu commercial) : « Univers : Expo » sur la page de devis (même forme que « Collection : … ») ; « Accueil » et « Expo » dans le BreadcrumbList.
6. **Ponctuation** : puces du mandat reprises sans leur point final (ponctuation de liste) ; textes entre guillemets repris avec leur ponctuation ; apostrophes droites du mandat conservées (même question typographique qu'« À propos », point ouvert).
7. **Intitulé du Service JSON-LD** : tiré du H1 provisoire ; il suivra le H1 validé.

## Éléments différés

- Médias : visuel du hero (4/3), 4 visuels des solutions (4/3), 4 visuels des cas d'usage (4/3), 4 visuels du Portfolio, image Open Graph 1 200 × 630 px ; visuels des familles du cross-selling déjà lus dans Payload quand ils existent. Phase médias et direction artistique.
- Icônes Streamline des 6 prestations : design system (MOD-003), emplacements réservés.
- Direction artistique et refonte graphique : hors périmètre (tokens et composants existants).

## Contrôles

Local (24/12/2026, code `52e8e10`) :

- typecheck, lint : OK ; `pnpm test` : 92 sur 92 (dont 7 tests Expo et le test JSON-LD) ; build OK (`◐ /expo` hors production).
- Build en mode production (`VERCEL_ENV=production`) : `/expo` et `/expo?validation=structure` en 404 ; aucun lien `/expo` sur la homepage ni sur « À propos » ; `?univers=expo` ignoré ; Expo absent du sitemap.
- Playwright à 1 440, 900 et 390 px :
  - rendu public : sections 01, 05, 07 et 08 puis pied de page ; un H1, aucun saut de niveau ; aucun placeholder, repère ni bandeau ; aucun « À fournir » dans le texte ; CTA secondaire en texte sans lien ; CTA devis vers `/demande-de-devis?univers=expo` ; trois liens vers les familles publiées ; médias au ratio 1,33 ; débordement 0 ; aucune erreur dans la console ;
  - mode de validation : bandeau, puis repère 01 à 10 chacun avant sa section, puis le pied de page ; un H1, 8 H2, 30 H3, aucun saut de niveau ; 58 placeholders ; CTA secondaire vers `#solutions` ; 6 emplacements d'icônes ; grilles : solutions 1, 2 et 4 rangées, prestations 2, 3 et 6, bénéfices 2, 2 et 4, Portfolio 2, 2 et 4, familles 1, 1 et 3 (desktop, tablette, mobile) ; débordement 0 ;
  - 108 liens internes uniques en 200 ;
  - devis : depuis la section 08, page de devis avec « Univers : Expo » ; requête d'envoi interceptée et bloquée avant le serveur (aucune demande créée) : page d'origine `/expo`.
- Homepage et « À propos » en local : « Découvrir Expo » et les trois CTA Expo mènent à `/expo`.

Preview (24-25/12/2026, déploiement du code `52e8e10`, READY) :

- `/expo`, `/expo?validation=structure` et `/demande-de-devis?univers=expo` en 200 ; title, meta description, canonical `https://printcom.ma/expo`, `fr-MA` ; `noindex, nofollow` en balise et en en-tête ; JSON-LD : Organization et WebSite du layout, WebPage, Service, BreadcrumbList, aucun Offer ; aucun [DÉMO] ni placeholder dans le rendu public ; Expo absent du sitemap.
- Playwright à 1 440, 900 et 390 px : mêmes résultats qu'en local (rendu public : sections 01, 05, 07 et 08 ; mode de validation : dix repères dans l'ordre, 58 placeholders, grilles conformes ; débordement 0 ; aucune erreur dans la console) ; 108 liens internes uniques en 200 ; devis : « Univers : Expo » et page d'origine `/expo` (requête interceptée et bloquée, aucune demande envoyée).
- Homepage : « Découvrir Expo » vers `/expo` ; « À propos » : les trois CTA Expo vers `/expo`.
- `pnpm seo:check` : aucun problème (111 chemins, aucune page orpheline).
- Lighthouse `/expo` : mobile performance 95 (LCP 2,8 s, élément LCP : le H1, CLS 0, TBT 40 ms), desktop 100 (LCP 0,7 s, CLS 0) ; accessibilité 100 ; bonnes pratiques 96 ; SEO 58 (`noindex` volontaire). Même écart de LCP mobile en laboratoire qu'« À propos » (zones du mode de validation calculées à chaque requête en preview ; cause probable, non démontrée) ; mesure à confirmer sur le rendu statique à l'ouverture en production.
