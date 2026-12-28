# Printcom.ma

Plateforme B2B Print et Expo : Next.js (App Router) + Payload CMS 3, PostgreSQL Neon, Vercel, Vercel Blob.

- Source normative : `docs/PRINTCOM-MASTER-SPECIFICATION.md`.
- Règles pour les agents IA : `CLAUDE.md`.
- État : Phase 02 clôturée (modèle de contenu en production depuis le 19/12/2026, taxonomie en brouillon). Phase 03 (site public, devis) en production depuis le 19/12/2026 ; configurateur public remplacé le 22/12/2026, sur la branche de travail, par le catalogue interactif et le moteur de devis unifié (voir Phase 05). Phase 04 (préparation au lancement) en production depuis le 19/12/2026. Phase 05 (activité commerciale et contenus) en cours depuis le 20/12/2026. En production, `noindex` et devis fermé jusqu'au lancement commercial. Aucun contenu commercial publié.

## Démarrage local

Prérequis : Node 24 (`.nvmrc`), pnpm 10 (`corepack enable`), PostgreSQL 16 local.

1. `cp .env.example .env`, puis renseigner `DATABASE_URL` (base locale) et `PAYLOAD_SECRET` (`openssl rand -hex 32`).
2. `pnpm install`
3. `pnpm dev`, puis ouvrir http://localhost:3000/admin.
4. Au premier accès, l'admin demande de créer un compte : il devient administrateur.

En local, le schéma est synchronisé automatiquement (`push` Payload, dev uniquement). Sans `BLOB_READ_WRITE_TOKEN`, les médias sont stockés dans `/media` (ignoré par Git).

Contrôles avant toute livraison : `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`.

Contrôle du modèle de contenu, sur une base **locale** migrée uniquement (le script refuse toute autre base) : `pnpm verify:content`. Il crée puis supprime des fiches temporaires « ZZ Vérif ».

## Variables d'environnement

| Variable | Rôle | Local | Preview Vercel | Production |
|---|---|---|---|---|
| `DATABASE_URL` | Neon, URL poolée (site) | base locale | intégration Neon | intégration Neon |
| `DATABASE_URL_UNPOOLED` | Neon, URL directe (migrations) | optionnelle | intégration Neon | intégration Neon |
| `PAYLOAD_SECRET` | signature des sessions, 32+ caractères | oui | oui, valeur propre | oui, valeur propre |
| `BLOB_READ_WRITE_TOKEN` | stockage des médias | vide | store Blob | store Blob |
| `SITE_URL` | URL du site (CORS, CSRF, canonical) | `http://localhost:3000` | vide (déduite) | `https://printcom.ma` |

L'application refuse de démarrer si une variable obligatoire manque. Aucun secret dans `NEXT_PUBLIC_*`, Git ou les logs. L'intégration Neon injecte aussi des variables que le code n'utilise pas (`PG*`, `POSTGRES_*`, `NEON_*`, `AWS_*`, `VITE_NEON_AUTH_URL`), et le store Blob ajoute `BLOB_STORE_ID` et `BLOB_WEBHOOK_PUBLIC_KEY`. Seules les variables du tableau sont lues (`src/lib/env.ts`).

## Déploiement Vercel (mise en place unique, par le propriétaire)

1. Vercel : **Add New > Project**, importer le dépôt GitHub. Le build utilise `vercel.json` (`pnpm run ci` = migrations puis build, région `fra1`) et Node 24 (`engines`). Dans **Settings > Git**, régler **Production Branch** sur `main`.
2. **Storage > Neon** : créer la base (région Frankfurt `aws-eu-central-1`), la relier au projet, activer une branche de base par preview.
3. **Storage > Blob** : créer un store en accès **public** (médias éditoriaux uniquement), le relier au projet.
4. **Settings > Environment Variables** : `PAYLOAD_SECRET` (une valeur différente pour Preview et pour Production) et `SITE_URL` (Production uniquement).
5. **Settings > Deployment Protection** : vérifier que les previews exigent une connexion Vercel.
6. Dès le premier déploiement, ouvrir `/admin` sur l'URL de production et créer le compte administrateur. Tant qu'aucun compte n'existe, le premier visiteur de cette URL peut le créer : l'URL de production n'est pas protégée sur le forfait Hobby.

Le forfait Hobby est réservé à un usage non commercial : passer au forfait Pro avant toute mise en production (décision du propriétaire, payante).

## Branches et mise en production

- `main` est la branche de production. Personne n'y pousse directement.
- Tout changement se fait sur une branche de travail. Chaque envoi crée une preview Vercel protégée, avec sa propre branche de base Neon.
- Le propriétaire valide la preview. Ensuite seulement, la branche de travail est fusionnée dans `main` (pull request), ce qui déploie la production.

## Migrations de base de données

- Payload est la source de vérité du schéma. Après une modification de collection : `pnpm payload migrate:create <nom>`, relire le fichier dans `src/migrations/`, le versionner.
- Sur Vercel, chaque build exécute `pnpm migrate` (connexion directe Neon), puis `next build`. Une preview migre sa propre branche Neon, jamais la production.
- Protection « fail closed » (26/12/2026, `src/scripts/db-guard.ts`) : avant `pnpm migrate`, `pnpm demo`, `pnpm payload …`, `pnpm dev` et `pnpm verify:content`, le script lit l'identité que le serveur Neon déclare (projet, branche, point d'accès) et l'oppose au contexte. Identité absente, ambiguë ou incompatible : arrêt avant Payload. Une preview qui recevrait les accès de la production s'arrête donc au build ; depuis un poste local, aucune écriture automatisée vers la production. `pnpm db:guard` le lance seul. Détail et tests : `docs/lancement/verifications-techniques.md`, § 1.
- Jamais de `push` en production.
- Les migrations de données `phase02_seed_taxonomy` et `phase05_goodies_products` créent leurs fiches en SQL, limité aux colonnes qu'elles renseignent, pour rester valables sur une base vierge quand des champs sont ajoutés plus tard. Correction du 22/12/2026 : le seed échouait sur une base vierge depuis l'ajout de `search_text` (Phase 04). Changement sans effet sur les bases où il est déjà passé (production, previews). Chaîne complète vérifiée sur base vierge (`pnpm migrate`, puis `pnpm verify:content`).
- Migration avec perte de données : arrêt, création d'une branche de sauvegarde Neon, accord écrit du propriétaire avant fusion.

## Contenu (Phase 02)

Collections dans l'admin :

| Groupe | Collection | Qui modifie | Qui publie |
|---|---|---|---|
| Catalogue | Familles, Produits | équipe (admin, éditeur) | admin seul |
| Commercial | Collections (Ramadan, Rentrée…) | équipe | admin seul |
| Référentiels | Supports et matériaux, Finitions, Technologies, Tags contrôlés | admin seul | admin seul |
| Contenu | Médias | équipe | (pas de brouillon) |

- Brouillons natifs : « Enregistrer le brouillon » ne change rien sur le site. « Publier les modifications » est réservé à l'admin ; un éditeur qui tente de publier reçoit un refus. La publication groupée se fait depuis la liste (cases à cocher).
- La taxonomie initiale de la Partie III du CDC (9 familles, 79 produits, 26 supports, 24 finitions, 8 technologies, 31 tags, 4 collections) est créée **en brouillon** par la migration `phase02_seed_taxonomy`, dans tous les environnements. Elle ne crée que ce qui manque et ne modifie jamais une fiche existante. Aucune relation technique (support, finition, technologie) n'est saisie : à compléter par l'équipe.
- Les treize produits Goodies validés le 22/12/2026 sont créés **en brouillon** par la migration de données `phase05_goodies_products`, selon le même principe : idempotente par slug, aucune modification de fiche existante, aucun changement de schéma, aucune publication.
- Slug (adresse) : généré depuis le titre, sans accents. Modifiable par l'admin seul après publication. `goodies` est réservé (famille). Les doublons de slug, de titre ou de synonyme sont refusés.
- Suppression : refusée tant qu'un élément est utilisé (ex. un support lié à un produit, une image utilisée). Le message indique combien de fiches l'utilisent.
- Lecture : les visiteurs ne voient que le contenu publié, via les pages du site (API locale). L'API REST `/api/<collection>` est refusée aux visiteurs non connectés, sauf `/api/media` (images publiques).
- Cache : chaque enregistrement ou suppression invalide les tags `<collection>` et `<collection>:<slug>` (`revalidateTag`, `src/hooks/revalidate.ts`). Les pages lisent ce contenu par `'use cache'` + `cacheTag` (`src/lib/data/`, `cacheComponents` activé dans `next.config.ts`). En cas de régression de l'admin avec `cacheComponents`, repli prévu : le désactiver et utiliser `unstable_cache` avec les mêmes tags.
- Données structurées : fonctions pures dans `src/lib/seo/jsonld.ts` (rendu en Phase 03/04). Jamais d'`Offer`, de prix, d'avis ni de capacités.

Limites connues :

- Les images d'un brouillon sont accessibles par leur adresse Blob (store public, choix Phase 01). Ne pas téléverser de visuel confidentiel ou sous embargo.
- Le contrôle avant suppression ne couvre pas les liens placés dans le texte riche (Lexical). Vérifier les textes avant de supprimer un produit, une famille ou une collection.
- Migration de seed figée : si un champ seedé est renommé plus tard, prévoir une migration de correction.

## Site public et devis (Phase 03)

Pages : `/catalogue`, `/catalogue/[famille]`, `/produits/[slug]`, `/catalogue/goodies` (famille standard, mêmes règles que les autres ; `/produits/goodies` redirige en 308), `/collections`, `/collections/[slug]`, `/a-propos` (« À propos de nous », adresse définitive), `/contact` (Contact V1, preview), `/demande-de-devis`, et les pages légales `/mentions-legales`, `/confidentialite`, `/cookies`, `/conditions-commerciales`. Elles n'affichent que le contenu publié. La homepage suit l'architecture V7 en preview (Phase 05) ; « À propos de nous » reste un shell technique ; `/print` reste à faire ; `/expo` et `/contact` sont en preview.

Dans l'admin :

- **Produits > Configurateur (archivé)** : étapes de l'ancien configurateur public (format, orientation, support, grammage, impression, finition, quantité, option spécifique), avec leurs images et leurs combinaisons impossibles. Le configurateur public est supprimé depuis le 22/12/2026 (CDC T9) : ces données ne sont plus affichées sur le site, mais restent conservées et modifiables. L'admin continue de refuser une clé inconnue.
- **Collections** : nom, dates, visuel principal, offres et bundles, produits mis en avant, statut. Visuels dans la médiathèque : « Visuel principal », « Visuel de l'offre » dans chaque offre, « Visuels de la landing » (un emplacement prévu par la landing codée + un visuel ; emplacement en minuscules et tirets, jamais tiré d'un titre). Médiathèque : « Mention d'attribution (publique) » affichée sous le visuel (« Crédit : … »), seulement le texte exigé par la licence ; « Droits et licence (interne) » jamais affiché, lisible par l'équipe seulement (source, licence, durée, justificatif). Les textes, hooks des offres, la FAQ et le SEO des landing pages sont dans le code (`src/lib/campaign-content/`, décision C3 A du 23/12/2026) ; le nom d'une offre sert d'identifiant à son devis (`?offre=`) et à son accroche dans le code : le renommer impose de mettre à jour cette accroche ; les champs « Contenu » et « Questions fréquentes » de l'admin sont conservés sans effet public.
- **Pages > Pages légales** : une fiche par page (mentions légales, confidentialité, cookies, conditions commerciales), adresse fixe, publication par l'admin. Non publiée : « Contenu en cours de préparation », `noindex`, hors sitemap et hors pied de page. Publiée : texte affiché, lien dans le pied de page, page dans le sitemap. La fiche Confidentialité porte la mention affichée sous le formulaire de devis.
- **Archives > Page Expertises (archivée)** : ancienne page, remplacée par « À propos de nous » le 20/12/2026. Plus affichée ni lisible publiquement ; contenu conservé. Supports, finitions et technologies restent affichés sur les fiches produits, sans lien.
- **Commercial > Demandes de devis** : demandes reçues, une demande par envoi quel que soit le nombre de produits ; « Produits demandés » liste les produits (nom au moment de l'envoi, quantité si indiquée), vide pour une demande générale ; les demandes antérieures au 22/12/2026 gardent leur produit et leur « Configuration demandée (historique) ». Référence `DV-AAAAMMJJ-XXXXXX`, statut de suivi (nouveau → qualifié → devis envoyé → négociation → gagné ou perdu ; différé, non qualifié, annulé). Lecture et suivi : équipe. Suppression : admin. Notification dans l'admin seulement (décision D8), pas d'email.
- Réponses facultatives du prospect (25/12/2026) : Statut fichier, Délai, Date souhaitée (listes dans `src/lib/quote/qualification.ts`, identiques en preview et en production). « Contexte (historique) » : tags choisis avec l'ancien formulaire avant le 25/12/2026, en lecture seule, affiché seulement s'il est renseigné. Suivi commercial (notes, causes de perte, source déclarée, canal) : futur chantier Dolibarr, aucun champ dans Payload (RFQ recentré du 25/12/2026).

Envoi d'un devis : `POST /demande-de-devis/envoyer`.

- Fermé en production jusqu'au gate de lancement commercial (décision D7, réponse 503, rien n'est enregistré). Ouvert en local et sur les previews.
- Contrôles serveur : origine du site, JSON, 16 Ko au plus, champ piège anti-robot, validation stricte, 30 produits au plus, quantité de 40 caractères au plus, chaque produit revalidé comme publié (un produit retiré entre-temps est signalé et ôté de la liste, sans enregistrement), besoin obligatoire sans produit, tags de contexte publiés seulement. Enregistrement avant toute confirmation. Un double clic ne crée qu'une demande. Aucun contenu de demande dans les logs. Réponse jamais mise en cache.
- Mention sur les données personnelles : champ « Mention sous le formulaire de devis » de la page légale Confidentialité, affiché avec un lien vers la page dès sa publication ; avant cela, emplacement marqué `[À VALIDER]`.

Design : toutes les valeurs visuelles sont dans `src/styles/tokens.css` (valeurs de travail T11, gris neutres, aucune couleur de marque). Les tokens DTCG Printcom remplaceront le bloc « Primitifs » sans toucher aux composants. Police Rubik auto-hébergée. Icônes Streamline en attente (licence et jeu exact).

Démonstration `[DÉMO]` (accord du propriétaire, 19/12/2026) : `pnpm demo` crée et publie une famille, deux produits (dont un avec des étapes de configurateur, désormais archivées), deux supports, deux finitions, une technologie, une collection avec offre, ensemble et FAQ, et six visuels géométriques sans texte (`demo-*.png`, marqués illustratifs). Le build Vercel l'exécute après les migrations : sur une preview seulement, jamais en production (le script s'arrête). Hors Vercel, il refuse une base non locale. Idempotent, ne touche à aucune fiche réelle. Aucun prix, délai ni texte commercial. Statut (décision du propriétaire, 24/12/2026) : sur les previews, où les contenus réels sont publiés, les fiches [DÉMO] restent en brouillon, visibles dans l'admin seulement, jamais dans la navigation ni les pages publiques ; celles déjà publiées y repassent en brouillon au build suivant, sans suppression. En local, elles restent publiées pour le développement.

Limites connues :

- Retirer un support ou une finition d'un produit est refusé tant qu'une combinaison impossible du configurateur archivé le cite : supprimer d'abord la combinaison.

## Lancement, SEO et mesure (Phase 04)

**Interrupteur de lancement** : `src/lib/launch.ts`, `COMMERCIAL_LAUNCH = false`. Une seule PR, avec l'accord du propriétaire, le passera à `true` au gate de lancement commercial. Il pilote :

- l'indexation : `noindex` (balise et en-tête) sur tout le site tant qu'il est fermé ; ensuite, chaque page applique sa règle ;
- la ligne `Sitemap:` du `robots.txt` ;
- l'ouverture des devis en production (toujours ouverts en local et sur les previews) ;
- la mesure d'audience et l'origine des demandes en production.

Avant de l'activer (Phase 05, axe 5) : charte Printcom et finitions UI/UX intégrées (axe 1, en conception depuis le 26/12/2026) ; nettoyage des données de test et previews isolées de la production (R1) ; pages légales publiées avec la mention du formulaire et texte du bandeau validé ; « À propos de nous » remplie ; forfait Pro (règles WAF) ; domaine `printcom.ma` relié au projet, `SITE_URL` de production mise à jour, redirections 301 des anciennes adresses du site actuel vers leur équivalent pertinent quand il existe (jamais de renvoi systématique vers l'accueil) ; puis `pnpm seo:check https://printcom.ma --expect-index`. WhatsApp et les ressources prépresse ne sont plus des prérequis (arbitrages du 20/12/2026).

**SEO** :

- Pages indexables après lancement : produits, familles, collections, catalogue et ses pages (`?page=n`, canonical propre), pages légales publiées. « À propos » (Locked Baseline V5) : indexable et au sitemap seulement après le lancement, avec sa canonical de production `https://printcom.ma/a-propos`.
- `noindex, follow` : catalogue filtré ou recherché, `/demande-de-devis`, page sans contenu publié, et case `noindex` du bloc SEO dans l'admin.
- `robots.txt` : tout est autorisé sauf `/admin` et `/api`.
- `sitemap.xml` : pages indexables seulement, avec la date de dernière modification ; mis à jour à chaque publication. Vide en production tant que rien n'est publié.
- Adresse inconnue sous `/produits/`, `/catalogue/` ou `/collections/` : vraie `404`. Une fiche publiée après le déploiement est servie dès sa publication.
- Catalogue rendu côté serveur (remédiation SEO du 28/12/2026) : produits, liens, filtres et pagination dans le HTML initial. `/catalogue` sans paramètre est une page statique ; recherche, filtres et pages (`/catalogue?…`) sont réécrits par le proxy (`src/proxy.ts`, lecture de l'URL seulement, identique pour tous les visiteurs et robots) vers la route interne `catalogue-resultats`, prérendue à la demande puis mise en cache et invalidée par les mêmes tags. L'URL affichée ne change pas ; la route interne n'est pas une adresse publique (accès direct en `404`). Page au-delà de la dernière, filtres et recherche compris, ou paramètre `page` invalide (nul, négatif, non numérique, décimal, zéro initial, répété) : vraie `404`, sans redirection. Recherche ou filtres sans résultat : `200`, `noindex`. Pagination et filtres en liens et formulaire HTML natifs (navigation complète) : le routeur client de Next.js ne suit pas une réécriture qui dépend des paramètres d'URL. Règles de lecture : `src/lib/catalogue-query.ts` (tests unitaires).
- Données structurées : Organization et WebSite sur toutes les pages, plus celles de chaque page (Product sans prix ni avis, fil d'Ariane, FAQ des collections).
- Recherche du catalogue insensible aux accents et à la casse (« etude » trouve « étude »), sur le nom et les synonymes.
- Contrôle : `pnpm seo:check <url>` vérifie le sitemap (statut, canonical, robots, un seul `h1`, JSON-LD sans offre, prix ni avis), les pages orphelines, la `404`, la présence des produits dans le HTML initial du catalogue et les `404` de sa pagination. Après le lancement, ajouter `--expect-index`. Sur une preview protégée : variable `SEO_CHECK_COOKIE` (cookie d'un lien de partage Vercel) ou `SEO_CHECK_BYPASS` (clé d'automatisation Vercel), jamais écrites dans Git ni dans un rapport.

**Performance** (référence à ne pas dégrader) :

Mesure Lighthouse 12 du 19/12/2026 sur la preview (contenus `[DÉMO]`), mobile avec réseau lent simulé.

| Page | Mobile : score, LCP, CLS, TBT | Desktop : score, LCP, CLS, TBT |
|---|---|---|
| Catalogue | 95, 2,8 s, 0, 30 ms | 96, 1,3 s, 0, 10 ms |
| Famille | 97, 2,3 s, 0, 134 ms | 100, 0,7 s, 0, 0 ms |
| Collection | 93, 3,0 s, 0, 138 ms | 100, 0,7 s, 0, 0 ms |
| Produit et configurateur | 94, 3,0 s, 0, 65 ms | 100, 0,8 s, 0, 3 ms |
| Demande de devis | 93, 2,8 s, 0,081, 74 ms | 100, 0,7 s, 0,004, 0 ms |

- JavaScript transféré : 165 à 172 Ko par page en mobile, 194 Ko en desktop.
- Corrigé en Phase 04 : image de la première carte du catalogue chargée en priorité (LCP mobile observé : 1,9 s avant, 0,5 s après) ; hauteur minimale commune à l'attente et aux résultats du catalogue (CLS desktop : 0,102 avant, 0 après).
- LCP mobile : le chiffre du tableau est l'estimation de Lighthouse avec réseau lent simulé, de 2,3 à 3,0 s, au-dessus du seuil « bon » de 2,5 s sur quatre pages. Le chargement réellement observé pendant la mesure reste entre 0,4 et 0,5 s. Après le lancement, les données réelles de Speed Insights font référence.
- Cache : `x-vercel-cache: HIT` sur le catalogue et les familles ; fiche produit `PRERENDER` au premier appel, puis `HIT`.
- Avec la bannière de consentement GA4 (20/12/2026, preview) : fiche produit 95 en mobile et 100 en desktop, catalogue 95 et 100, CLS 0. Sur le catalogue, le texte de la bannière devient l'élément LCP, sans changer sa durée.
- Catalogue après la remédiation du 28/12/2026 (Lighthouse 13.9.1, preview, médianes) :
  - mobile au premier passage : LCP d'environ 3,0 s. L'élément LCP est le texte de la bannière de consentement, rendu côté client ; le chiffre est inchangé par rapport à avant la correction ;
  - mobile quand le choix de consentement est déjà fait : LCP d'environ 1,3 s ;
  - ordinateur : LCP de 0,4 à 0,8 s ;
  - TBT de 69 à 145 ms sur mobile (`?page=2` compris), CLS de 0 à 0,001 ;
  - liste présente dans le HTML initial.

**Mesure commerciale** :

- Demande de devis : référence, statut, page d'origine, page d'arrivée sur le site et site d'origine (nom de domaine seul, vide en accès direct). L'origine n'est enregistrée qu'avec une demande envoyée ; une valeur malformée est ignorée sans bloquer l'envoi.
- GA4 par GTM (complément Phase 04, volet technique clôturé le 20/12/2026, en production depuis la PR #7, inactif jusqu'au lancement) : conteneur unique `GTM-KSGKGPB6`, GA4 `G-QX5EQ4XHDV` configuré dans GTM seulement (aucune balise GA4 directe sur le site). Search Console : propriété Domain `printcom.ma`, associée à GA4. Événement clé : `generate_lead`. Les événements ne partent plus vers Vercel Web Analytics : GA4 les reçoit sans forfait Pro.
- Consentement (Consent Mode v2, mode Basic, `src/components/Analytics.tsx`, `src/lib/analytics.ts`) :
  - par défaut, `analytics_storage`, `ad_storage`, `ad_user_data` et `ad_personalization` sont refusés ; les trois consentements publicitaires restent toujours refusés ;
  - GTM n'est chargé qu'après acceptation. Avant le choix, les événements de la page restent dans le navigateur : envoyés si le visiteur accepte, effacés s'il refuse ;
  - le choix est gardé dans le navigateur (`localStorage`, clé `pc-consent`) et modifiable depuis le pied de page (« Mesure d'audience ») ;
  - retrait après acceptation : consentement refusé, cookies `_ga` effacés, page rechargée sans GTM ;
  - texte de la bannière provisoire, marqué `[À VALIDER]`, à valider avec les textes légaux (Phase 05).
- GTM est chargé en production après le lancement (interrupteur), et sur les previews seulement pendant une session Tag Assistant (adresse ouverte avec `gtm_debug`, mémorisée pour l'onglet). Jamais en local ni dans l'admin Payload.
- Contrat d'événements (Data Layer) :

| Événement | Déclenchement | Données |
|---|---|---|
| `view_item` | affichage d'une fiche produit, navigation interne comprise | `product_slug` ; `ecommerce.items[0]` : `item_id` (slug), `item_name`, `item_category` (famille) ; précédé de `{ ecommerce: null }` |
| `quote_started` | première saisie ou premier choix dans le formulaire de devis | `product_slug` si la demande porte sur un seul produit, vide sinon (demande générale ou multiproduit) |
| `generate_lead` | demande enregistrée dans Payload (réponse `201`), une fois | `product_slug` si la demande porte sur un seul produit, vide sinon |

- `configurator_started` et `configurator_completed` ne sont plus émis depuis la suppression du configurateur public (22/12/2026, CDC T15) ; leur historique GA4 est conservé. Leurs balises GTM peuvent rester en place ou être mises en pause par le propriétaire : elles ne se déclenchent plus. Les événements de sélection et de consultation de « Ma demande » seront spécifiés et validés séparément, avant toute publication GTM : aucun n'est ajouté pour l'instant.

- Doublons : un seul envoi de chaque événement par affichage de fiche ; une seule conversion par référence de devis (double clic, nouvel essai et renvoi reconnu compris). Jamais de `generate_lead` sur un clic ni sur une soumission refusée.
- Aucune donnée personnelle, aucun prix, aucune valeur et aucune référence de devis dans le Data Layer. `product_slug` est toujours présent, vide sans produit : GTM ne garde pas celui d'un événement précédent.
- UTM : stockage par le site reporté (décision du propriétaire, 20/12/2026) ; GA4 les lit dans l'adresse d'arrivée. Aucune attribution propre, aucun suivi WhatsApp.
- Production : tracking désactivé jusqu'à la validation légale de la Phase 05, par l'interrupteur de lancement (`src/lib/launch.ts`) : ni bannière, ni GTM, ni origine Google dans la CSP.
- CSP : origines de la doc Google « Google Analytics sans fonctions publicitaires » sur le site public, plus le mode Aperçu de GTM sur les previews. L'admin n'en reçoit aucune.

Réglages GTM et GA4 attendus (propriétaire, à conserver) :

- Balise Google GA4 sur `Initialization - All Pages` et consentement additionnel `analytics_storage` sur chaque balise GA4 : compatibles, à garder. Le site envoie lui-même `consent default` puis `consent update` avant de charger GTM : aucun modèle de consentement ni valeur par défaut à ajouter dans GTM.
- Variable de couche de données `product_slug` (version 2), envoyée en paramètre de chaque balise d'événement.
- Balise d'événement `view_item` : cocher « Envoyer les données d'e-commerce », source « Couche de données ».
- Déclencheurs « Événement personnalisé » : noms exacts du tableau.
- Pages vues : laisser la mesure améliorée de GA4 compter les changements d'historique (navigation interne). Ne pas ajouter de balise `page_view` sur un déclencheur d'historique : doublon.
- GA4 : filtre de données « Trafic de développeur » à l'état « Actif » (exclut les sessions Tag Assistant des rapports), signaux Google désactivés, masquage des adresses e-mail activé dans le flux Web.
- Validation sur la preview : Tag Assistant, adresse de la preview (session Vercel ouverte), accepter la bannière, puis vérifier les événements dans Tag Assistant et dans DebugView. Faite par le propriétaire le 20/12/2026 : 5 événements, compteurs exacts, `generate_lead` reconnu comme événement clé. Conteneur `GTM-KSGKGPB6` publié le 20/12/2026. Depuis le 22/12/2026 : 3 événements émis (`view_item`, `quote_started`, `generate_lead`), vérifiés sur la preview le 23/12/2026 dans le Data Layer, appels Google bloqués (16 contrôles automatiques : `view_item` une fois par fiche ; `quote_started` puis `generate_lead` une fois après la réponse `201`, avec le slug pour un produit seul, sans slug en multiproduit ou demande générale ; rien après un envoi refusé ni sur un ajout à la liste ; rien en cas de refus ; événements en attente envoyés à l'acceptation ; aucune donnée personnelle ni référence). Nouvelle vérification Tag Assistant et DebugView par le propriétaire facultative.
- Web Analytics et Speed Insights : scripts natifs Vercel, sans paquet ni cookie tiers. Actifs sur les previews ; en production après le lancement et la validation légale. Activés dans le projet Vercel par le propriétaire le 19/12/2026 (gratuit).
- Pilotage : deux KPI (arbitrage du propriétaire, 20/12/2026), consolidés chaque mois sans CRM :
  - trafic organique : Google Search Console et GA4, après le lancement ;
  - leads : admin, Demandes de devis filtrées par date, et événement `generate_lead` dans GA4.
- Hors périmètre : taux de closing, chiffre d'affaires, marge, rapprochement des ventes, calcul de rentabilité, tableau de bord.

## Phase 05 — Activité commerciale et contenus (en cours)

Plan validé par le propriétaire le 20/12/2026. Gate : validation humaine avant la mise en production commerciale (CDC T18). Rien n'est activé en production avant la PR de lancement (`src/lib/launch.ts`). Sans accord du propriétaire : aucun merge dans `main`, aucune dépense, aucune suppression définitive, aucune activation commerciale.

Arbitrages du 20/12/2026 (détail : CDC, Partie V) :

- WhatsApp (MOD-015) : lancement sans WhatsApp. Bouton, WhatsApp Business, webhooks et tracking reportés ; plus un prérequis au lancement.
- Ressources Artwork & Prepress et Commercial Operations (MOD-012/013) : reportées jusqu'à leur préparation éditoriale, hors Payload. Aucun modèle CMS, page, navigation, template ni migration.
- « À propos de nous » (MOD-002.B) remplace la page Expertises : `/a-propos`, adresse définitive ; Locked Baseline V5 intégrée en preview le 24/12/2026 (voir « À propos » ci-dessous). Global Expertise archivé, données conservées. Taxonomies techniques et relations du catalogue inchangées.
- Pilotage : deux KPI, trafic organique et leads (voir « Lancement, SEO et mesure »).
- Architecture SEO (validation de l'étape 1) : aucune redirection depuis l'ancienne route `/expertises` du nouveau projet. Anciennes adresses du site printcom.ma actuel traitées au lancement (axe 5) : redirection 301 uniquement vers un équivalent pertinent, jamais de renvoi systématique vers l'accueil, pour préserver le capital SEO.
- Commercial Operations, au sens du traitement des demandes et distinct des ressources MOD-013 (étape 2) : modèle de vente devis seul, clientèle B2B, champ Entreprise obligatoire ; conditions commerciales hors site. Le système actuel de réception et de suivi des demandes est conservé tel quel : statuts, rôles et permissions inchangés sauf nécessité de sécurité ou de conformité démontrée. Aucun champ responsable, attribution, workflow d'approbation ni notification supplémentaire ; Payload n'est ni un CRM ni un ERP.
- `/collections` et sa navigation conservées ; leur pertinence SEO sera évaluée plus tard. Aucune fonctionnalité sans nécessité démontrée.

Étapes 1 (préparation) et 2 (modèle de vente, Commercial Operations) validées le 20/12/2026. La suite est organisée en cinq axes :

| Axe | Contenu | État |
|---|---|---|
| 1. Design system et UI/UX | Tokens Printcom (DTCG) dans `src/styles/tokens.css`, icônes Streamline dans le registre local par `iconKey`, favicon tiré du logo (absent aujourd'hui), finalisation visuelle des gabarits existants ; liste des éléments à fournir dans `docs/guide-preparation-contenus.md` | En cours de conception depuis le 26/12/2026 (remplace le report du 20/12/2026) : référentiel Apple abandonné, expérimentations UI/UX en cours ; tokens Printcom, icônes Streamline et logo toujours attendus pour la validation visuelle finale ; l'axe 5 avance en parallèle sans bloquer ni modifier ce périmètre |
| 2. Contenus commerciaux | Catalogue, familles, produits, collections, saisis dans l'admin ; guide champ par champ et formats d'image dans `docs/guide-preparation-contenus.md` | En cours : préparation progressive hors site, famille par famille (familles, puis fiches produits, référentiels techniques, collections) ; aucune modification du code, du modèle CMS ni de la base ; aucune publication automatique. Familles, fiches produits et référentiel technique intégrés sur la preview ; Collections : décisions C1 B, C2 A, C3 A et C4 A du 23/12/2026, landing dédiée par collection (mécanismes hybrides de publication, d'indexation et de devis en place sur la preview), collections vides de la production repassées en brouillon, socle de l'architecture de référence en place sur la preview (huit sections réutilisables, devis contextualisé par offre) ; première landing dédiée (Ramadan) en attente de son brief commercial et UI/UX et de ses contenus validés (`docs/preparation-collections.md`) |
| 3. Pages légales et conformité | En place : fiche de faits pour le juriste (`docs/fiche-donnees-personnelles.md`), quatre pages légales gérées dans l'admin, mention du formulaire liée à la page Confidentialité, retrait du consentement depuis le pied de page. Reste : textes du juriste, texte du bandeau | Attend le juriste |
| 4. À propos, homepage, Expo | `/a-propos` : Locked Baseline V5 intégrée en preview, chantier clôturé le 24/12/2026 (éléments reportés dans `docs/a-propos/integration.md`) ; homepage V7 intégrée en preview le 24/12/2026 (architecture, contenu verrouillé du propriétaire) ; `/expo` : landing Expo intégrée en preview (Architecture V5 le 24/12/2026, Editorial V2 le 25/12/2026, baselines définitives) | Homepage : chantier clôturé, direction artistique et visuels à la fin du projet ; À propos : clôturé ; Expo : clôturé le 25/12/2026 après validation visuelle (éléments reportés dans `docs/expo/integration.md`) |
| 5. Préparatifs techniques du lancement | Nettoyage des données de test ; previews isolées de la production (R1) avec un store Blob dédié ; forfait Pro et règles WAF ; réglages GA4 confirmés ; domaine, `SITE_URL`, redirections 301 des anciennes adresses vers leur équivalent pertinent ; recette ; PR de lancement ; contrôles après lancement | Accord à chaque point. État des lieux en lecture seule le 25/12/2026 (`docs/lancement/etat-des-lieux.md`) : registre consolidé des prérequis, séquence proposée, trois décisions attendues (L1 moment de la fusion dans `main`, L2 calendrier des dépenses, L3 liste du nettoyage). Arbitrages du 26/12/2026 : L1 fusion au lancement global seulement ; L2 Vercel Pro avant la validation finale des protections de sécurité, Neon payant avant la migration finale et l'ouverture commerciale ; L3 liste exacte présentée avant toute opération destructive. Vérifications du 26/12/2026 (`docs/lancement/verifications-techniques.md`) : isolation, répétition locale des 10 migrations (données préservées, ancien code compatible), restauration ; répétition sur une copie Neon en attente (9 branches sur 10) ; checklist et plan de retour arrière (`docs/lancement/checklist-lancement.md`) ; liste du nettoyage à valider (`docs/lancement/liste-nettoyage.md`). Isolation traitée en priorité le 26/12/2026 : risque de repli des previews sur la production confirmé dans son principe, aucun repli constaté ; protection fail closed en place sur la branche de travail, 18 scénarios d'échec testés en local, preview réelle acceptée ; retour au code et restauration des données distingués ; valeur résiduelle des 5 sauvegardes vérifiée (nulle), liste du nettoyage définitive soumise au propriétaire. Suite du 26/12/2026, sur accord : lot 1 exécuté (4 branches Neon sur 10, sauvegarde d'avant C2 conservée) ; répétition sur une copie Neon tentée (copie conforme, migrations impossibles depuis l'environnement de travail, copie supprimée), à faire par un build Vercel ; protection à intégrer dans `claude/confident-newton-oqgvrf` avant son prochain envoi (compatibilité vérifiée). **En attente des contrôles finaux du lancement** |

Store Blob dédié aux previews : regroupé avec la levée de R1 (axe 5). L'adaptateur Blob calcule l'adresse des médias à partir du store du jeton : changer le store d'une preview existante casserait ses images tant que sa base n'est pas recréée et la démo relancée.

Anciennes adresses du site printcom.ma actuel (relevé du 20/12/2026, par les liens du site ; il n'a ni sitemap ni robots.txt) : `/` (même adresse sur le nouveau site, aucune redirection) et `/politique-de-confidentialite` (`noindex, nofollow`), dont l'équivalent pertinent est `/confidentialite`. Les adresses plus anciennes encore connues de Google viendront de l'export Search Console. Les redirections sont ajoutées en une fois au lancement, dans `next.config.ts`, uniquement vers un équivalent pertinent.

Éléments attendus du propriétaire, parce qu'ils conditionnent directement le site :

1. Charte : tokens Printcom (DTCG) et icônes Streamline (sélection et licence).
2. Contenus commerciaux et SEO des 9 familles, des 92 entrées produits cibles, des référentiels techniques et des collections du CDC, offres, bundles, contenus de conversion et métadonnées SEO compris.
3. Juridique : textes du juriste pour les quatre pages, la mention du formulaire et le bandeau ; réponses aux questions de la fiche de faits.
4. Expo : chantier clôturé le 25/12/2026 ; restent les réalisations documentées et autorisées pour le Portfolio et les médias ; ouverture en production avec le lancement global (décision du 25/12/2026), voir `docs/expo/integration.md` ; pour la homepage V7, approbation de la preview, puis direction artistique et visuels.
5. Commercial & Operational Foundation (ouvert le 25/12/2026) : page Contact V1 intégrée en preview (`docs/contact/contact-v1.md`, suivi `docs/contact/integration.md`), aucun formulaire (option A) ; chantier clôturé le 25/12/2026 après validation visuelle du propriétaire ; mise en production avec le lancement global ; délivrabilité de `sales@printcom.ma` et `contact@printcom.ma` à vérifier avant le lancement. RFQ Commercial Qualification (ouvert le 25/12/2026) : état des lieux dans `docs/rfq/qualification-etat-des-lieux.md` ; étude des ajustements ciblés autorisée le 25/12/2026 (`docs/rfq/ajustements-cibles.md`), arbitrages rendus le même jour ; plan d'implémentation `docs/rfq/plan-implementation.md` validé le même jour avec deux corrections, lot 1 non validé ; périmètre recentré sur les responsabilités du site et option A validés le 25/12/2026 (`docs/rfq/recentrage-perimetre.md`) : formulaire simplifié conservé (migration additive `phase05_rfq_form`), gestion commerciale reportée au futur chantier Dolibarr ; lot 2 (notification) non commencé, soumis à une validation séparée. Chantier RFQ clôturé le 25/12/2026 après validation de la preview corrigée ; mise en production avec le lancement global.
6. Au lancement : accord pour le forfait Vercel Pro, le forfait Neon avant les premières données clients réelles, l'accès DNS et l'export Search Console des anciennes adresses.

Goodies : décision du 22/12/2026 (CDC, Partie III et V), mise en œuvre le 22/12/2026 sur la branche de travail. Famille standard de treize produits, mêmes règles que les autres familles ; exceptions historiques retirées du code (règle `familyEmpty`, demande sur étude) ; `/catalogue/goodies` canonique et redirection 308 depuis `/produits/goodies` conservées ; treize produits créés en brouillon (migration `phase05_goodies_products`).

Pages familles V5 (CDC MOD-002.A.R1, mise en œuvre le 22/12/2026) :

- Gabarit unique des neuf familles (`src/components/views/FamilyView.tsx`, sections dans `src/components/category/`) : Hero, produits, bénéfices et usages, valeur de marque, appel au devis, FAQ.
- Textes, FAQ, title et meta description propres à chaque famille dans `src/lib/category-content/` (un fichier par famille, versionné dans Git). Toute modification de ces textes passe par une PR et une preview, puis un déploiement.
- Contenus éditoriaux approuvés par le propriétaire (neuf fichiers Markdown, 23/12/2026), intégrés à l'identique : titres H1, H2 et H3 (questions de la FAQ comprises), paragraphes, liens contextuels, title et meta description, repris tels quels en Open Graph. Le title s'affiche tel qu'approuvé (« … – Printcom »), sans le suffixe « | Printcom » des autres pages ; la canonical reste calculée à partir de `SITE_URL`. Section valeur de marque : texte partagé unique (`brand.ts`), approuvé tel quel par le propriétaire le 23/12/2026, sans la phrase de positionnement du CDC (CDC, Partie V). Les boutons suivent la hiérarchie validée du CDC : « Demander un devis » des fichiers rendu par « Obtenir mon devis ».
- Produits affichés depuis Payload : uniquement ceux publiés, dans l'ordre de l'admin. Un lien contextuel vers un produit ou une famille non publiés s'affiche en texte simple.
- Indexation (après le lancement) et sitemap : famille publiée, avec au moins un produit publié et un contenu V5 dans le code. Une famille créée dans l'admin sans contenu V5 reste visible, en version réduite, mais non indexable.
- Contrôles automatiques (`pnpm test`) : une page par famille de la Partie III, liens limités aux produits de la famille (la gamme complète est présentée par la liste des produits publiés), longueurs de title et description, absence de prix, délais, garanties et livraison.
- La description et les champs de référencement des familles dans l'admin ne servent plus qu'aux familles sans contenu V5. Aucun champ supprimé.

Catalogue interactif et moteur de devis unifié (CDC V1.3 : T7, T9, T14, T15, MOD-002.A, MOD-005.B ; mis en œuvre le 22/12/2026 sur la branche de travail, validés par le propriétaire sur la preview le 23/12/2026, colonnes fixes et « Continuer sur WhatsApp » compris) :

- `/catalogue` en trois zones sur desktop (filtres, produits, « Ma demande » ; proportions 20/55/25, validées sur la preview le 23/12/2026). Filtres et « Ma demande » restent fixes sous l'en-tête pendant le défilement, seuls les produits défilent (demande du 23/12/2026) ; une colonne plus haute que l'écran défile à l'intérieur. Mobile et tablette : grille, filtres repliables, barre « Ma demande » fixe en bas d'écran qui ouvre la liste dans un panneau (Échap ou « Fermer » le referment). Pendant que la bannière de consentement est affichée, la barre s'efface pour ne rien masquer ; le compteur reste dans l'en-tête.
- Cartes du catalogue : « Ajouter à ma demande » ajoute le produit sans changer de page ; le même bouton devient « Retirer de ma demande » (badge « Dans ma demande »). Le nom du produit et « Découvrir le produit » sont des liens HTML vers la fiche, séparés du bouton. Recherche, filtres, tri et pagination serveur inchangés.
- Filtres Supports, Finitions et Usages (décision du 23/12/2026) : seuls les termes publiés reliés à au moins un produit publié sont proposés. Calcul dynamique dans `getCatalogueFacets` (`src/lib/facets.ts`) à partir des relations des produits publiés, sans liste d'exclusion ; les termes ne sont pas modifiés. Les filtres suivent la publication et la dépublication des fiches (tag de cache des produits). Le filtre Famille liste toutes les familles publiées. Une adresse filtrée sur un terme masqué reste accessible (aucun résultat, non indexable). Vérifié le 23/12/2026 : en local, sur une copie reproduisant la production, Carton kraft, Dorure argent, Débossage et Découpe laser masqués, 40 supports et 30 finitions affichés à l'identique des relations, filtres actualisés à la dépublication puis à la republication d'une fiche ; sur la preview, 70 termes affichés comme attendu, 10 familles, robots et canonical inchangés ; catalogue mobile avant et après identique (Lighthouse, médiane de 3 mesures : 94, LCP 3,0 et 2,8 s, CLS 0).
- « Ma demande » : liste non transactionnelle, sans prix, compte, paiement ni commande, 30 produits au plus. Gardée dans le navigateur (`localStorage`, clé `pc-rfq` : identifiants, noms et quantités des produits, aucune donnée personnelle) ; elle survit aux filtres, à la pagination et à la navigation, et se vide après un envoi réussi. Aucune adresse indexable créée, HTML initial des pages inchangé.
- Trois entrées vers `/demande-de-devis` : produit présélectionné (`?produit=`, ajouté à la liste puis adresse nettoyée), liste multiproduit, demande générale sans produit (besoin obligatoire, 10 caractères au moins). Quantité facultative par ligne, besoin libre, coordonnées professionnelles (Entreprise obligatoire), aucun choix technique imposé : qualification humaine selon les procédures existantes. Pièces jointes toujours reportées.
- Fiches produits : pages d'atterrissage indexables, sans configurateur ; « Obtenir mon devis » (produit présélectionné) et « Ajouter à ma demande ». Architecture V5.1 ci-dessous.
- Hiérarchie des appels à l'action : en-tête « Obtenir mon devis » (avec le nombre de produits de la liste) ; cartes du catalogue « Ajouter à ma demande » / « Découvrir le produit » ; pages familles « Découvrir les produits » / « Obtenir mon devis » ; fiche produit « Obtenir mon devis » / « Ajouter à ma demande » ; liste « Obtenir mon devis » / « Continuer sur WhatsApp » (décision du 23/12/2026, remplace « Continuer ma sélection ») ; formulaire « Envoyer ma demande », avec un lien « Continuer ma sélection » vers le catalogue.
- « Continuer sur WhatsApp » (reprise partielle de MOD-015, 23/12/2026) : lien wa.me, nouvel onglet, message prérempli neutre reprenant les produits et quantités de la liste (aucune donnée personnelle ; texte provisoire). Numéro officiel dans `src/lib/whatsapp.ts` (`WHATSAPP_NUMBER`), à fournir par le propriétaire : tant qu'il est vide, le bouton n'apparaît pas et un emplacement `[À VALIDER]` est signalé en local et sur les previews, jamais en production. Ni WhatsApp Business Platform, ni webhook, ni suivi : un clic ne crée aucune demande dans l'admin et n'est pas mesuré (événement à spécifier avant publication GTM).
- Bandeau d'annonce commerciale (décision du 23/12/2026, CDC T7 et Partie V ; validé par le propriétaire sur la preview le même jour) : `src/components/AnnouncementBar.tsx`, texte et lien approuvés (`ANNOUNCEMENT`, « Envoyer ma demande » vers `mailto:sales@printcom.ma`), en tête de l'en-tête fixe. Rendu côté serveur, donc sans décalage à l'arrivée ; masqué en descendant par un déplacement de l'en-tête (`translate`, tolérance de 6 px contre les clignotements), réaffiché en remontant, en haut de page ou au focus clavier. Variables `--pc-announce-h` et `--pc-announce-shift` sur `<html>`, reprises par les colonnes fixes du catalogue et le menu mobile. Simple lien e-mail, sans événement de mesure. Affiché en local et sur les previews ; en production seulement après le lancement (`liveFeaturesEnabled`, `src/lib/launch.ts`).
- Données : migration additive `phase05_rfq_items` (nouvelle table des lignes de demande, aucune colonne ni donnée existante modifiée). Une demande et un lead par envoi ; le premier produit reste aussi dans le champ « Produit » ; statuts, rôles, permissions et notification inchangés.
- Pages familles V5 : inchangées, sans les trois zones ; leurs appels au devis mènent à `/demande-de-devis`.
- Mesures sur la preview (23/12/2026, Lighthouse, réseau lent simulé ; mobile puis desktop : score, LCP, CLS, TBT) : catalogue 94, 2,9 s, 0, 80 ms / 97, 1,3 s, 0,001, 0 ms ; fiche produit 92, 3,1 s, 0, 120 ms / 100, 0,8 s, 0,001, 10 ms ; demande de devis 88 à 95, 2,7 à 3,6 s, 0, 150 ms / 100, 0,8 s, 0, 0 ms. Accessibilité 100 sur les trois pages. Catalogue mobile mesuré dans les mêmes conditions avant le changement : 82 à 86. Sur mobile, l'élément LCP est le texte de la bannière de consentement, affichée sur les previews.

Fiches produits V5.1 (CDC MOD-002.A.R2, approuvée le 23/12/2026, mise en œuvre le même jour sur la branche de travail) :

- Gabarit unique des 92 produits (`src/components/views/ProductView.tsx`), dans cet ordre : hero (nom, introduction, visuels, « Obtenir mon devis », « Ajouter à ma demande ») ; description et applications, puis « Explorer le catalogue » ; caractéristiques techniques en grille Bento ; offre commerciale partagée (Shared Commercial Offer, `src/components/product/CommercialOffer.tsx`, texte dans `src/lib/product-content/offer.ts`, propre aux fiches ; le Brand Value reste sur les pages familles) ; produits associés ; collections ; FAQ du produit ; pied de page. Une section optionnelle vide n'est pas affichée.
- Grille Bento (`src/components/product/TechnicalBento.tsx`, règles dans `src/lib/product/technical.ts`) : une carte par groupe de supports et de finitions, puis une carte des technologies, uniquement depuis les relations validées et publiées du produit ; visuels repris de la médiathèque. Chaque terme s'affiche avec les précisions de la fiche, « Terme — variantes (conditions) », dans le HTML initial (référentiel technique V2, ci-dessous) ; le JSON-LD ne déclare que les matières sans condition. Largeurs calculées sans lien avec le contenu (lignes toujours pleines). Aucune configuration, sélection, compatibilité ni prix ; les données archivées de l'ancien configurateur ne sont pas affichées. Style définitif : phase UI/UX.
- Carrousels associés et collections (`src/components/product/CardCarousel.tsx`) : listes de liens natifs, défilement horizontal en CSS, sans JavaScript. Seuls les produits et collections publiés apparaissent ; une collection apparaît si elle cite le produit dans sa liste ou dans un bundle.
- Architecture hybride (décision du propriétaire, 23/12/2026), même principe que les pages familles :
  - Git : introduction, description et applications (paragraphe, puis H3 « Applications professionnelles » en liste), FAQ, title (affiché tel quel) et meta description, dans `src/lib/product-content/` (un fichier par famille, indexé par slug). Textes du fichier validé « PRINTCOM-92-produits-contenu-SEO-VALIDE » recopiés à l'identique. Tout changement passe par Git et une preview.
  - Payload : nom, slug, famille et publication ; supports, finitions et technologies validés ; produits associés ; collections ; images et image de partage ; exclusion des moteurs.
  - Le site ne lit plus les champs « Introduction », « Description et applications », « Questions fréquentes », ni le titre et la description SEO des produits dans Payload. Ces champs restent dans l'admin, marqués « non affichés » (aucune suppression, aucun changement de schéma ; migration additive `phase05_product_v51` inchangée).
  - Un produit publié sans contenu dans Git reste affiché avec ses données Payload, sans textes éditoriaux, et n'est pas indexable (hors sitemap), comme une famille sans contenu.
- Colonnes du fichier validé relevant de Payload :
  - produits associés : 276 liens importés par la migration de données `phase05_related_products` (décision du 23/12/2026), seulement pour les fiches dont les produits associés sont vides, dans l'ordre du fichier ; idempotente, sans changement de schéma ni de statut ; seuls les produits associés publiés s'affichent ;
  - supports et matières, finitions et technologies : importés selon le référentiel technique V2 (ci-dessous) ; la table de correspondance `docs/correspondance-termes-techniques.md` est remplacée par ce référentiel ;
  - briefs d'images et d'image Open Graph : phase des visuels. Sur les previews, les deux fiches [DÉMO] n'ont pas de texte dans Git et montrent les sections pilotées par Payload.
- Contrôles automatiques (`pnpm test`) : largeurs de la grille, regroupement et précisions des caractéristiques techniques ; un contenu pour chacun des 92 produits de la Partie III, rangé dans sa famille, sans produit inventé, sections et métadonnées renseignées, aucun prix, montant ni délai chiffré.
- Statut de l'architecture hybride (23/12/2026, preview) : 92 fiches identiques au fichier validé (title, meta description, Open Graph, JSON-LD, introduction, description, puces, 276 questions FAQ), aucun champ éditorial Payload rendu (valeurs témoins en local), fiches [DÉMO] hors sitemap, `pnpm seo:check` sans problème, Lighthouse mobile 94 à 98 (LCP 2,4 à 3,0 s, CLS 0), desktop 100, accessibilité 100. Validation finale SEO et Core Web Vitals après les visuels et les relations Payload.
- Statut (23/12/2026) : section 4 = composant Brand Value existant, conservé sans modification (décision du propriétaire, remplacée le même jour par le Shared Commercial Offer). Intégration technique clôturée sur la preview : 92 fiches réelles et 2 fiches [DÉMO] contrôlées, `pnpm seo:check` sans problème, Lighthouse mobile 93 à 95 (LCP 2,8 à 3,2 s, CLS 0), desktop 100 (LCP 0,7 à 0,8 s), accessibilité 100. Mesures sur des fiches presque vides : validation finale SEO et Core Web Vitals (T12, T14) à refaire sur la preview après intégration des contenus et des visuels, avant toute fusion.

Référentiel technique V2 (CDC Partie III §11, décisions du propriétaire du 23/12/2026 : questionnaire par famille, T1, T2, R1 à R5), mis en œuvre sur la branche de travail, preview uniquement. Chantier clôturé le 23/12/2026 sur la preview, après la correction des filtres du catalogue ; améliorations non bloquantes dans « Backlog post-lancement » ci-dessous :

- Référence canonique : `docs/proposition-taxonomie-technique-v2.md` (91 termes, décisions, registre, grille par fiche). Toute évolution passe par une décision du propriétaire, Git et une preview.
- Schéma, migration additive `phase05_taxonomy_v2` : groupe de finitions « Façonnage » ; champ « Variantes » sur les supports, finitions et technologies (`src/fields/variants.ts`) ; champ « Précisions techniques » sur les produits (`src/fields/technicalDetails.ts` : terme, variante facultative, conditions de la liste fermée de `src/lib/taxonomy.ts`). Contrôle serveur (`src/lib/product/technical-details.ts`) : le terme fait partie des relations de la fiche, la variante est déclarée sur le terme, les conditions viennent de la liste fermée.
- Données, migration idempotente `phase05_taxonomy_v2_data` : 33 nouveaux termes créés en brouillon ; 6 libellés retenus (Papier offset, Papier recyclé, Papier texturé, PVC expansé, Aluminium composite, Polypropylène alvéolaire), renommés seulement s'ils portent encore l'ancien libellé ; 23 synonymes et 22 variantes, ajoutés seulement à un terme qui n'en a pas ; 558 relations et 60 précisions sur les 92 fiches, seulement pour une fiche sans relation technique ni précision (fiche et dernière version). Aucune publication, dépublication ni suppression ; identifiants, slugs et statuts inchangés. Relancée, elle ne change rien.
- Non importé : 40 mentions non résolues et 6 capacités à étudier (registre du référentiel), 23 contraintes hors taxonomie ; Boîtes alimentaires sans support tant que le justificatif « contact alimentaire » manque (T2).
- Publication des termes : action de l'administrateur (R5). Les cinq termes publiés sans fiche (Carton kraft, Dorure argent, Débossage, Découpe laser, Impression sur supports rigides) restent publiés (décision du propriétaire du 23/12/2026, dépendances vérifiées : aucune) ; ils n'apparaissent pas dans les filtres du catalogue tant qu'aucune fiche publiée ne les utilise.
- Contrôles automatiques (`pnpm test`) : format « Terme — variantes (conditions) », conditions jamais retirées, matière conditionnelle exclue du JSON-LD, contrôle serveur des précisions.
- Recette du 23/12/2026 (preview) : import appliqué au déploiement (33 termes créés, 6 libellés renommés, 92 fiches complétées, 558 relations, 60 précisions ; environ 3 min 20 s de migration) ; tant que les termes restent en brouillon, aucune grille ni matière JSON-LD sur les 92 fiches (aucune fuite de brouillon). Pour la recette, les 77 termes reliés à une fiche ont été publiés sur la preview seulement (production inchangée). Ensuite : 92 fiches en 200, 326 cartes, 558 termes affichés à l'identique du référentiel, dont 29 avec leur condition ; mentions du registre absentes ; aucun prix, délai, garantie, certification ni conformité dans la grille ; Boîtes alimentaires sans carton ; JSON-LD sans offre, 175 matières sans condition déclarées sur 79 fiches ; filtres du catalogue conformes (Papier offset 26 fiches) ; `pnpm seo:check` sans problème ; Lighthouse sur 4 fiches : mobile 94 à 97 (LCP 2,4 à 3,0 s, CLS 0), desktop 100, accessibilité 100 ; aucun décalage ni débordement sur mobile. Admin : précisions et variantes éditables, contrôle serveur vérifié (variante non déclarée et terme non relié refusés).
- R5, dépendances des cinq termes publiés sans fiche, vérifiées en production (lecture seule) : aucune relation produit ni version, aucun document verrouillé, aucune image ni description, aucune mention dans le configurateur archivé, les demandes de devis, les collections, le code ou les textes Git. Décision du propriétaire du 23/12/2026 : ils restent publiés.

Collections (CDC T10 et Partie V, décisions C1 B, C2 A, C3 A et C4 A du 23/12/2026, précisées le même jour), mises en œuvre sur la branche de travail, preview uniquement. État, fiche de préparation et éléments attendus de Printcom : `docs/preparation-collections.md`.

- Landing dédiée par collection (précision du 23/12/2026) : chaque collection aura sa propre landing codée dans Git, avec sa structure, sa direction artistique et sa stratégie commerciale, définies par son brief commercial et UI/UX.
- Architecture de référence (23/12/2026), socle en place sur la preview : huit sections de référence, non imposées, sections vides omises. 01 Hero éditorial immersif (visuel principal de Payload, voile sombre, CTA ; aplat sans visuel). 02 Opportunité commerciale en grille Bento des bénéfices. 03 Offres et packs : cartes statiques, 3 colonnes × 2 rangées sur desktop, 2 sur tablette, 1 sur mobile, une carte par offre publiée (jamais de carte ajoutée) avec visuel, nom, hook, packs et leurs produits, bouton « Obtenir mon devis » de l'offre. 04 Catalogue contextuel : carrousel des fiches produits (produits mis en avant puis produits des packs, sans doublon), sans autoplay ni JavaScript. 05 Personnalisation : « Envoyer ma demande par e-mail » vers `sales@printcom.ma`, objet « Collection … ». 06 Processus d'achat : étapes numérotées et réassurance vérifiée. 07 Conversion : devis et e-mail. 08 FAQ en accordéon natif.
- Fichiers : blocs réutilisables `src/components/campaign/CampaignSections.tsx` (chaque bloc accepte une classe de direction artistique), composition de référence `ReferenceLanding.tsx`, registre des landings dédiées par slug `CollectionLanding.tsx`, composition éditoriale des briefs `EditorialLanding.tsx`, règles communes `src/lib/campaign/landing.ts` (identifiant d'offre, produits, e-mail). Réutilisés : carrousel des fiches produits, FAQ, grille Bento des fiches, images de la médiathèque, fil d'Ariane, JSON-LD. Ajouter une landing dédiée : un composant qui compose les blocs, déclaré par le slug de la collection dans `CollectionLanding.tsx`.
- Devis depuis une offre : `/demande-de-devis?collection=<slug>&offre=<slug de l'offre>` ; l'offre est reconnue seulement si elle figure dans la collection publiée, affichée « Collection : … · Offre : … », et enregistrée dans la page d'origine de la demande (`/collections/<slug>#offre-<slug>`, colonne « Page d'origine » de l'admin). Aucun champ ni migration.
- Dans le code (`src/lib/campaign-content/`) : composition et direction artistique, textes des sections, accroches des offres (indexées par le slug du nom de l'offre dans Payload), noms des emplacements de visuels, FAQ, title, meta description et textes du hub, un fichier par collection, ajouté seulement à partir du texte validé par le propriétaire, recopié à l'identique. H1 du hub « Collections » par défaut (aucun texte de hub fourni).
- Dans Payload : nom, dates, offres, bundles, produits mis en avant, statut de publication et tous les visuels (médiathèque existante) : visuel principal, « Visuel de l'offre », « Visuels de la landing » par emplacement. Migration additive `phase05_campaign_visuals` (23/12/2026, accord du propriétaire) : deux champs facultatifs, aucune donnée existante modifiée ni supprimée ; emplacements contrôlés côté serveur (format, doublons) ; médias utilisés protégés contre la suppression ; seul le visuel du hero est chargé en priorité, les autres en différé ; crédit affiché quand il est renseigné. Migration additive `phase05_media_rights_note` (23/12/2026, accord du propriétaire) : champ média « Droits et licence (interne) » (`rightsNote`), lecture réservée à l'équipe par contrôle d'accès du champ côté serveur, absent des API publiques, des relations peuplées et du HTML ; anciens crédits non migrés. Champs « Contenu » et « Questions fréquentes » conservés sans effet public (mention dans l'admin).
- Indexation (après le lancement) : collection indexable et au sitemap seulement publiée et avec son contenu dans le code ; sinon affichée en version réduite (hero, offres et catalogue éventuels, appel au devis et e-mail), non indexable. JSON-LD CollectionPage limité aux produits affichés, sans Offer ni prix. Hub indexable seulement avec au moins une collection complète.
- Landings des briefs éditoriaux du 23/12/2026 (Ramadan V7, Nouvel An amazigh, Brand Activation et Coupe du monde V1), preview uniquement, collections en brouillon en production (publiées sur la base de la preview seulement, relecture du rendu validée par le propriétaire le 24/12/2026, chantier d'intégration clôturé le même jour ; compositions, dates, visuels et droits traités ultérieurement) : textes, FAQ, title et meta description à l'identique dans `src/lib/campaign-content/<slug>.ts` ; composition `EditorialLanding.tsx` (huit blocs dans l'ordre des briefs, sans direction artistique propre tant que l'axe design system est reporté) ; compléments facultatifs des blocs sans champ ni migration (surtitre, accroche et texte des cartes d'offre, microcopies, « Découvrir les offres », « Explorer le catalogue », signature, formule, objet du courriel). Compositions commerciales des briefs (offres, packs, produits mis en avant) en attente de validation : `src/lib/campaign-content/proposals.ts`, jamais lu par le site, chargé par la démo dans le brouillon des collections encore vides, en local et sur les previews seulement, jamais en production. Dates et visuels non saisis. Liste des visuels, correspondance avec les 92 produits (43 produits, tous canoniques) et points à valider : `docs/preparation-collections.md`, section 7.
- Démonstration : contenu [DÉMO] de la collection de démonstration dans le code, pour la recette des huit sections de référence ; jamais enregistré en production (`VERCEL_ENV=production`), en plus de l'absence de la collection [DÉMO] en production.
- Contrôles automatiques (`pnpm test`) : collections seedées seulement, liens vers les 92 produits et 9 familles, compositions proposées limitées aux produits canoniques, une carte de textes par offre proposée, aucun prix, remise, délai ni garantie (formulations des briefs sans engagement admises : « sans prix prédéfini », « délais seront étudiés », promotions du client), contenu [DÉMO] exclu de la production, compléments d'offre au bon format, produits du catalogue contextuel sans doublon, e-mail commercial approuvé, page d'origine avec ancre d'offre acceptée et adresse externe refusée.
- C2 A, production, exécuté le 23/12/2026 sur accord explicite du propriétaire : les quatre collections vides (Brand Activation, Coupe du monde, Nouvel An amazigh, Ramadan) sont repassées en brouillon par une nouvelle version brouillon de chacune, comme une dépublication dans l'admin ; rien n'est supprimé, historique conservé, sauvegarde Neon préalable `backup/main-avant-c2-collections-2026-12-23`. Constaté sur la production : hub « Aucune collection n'est publiée pour le moment », quatre adresses en 404. Republier une collection : action de l'administrateur, une fois sa landing complète.

Homepage V7 (chantier ouvert et clôturé le 24/12/2026 sur la preview, CDC Partie V ; recette fonctionnelle essentielle sans défaut bloquant, refonte graphique et interactive reportée à la fin du projet), preview uniquement :

- Sources : `docs/homepage-v7/editorial.md` (contenu verrouillé, recopié à l'identique dans `src/lib/home-content/index.ts`), `docs/homepage-v7/technical-seo.md` (title, meta description, Open Graph, hiérarchie des titres, données structurées, performance), `docs/homepage-v7/marketing-angle-research-paper.md` (contexte, aucune affirmation reprise). Le test `src/lib/home-content/content.test.ts` vérifie la correspondance exacte des textes avec le document, dans l'ordre et dans les deux sens.
- Composition : `src/components/home/HomeSections.tsx` (01 Hero en split 50/50, 02 familles en carrousel à défilement automatique en boucle, avec flèches, pagination et bouton d'arrêt (décisions du propriétaire du 24/12/2026, remplacent la grille 3 × 3 ; `AutoCarousel.tsx`), 03 Brand Value avec indicateurs 9/1/0, quatre bénéfices en 2 × 2 et bloc e-mail, 04 Print & Expo en deux panneaux égaux, 05 collections en quatre cartes et 2 × 2 sur mobile, 06 conversion pleine largeur, 07 FAQ), page `src/app/(frontend)/page.tsx`. Barre d'annonce, navigation et pied de page globaux inchangés. Proposition de layouts à évaluer en preview ; direction artistique et visuels après approbation du propriétaire.
- Données : familles publiées (`getFamilyCards`, image de la famille dans Payload) ; collections publiées et complètes seulement, dans l'ordre du document, section masquée sans collection ; aplats neutres à la place des visuels manquants. Aucun champ ni migration.
- Destinations : devis `/demande-de-devis`, catalogue `/catalogue`, e-mail `mailto:sales@printcom.ma` ; « Découvrir Print » vers `/catalogue` tant que `/print` n'existe pas ; « Découvrir Expo » sans lien tant que `/expo` n'est pas public.
- SEO : un H1, H2 par section, H3 pour les familles, bénéfices, bloc e-mail, univers, collections et questions ; graphe Organization et WebSite du layout réutilisé, sans entité ajoutée ; langue `fr-MA` (CDC T16) ; homepage au sitemap, indexable seulement après le lancement ; aucune image Open Graph tant qu'aucun média réel n'est validé.
- Suivi, contrôles, inventaire des visuels et décisions ouvertes : `docs/homepage-v7/integration.md`.

Homepage, section 02 (décision du propriétaire du 26/12/2026), preview uniquement, validée visuellement par le propriétaire le 26/12/2026 (code `faa219a`) ; mise en production avec le lancement global :

- Refonte V8 non retenue (code `fb93297`, consultable dans l'historique) : homepage V7 conservée à l'identique (sections, en-tête, pied de page, tokens).
- Section catalogue remplacée par Product Discovery V3 : onglets verticaux (neuf familles puis Expo, rangée horizontale sur mobile), panneaux complets dans le HTML initial, tous les produits publiés de chaque famille en marquee d'une ligne (CSS, pause, prise de main, mouvement réduit statique), solutions Expo de la landing, aucune page créée ; titre, introduction et CTA de la V7 inchangés.
- Aucun changement de schéma, de taxonomie, de RFQ, de GA4 ni de GTM ; `noindex` et règles de lancement inchangés.
- Détail, contrôles et limites : `docs/homepage-v8/integration.md`.

Essai de design system daisyUI (demande du propriétaire du 26/12/2026), preview uniquement, soumis à l'avis du propriétaire :

- Page de travail `/essais/daisyui` : homepage rendue avec les composants et le thème « light » de daisyUI 5, mêmes textes, liens, sections et titres que la homepage validée ; `/` inchangée. 404 en production, `noindex`, hors sitemap et navigation.
- Dépendance de développement `daisyui` 5.8.3 (plugin Tailwind CSS, préfixe `d-`, thème limité à `data-theme="light"`, composants utilisés seulement) : feuille de style des autres pages inchangée (aucune règle retirée ni modifiée).
- Primitives propres à l'essai (deuxième passe du 26/12/2026, `src/styles/experiments/daisyui.css`, préfixe `dx-`) : sections en bandes pleine largeur, conteneur aligné sur l'en-tête, grille de 12 colonnes, échelle typographique et espacements de Tailwind CSS, boutons et onglets sans débordement de 320 à 1920 px.
- En-tête et pied de page de l'essai (troisième passe du 26/12/2026) : page déplacée dans le groupe de routes `src/app/(essais)` avec sa propre mise en page, en-tête (`navbar`, recherche jointe, mega menu, menu mobile) et pied de page (`footer`) en composants daisyUI, mêmes textes, liens et comportement que ceux du site ; en production, même page 404 qu'une adresse inconnue.
- En-tête et pied de page du site, servis à toutes les autres pages, et typographie des autres pages inchangés. Détail, isolation, contrôles et retrait : `docs/design-system/essai-daisyui.md`.

Essai de design system Untitled UI React, V1 (demande du propriétaire du 26/12/2026), preview uniquement, soumis à la validation visuelle du propriétaire, sans être déclaré design system définitif :

- Page de travail `/essais/untitled-ui` : homepage reconstruite avec les fondations (thème, police Inter, palette native) et les composants gratuits d'Untitled UI (licence MIT), mêmes textes, liens, sections et titres que la homepage validée (sauf Brand Value, retirée en deuxième passe) ; `/` inchangée. 404 en production, `noindex`, hors sitemap et navigation.
- Mise en page racine et feuille de style propres (`src/app/(essai-untitled-ui)`, `src/styles/experiments/untitled-ui`) : feuille du site identique avant et après, aucune classe de l'essai sur les autres pages ni dans l'administration.
- Dépendances ajoutées à la demande du propriétaire : `react-aria-components`, `tailwind-merge`, `@untitledui/icons`, `tailwindcss-react-aria-components` (développement). Licence des icônes à confirmer avant toute généralisation.
- Product Discovery V3 : onglets `Tabs` d'Untitled UI, marquee de la version validée avec une couche visuelle Untitled UI (carrousel Embla étudié, non retenu).
- Deuxième passe (26/12/2026, retours du propriétaire) : contenu de 1680 px sur un écran de 1920 px (marges de 120 px), section Brand Value retirée de l'essai, barre des familles sur une rangée avec une icône par famille, pied de page à colonnes sans texte ajouté, bandeau d'annonce et bloc de conversion en couleurs inversées, « Découvrir la catégorie » en lien souligné, actions principales des sections en bouton primaire. Détail, composants, compositions, contrôles, limitations et retrait : `docs/design-system/essai-untitled-ui.md`.

« À propos » — Locked Baseline V5 (24/12/2026, CDC MOD-002.B et Partie V), preview uniquement ; conformité structurelle validée visuellement par le propriétaire et chantier clôturé le 24/12/2026. Baseline définitive : Architecture V5, Editorial V3, Technical SEO V1, positionnement 50 % Print / 50 % Expo.

- Sources verrouillées dans `docs/a-propos/` : Architecture V5, Editorial V3 (textes recopiés à l'identique dans `src/lib/about-content/index.ts`, test de correspondance exacte `content.test.ts`), Technical SEO V1 (métadonnées, structure HTML, données structurées, 20 critères d'acceptation).
- Composition : `src/components/about/AboutSections.tsx` (01 introduction en split, 02 expertises en grille unique 3 × 2, trois Print et trois Expo, 03 secteurs en étiquettes, 04 bénéfices 3 × 2, 05 validation sociale conditionnelle, 06 six étapes et bannière logistique avec bandeau des transporteurs `LogoMarquee.tsx`, 07 témoignages conditionnels, 08 bloc de conversion), page `src/app/(frontend)/a-propos/page.tsx` ; pied de page global inchangé.
- Sections 05 et 07 masquées : aucune note, vente réelle, popularité documentée ni témoignage autorisé dans Payload, aucune collection créée.
- Mode de validation structurelle (24/12/2026) : `/a-propos?validation=structure` sur la preview (ou en local) affiche un bandeau, un repère avant chacune des neuf sections et les modèles 05 et 07 en placeholders identifiés (aucune donnée inventée). Jamais en production : le paramètre n'y est pas lu et la page reste statique (`src/lib/about-content/structure.ts`, testé).
- Emplacements réservés : médias 4/3 du hero et des six cartes d'expertise, icônes 20 × 20 px des étiquettes sectorielles (aplats neutres, icônes différées) ; CTA indisponibles en texte simple, sans forme de bouton.
- Destinations existantes seulement : catalogue, famille packaging si publiée, devis, `mailto:sales@printcom.ma` ; CTA Expo vers `/expo` hors production ; « Nous contacter » vers `/contact` depuis le 25/12/2026 (Contact V1).
- SEO : canonical `https://printcom.ma/a-propos` (référentiel), `AboutPage` reliée aux entités Organization et WebSite du layout ; Launch Gate inchangé ; hors sitemap avant le lancement.
- Éléments reportés, non résolus, traités dans leurs chantiers respectifs : médias, icônes Streamline, logos des transporteurs, preuves sociales (05), témoignages (07), pied de page global, CTA Expo, écart de LCP mobile en laboratoire (2,8 à 3,0 s sur la preview, objectif 2,5 s ; production statique).
- Écarts, éléments reportés, décisions ouvertes et contrôles : `docs/a-propos/integration.md`.

Landing Expo (CDC MOD-004 et Partie V), preview uniquement ; baselines définitives validées par le propriétaire le 25/12/2026 (Architecture V5, Editorial V2, Technical SEO V1 actualisé avec les métadonnées V2) ; chantier clôturé le 25/12/2026 après sa validation visuelle (mode de validation conservé hors production ; éléments reportés traités dans leurs chantiers) :

- Sources : mandat V5 (architecture) recopié à l'identique dans `docs/expo/landing-v5.md` ; Editorial V2 versionné à l'identique dans `docs/expo/editorial-v2.md` (nombre de H3 corrigé par le propriétaire le 25/12/2026 : 26 hors Portfolio et navigation globale) ; textes dans `src/lib/expo-content/index.ts` (test de correspondance exacte et ordonnée `content.test.ts`) ; sections dans `src/components/expo/`, page `src/app/(frontend)/expo/page.tsx` ; pied de page global inchangé (section 10).
- Rendu public : sections 01 à 05 et 07 à 09 ; Portfolio masqué intégralement tant qu'aucune réalisation documentée et autorisée n'est disponible, visible dans le seul mode de validation structurelle (`/expo?validation=structure`, hors production).
- Navigation : accès « Expo » dans la barre globale (T7), seulement là où `/expo` est servie.
- Destinations : devis unifié avec contexte Expo (`/demande-de-devis?univers=expo`, page d'origine `/expo`), ancre `#solutions`, familles publiées du cross-selling, `mailto:sales@printcom.ma`.
- Production : `/expo` en 404, accès de la barre globale absent et liens Expo de la homepage et d'« À propos » sans lien tant que `EXPO_VALIDATED` vaut `false` (src/lib/expo-content/index.ts) ; passage à `true` par une PR, avec accord du propriétaire.
- SEO : title, meta description, Open Graph et canonical `https://printcom.ma/expo` de l'Editorial V2 ; JSON-LD WebPage, Service et BreadcrumbList sans Offer, avis, LocalBusiness ni FAQPage ; Launch Gate inchangé ; sitemap après le lancement et l'ouverture ; image Open Graph et carte Twitter avec les médias réels ; écart de LCP mobile en laboratoire (2,8 s, objectif 2,5 s) consigné pour l'audit final.
- Écarts, éléments différés et contrôles : `docs/expo/integration.md`.

Backlog post-lancement (améliorations non bloquantes, traitées après le lancement commercial, chacune sur demande du propriétaire) :

- Référentiel technique : 40 mentions non résolues et 6 capacités à étudier (`docs/proposition-taxonomie-technique-v2.md`, sections 3.3 et 3.4), à intégrer seulement sur confirmation écrite de Printcom, avec leurs conditions ; dont « Carton compact (adapté au contact alimentaire, sous réserve documentaire) » des Boîtes alimentaires, sur justificatif (T2).
- Admin : afficher le nom du terme dans les lignes « Précisions techniques » des fiches, à la place de « Précision 01, 02… ».
- Code : mise au format Prettier de fichiers antérieurs au référentiel V2 (`src/components/views/ProductView.tsx`, `src/collections/Products.ts`, `src/lib/data/index.ts`), sans changement de comportement.

Hors périmètre de développement : l'organisation interne, le personnel et les procédures commerciales de Printcom.

## Sécurité

En place :

- Authentification native Payload. Aucune inscription publique : seul un administrateur crée des comptes.
- Rôles `admin` et `editor`. Un éditeur ne peut pas changer son rôle. Il ne voit que son propre compte.
- Verrouillage d'un compte pendant 10 minutes après 5 échecs de connexion.
- Cookies `Secure` en production, `SameSite=Lax`. CORS et CSRF limités aux origines du site.
- GraphQL désactivé. Télémétrie Payload désactivée.
- Médias : JPEG, PNG, WebP, AVIF uniquement. Le type réel du fichier est contrôlé. SVG refusé. Texte alternatif obligatoire. Écriture réservée à l'équipe.
- En-têtes : `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, HSTS (envoyé par Vercel).
- CSP bloquante depuis la Phase 04, testée sans aucune violation sur le site public et l'admin (connexion, édition, champ JSON, upload). Site public : origines du site et du store Blob seulement. Admin : en plus, le CDN jsDelivr, d'où Payload charge l'éditeur JSON. Previews : en plus, la barre d'outils Vercel. Upload direct de l'admin vers Blob : la source `https://vercel.com/api/blob/` garde sa barre oblique finale, sans laquelle le navigateur refuse l'envoi (corrigé avant la fusion de la Phase 04, vérifié sur la preview). Toute nouvelle origine doit être ajoutée dans `next.config.ts` puis testée.
- `X-Robots-Tag: noindex, nofollow` sur tout le site tant que l'interrupteur de lancement est fermé, et toujours sur `/admin` et `/api`.
- Admin : avatar intégré, aucune requête vers Gravatar.

Limites connues :

- Pas de double authentification native dans Payload. Un plugin serait une décision à prendre plus tard.
- Pas de fournisseur email : « mot de passe oublié » n'envoie rien (seuls destinataire et sujet sont journalisés). Un administrateur réinitialise le mot de passe d'un autre compte.
- Les envois directs navigateur → Blob (réservés à l'équipe connectée) ne sont pas limités en taille par Payload.
- Audit des dépendances (19/12/2026) : `sharp` corrigé (0.35.6), `dompurify` forcé en 3.5.x. Restent :
  - `happy-dom`, 2 failles hautes, utilisé par l'éditeur de texte riche pour convertir du HTML côté serveur ; le site ne lui soumet aucun contenu externe. Correctif uniquement en version 21, incompatible avec `@lexical/headless` 0.50 (Payload 3.97). À revoir à chaque mise à jour de Payload.
  - `esbuild`, faille modérée du serveur de développement, outil de génération des migrations ; jamais exécuté par le site.
- L'éditeur JSON de l'admin charge Monaco depuis jsDelivr (choix par défaut de Payload) : cette version ne dépend pas du lockfile.
- Store Blob partagé entre production et previews : supprimer un média dans l'admin d'une preview supprime le fichier du même nom partout. La production ne compte aucun média aujourd'hui. Un store dédié aux previews est à décider avant le lancement (point ouvert).

## Rate limiting (Vercel WAF)

Le rate limiting est fait par le pare-feu Vercel, en amont de l'application (jamais de compteur en mémoire). Algorithme fenêtre fixe, comptage par IP, réponse `429`.

Forfait Hobby : une seule règle possible. À créer dans **Firewall > Configure > New Rule** :

| Nom | Conditions (OU) | Méthode | Limite | Action |
|---|---|---|---|---|
| `auth` | chemin égal à `/api/users/login`, `/api/users/forgot-password`, `/api/users/reset-password`, `/api/users/first-register`, `/api/users/unlock`, `/demande-de-devis/envoyer` | POST | 5 requêtes / 300 s / IP | 429 |

Décision D6 (19/12/2026) : l'envoi de devis partage cette règle unique, compteur commun avec la connexion. Ajout du chemin `/demande-de-devis/envoyer` : modification de production, faite par le propriétaire.

État constaté le 19/12/2026 (tests en rafale sur la production) :

- `/api/users/login` et `/demande-de-devis/envoyer` sont couverts : 13 réponses `429` sur 100 envois de devis, et compteur partagé (la connexion répond `429` juste après une rafale sur le devis).
- Chemins annexes de connexion (`forgot-password`, `reset-password`, `first-register`, `unlock`) : ajoutés par le propriétaire le 19/12/2026 (Phase 04), puis testés en production avec des requêtes sans effet (email inexistant, jeton invalide, aucun compte créé). Les quatre répondent `429` en rafale, avec le compteur commun à la connexion et au devis.
- Le blocage n'est pas immédiat : le pare-feu laisse d'abord passer une rafale (jusqu'à une trentaine d'essais), puis répond `429`. C'est un comptage approximatif de Vercel, suffisant contre la force brute ; les limites seront revues avec les règles Pro au lancement.
- Sur les previews, la protection Vercel répond `401` aux visiteurs anonymes avant la règle. Pour l'équipe connectée, la règle s'applique aussi : après les tests en production, l'envoi d'un devis sur la preview depuis la même adresse a reçu `429` (compteur commun à la production et aux previews).

La connexion de l'admin passe par `/api/users/login`. Les fonctions serveur de l'admin exigent une session : elles ne permettent pas de contourner cette règle.

Règles à ajouter au passage au forfait Pro (seuils initiaux du CDC T13, à ajuster après mesure) :

| Surface | Chemin | Limite |
|---|---|---|
| Upload (jeton d'envoi) | POST `/api/vercel-blob-client-upload-route`, POST `/api/media` | 5 / min |
| API publique dynamique | `/api/*` | 120 / min |
| Devis (règle propre) | POST `/demande-de-devis/envoyer` | 5 / min |
| Recherche | GET `/catalogue` avec `q` | 60 / min (réserve D6 ; d'ici là, requête bornée à 80 caractères et 8 mots, résultats paginés) |

Vérification sur une preview : envoyer 6 requêtes POST sur `/api/users/login` en moins de 5 minutes. La 6e doit répondre `429`, puis l'accès doit revenir après la fenêtre. Non testable en local.

## Dérogation T5 et points ouverts (clôture Phase 02)

**R1, dérogation temporaire à T5** (accord du propriétaire, 19/12/2026). Les branches Neon de preview restent copiées depuis la production par l'intégration Vercel, comptes de l'équipe compris (email, empreinte du mot de passe, session). Elles ne contiennent aucune donnée client à ce jour. Le projet Neon et le mécanisme de branches restent inchangés.

- Échéance : la résolution définitive est obligatoire au gate de lancement commercial, avant toute collecte de données clients réelles (demandes de devis, contacts).
- D'ici là, aucune donnée client réelle ne doit entrer en production.

Nettoyage des données de test, à faire avant le lancement commercial :

- supprimer les branches Neon de preview obsolètes (copies des comptes), dont `preview/claude/kind-archimedes-y7ffds` (`preview/docs/mod-016-content-architecture` n'existe plus au 26/12/2026) ; liste exacte à valider : `docs/lancement/liste-nettoyage.md` ;
- supprimer les comptes et fiches de test créés pendant les validations (production et previews), puis vérifier qu'aucune fiche « ZZ » ou de démonstration n'est publiée ;
- supprimer les médias de test du store Blob, dont les visuels `demo-*.png` de la démonstration (store partagé entre production et previews ; jamais référencés par la production) ;
- supprimer les demandes de devis de test des previews ;
- décider du sort des branches `backup/*`, qui contiennent les comptes de l'équipe ;
- révoquer les clés AI Gateway et stockage objet que l'intégration crée pour chaque nouvelle preview (voir R2) ;
- supprimer le schéma `neon_auth` de `main`, puis vérifier que le service Neon Auth ne répond plus (voir R2) ;
- retirer de Vercel les variables inertes des services coupés (voir R2).

**R2, services Neon inutilisés** (corrigé le 19/12/2026, sauf mention) :

- Neon Auth : intégration retirée sur `main` et sur les deux previews. L'API Neon répond « non activé » et la route des clés de signature (JWKS) est fermée. Vérification du 19/12/2026, en lecture seule :
  - le service répond encore (`/ok`, routes de connexion et d'inscription), car il lit sa configuration dans le schéma `neon_auth`, où l'inscription par email reste ouverte ;
  - 0 compte et 0 session sur les trois branches ;
  - l'adresse du service n'apparaît ni dans le code ni dans le site public, et aucune variable `NEXT_PUBLIC_*` ne l'expose ;
  - le rôle `neon_auth` n'a aucun droit sur les tables du site, comptes Payload compris ; l'API de données Neon est désactivée.
- Risque résiduel faible, accepté jusqu'au nettoyage d'avant lancement : un tiers connaissant l'adresse pourrait créer un compte Neon Auth, sans aucun accès au site ni à l'admin. Fermeture définitive par suppression du schéma `neon_auth`, avec l'accord du propriétaire ; sauvegarde prête : `backup/main-avant-cloture-phase02-2026-12-19`.
- Realtime : désactivé sur les trois branches.
- AI Gateway et stockage objet : services de plateforme Neon, non désactivables. Les 8 clés transmises à Vercel sont révoquées. Neon recrée automatiquement 2 clés internes par défaut, jamais exportées vers Vercel.
- Variables Vercel des services coupés (`NEON_AUTH_*`, `VITE_NEON_AUTH_URL`, `NEON_REALTIME_*`, `NEON_AI_GATEWAY_*`, `AWS_*`, `NEON_DATA_API_URL`) : inertes, toujours listées, à retirer dans Vercel lors du nettoyage.
- Version de Node du projet Vercel alignée sur 24.x.

**Projet Vercel en double `printcom.pe`** : sans variables ni base, jamais en ligne, aucun lien avec `printcom-pe`. Supprimé par le propriétaire le 19/12/2026 ; absence vérifiée dans la liste des projets Vercel. Seul `printcom-pe` est relié au dépôt.

## Sauvegarde et restauration

- Code : retour arrière par **Instant Rollback** Vercel, si le schéma de base reste compatible.
- Données : restauration Neon (point-in-time) vers une nouvelle branche, vérification, puis bascule après décision du propriétaire uniquement. Fenêtre de restauration actuelle : 6 heures (forfait gratuit Neon). Avant toute migration de production : créer une branche de sauvegarde de `main`. Sauvegardes conservées, sans machine attachée : `backup/main-avant-phase02-2026-12-19` (production avant la Phase 02), `backup/main-avant-cloture-phase02-2026-12-19` (production avant la clôture R2), `backup/main-avant-phase03-2026-12-19` (production avant la Phase 03) et `backup/main-avant-phase04-2026-12-19` (production avant la Phase 04).
- Restauration testée le 19/12/2026 : branche temporaire restaurée à H-1 depuis `main`, identique à la production (5 migrations, 79 produits, 9 familles, 0 demande), puis supprimée.
- Journaux : Vercel, onglet Logs du projet (aucun contenu de demande n'y est écrit) ; Neon, onglet Monitoring. Toute restauration ou bascule se fait sur décision du propriétaire.

## Dépannage

- `Variable d'environnement manquante` au démarrage : comparer avec `.env.example`.
- Connexion admin refusée sur une preview : vérifier que `SITE_URL` n'est pas définie pour l'environnement Preview.
- Build Vercel en échec à l'étape migration : lire le log, vérifier `DATABASE_URL_UNPOOLED`. Ne jamais forcer un `push`.
- Après ajout d'un composant admin personnalisé : `pnpm generate:importmap`. Après modification d'une collection : `pnpm generate:types`.
