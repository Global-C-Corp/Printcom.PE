# Préparatifs techniques du lancement — état des lieux

Phase 05, axe 5 (CDC T18). Ouvert le 25/12/2026 : après la clôture du chantier RFQ, le propriétaire a demandé de poursuivre les autres périmètres du CDC. Lot 2 (notification) en attente de sa décision, hors de ce document.

**Statut : axe 5 en attente des contrôles finaux du lancement depuis le 26/12/2026.** Analyse en lecture seule (25/12/2026), arbitrages L1 à L3 rendus le 26/12/2026 (§ 5). Aucune modification du code, du schéma, des données, des variables, de l'infrastructure, de la production ni de GA4/GTM. Chaque point de l'axe 5 demande l'accord du propriétaire avant exécution (README, Phase 05).

Suite du 26/12/2026 :

- vérifications de l'isolation, répétition de la migration et restauration : `verifications-techniques.md` ;
- checklist de lancement et plan de retour arrière : `checklist-lancement.md` ;
- liste exacte du nettoyage à valider : `liste-nettoyage.md`.

Isolation Preview/Production, traitée en priorité le 26/12/2026 à la demande du propriétaire : risque de repli confirmé dans son principe ; protection fail closed mise en œuvre sur la branche de travail et testée hors production ; valeur résiduelle des sauvegardes vérifiée ; liste du nettoyage définitive soumise à validation (`verifications-techniques.md`, § 1 et 4 ; `liste-nettoyage.md`).

Suite du 26/12/2026, sur accord du propriétaire : lot 1 du nettoyage exécuté (5 sauvegardes, 4 branches Neon sur 10) ; répétition sur une copie Neon tentée (copie conforme, migrations impossibles depuis l'environnement de travail, copie supprimée), à faire par un build Vercel ; branches sans la protection inventoriées, intégration vérifiée sur `claude/confident-newton-oqgvrf`. L'axe 5 attend les contrôles finaux du lancement (`checklist-lancement.md`).

## 1. Cadre

| Source                    | Exigence                                                                                                                                            |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| CDC T18, phase 5          | Gate : validation humaine avant la mise en production commerciale. Le lancement ne doit pas exposer de pages incomplètes.                           |
| CDC Partie V, bloquants   | Tokens exacts, validation des données commerciales, conformité légale, contenu public, vérification des forfaits et des versions, tests effectifs.  |
| CDC T5 et R1              | Previews isolées de la production avant toute collecte de données clients réelles ; nettoyage des données de test avant le gate.                    |
| CDC T13, décision A       | Forfait Pro au lancement, règles WAF supplémentaires activées à ce moment.                                                                          |
| CDC T14, Partie V         | Redirections 301 des anciennes adresses vers un équivalent pertinent seulement, jamais vers l'accueil par défaut ; contrôles SEO au lancement.      |
| Interrupteur de lancement | `src/lib/launch.ts`, une seule PR avec l'accord du propriétaire. Liste des prérequis : README, « Lancement, SEO et mesure ».                        |
| Décisions des chantiers   | Contact, À propos, Expo, homepage, collections et RFQ rejoignent la production avec le lancement global ; Expo n'ouvre pas séparément (25/12/2026). |

## 2. État constaté (25/12/2026, lecture seule)

### Code

- La branche de travail a **86 commits** d'avance sur `main` et aucun de retard. `main` correspond à la PR #7 du 20/12/2026.
- **10 migrations** sont en attente pour la production. Toutes ajoutent des tables ou des colonnes, ou importent des données sans en supprimer :
  - `phase05_legal_pages` ;
  - `phase05_goodies_products` (13 produits en brouillon) ;
  - `phase05_rfq_items` ;
  - `phase05_product_v51` ;
  - `phase05_related_products` (fiches vides seulement) ;
  - `phase05_taxonomy_v2`, puis `phase05_taxonomy_v2_data` (fiches sans relation technique seulement) ;
  - `phase05_campaign_visuals` ;
  - `phase05_media_rights_note` ;
  - `phase05_rfq_form`.
- La migration déjà appliquée `phase02_seed_taxonomy` a été modifiée sur la branche (22/12/2026), pour qu'elle reste exécutable sur une base vierge. Payload enregistre les migrations par nom : elle ne sera pas réexécutée en production. À confirmer par la répétition de la fusion sur une copie de la production (§ 4).
- Interrupteurs : `COMMERCIAL_LAUNCH = false` et `EXPO_VALIDATED = false`.
- Le code de la branche n'utilise aucune variable d'environnement nouvelle depuis `main` (`src/lib/env.ts` inchangé).
- Redirections en place : `/produits/goodies` vers `/catalogue/goodies` (308) seulement.

### Bases de données (Neon)

| Élément                   | Production (`main`)             | Preview de la branche                       |
| ------------------------- | ------------------------------- | ------------------------------------------- |
| Migrations                | 6, dernière `phase04_readiness` | 16, dernière `phase05_rfq_form`             |
| Produits                  | 79 publiés                      | 92 publiés, 2 brouillons `[DÉMO]`           |
| Familles                  | 9 publiées                      | 9 publiées, 1 brouillon `[DÉMO]`            |
| Collections               | 4 en brouillon                  | 4 publiées, 1 en brouillon                  |
| Médias                    | 0                               | 7, dont 6 visuels de démonstration `demo-*` |
| Demandes de devis         | 0                               | 31, toutes de test                          |
| Comptes                   | 1                               | 1 (copie de la production, R1)              |
| Fiches « ZZ » ou `[DÉMO]` | 0                               | 3 (2 produits, 1 famille), en brouillon     |
| Schéma `neon_auth` (R2)   | présent                         | présent                                     |

Projet Neon :

- forfait gratuit, historique de restauration de **6 heures** ;
- région Francfort (`aws-eu-central-1`), alignée sur les fonctions Vercel (`fra1`, `vercel.json`) ;
- calcul fixé à 0,25 unité ;
- **8 branches sur 10 autorisées** le 25/12/2026 :
  - `main` ;
  - la preview de la branche de travail ;
  - six sauvegardes : avant les phases 02, 03 et 04, avant la clôture de la phase 02, avant C2 du 23/12/2026, avant le recentrage RFQ.

  Une sauvegarde de `main` est obligatoire avant la fusion. Toute nouvelle branche Git envoyée sur Vercel crée aussi une branche Neon.

  **Actualisation du 26/12/2026 : 9 branches sur 10, puis 4 sur 10 après le lot 1 du nettoyage, exécuté le même jour sur accord du propriétaire.** L'intégration a créé le 25/12/2026 la preview d'une autre branche de travail (`preview/claude/confident-newton-oqgvrf`). Conséquences et options : `verifications-techniques.md`, § 2.

### Vercel

- Projet `printcom-pe`, Node 24.x, forfait Hobby (README).
- Seul domaine relié : `printcom-pe.vercel.app`.
- `printcom.ma` sert toujours l'ancien site, depuis un autre projet Vercel :
  - l'accueil répond 200 ;
  - `www` redirige vers l'adresse sans `www` (308) ;
  - ni `robots.txt` ni `sitemap.xml` (404).
- Protection des déploiements : authentification Vercel sur tous les déploiements, sauf les domaines personnalisés. La production actuelle n'est donc accessible qu'à l'équipe tant que `printcom.ma` n'est pas relié.
- Web Analytics activé (gratuit, 19/12/2026).
- Variables de production présentes (noms seulement) :
  - `SITE_URL`, `PAYLOAD_SECRET` ;
  - `DATABASE_URL` et `DATABASE_URL_UNPOOLED` ;
  - `BLOB_READ_WRITE_TOKEN`, `BLOB_STORE_ID`.
- Le store Blob est le même pour la production et les previews.
- Variables inertes des services Neon coupés, toujours listées (R2) : `NEON_AUTH_*`, `VITE_NEON_AUTH_URL`, `NEON_REALTIME_*`, `NEON_AI_GATEWAY_*`, `AWS_*`, `NEON_DATA_API_URL`.
- Pare-feu : configuration illisible par le connecteur (accès refusé). Règle unique connue par le README (connexion et envoi de devis). Elle sera vérifiée dans le tableau de bord à l'étape WAF.

## 3. Registre consolidé des prérequis du lancement

Repris des chantiers clôturés, du README et du CDC. « Propriétaire » : élément ou décision qu'il fournit. « Technique » : travail à faire ici après accord.

### A. Contenus et décisions du propriétaire (bloquants)

| Prérequis                                                                                                                                   | Source                                   | État                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------- |
| Tokens Printcom (DTCG), icônes Streamline (sélection et licence), logo pour le favicon                                                      | Axe 1, CDC T11, Partie V                 | Attendus                              |
| Design system et UI/UX définitifs : direction artistique de la homepage, pied de page global définitif avec le lien Contact, icônes, médias | Axe 1, homepage, À propos, Expo, Contact | En conception depuis le 26/12/2026    |
| Images Open Graph (homepage, À propos, Expo, Contact, familles, produits)                                                                   | Chantiers clôturés                       | Attendues avec les visuels            |
| Au moins une collection complète : composition commerciale, dates, visuels et droits validés (C1 B)                                         | Collections                              | Compositions en attente de validation |
| Publication des 13 produits Goodies par l'administrateur, après la fusion ; « 92 produits » de la homepage exact seulement ensuite          | Goodies, homepage (point 3)              | Après la fusion                       |
| Textes du juriste : quatre pages légales, mention du formulaire, bandeau de consentement ; validation légale de la mesure d'audience        | Axe 3                                    | Attendus du juriste                   |
| Conservation des données (demandes de devis)                                                                                                | RFQ, chantier juridique                  | Attendue du juriste                   |
| Délivrabilité de `sales@printcom.ma` et `contact@printcom.ma`                                                                               | Contact                                  | À vérifier par Printcom               |

Ne sont pas des prérequis :

- WhatsApp (numéro absent : bouton masqué) ;
- réalisations du Portfolio Expo (section masquée sans réalisation autorisée) ;
- sections 05 et 07 d'« À propos » (masquées sans données authentiques) ;
- lot 2 (décision séparée) ;
- Dolibarr (indépendant du lancement).

### B. Infrastructure et dépenses (accord obligatoire)

| Prérequis                                                                                                                    | Source          | Nature                              |
| ---------------------------------------------------------------------------------------------------------------------------- | --------------- | ----------------------------------- |
| Forfait Vercel Pro, puis quatre règles WAF (recherche, upload, API, devis) et vérification des `429`                         | Décision A, T13 | Dépense, puis réglage de production |
| Forfait Neon payant avant les premières données clients réelles (historique de 6 heures aujourd'hui)                         | R1, Phase 04    | Dépense                             |
| Domaine `printcom.ma` : accès DNS, retrait de l'ancien projet Vercel, rattachement à `printcom-pe`, `SITE_URL` de production | T14, README     | Action du propriétaire, production  |
| Export Search Console des anciennes adresses, puis redirections 301 vers leur équivalent pertinent                           | Étape 1, T14    | Fourni par le propriétaire          |

### C. Nettoyage et isolation (opérations destructives, accord obligatoire)

Liste du README (« Dérogation T5 et points ouverts »), complétée par l'état du § 2 :

| Opération                                                                                                     | Où                   |
| ------------------------------------------------------------------------------------------------------------- | -------------------- |
| Isolation des previews (R1) : previews sans copie des comptes de la production, store Blob dédié aux previews | Neon, Vercel         |
| Suppression des 31 demandes de devis de test                                                                  | Preview              |
| Suppression des 6 visuels `demo-*` du store Blob partagé                                                      | Store Blob           |
| Vérification qu'aucune fiche « ZZ » ou `[DÉMO]` n'est publiée (0 en production aujourd'hui)                   | Production, previews |
| Sort des six branches `backup/*`, qui contiennent les comptes de l'équipe                                     | Neon                 |
| Suppression de la branche de preview de la branche de travail, après la fusion (seule preview restante)       | Neon                 |
| Suppression du schéma `neon_auth`, puis vérification que Neon Auth ne répond plus (R2)                        | Neon                 |
| Retrait des variables inertes et révocation des clés recréées par l'intégration (R2)                          | Vercel, Neon         |

### D. Mise en production technique

| Étape                                                                                                                                                            | Nature             |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| Sauvegarde Neon de `main`, puis fusion de la branche dans `main` (86 commits, 10 migrations)                                                                     | Production, accord |
| Contrôles après fusion : `noindex`, devis fermé, `/expo` en 404, Contact et À propos servis, migrations appliquées, données de la production intactes            | Lecture seule      |
| Recette avant lancement : parcours complet de devis, `seo:check`, Lighthouse, Tag Assistant et DebugView, pages légales publiées, `429` du pare-feu              | Contrôles          |
| PR de lancement : `COMMERCIAL_LAUNCH` et `EXPO_VALIDATED` à `true`, redirections 301                                                                             | Production, accord |
| Contrôles après lancement : `pnpm seo:check https://printcom.ma --expect-index`, sitemap soumis dans Search Console, Speed Insights, premier relevé des deux KPI | Lecture seule      |

### E. Points ouverts non bloquants, consignés dans leurs chantiers

- Écart de LCP mobile en laboratoire (À propos, Expo, homepage) : audit final, données réelles de Speed Insights après lancement.
- Organization : `description` et `areaServed` du Technical SEO V1 d'« À propos », non ajoutés (`docs/a-propos/integration.md`).
- Canonical d'« À propos » fixée sur `https://printcom.ma/a-propos`, différente de la convention globale fondée sur `SITE_URL` : identiques une fois le domaine relié.
- `contactPoint` éventuel de la page Contact.
- Format d'affichage de la date souhaitée du devis selon la langue du navigateur (design system).

## 4. Séquence proposée

Chaque étape attend l'accord du propriétaire ; l'ordre limite les risques et les dépenses.

1. **Sans dépense ni modification** (possible dès maintenant, en lecture seule ou sur une copie jetable) :
   - étude détaillée de l'isolation des previews (R1) et du store Blob dédié, avec les options et leurs effets ;
   - répétition de la fusion sur une copie de la production, sur une branche Neon temporaire supprimée ensuite : migrations, données et pages contrôlées sans toucher à `main`. Cette répétition consomme une branche, dans la limite de 10 ;
   - liste de recette du lancement, réutilisant les contrôles existants.

   Fait le 26/12/2026 : vérification de l'isolation, répétition sur une copie locale fidèle à la production, étude de la restauration, checklist et plan de retour arrière. La répétition sur une copie Neon, tentée après le lot 1, n'a pas pu s'exécuter depuis l'environnement de travail ; elle se fera par un build Vercel (`verifications-techniques.md`, § 3).

2. **Nettoyage et isolation** (C), après accord sur la liste exacte.
3. **Fusion technique dans `main`** (D), interrupteurs fermés : selon la décision L1 ci-dessous.
4. **Dépenses et domaine** (B), au moment choisi par le propriétaire.
5. **Recette, puis PR de lancement**, une fois les prérequis A réunis.

## 5. Décisions du propriétaire

**Arbitrages rendus le 26/12/2026 :**

- **L1, fusion** : uniquement au lancement global, sans fusion anticipée dans `main` (option A ci-dessous).
- **L2, infrastructure** :
  - Vercel Pro avant la validation finale des protections de sécurité ;
  - Neon payant avant la migration finale et l'ouverture commerciale ;
  - aucune souscription sans son accord.
- **L3, nettoyage** : la liste exacte est présentée avant toute opération destructive (`liste-nettoyage.md`). Aucune suppression de branche Neon, même temporaire, sans validation préalable.

Le même jour, il a fixé le cadre de la suite :

- l'axe 5 avance en parallèle du design (axe 1, en conception depuis le 26/12/2026), sans le bloquer ni modifier son périmètre ;
- le RFQ reste clôturé et le lot 2 en attente ;
- aucune modification de la production, aucune fusion dans `main`, aucune dépense ni modification de GA4/GTM.

Texte des décisions tel que présenté le 25/12/2026 :

1. **L1, moment de la fusion dans `main`.** Les décisions des chantiers prévoient une mise en production avec le lancement global.
   - **Option A, fusion au lancement** : fusion et PR de lancement le même jour. Conforme à la lettre de ces décisions. Les 86 commits et les 10 migrations arrivent en production en une fois, le jour du lancement.
   - **Option B, fusion anticipée** : fusion plus tôt, interrupteurs fermés, puis PR de lancement séparée.
     - En production, le site resterait non indexé, le devis fermé et `/expo` en 404.
     - Il ne serait accessible qu'à l'équipe tant que `printcom.ma` n'est pas relié.
     - Contact, À propos et la nouvelle homepage seraient alors déjà servis en production, sans être publics. Cela s'écarte de la formulation « avec le lancement global » : c'est au propriétaire de trancher.
   - Dans les deux cas : sauvegarde Neon d'abord, répétition préalable sur une copie.
2. **L2, calendrier des dépenses** : forfait Vercel Pro (règles WAF) et forfait Neon payant (avant toute donnée client réelle).
3. **L3, nettoyage** : accord sur la liste exacte du § 3 C, présentée avant exécution.

Actions du propriétaire, sans décision technique à prendre : accès DNS et export Search Console, vérification de la délivrabilité des deux adresses e-mail, vérification du pare-feu dans le tableau de bord Vercel.
