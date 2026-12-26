# Préparatifs techniques du lancement — vérifications du 26/12/2026

Phase 05, axe 5. Mandat du propriétaire du 26/12/2026 : vérifier l'isolation entre les previews et la production, répéter la migration sur une copie isolée de la production après vérification de la capacité Neon, vérifier la préservation des données et les possibilités de restauration.

**Statut : vérifications en lecture seule et répétition sur une base locale jetable.** Aucune modification de la production, du code, du schéma, des variables, des branches Neon ni de GA4/GTM. Aucune branche Neon créée ni supprimée. Checklist et plan de retour arrière : `checklist-lancement.md`. Liste du nettoyage à valider : `liste-nettoyage.md`.

## 1. Isolation Preview / Production

### Constat

| Point                                    | Constat (26/12/2026)                                                                                                                                                                                                                                                                                                                       | Gravité |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| Copie des bases (R1)                     | Les deux branches de preview sont des copies de `main` : elles contiennent le compte de l'équipe (même identifiant, même date de création) et sa session. Aucune donnée client, la production n'en contient pas.                                                                                                                           | Connue  |
| Variable de base de données des previews | `DATABASE_URL` et `DATABASE_URL_UNPOOLED` sont enregistrées dans Vercel en une seule entrée, commune à la production et aux previews. La valeur enregistrée pour les previews est donc celle de la production. L'intégration Neon la remplace, au moment du déploiement, par les accès de la branche de preview créée pour la branche Git. | Élevée  |
| Scripts du build                         | `pnpm run ci` lance `migrate`, puis `demo`, puis `build`. La démo s'exécute dès que `VERCEL_ENV` vaut `preview`. Aucun des deux scripts ne vérifie la base visée.                                                                                                                                                                          | Élevée  |
| `PAYLOAD_SECRET`                         | Deux entrées distinctes, l'une pour la production et l'autre pour les previews. Valeurs non comparées (jamais déchiffrées).                                                                                                                                                                                                                | Faible  |
| `SITE_URL`                               | Production seulement ; les previews utilisent leur propre adresse.                                                                                                                                                                                                                                                                         | Aucune  |
| Store Blob                               | Un seul store (`BLOB_*`) pour la production et les previews. La production ne référence aucun média (0). Les previews y déposent les visuels de démonstration.                                                                                                                                                                             | Connue  |
| Protection des déploiements              | Authentification Vercel sur tous les déploiements, sauf les domaines personnalisés.                                                                                                                                                                                                                                                        | Aucune  |

**Risque principal.** Si l'intégration Neon ne fournit pas les accès d'une branche de preview, un déploiement de preview recevrait la valeur enregistrée, c'est-à-dire la production. Il y lancerait alors les migrations de la branche Git et la démo (contenus `[DÉMO]`). Causes possibles :

- limite de 10 branches atteinte ;
- incident de l'intégration ;
- création de branche désactivée.

Ce comportement n'est pas documenté par Neon ni par Vercel. Il n'a pas été testé, car le test exposerait la production. La limite est proche : 9 branches sur 10 (§ 2).

### Nouvelle branche constatée

Le 25/12/2026 à 20:54, l'intégration a créé `preview/claude/confident-newton-oqgvrf` pour une autre branche de travail. Cette branche Git a un commit d'avance sur `main` : configuration d'outillage, sans changement du site. Sa base est une copie de `main` :

- 6 migrations ;
- compte de l'équipe ;
- démo du code de `main`, qui **publie** les contenus `[DÉMO]` sur cette preview protégée : 2 produits, 1 famille, 6 visuels.

C'est le comportement antérieur à la décision du 24/12/2026 (démo en brouillon), corrigé sur la branche de travail seulement. Toute nouvelle branche créée depuis `main` aura ce comportement jusqu'à la fusion. Rien n'atteint la production.

### Garde-fou proposé (accord requis, non mis en œuvre)

| Option                                         | Principe                                                                                                                                                                                                     | Effet                                                                                                                                                                                                                                                           |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **G1, contrôle dans le build** (recommandée)   | Un court script, lancé avant `migrate`, arrête le build quand `VERCEL_ENV` vaut `preview` et que la base visée est le point d'accès de la production. Il compare seulement le nom d'hôte, sans aucun secret. | Aucune dépense, aucune variable modifiée. Protège les previews des branches qui contiennent le script : la branche de travail dès maintenant, puis toutes les branches après la fusion. Les branches créées depuis `main` avant la fusion n'en bénéficient pas. |
| G2, retrait de la cible preview de la variable | L'entrée commune de `DATABASE_URL` et `DATABASE_URL_UNPOOLED` ne vise plus que la production. Sans accès injectés, le build d'une preview échoue faute de variable.                                          | Protège toutes les branches immédiatement. Modifie une variable de production gérée par l'intégration : effet sur la création des branches de preview à vérifier dans la documentation, puis accord.                                                            |
| G3, marge de branches                          | Libérer des emplacements Neon (lot 1 de `liste-nettoyage.md`).                                                                                                                                               | Réduit la probabilité d'atteindre la limite. Ne supprime pas le risque.                                                                                                                                                                                         |

Recommandation : G3, puis G1 sur la branche de travail. G2 reste à étudier lors de la levée de R1.

### Levée de R1 (rappel, gate de lancement)

- **Previews sans copie des comptes.** Neon distingue la branche de production de la branche par défaut, dont les previews sont copiées. Une branche par défaut assainie, sans les comptes, arrêterait les copies.
  - Les appels SQL qui ne précisent pas de branche viseraient alors cette branche par défaut.
  - Option à détailler, puis accord.
- **Store Blob dédié aux previews.** Changer de store casse les images d'une preview existante tant que sa base n'est pas recréée (README).

## 2. Capacité Neon

| Élément             | Valeur (26/12/2026)                                                                                                                                       |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Forfait             | Gratuit                                                                                                                                                   |
| Branches            | **9 sur 10** : `main`, 2 previews, 6 sauvegardes                                                                                                          |
| Historique          | 6 heures, réglage actuel (restauration à un instant donné)                                                                                                |
| Taille des branches | 33 à 42 Mo chacune, pour une limite de 1 Go par branche                                                                                                   |
| Calcul              | 0,25 unité fixe ; 100 heures-unités par mois sur le forfait gratuit. Les sauvegardes de `main` n'ont pas de point d'accès et ne consomment pas de calcul. |

Besoins en emplacements :

- la répétition sur une copie Neon : 1 branche temporaire ;
- la sauvegarde de `main` avant la fusion : 1 branche ;
- une restauration de `main` : 1 branche de sauvegarde automatique ;
- toute nouvelle branche Git envoyée sur Vercel : 1 branche de preview.

**Conclusion.** Créer la copie de répétition maintenant prendrait le dernier emplacement. La prochaine branche Git, par exemple une branche du design, atteindrait alors la limite, avec le risque décrit au § 1. Ni la sauvegarde avant la fusion ni une restauration n'auraient de place. La répétition sur Neon attend donc l'une des deux voies du § 3.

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

### Répétition sur une copie Neon (en attente)

Méthode prévue :

1. Branche temporaire créée depuis `main` : copie complète, isolée, sans point d'accès public.
2. Rôle PostgreSQL dédié à cette seule branche. Son mot de passe reste dans un fichier temporaire, supprimé après usage, jamais écrit dans Git, les journaux ou les rapports.
3. Migrations lancées depuis cette session avec le code de la branche de travail.
4. Empreintes comparées avec celles relevées sur `main` juste avant.
5. Suppression de la branche temporaire, **validée d'avance par le propriétaire** avec la répétition.

Deux voies :

- **Voie A (recommandée)** : valider d'abord le lot 1 de `liste-nettoyage.md` (5 sauvegardes obsolètes, 4 branches sur 10 ensuite), puis faire la répétition.
- **Voie B** : utiliser le dernier emplacement maintenant, après la mise en place du garde-fou G1. La suppression de la branche temporaire doit être validée dans le même accord.

Une dernière répétition sera refaite juste avant la migration finale. Le forfait Neon payant sera en place à ce moment (L2).

## 4. Restauration

| Moyen                                                 | Ce qu'il permet                                                                                                                                                                                                                     | Limites constatées                                                                                                                                                                                                                                                                              |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Restauration instantanée de `main` par son historique | Retour de toute la branche à un instant des 6 dernières heures, à la milliseconde. Les accès ne changent pas ; les connexions sont coupées quelques secondes.                                                                       | Il faut un nom de sauvegarde (`preserve_under_name`), et cette sauvegarde automatique prend un emplacement. Tout est écrasé : toutes les données postérieures, et le schéma `neon_auth` compris. Le store Blob n'est pas restauré.                                                              |
| Restauration depuis une branche de sauvegarde         | Retour à l'état exact de la sauvegarde, par exemple `backup/main-avant-lancement-…` créée juste avant la fusion.                                                                                                                    | `main` devient une branche enfant de la sauvegarde : les sauvegardes planifiées et les instantanés ne sont plus disponibles (non utilisés aujourd'hui). La sauvegarde de l'ancien état de `main` prend un emplacement. Mêmes effets d'écrasement.                                               |
| Sauvegardes existantes                                | 6 branches `backup/*` (voir `liste-nettoyage.md`). La plus récente pour la production : `backup/main-avant-c2-collections-2026-12-23`, qui ne diffère de la production actuelle que par les 4 collections, alors publiées et vides. | Les 5 sauvegardes de `main` n'ont pas de point d'accès : il en faut un pour les lire, pas pour restaurer.                                                                                                                                                                                       |
| Retour arrière Vercel (Instant Rollback)              | Retour de la production au déploiement précédent en quelques secondes, sans nouveau build.                                                                                                                                          | Forfait Hobby : seulement le déploiement de production **immédiatement précédent** ; en Pro, n'importe quel déploiement précédent. Après un retour arrière, les nouveaux déploiements ne sont plus promus automatiquement jusqu'à la promotion d'un déploiement (annulation du retour arrière). |

Ordre à respecter : le code d'abord, les données ensuite. Le nouveau code exige les 10 migrations. Une base restaurée à l'état d'avant la fusion impose donc de revenir d'abord à l'ancien code. Celui-ci fonctionne sur les deux états de la base (§ 3).
