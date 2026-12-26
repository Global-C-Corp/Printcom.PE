# Préparatifs techniques du lancement — vérifications du 26/12/2026

Phase 05, axe 5. Mandat du propriétaire du 26/12/2026 : vérifier l'isolation entre les previews et la production, répéter la migration sur une copie isolée de la production après vérification de la capacité Neon, vérifier la préservation des données et les possibilités de restauration.

**Statut : axe 5 en attente des contrôles finaux du lancement (26/12/2026).** Vérifications en lecture seule, répétition sur une base locale jetable, protection « fail closed » mise en œuvre sur la branche de travail (preview uniquement), lot 1 du nettoyage exécuté sur accord du propriétaire. La répétition sur une copie Neon a été tentée le 26/12/2026 : copie conforme, mais migrations impossibles depuis l'environnement de travail (§ 3) ; elle se fera par un build Vercel. Aucune modification de la production, de son schéma, des variables ni de GA4/GTM. Checklist et plan de retour arrière : `checklist-lancement.md`. Nettoyage : `liste-nettoyage.md`.

## 1. Isolation Preview / Production

### Constat

| Point                                    | Constat (26/12/2026)                                                                                                                                                                                                                                                                                                                       | Gravité |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| Copie des bases (R1)                     | Les deux branches de preview sont des copies de `main` : elles contiennent le compte de l'équipe (même identifiant, même date de création) et sa session. Aucune donnée client, la production n'en contient pas.                                                                                                                           | Connue  |
| Variable de base de données des previews | `DATABASE_URL` et `DATABASE_URL_UNPOOLED` sont enregistrées dans Vercel en une seule entrée, commune à la production et aux previews. La valeur enregistrée pour les previews est donc celle de la production. L'intégration Neon la remplace, au moment du déploiement, par les accès de la branche de preview créée pour la branche Git. | Élevée  |
| Scripts du build                         | `pnpm run ci` lance `migrate`, puis `demo`, puis `build`. La démo s'exécute dès que `VERCEL_ENV` vaut `preview`. Jusqu'au 26/12/2026, aucun des deux scripts ne vérifiait la base visée. Depuis, la protection du § 1 les précède sur la branche de travail.                                                                               | Traitée |
| `PAYLOAD_SECRET`                         | Deux entrées distinctes, l'une pour la production et l'autre pour les previews. Valeurs non comparées (jamais déchiffrées).                                                                                                                                                                                                                | Faible  |
| `SITE_URL`                               | Production seulement ; les previews utilisent leur propre adresse.                                                                                                                                                                                                                                                                         | Aucune  |
| Store Blob                               | Un seul store (`BLOB_*`) pour la production et les previews. La production ne référence aucun média (0). Les previews y déposent les visuels de démonstration.                                                                                                                                                                             | Connue  |
| Protection des déploiements              | Authentification Vercel sur tous les déploiements, sauf les domaines personnalisés.                                                                                                                                                                                                                                                        | Aucune  |

### Mécanisme d'attribution des accès (analyse du 26/12/2026)

Sources : documentation Neon « Connecting with the Vercel-Managed Integration » (mise à jour du 23/12/2026) et documentation Vercel des actions d'intégration au déploiement (« Deployment Integration Actions »).

1. Un envoi sur une branche Git déclenche un déploiement de preview sur Vercel.
2. Vercel prévient Neon. Neon crée la branche `preview/<branche-git>` depuis la branche par défaut, ou la réutilise si elle existe.
3. Pendant cette action, Vercel bloque le build : le déploiement reste en préparation.
4. Une fois l'action terminée, Vercel injecte les accès de la branche Neon, puis lance le build. Ces accès remplacent les variables de preview pour ce seul déploiement. Ils n'apparaissent pas dans les réglages Vercel. Le build (migrations, démo) et le site déployé utilisent les mêmes accès.

Ce que la documentation ne dit pas : le comportement si l'action échoue ou n'aboutit pas, par exemple à la limite de 10 branches ou lors d'un incident. Ni Neon ni Vercel n'indiquent si le déploiement échoue ou s'il continue avec les variables enregistrées.

Ce qu'elle dit : sans la création de branche activée pour les previews, « les déploiements de preview utilisent les mêmes variables que les autres environnements ».

Or la valeur enregistrée pour les previews est celle de la production (entrée commune, tableau ci-dessus).

**Conclusion.** Le risque de repli vers la production est **confirmé dans son principe**. Une preview qui ne reçoit pas les accès de sa branche reçoit ceux de la production. Le cas est documenté pour une création de branche désactivée. Il est plausible, mais non documenté, pour un échec de création. Il n'a pas été provoqué, car le provoquer exposerait la production.

**Aucun repli constaté à ce jour :**

- la preview de travail a lu sa propre identité pendant son build du 26/12/2026 (ci-dessous) ;
- l'autre preview a publié ses contenus `[DÉMO]` sur sa propre branche ;
- la production ne contient aucune fiche `[DÉMO]` et n'a jamais reçu de demande de devis : le compteur des demandes n'a jamais servi.

### Nouvelle branche constatée

Le 25/12/2026 à 20:54, l'intégration a créé `preview/claude/confident-newton-oqgvrf` pour une autre branche de travail. Cette branche Git a un commit d'avance sur `main` : configuration d'outillage, sans changement du site. Sa base est une copie de `main` :

- 6 migrations ;
- compte de l'équipe ;
- démo du code de `main`, qui **publie** les contenus `[DÉMO]` sur cette preview protégée : 2 produits, 1 famille, 6 visuels.

C'est le comportement antérieur à la décision du 24/12/2026 (démo en brouillon), corrigé sur la branche de travail seulement. Toute nouvelle branche créée depuis `main` aura ce comportement jusqu'à la fusion. Rien n'atteint la production.

### Protection « fail closed » (mise en œuvre le 26/12/2026)

Principe validé par le propriétaire le 26/12/2026. Code : `src/scripts/db-guard.ts` (lecture et arrêt) et `src/lib/db-target.ts` (règles pures, testées).

Avant toute écriture automatisée, le script vérifie l'identité réelle de la base visée. Il précède :

- `pnpm migrate` et la démo, donc chaque build Vercel (`pnpm run ci`), production comme preview ;
- toute commande `pnpm payload …` (dont les migrations « down » ou `migrate:fresh`) ;
- `pnpm dev`, qui pousse le schéma de développement ;
- `pnpm verify:content` ;
- `pnpm db:guard`, pour le lancer seul.

| Étape              | Contrôle                                                                                                                                                                                                                                                                          | Arrêt si                                                                                                    |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 1. Contexte        | Production, preview ou développement Vercel (`VERCEL_ENV`), ou poste local                                                                                                                                                                                                        | Vercel sans `VERCEL_ENV` reconnu                                                                            |
| 2. Adresses        | `DATABASE_URL` et `DATABASE_URL_UNPOOLED` doivent désigner la même base. Le point d'accès de la production est reconnu dans le nom d'hôte, **avant toute connexion**.                                                                                                             | Adresse absente ou illisible ; deux adresses divergentes ; production hors du contexte production           |
| 3. Identité réelle | Connexion en lecture seule, puis lecture de l'identité que le serveur Neon déclare lui-même : projet, branche, point d'accès (`neon.project_id`, `neon.branch_id`, `neon.endpoint_id`).                                                                                           | Identité absente ou incomplète ; autre projet ; point d'accès différent de l'adresse ; branches divergentes |
| 4. Compatibilité   | Production : seule la branche `br-aged-mode-bgbqniiw` (point d'accès `ep-little-wildflower-bgpsod4y`) est acceptée. Preview, développement et poste local : la branche de production est toujours refusée. Une base locale sans identité Neon est acceptée hors Vercel seulement. | Toute autre combinaison                                                                                     |

Conséquence voulue : depuis un poste local, toute écriture automatisée vers la production est refusée. Les migrations de production passent uniquement par le build Vercel de production, comme aujourd'hui.

Le script n'initialise pas Payload, qui pousse le schéma hors production, et n'écrit rien. Il n'affiche que des noms de variables et des identifiants Neon, jamais d'adresse ni de mot de passe. Il n'ajoute aucune dépendance : il réutilise `pg`, installé avec l'adaptateur Payload.

Une restauration Neon conserve l'identifiant de branche et le point d'accès de `main`. Si l'intégration désignait un jour une autre branche de production, les deux identifiants de `src/lib/db-target.ts` seraient à mettre à jour par une PR.

Les identifiants de référence ont été lus une fois sur la production, en lecture seule (`current_setting`). Ce n'était pas un test : aucun scénario d'échec ne vise la production.

**Effet sur le risque de repli.** Une preview qui recevrait les accès de la production s'arrête à l'étape 2, avant toute connexion. Son build échoue, donc rien n'est déployé et le site de cette preview n'écrit jamais en production. C'est le comportement « fail closed » demandé.

### Tests (26/12/2026), jamais sur la production

| Série                                | Cible                                                                                                                                                                                                                                                                | Résultat                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Règles (`src/lib/db-target.test.ts`) | Fonctions pures, sans réseau                                                                                                                                                                                                                                         | 11 tests sur 11. Suite complète : 114 sur 114.                                                                                                                                                                                                                                                                                                                                     |
| 18 scénarios réels                   | PostgreSQL local. Les identités Neon sont simulées par des réglages de bases jetables. Les noms d'hôte fictifs pointent vers la machine locale. L'hôte « production » simulé est en `.invalid`, un domaine qui ne se résout jamais. Tout a été supprimé après usage. | 18 sur 18 conformes : contexte ambigu ; accès de production dans une preview (arrêt avant connexion) ; adresses divergentes ; identité absente ; serveur de production derrière une adresse de preview ; point d'accès différent ; autre projet ; base locale dans une preview ; connexion impossible ; variable absente ; parcours acceptés (local, preview, production simulée). |
| Chaînage                             | Mêmes cibles locales                                                                                                                                                                                                                                                 | `pnpm migrate`, `pnpm demo`, `pnpm payload migrate:fresh`, `pnpm verify:content` et `pnpm run ci` s'arrêtent avant le lancement de Payload. Sur une base locale neuve, `pnpm run ci` complet réussit : garde-fou, 16 migrations, démo, build.                                                                                                                                      |
| Preview réelle                       | Build Vercel de la branche de travail (commit `6c2ed8f`)                                                                                                                                                                                                             | « Garde-fou base : contexte preview, branche Neon br-super-hall-bgb06qmz, point d'accès ep-hidden-hill-bgyuinba, identité vérifiée. » Migrations, démo et build ont suivi ; déploiement prêt.                                                                                                                                                                                      |

### Limites et risque résiduel

- **Branches qui n'ont pas la protection (inventaire du 26/12/2026).** La protection n'agit que dans le code qui la contient. Une branche créée depuis `main` ne l'a pas jusqu'à la fusion.

  | Branche Git                         | Protection             | Ce que lance son prochain build                                                                                      | Effet d'un repli sur la production                                                            |
  | ----------------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
  | `claude/kind-archimedes-y7ffds`     | Oui                    | Protection, migrations, démo, build                                                                                  | Arrêt avant toute écriture                                                                    |
  | `claude/confident-newton-oqgvrf`    | **Non**                | Code de `main` plus un fichier de configuration (`.mcp.json`) : migrations (rien à appliquer), démo de `main`, build | La démo de `main` publierait des contenus `[DÉMO]` en production                              |
  | `docs/mod-016-content-architecture` | Non                    | Code du 19/12/2026 : migrations (déjà appliquées), build, sans démo                                                  | Aucune écriture ; lecture de la production pendant le build. Branche obsolète, n° 14 du lot 3 |
  | `main`                              | Non, jusqu'à la fusion | Un build seulement à la fusion, qui apporte la protection                                                            | Sans objet : la production utilise ses propres accès                                          |

  Vérification du 26/12/2026, dans un arbre de travail jetable, sans rien pousser : le commit de la protection (`6c2ed8f`) s'applique **sans conflit** sur `claude/confident-newton-oqgvrf`. Typecheck réussi, 11 tests sur 11. Un repli simulé (preview avec une adresse de type production) y est arrêté avant toute migration ou démo.

- **Réduction de ce risque d'ici la fusion :**
  - intégrer le commit `6c2ed8f` dans `claude/confident-newton-oqgvrf` avant son prochain envoi. Cette branche appartient à une autre session de travail : elle n'est pas modifiée d'ici ;
  - créer les nouvelles branches Git depuis la branche de travail, pas depuis `main` ;
  - le lot 1 a ramené Neon à 4 branches sur 10 (26/12/2026) : la limite de branches, première cause possible d'un repli, est éloignée ;
  - filet de sécurité possible pour toutes les branches, sur accord : le réglage Vercel « Ignored Build Step » annulerait le build d'une preview dont le code n'a pas la protection, sans effet sur les builds de production. Réglage commun au projet, à tester d'abord ;
  - l'option G2 protège toutes les branches, mais modifie une variable de production gérée par l'intégration (accord requis) ; elle est à étudier avec la levée de R1.
- **Écritures humaines.** L'admin et le formulaire de devis d'une preview utilisent les accès vérifiés par son build : ils sont couverts. Une commande lancée hors des scripts du projet, par exemple un client SQL, ne l'est pas.
- **Avertissement `pg` dans les journaux.** « SSL modes … treated as aliases for 'verify-full' » : message de la bibliothèque, identique pour Payload, sans effet. La connexion reste chiffrée et vérifiée.

### Levée de R1 (rappel, gate de lancement)

- **Previews sans copie des comptes.** Neon distingue la branche de production de la branche par défaut, dont les previews sont copiées. Une branche par défaut assainie, sans les comptes, arrêterait les copies.
  - Les appels SQL qui ne précisent pas de branche viseraient alors cette branche par défaut.
  - Option à détailler, puis accord.
- **Store Blob dédié aux previews.** Changer de store casse les images d'une preview existante tant que sa base n'est pas recréée (README).

## 2. Capacité Neon

| Élément             | Valeur (26/12/2026)                                                                                                                                       |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Forfait             | Gratuit                                                                                                                                                   |
| Branches            | **4 sur 10** depuis le lot 1 du 26/12/2026 : `main`, 2 previews, la sauvegarde d'avant C2 (9 sur 10 avant le lot 1)                                       |
| Historique          | 6 heures, réglage actuel (restauration à un instant donné)                                                                                                |
| Taille des branches | 33 à 42 Mo chacune, pour une limite de 1 Go par branche                                                                                                   |
| Calcul              | 0,25 unité fixe ; 100 heures-unités par mois sur le forfait gratuit. Les sauvegardes de `main` n'ont pas de point d'accès et ne consomment pas de calcul. |

Besoins en emplacements :

- la répétition sur une copie Neon : 1 branche temporaire ;
- la sauvegarde de `main` avant la fusion : 1 branche ;
- une restauration de `main` : 1 branche de sauvegarde automatique ;
- toute nouvelle branche Git envoyée sur Vercel : 1 branche de preview.

**Conclusion (mise à jour après le lot 1).** Avec 4 branches sur 10, la répétition, la sauvegarde d'avant la fusion, une restauration et une nouvelle preview ont chacune un emplacement libre. Avant le lot 1, la copie de répétition aurait pris le dernier emplacement.

## 3. Répétition de la migration

### Répétition locale (faite le 26/12/2026)

Comme la copie Neon attend une décision, la migration a été répétée sur une base PostgreSQL locale jetable, reconstruite fidèlement à partir de la production. Aucune donnée de la production n'a été copiée. La base a été supprimée après usage.

Méthode :

1. Schéma de la production reconstruit par les 6 migrations du code de `main` (`origin/main`, PR #7).
   - La version de `main` de `phase02_seed_taxonomy` échoue sur une base vierge (colonne `search_text` absente, ajoutée plus tard par `phase04_readiness`). Cela confirme la raison de sa modification du 22/12/2026.
   - Pour ce seul fichier, la version de la branche a été utilisée.
   - En production, cette migration est déjà enregistrée et ne sera pas réexécutée : le code de `main` relancé sur une base complète répond « Done » sans rien exécuter.
2. Statuts de publication alignés sur la production :
   - 79 produits, 9 familles et 8 technologies publiés ;
   - 10 matières sur 26 et 10 finitions sur 24 publiées ;
   - 4 collections en brouillon.
3. Empreintes comparées avec la production, par requête en lecture seule. Elles portent sur les produits, familles, collections, matières, finitions et technologies (identifiant, slug, titre, statut, famille), sur les tags et sur les libellés des termes. Les 8 empreintes sont **identiques** (valeurs au § 4 de `checklist-lancement.md`).
4. Les 10 migrations ont été appliquées avec le code de la branche de travail.

Résultats :

| Contrôle                               | Résultat                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Application                            | 10 migrations, sans erreur, en 2,2 s (base locale). Tables : 55, puis 72.                                                                                                                                                                                                                                                                                                                                                                    |
| Effets des migrations de données       | 13 produits Goodies créés en brouillon ; 276 produits associés sur 92 fiches ; 33 termes créés en brouillon ; 6 libellés renommés ; 558 relations techniques et 60 précisions ; synonymes sur 21 termes, variantes sur 11. Pages légales : table créée, vide.                                                                                                                                                                                |
| Préservation                           | Empreintes identiques après migration pour les produits, familles, collections, matières, finitions, technologies et tags (titres et statuts compris).                                                                                                                                                                                                                                                                                       |
| Libellés                               | Seuls les 6 renommages prévus changent : `offset`, `recycle`, `texture`, `pvc-forex`, `dibond`, `akilux`. L'empreinte des 52 autres libellés est inchangée et identique à celle de la production.                                                                                                                                                                                                                                            |
| Publication                            | 79 produits publiés, comme avant ; 13 nouveaux en brouillon ; aucun nouveau terme publié.                                                                                                                                                                                                                                                                                                                                                    |
| Relance                                | Sans effet : 0 terme, 0 relation, « 92 fiches déjà renseignées » ; empreintes inchangées.                                                                                                                                                                                                                                                                                                                                                    |
| Nouveau code sur ces données           | Build réussi. Pages contrôlées par requête locale :<br>- en 200 : accueil, catalogue (79 produits listés, les 13 Goodies restent en brouillon), famille, `/catalogue/goodies`, fiche produit, `/collections`, `/a-propos`, `/contact`, `/demande-de-devis`, `/confidentialite` ;<br>- en 308 : `/produits/goodies` ;<br>- en 404 : `/expertises`, fiche Goodies en brouillon, collection en brouillon ;<br>- accueil : 9 familles affichées. |
| Ancien code sur la base migrée         | Code actuel de la production : build réussi, pages principales en 200 (accueil, catalogue, famille, fiche, collections, devis, `/expertises`, admin, sitemap, robots), recherche fonctionnelle, `/a-propos` en 404 comme aujourd'hui. Sa commande `migrate` répond « Done » sans changement.                                                                                                                                                 |
| Annulation par les migrations « down » | Arrêt à `phase05_taxonomy_v2` : `invalid input value for enum enum_finishes_group: "faconnage"`. Cette migration est annulée proprement (la base reste cohérente à 12 migrations). Les migrations de données n'ont pas d'annulation : leurs données restent en place.                                                                                                                                                                        |

Conclusions :

- La migration est **additive** : elle ne modifie ni ne supprime aucune donnée existante, hors les 6 renommages validés (référentiel V2).
- **Le code actuel de la production fonctionne sur la base migrée.** Un retour arrière du code seul (Vercel) est donc possible sans restaurer la base.
- **Les migrations « down » ne sont pas une voie de retour arrière.** Celle-ci repose sur Vercel pour le code et sur Neon pour les données (`checklist-lancement.md`, § 3).

Limites de la répétition locale :

- PostgreSQL 16 en local, contre 18 chez Neon ;
- historique des versions, dates de modification, compte, session et schéma `neon_auth` non reproduits ;
- durée et connexion directe de Neon non mesurées.

### Répétition sur une copie Neon (tentée le 26/12/2026, à faire par un build Vercel)

Accord du propriétaire du 26/12/2026 : répétition sur une copie temporaire et isolée de la production ; suppression de la copie validée d'avance.

| Étape                                       | Résultat                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Copie                                       | `temp/repetition-migration-2026-12-26` (`br-quiet-breeze-bgr5fyu0`, point d'accès `ep-crimson-heart-bg1qeen4`), créée depuis `main` le 26/12/2026 à 01:31, après le lot 1 (5 branches sur 10).                                                                                                                                                                    |
| Identité et conformité                      | Identité déclarée par le serveur : projet, branche et point d'accès de la copie. PostgreSQL 18.7, 6 migrations (dernière `phase04_readiness`), 55 tables. Les 8 empreintes de référence sont **identiques** à celles de la production (`checklist-lancement.md`, § 5) : la production n'a pas changé depuis leur relevé.                                          |
| Empreinte complète                          | Nombre de lignes et empreinte de chacune des 55 tables, relevés dans un schéma séparé de la copie pour la comparaison après migration.                                                                                                                                                                                                                            |
| Accès                                       | Mot de passe du rôle propriétaire régénéré **sur la copie seulement**. Le rôle dédié prévu n'aurait pas eu les droits de propriétaire des tables, que les migrations exigent. Rôle de la production inchangé (date de mise à jour vérifiée : 19/12/2026). Mot de passe gardé dans un fichier temporaire, détruit après usage.                                     |
| Lancement depuis l'environnement de travail | **Arrêt de la protection** : `identite-absente`, connexion refusée (`ECONNREFUSED`). Le réseau de l'environnement de travail ne transporte que le HTTPS : les connexions directes à une base de données n'y passent pas, et ne doivent pas être contournées. Aucune migration lancée. La protection a arrêté la commande avant Payload, faute d'identité lisible. |
| Suppression                                 | Copie supprimée le 26/12/2026, sur l'accord donné d'avance. Elle ne contenait aucune donnée unique : c'était une copie exacte de la production, qui reste en place. Retour à 4 branches sur 10.                                                                                                                                                                   |

Suite : la répétition doit tourner là où tournera la migration du lancement, dans un build Vercel. Méthode proposée :

1. Branche Git temporaire créée depuis la branche de travail. Son seul changement : une commande de build réduite à `migrate`, puis `build`, sans la démo, comme en production.
2. À son premier déploiement, l'intégration Neon crée une copie neuve de la production (`preview/<branche temporaire>`).
3. Le build y lance la protection, les 10 migrations, puis le nouveau code sur les vraies données de la production. Le journal donne la durée de la migration.
4. Contrôles par requêtes en lecture seule : empreintes, effets des migrations de données, publication. Un second déploiement vérifie que la relance est sans effet.
5. Suppression de la copie Neon et de la branche Git temporaire.

Accord requis : la branche Git temporaire, hors de la branche de travail, et sa suppression. À défaut, cette répétition rejoint les contrôles finaux du lancement (A11 de `checklist-lancement.md`), juste avant la fusion, avec le forfait Neon payant (L2).

## 4. Restauration

| Moyen                                                 | Ce qu'il permet                                                                                                                                                                                                                                                                                                    | Limites constatées                                                                                                                                                                                                                                                                              |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Restauration instantanée de `main` par son historique | Retour de toute la branche à un instant des 6 dernières heures, à la milliseconde. Les accès ne changent pas ; les connexions sont coupées quelques secondes.                                                                                                                                                      | Il faut un nom de sauvegarde (`preserve_under_name`), et cette sauvegarde automatique prend un emplacement. Tout est écrasé : toutes les données postérieures, et le schéma `neon_auth` compris. Le store Blob n'est pas restauré.                                                              |
| Restauration depuis une branche de sauvegarde         | Retour à l'état exact de la sauvegarde, par exemple `backup/main-avant-lancement-…` créée juste avant la fusion.                                                                                                                                                                                                   | `main` devient une branche enfant de la sauvegarde : les sauvegardes planifiées et les instantanés ne sont plus disponibles (non utilisés aujourd'hui). La sauvegarde de l'ancien état de `main` prend un emplacement. Mêmes effets d'écrasement.                                               |
| Sauvegardes existantes                                | 1 branche `backup/*` depuis le lot 1 du 26/12/2026 (`liste-nettoyage.md`). La plus récente pour la production : `backup/main-avant-c2-collections-2026-12-23`. Elle ne diffère de la production actuelle que par les 4 collections, alors publiées et vides : aucun autre contenu n'a changé depuis le 19/12/2026. | La sauvegarde n'a pas de point d'accès : il en faut un pour la lire, pas pour restaurer.                                                                                                                                                                                                        |
| Retour arrière Vercel (Instant Rollback)              | Retour de la production au déploiement précédent en quelques secondes, sans nouveau build.                                                                                                                                                                                                                         | Forfait Hobby : seulement le déploiement de production **immédiatement précédent** ; en Pro, n'importe quel déploiement précédent. Après un retour arrière, les nouveaux déploiements ne sont plus promus automatiquement jusqu'à la promotion d'un déploiement (annulation du retour arrière). |

Ordre à respecter : le code d'abord, les données ensuite. Le nouveau code exige les 10 migrations. Une base restaurée à l'état d'avant la fusion impose donc de revenir d'abord à l'ancien code. Celui-ci fonctionne sur les deux états de la base (§ 3).

### Retour au code précédent et restauration des données : deux opérations distinctes

| Opération                                     | Ce qui change                                                                                                                                                                     | Ce qui ne change pas                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Destructif                                                                                                     |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Retour au code précédent** (Vercel)         | Le site sert de nouveau l'ancien déploiement, en quelques secondes. Si ce déploiement est antérieur au lancement, les interrupteurs y sont fermés : site non indexé, devis fermé. | **La base reste migrée** : 16 migrations, nouvelles tables et colonnes, 6 libellés renommés, 13 Goodies en brouillon, relations importées. Tout ce qui a été saisi depuis la fusion reste en base, y compris les demandes de devis. L'ancien code fonctionne sur cette base (répétition, § 3) ; il ignore les données qu'il ne connaît pas, par exemple les lignes produits des demandes et les champs du formulaire simplifié, qui restent conservées. L'édition d'une fiche dans l'admin avec l'ancien code n'a pas été testée : par précaution, pas d'édition dans l'admin tant que dure le retour arrière. | Non. Annulable par la promotion du nouveau déploiement.                                                        |
| **Restauration effective des données** (Neon) | `main` revient à un instant de son historique ou à l'état d'une sauvegarde : schéma et données ensemble, schéma `neon_auth` compris.                                              | Le store Blob n'est pas restauré. Les accès et le point d'accès restent les mêmes : la protection reconnaît toujours la production.                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | **Oui** : tout ce qui a été écrit après l'instant restauré est effacé, y compris les demandes de devis reçues. |

Conséquences pratiques :

- Le retour au code est la première réponse à un défaut. Il est rapide, sans perte et réversible.
- La restauration des données ne se justifie que pour des données incorrectes à grande échelle. Elle exige d'abord le retour au code, puis l'export des demandes reçues depuis le lancement, puis l'accord du propriétaire. Elle demande aussi un emplacement Neon libre.
- La fenêtre de l'historique dépend du forfait Neon : 6 heures aujourd'hui, durée à confirmer à la souscription (L2). Au-delà, seule la sauvegarde de J2 permet la restauration.

### Défaillance des migrations « down »

Constat de la répétition du 26/12/2026 : l'annulation s'arrête à `phase05_taxonomy_v2` (`invalid input value for enum enum_finishes_group: "faconnage"`).

Conséquences si elle était lancée sur une base migrée :

1. **État intermédiaire.** La base reste à 12 migrations, ni dans l'état d'avant la fusion ni dans celui d'après. Ni l'ancien code ni le nouveau n'ont été testés sur cet état.
2. **Perte définitive de données.** Les migrations annulées avant l'arrêt suppriment leurs colonnes et leurs tables, avec ce qui y a été saisi :
   - `phase05_rfq_form` : statut des fichiers, délai et date souhaitée des demandes ;
   - `phase05_media_rights_note` : notes de droits des médias ;
   - `phase05_campaign_visuals` : images des offres et visuels des collections.

   Sans sauvegarde, rien ne permet de les retrouver.

3. **Aucun retour des données.** Les migrations de données n'ont pas d'annulation : 13 Goodies, 276 liens, 33 termes, 6 renommages, 558 relations et 60 précisions restent en place. L'état d'avant la fusion n'est donc jamais retrouvé par cette voie.
4. **Poussée du schéma.** Lancée hors `NODE_ENV=production`, la CLI Payload peut pousser le schéma de développement au démarrage (blocage observé le 26/12/2026).

Règle : **ne jamais utiliser les migrations « down » comme retour arrière**. La protection bloque `pnpm payload migrate:down` vers la production depuis une preview ou un poste local. Elle ne le bloque pas dans le contexte de production, où l'identité est correcte : la règle est donc une consigne. La seule voie de retour est le code par Vercel, puis, si nécessaire et sur accord, les données par Neon.
