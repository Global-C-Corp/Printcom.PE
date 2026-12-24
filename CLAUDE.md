# Printcom.ma — règles projet pour agents IA

## Source normative

- `docs/PRINTCOM-MASTER-SPECIFICATION.md` (CDC maître) est la source de vérité unique. Lire les sections concernées avant toute modification. Ne pas recopier le CDC ici.
- Sections clés : T1–T19 (construction), T8 MOD-016 (architecture de contenu obligatoire), Partie V (décisions humaines), T18 (phases et gates).
- L'exigence validée la plus récente prévaut. Contradiction ou donnée manquante : la signaler au propriétaire. Ne jamais la trancher seul.

## Phase courante

Phase 02 — CMS, clôturée : validée par le propriétaire sur la preview, en production depuis le 19/12/2026 (PR #3). Décisions du propriétaire (19/12/2026) : taxonomie Partie III définitive, seedée en brouillon partout ; Goodies = famille seule (décision historique remplacée le 22/12/2026), slug `goodies` réservé côté produits ; publication réservée à l'admin ; `@payloadcms/richtext-lexical` autorisé, fonctions réduites.

Phase 03 — Frontend, clôturée : validée par le propriétaire sur la preview, en production depuis le 19/12/2026 (PR #5, sauvegarde Neon `backup/main-avant-phase03-2026-12-19`). Décisions : route famille `/catalogue/[categorie]` définitive ; Goodies (D5, amendée le 20/12/2026) : `/catalogue/goodies` canonique, `/produits/goodies` en 308, indexable dès son texte publié après le lancement, sans fiche produit, demande sur étude (comportement historique à normaliser selon le CDC du 22/12/2026) ; règle WAF unique élargie au devis, limite de la recherche reportée en Phase 04 (D6) ; devis fermé en production jusqu'au gate de lancement (D7) ; notification dans l'admin seulement (D8) ; configurateur visuel, une image par étape et par choix depuis la médiathèque ; contenus `[DÉMO]` en local et previews uniquement ; tokens provisoires centralisés dans `src/styles/tokens.css`. Détail : README, « Site public et devis ».

Phase 04 — Readiness, clôturée : clôture technique validée par le propriétaire, en production depuis le 19/12/2026 (PR #6, sauvegarde Neon `backup/main-avant-phase04-2026-12-19`). `noindex` et devis fermés en production jusqu'à l'autorisation de lancement, par l'interrupteur unique `src/lib/launch.ts` (une PR avec accord du propriétaire pour l'activer). Décisions (19/12/2026) : A forfait Pro au lancement, règles WAF supplémentaires activées à ce moment (les événements passent par GA4) ; B accès temporaire à la preview pour les contrôles automatiques, révoqué ou expiré à la clôture, jamais écrit dans Git ; C Vercel Web Analytics et Speed Insights par scripts natifs, actifs sur les previews, en production après lancement et validation légale ; D origine du lead minimale (page d'arrivée, domaine d'origine). Complément GA4, volet technique clôturé le 20/12/2026 : GTM unique (`GTM-KSGKGPB6`) validé par le propriétaire (Tag Assistant, DebugView) et publié ; Consent Mode v2 Basic, GTM chargé seulement après acceptation, sur les previews seulement en session Tag Assistant, jamais dans l'admin ; tracking désactivé en production jusqu'à la validation légale de la Phase 05 ; stockage des UTM reporté ; en production depuis le 20/12/2026 (PR #7), inactif jusqu'au lancement. Détail et contrat d'événements : README, « Lancement, SEO et mesure ».

Phase 05 — Business & éditorial, en cours : plan validé par le propriétaire le 20/12/2026 (README, « Phase 05 »). Arbitrages du 20/12/2026 (CDC, Partie V) : WhatsApp (MOD-015) reporté intégralement, plus un prérequis au lancement ; ressources Artwork & Prepress et Commercial Operations (MOD-012/013) reportées et hors Payload, sans modèle CMS, page, navigation, template ni migration ; « À propos de nous » (`/a-propos`, MOD-002.B) remplace la page Expertises, global `expertise` archivé sans perte de données ; étape 1 validée le 20/12/2026 : `/a-propos` adresse définitive, aucune redirection depuis l'ancienne route `/expertises`, anciennes adresses du site printcom.ma actuel en 301 vers un équivalent pertinent seulement, jamais vers l'accueil par défaut (préparatifs du lancement), contenus institutionnels produits plus tard ; étape 2 validée : devis seul, clientèle B2B, champ Entreprise obligatoire, conditions commerciales hors site ; réception et suivi des demandes conservés tels quels (statuts, rôles, permissions inchangés sauf nécessité de sécurité ou de conformité démontrée), sans champ responsable, attribution, workflow ni notification supplémentaire, Payload ni CRM ni ERP ; suite recentrée sur cinq axes : design system et UI/UX (reporté le 20/12/2026, interface, composants et tokens provisoires inchangés, repris avant le lancement commercial), contenus commerciaux (en cours : 9 familles, 92 entrées produits cibles et collections du CDC, offres, bundles, conversion et SEO compris ; préparation famille par famille hors site, sans modification du code, du modèle CMS ni de la base, sans publication automatique), légal et conformité, À propos/homepage/Expo, préparatifs techniques du lancement ; `/collections` et sa navigation conservées ; pilotage réduit à deux KPI, trafic organique et leads, sans suivi financier, rapprochement des ventes, calcul de rentabilité ni tableau de bord ; GA4/GTM inchangé (trois événements émis depuis la suppression du configurateur, CDC T15). Sans accord du propriétaire : aucun merge dans `main`, aucune dépense, aucune suppression définitive, aucune activation commerciale.

R1 : dérogation temporaire à T5 acceptée par le propriétaire (previews copiées depuis la production), à lever au gate de lancement commercial, avant toute collecte de données clients réelles ; nettoyage des données de test à faire avant ce gate. R2 : services Neon inutilisés coupés ; Neon Auth répond encore sans compte ni accès au site, schéma `neon_auth` à supprimer au nettoyage avec accord du propriétaire. Doublon Vercel `printcom.pe` supprimé. Détail : README, « Dérogation T5 et points ouverts ».

## MOD-016 — Préconditions Phase 02

Appliquer les trois layers normatifs de T8 : Headless Content Architecture, Taxonomy & Metadata, Semantic Content Knowledge Graph. Réutiliser les relations Payload, préserver les taxonomies validées et ne pas inventer de termes ou compatibilités. Aucun moteur graphe, service externe ou CMS supplémentaire. Le CDC maître reste la référence détaillée.

## Stack verrouillée

Next.js App Router, React, TypeScript, Tailwind CSS, Payload CMS 3 intégré à Next.js, `@payloadcms/db-postgres` sur Neon, Vercel, Vercel Blob (`@payloadcms/storage-vercel-blob`), GitHub, pnpm.

- Versions : celles du lockfile. Un changement de version majeure exige une vérification de la doc officielle et de la compatibilité Payload, puis l'accord du propriétaire.
- Interdits : microservices, Redis, moteur de recherche externe, auth maison, CRM, CI complexe, suite E2E complète, intégration Dolibarr, compteur de rate limiting en mémoire.

## Limites de décision

Ne jamais inventer ni finaliser : prix, offres, capacités de production, délais et livraison, textes légaux, copywriting commercial, contenu homepage, contenu Expo, tokens design Printcom, entrées de taxonomie absentes du CDC.

Aucun prix public, panier, paiement ni compte client. Toute donnée de démonstration est identifiée `[DÉMO]`, reste en local ou sur les previews protégées et n'atteint jamais la production ; sur les previews, elle reste en brouillon, jamais visible sur le site (décision du 24/12/2026).

## Règles d'ingénierie

- Server Components par défaut. `"use client"` uniquement pour une interaction réelle.
- Static-first. Cache public uniquement pour du contenu publié. Invalidation ciblée par tags depuis les hooks Payload.
- Côté serveur, utiliser l'API locale Payload, jamais un appel HTTP interne. Pour une action déclenchée par un visiteur : `overrideAccess: false` et `user` explicite.
- Chaque collection déclare un `access` explicite. Brouillons, leads et champs privés ne sont jamais exposés.
- Valider côté serveur toute entrée externe.
- Secrets : jamais dans `NEXT_PUBLIC_*`, Git, logs ou captures. Ne jamais importer la config Payload ou l'adaptateur DB dans un composant client.
- Schéma : Payload est la source de vérité. `push` en dev uniquement. Production : migrations versionnées, relues avant fusion, connexion directe (non poolée).
- Métadonnées SEO générées côté serveur à partir de la même lecture que la page. Aucun plugin SEO.
- Aucune dépendance ni abstraction sans besoin démontré. Préférer le natif Next.js / Payload / Vercel.
- Ne pas modifier à la main les fichiers générés : `src/app/(payload)/`, `src/payload-types.ts`, `src/migrations/*.json`.

## Commandes

Node 24, pnpm 10. Démarrage, variables et déploiement : `README.md`.

```bash
pnpm install
pnpm dev                       # http://localhost:3000, admin sur /admin
pnpm typecheck                 # tsc --noEmit
pnpm lint
pnpm build
pnpm payload migrate:create <nom>   # après toute modification de collection
pnpm migrate                   # applique les migrations (connexion directe)
pnpm generate:types            # après toute modification de collection
pnpm generate:importmap        # après ajout d'un composant admin
pnpm test                      # liste « Ma demande », validation du devis, SEO, contenus familles et produits, grille technique, filtres du catalogue
pnpm demo                      # contenus [DÉMO] (local, previews ; ignoré en production)
pnpm seo:check <url>           # contrôle SEO (sitemap, canonical, robots, JSON-LD, 404)
```

Fichiers clés : `src/payload.config.ts`, `src/lib/env.ts` (variables), `src/lib/access.ts` (règles d'accès), `src/collections/`, `next.config.ts` (en-têtes de sécurité), `vercel.json`.

## Accord explicite du propriétaire obligatoire avant

- Toute opération DB destructive ou migration avec perte de données (créer d'abord une branche de sauvegarde Neon).
- Tout changement d'infrastructure payant (forfait Vercel ou Neon, options).
- Tout déploiement en production ou modification des variables de production.
- Toute dépendance non prévue par le CDC.

## Workflow

Demande, changement limité, `pnpm typecheck` et `pnpm build`, envoi sur une branche de travail (preview Vercel protégée), validation du propriétaire, fusion dans `main` (production).

- `main` est la branche de production : ne jamais y pousser directement. La fusion dans `main` exige l'accord explicite du propriétaire.

Ne jamais déclarer un contrôle réussi sans l'avoir exécuté. Ne jamais demander au propriétaire d'exécuter une opération destructive.

## Communication

Le propriétaire n'est pas développeur. Lui parler en français, en langage simple. Ne lui soumettre que les décisions qui conditionnent directement le fonctionnement du site ; l'organisation interne, le personnel et les procédures commerciales de Printcom sont hors périmètre. Rapport par phase, uniquement : ce qui marche, ce qui a changé, ce qui reste, blocages, prochaine action.

Décision du 22/12/2026 — Goodies : les décisions D2/D5 antérieures sont remplacées par la taxonomie standard de treize produits validés (CDC Partie III et V). Mêmes règles que les huit autres familles ; conserver `/catalogue/goodies` et la redirection 308. Mise en œuvre autorisée et faite le 22/12/2026 sur la branche de travail : exceptions retirées du code, treize produits créés en brouillon (migration de données `phase05_goodies_products`, idempotente, sans changement de schéma).

MOD-002.A.R1 (V5), mis en œuvre le 22/12/2026 sur la branche de travail : gabarit unique des neuf pages familles, contenus éditoriaux, FAQ et métadonnées dans `src/lib/category-content/`, produits publiés depuis Payload. Tout changement de ces textes passe par Git et une preview. Aucun prix, délai, capacité, garantie ni engagement commercial dans ces textes. Textes approuvés par le propriétaire intégrés à l'identique le 23/12/2026 (title « … – Printcom » affiché tel quel, CTA « Obtenir mon devis » de la hiérarchie validée conservés) ; valeur de marque : texte approuvé conservé, sans la phrase de positionnement du CDC (décision du 23/12/2026, CDC Partie V).

CDC V1.3 — catalogue interactif (IPC, T7) et moteur de devis unifié (T9), mis en œuvre le 22/12/2026 sur la branche de travail, validé par le propriétaire sur la preview le 23/12/2026 : configurateur public supprimé (données produits et historiques conservées, libellé « archivé » dans l'admin) ; `/catalogue` en trois zones avec « Ma demande » (liste non transactionnelle, `localStorage` `pc-rfq`) ; trois entrées vers `/demande-de-devis` (produit présélectionné, multiproduit, générale) ; une demande et un lead par envoi, lignes produits par migration additive `phase05_rfq_items` ; hiérarchie CTA du CDC ; événements configurateur retirés, aucun nouvel événement avant spécification. Décisions du 23/12/2026 : filtres et « Ma demande » fixes au défilement sur desktop ; CTA secondaire de la liste « Continuer sur WhatsApp » (lien wa.me, message neutre, sans API, webhook ni suivi ; reprise partielle de MOD-015), numéro officiel à fournir (`src/lib/whatsapp.ts`, jamais inventé). Fiche produit V5.1 (CDC MOD-002.A.R2, approuvée le 23/12/2026, mise en œuvre sur la branche de travail) : gabarit unique des 92 produits, sections ordonnées et omises si vides, grille Bento depuis les relations validées seulement, section 04 = Shared Commercial Offer propre aux 92 fiches, texte approuvé dans `src/lib/product-content/offer.ts`, CTA devis avec produit présélectionné et courriel `sales@printcom.ma` (décision du 23/12/2026, remplace la reprise du Brand Value, inchangé sur les familles), champs additifs `intro` et `faq` (migration `phase05_product_v51`) ; aucun contenu produit généré ni capacité inventée ; architecture hybride (décision du 23/12/2026, même principe que les familles) : introduction, description et applications, FAQ, title et meta description des 92 produits dans `src/lib/product-content/` (fichier validé recopié à l'identique, indexé par slug, tout changement par Git et une preview), identité, taxonomie, relations techniques, produits associés, collections, images et OG dans Payload ; champs éditoriaux Payload des produits conservés sans effet public ; produit sans contenu Git non indexable ; colonnes techniques du fichier : voir le référentiel technique V2 ci-dessous ; 276 produits associés importés (migration de données `phase05_related_products`, fiches vides seulement) ; intégration technique clôturée sur la preview le 23/12/2026, validation finale SEO et Core Web Vitals après intégration des contenus et des visuels. Bandeau d'annonce commerciale approuvé et validé sur la preview le 23/12/2026 (CDC T7 et Partie V) : texte et CTA « Envoyer ma demande » (`mailto:sales@printcom.ma`) à l'identique, masqué en descendant, réaffiché en remontant, navigation fixe ; aucun événement GA4/GTM ; en production seulement après le lancement. Détail : README, « Phase 05 ».

Référentiel technique V2 (CDC Partie III §11 et Partie V), décisions du propriétaire du 23/12/2026 (questionnaire par famille, T1 A, T2 B, R1 à R5) : `docs/proposition-taxonomie-technique-v2.md` est la référence canonique (91 termes, variantes, conditions de la liste fermée, registre des mentions non résolues et capacités à étudier). Mis en œuvre sur la branche de travail, preview uniquement : migration additive `phase05_taxonomy_v2` (groupe Façonnage, champs `variants` et `technicalDetails` contrôlés côté serveur) et import idempotent `phase05_taxonomy_v2_data` (33 termes en brouillon, 6 libellés retenus, 558 relations et 60 précisions, fiches sans relation technique seulement) ; grille « Terme — variantes (conditions) », JSON-LD limité aux matières sans condition. Ne jamais retirer une condition, déduire une compatibilité par analogie, ni déclarer une certification, une conformité ou une aptitude au contact alimentaire sans justificatif. Publication des termes par l'administrateur ; les cinq termes publiés sans fiche restent publiés (décision du 23/12/2026) ; aucune dépublication ni suppression sans accord administratif. Filtres du catalogue : seuls les termes publiés reliés à au moins un produit publié, calcul dynamique sans liste d'exclusion (décision du 23/12/2026). Chantier clôturé le 23/12/2026 sur la preview ; ne pas rouvrir les décisions validées ; améliorations non bloquantes dans le backlog post-lancement (README).

Collections, décisions du 23/12/2026 (CDC T10 et Partie V) : C1 B (au moins une collection complète au lancement, les autres en brouillon jusqu'à ce qu'elles soient prêtes, Brand Activation en brouillon) ; C2 A exécuté le 23/12/2026 sur accord explicite (les quatre collections vides de la production repassées en brouillon, sans suppression, sauvegarde Neon `backup/main-avant-c2-collections-2026-12-23`) ; C3 A et C4 A : architecture hybride comme les familles et les fiches, textes, FAQ, title, meta et textes du hub dans `src/lib/campaign-content/` (texte validé recopié à l'identique, jamais inventé), offres, bundles, produits, dates, médias et statuts dans Payload ; collection indexable seulement publiée et avec son contenu dans le code, hub seulement avec au moins une collection complète ; champs « Contenu » et « Questions fréquentes » conservés sans effet public ; contenu `[DÉMO]` jamais enregistré en production. Précision du même jour : chaque collection a sa propre landing dédiée, codée dans Git, avec sa structure, sa direction artistique et sa stratégie commerciale ; les huit sections implémentées ne sont pas un gabarit obligatoire ; conserver les composants réutilisables et les mécanismes de publication, d'indexation et de devis ; visuels administrables dans la médiathèque existante (décision du 23/12/2026) : `offers.image` et `visuals` (emplacement stable indépendant des titres, contrôlé côté serveur, placé par le code), migration additive `phase05_campaign_visuals`, médias référencés protégés, lazy loading hors hero, crédit public affiché quand il est renseigné ; droits des médias (23/12/2026) : `credit` = mention d'attribution publique, `rightsNote` = droits et licence internes, lisible par l'équipe seulement (accès du champ côté serveur, jamais sélectionné par le site), migration additive `phase05_media_rights_note`, anciens crédits non migrés ; aucun autre champ ni migration sans accord. Architecture de référence du 23/12/2026 (CDC T10), socle en place sur la branche de travail : blocs réutilisables `src/components/campaign/CampaignSections.tsx` (01 Hero immersif, 02 Bento des bénéfices, 03 Offres et packs en cartes statiques 3 × 2, une carte par offre publiée, 04 Catalogue contextuel en carrousel, 05 E-mail `sales@printcom.ma`, 06 Processus d'achat, 07 Conversion, 08 FAQ), composition de référence `ReferenceLanding.tsx`, landings dédiées déclarées par slug dans `CollectionLanding.tsx` ; devis contextualisé par offre (`?offre=`, reconnu seulement dans la collection publiée, page d'origine `/collections/<slug>#offre-<slug>`) ; JSON-LD limité aux produits affichés, sans Offer ni prix ; aucune page d'offre ou de pack, aucun page builder ni configuration éditoriale générique dans Payload. Ne rédiger aucun contenu de collection, n'inventer ni offre, ni pack, ni visuel, ni promesse. Briefs éditoriaux du 23/12/2026 (Ramadan V7, Nouvel An amazigh, Brand Activation et Coupe du monde V1) intégrés à l'identique sur la branche de travail : `src/lib/campaign-content/<slug>.ts`, composition `EditorialLanding.tsx` commune en attendant la direction artistique de chaque landing ; collections en brouillon ; compositions commerciales des briefs en attente de validation dans `proposals.ts` (jamais lu par le site, chargé seulement dans les brouillons du local et des previews par la démo, jamais en production) ; dates et visuels non saisis. Détail : `docs/preparation-collections.md`.
