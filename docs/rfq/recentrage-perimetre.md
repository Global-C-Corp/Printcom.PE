# RFQ — périmètre recentré : analyse différentielle du lot 1

Analyse établie le 25/12/2026. Périmètre recentré et option A validés par le propriétaire le même jour, avec autorisation explicite de la sauvegarde Neon et de l'annulation de la migration du lot 1 sur la seule preview. Mise en œuvre : § 10.

**Décision du propriétaire (25/12/2026).** Le périmètre du RFQ est recentré sur les responsabilités du site Internet, conformément au CDC initial. Le lot 1 n'est pas validé.

**Objet de l'analyse.** Le lot 1 est déjà sur la preview (commits `01c4e4d` et `c022bfd`). L'analyse dit :

- quelles améliorations du formulaire public conserver ;
- quelles fonctionnalités de gestion commerciale reporter au futur chantier Dolibarr ;
- les impacts sur le code, le schéma, les migrations et les données existantes.

**Rien n'a été modifié pour cette analyse :**

- aucun rollback ;
- aucune suppression de champ ;
- aucune modification de données ;
- aucune opération sur la production ni sur GA4/GTM.

Le lot 2 (notification Titan) n'est pas commencé.

## 1. Principe de partage

Le CDC initial fixe deux règles (Partie I § 5, T9) :

- le site recueille une qualification progressive : coordonnées utiles, entreprise, produit ou projet, quantité si connue, contexte, échéance souhaitée, état des fichiers ;
- le suivi reste manuel, sans CRM propriétaire. Dolibarr est dédié à ce suivi, plus tard. Il est indépendant du lancement et sans intégration d'ici là.

| Responsabilité          | Contenu                                                                                                                                                                                                                                              |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Site Internet           | Recueillir la demande : formulaire, validation serveur et enregistrement. La recevoir dans l'admin : référence, neuf statuts existants, attribution technique existante (page d'origine, page d'arrivée, site d'origine), événement `generate_lead`. |
| Futur chantier Dolibarr | Suivi commercial : notes, causes de perte et objections, source déclarée, canal de réception, saisie des demandes reçues par e-mail, définitions des statuts et procédures de l'équipe.                                                              |
| D'ici là                | Organisation interne de Printcom, hors site et hors de ce chantier.                                                                                                                                                                                  |

Le CDC demande d'« identifier les causes de perte et objections ». Avec le recentrage, cette tâche passe à Dolibarr, comme le prévoit la phrase « Dolibarr dédié ultérieurement ».

## 2. Tableau différentiel du lot 1

### Conservé : améliorations du formulaire public

| Élément                                                                                          | Proposition                                                                   |
| ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| Statut fichier facultatif (Fichiers prêts, En préparation, Besoin d'accompagnement, Indéterminé) | Conserver.                                                                    |
| Délai facultatif (Pas de date définie, Dès que possible, J'ai une date précise)                  | Conserver.                                                                    |
| Date souhaitée facultative, seulement avec « J'ai une date précise »                             | Conserver. Bornes : du jour même (fuseau de Casablanca) à trois ans.          |
| Tranches de quantité et tags de contexte retirés du formulaire                                   | Conserver. La quantité indiquée par produit reste dans la liste des produits. |
| Validation serveur : listes fermées et date contrôlée, refus 422 sinon                           | Conserver.                                                                    |
| Les trois réponses visibles dans la fiche de l'admin                                             | Conserver.                                                                    |
| Retrait du code devenu inutile (lecture des tags du formulaire)                                  | Conserver.                                                                    |
| Comptages du script de contrôle mis à jour (référentiel technique V2)                            | Conserver. Correction indépendante du RFQ.                                    |

### Reporté au futur chantier Dolibarr : gestion commerciale

| Élément                                                                           | Proposition                                                                                                                                                                                                                                                                   |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cause de perte et règle « obligatoire au statut Perdu » (contrôle serveur)        | Retirer du code. La liste fermée validée est conservée dans les documents du chantier.                                                                                                                                                                                        |
| Notes internes                                                                    | Retirer du code.                                                                                                                                                                                                                                                              |
| Source déclarée                                                                   | Retirer du code. La liste fermée validée est conservée dans les documents du chantier.                                                                                                                                                                                        |
| Canal de réception (automatique, non modifiable) et sa colonne dans la liste      | Retirer du code.                                                                                                                                                                                                                                                              |
| Procédure de saisie des demandes reçues par e-mail                                | Reporter. La création d'une demande par l'équipe dans l'admin existait avant le lot 1 et reste inchangée (décision de l'étape 2).                                                                                                                                             |
| Qualification interne par tags (libellé, consigne, usage par l'équipe)            | Reporter. Le champ Contexte existant reste dans le schéma, sans changement. Il passe en lecture seule et n'apparaît que s'il contient des valeurs (demandes antérieures), comme la configuration historique. Les treize tags restent dans la taxonomie, aucun n'est supprimé. |
| Définitions des statuts dans l'admin (renvoi au guide, « Gagné = devis accepté ») | Reporter. Les neuf statuts restent inchangés ; leur présentation revient à celle d'avant le lot 1.                                                                                                                                                                            |
| Guide de traitement de l'équipe (`docs/rfq/guide-traitement.md`)                  | Conserver dans Git comme document d'entrée du chantier Dolibarr, marqué « reporté, sans effet sur le site ».                                                                                                                                                                  |
| Comptage mensuel des leads par canal                                              | Reporter. Le KPI leads reste celui du 20/12/2026 : demandes reçues par le site.                                                                                                                                                                                               |

### Hors de cette analyse : lot 2

La notification Titan n'est pas commencée et reste soumise à une validation séparée.

Le CDC initial prévoit la notification dans l'admin seulement (D8). Le recentrage peut donc conduire à l'abandonner. Il peut aussi la maintenir comme simple alerte d'arrivée d'une demande, sans gestion commerciale. Cette décision sera prise avec le lot 2.

## 3. Impacts sur le code

| Fichier                                                                                                                        | Changement prévu                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/collections/QuoteRequests.ts`                                                                                             | Retrait des champs cause de perte, canal, source déclarée et notes internes. Retrait du contrôle de la cause de perte et de l'attribution du canal : le hook retrouve son comportement d'avant le lot 1. Retrait de la colonne Canal. Champ Contexte historique en lecture seule. Descriptions de la collection, du statut et de la page d'origine rendues à leur version d'avant le lot 1. Champs Statut fichier, Délai et Date souhaitée conservés. |
| `src/lib/quote/qualification.ts` et son test                                                                                   | Retrait des listes cause de perte, canal et source déclarée, et des règles associées. Conservation des listes Statut fichier et Délai et des règles de date.                                                                                                                                                                                                                                                                                          |
| `src/scripts/verify-content.ts`                                                                                                | Retrait des contrôles du canal, de la cause de perte et des tags internes. Conservation des contrôles de l'envoi anonyme (statut forcé, champs inconnus ignorés) et des comptages du référentiel V2.                                                                                                                                                                                                                                                  |
| `src/payload-types.ts`                                                                                                         | Régénéré (fichier généré).                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Formulaire, endpoint, validation (`QuoteForm.tsx`, `envoyer/route.ts`, `page.tsx`, `validate.ts` et son test, `data/index.ts`) | Aucun changement : c'est la partie conservée.                                                                                                                                                                                                                                                                                                                                                                                                         |
| `src/lib/analytics.ts`, GA4/GTM                                                                                                | Aucun changement.                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Migrations                                                                                                                     | Selon l'option retenue (§ 5).                                                                                                                                                                                                                                                                                                                                                                                                                         |

## 4. Impacts sur le schéma

| Élément du schéma                                                                   | Après recentrage                                                 |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `file_status`, `timing`, `desired_date` et leurs deux listes                        | Conservés.                                                       |
| `loss_reason`, `channel`, `declared_source`, `internal_notes` et leurs trois listes | Non créés en production (option A) ou mis en sommeil (option B). |
| Champ Contexte (table de relations existante depuis la Phase 03)                    | Inchangé.                                                        |
| Autres tables et collections                                                        | Inchangées.                                                      |

## 5. Migrations : deux options

**État actuel.**

- La migration du lot 1 (`20261225_162820_phase05_rfq_qualification`) n'existe que sur la preview, où la construction Vercel l'a appliquée le 25/12/2026, et en local.
- La production n'a jamais reçu de migration de la Phase 05 : sa dernière migration est `20261219_174349_phase04_readiness`. Elle les recevra toutes ensemble à la fusion, avec votre accord.

### Option A (recommandée) : migration recentrée avant fusion

1. **Code.** La migration du lot 1 est remplacée par une nouvelle migration additive, `phase05_rfq_form`, générée par Payload. Elle ajoute seulement les trois colonnes du formulaire et leurs deux listes.
2. **Production.** À la fusion, seule cette migration est appliquée. Les colonnes commerciales n'y existent jamais. Aucune suppression ne touche la production.
3. **Preview.** La preview doit être nettoyée avant l'envoi du code. Sans ce nettoyage, sa construction échouerait, car les listes existent déjà. Étapes, dans cet ordre :
   1. créer une branche de sauvegarde Neon de la preview ;
   2. annuler (`down`) la migration du lot 1, sur la seule base de la preview. Cela supprime les sept colonnes et les cinq listes, toutes vides (0 valeur relevée le 25/12/2026) ;
   3. envoyer le code : la construction Vercel applique la nouvelle migration ;
   4. contrôler que les 31 demandes et leurs 19 lignes restent identiques (empreinte) et que les trois colonnes sont vides.

L'étape 3.2 est une opération destructive. Elle porte sur la preview seulement et ne touche aucune donnée réelle. Elle exige votre accord explicite.

### Option B : mise en sommeil, sans opération destructive

- La migration du lot 1 reste telle quelle.
- Les quatre champs commerciaux sont masqués dans l'admin et ignorés. Ils restent déclarés dans Payload, sinon la migration suivante les supprimerait.
- À la fusion, la production reçoit quatre colonnes vides, jamais utilisées.

Inconvénients :

- du schéma commercial reste dans Payload et en production, contrairement au recentrage. Dolibarr tiendra ces données, pas Payload ;
- les retirer plus tard exigera une migration destructive, soumise à votre accord.

## 6. Impacts sur les données existantes

Relevés en lecture seule le 25/12/2026.

| Base       | État                                                                                                                                                       | Option A                                                                                | Option B     |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------ |
| Production | 0 demande, 0 tag de contexte, migration du lot 1 jamais appliquée                                                                                          | Aucun impact                                                                            | Aucun impact |
| Preview    | 31 demandes de test au statut Nouveau, 19 lignes produits, 0 tag de contexte. Les sept colonnes du lot 1 sont vides. Aucune demande depuis le déploiement. | Suppression des seules colonnes vides, après sauvegarde. Demandes et lignes inchangées. | Aucun impact |
| Taxonomie  | 13 tags Statut fichier, Quantité et Délai                                                                                                                  | Inchangée                                                                               | Inchangée    |
| Local      | Bases de test jetables, supprimées                                                                                                                         | Aucun impact                                                                            | Aucun impact |

Aucune donnée commerciale n'a été saisie, ni sur la preview ni en production. Il n'y a donc rien à transférer vers Dolibarr.

## 7. Impacts sur la documentation

- **CDC** :
  - Partie III : note sur les tags de délai ;
  - T8 : ligne des demandes de devis ;
  - T9 : questions facultatives conservées, renvoi au guide retiré ;
  - T15 : leads du site ;
  - Partie V : ligne du recentrage, déjà ajoutée. La ligne de la décision validée viendra après votre accord.
- **Plan d'implémentation et étude des ajustements ciblés** : mention du recentrage et des points reportés.
- **Guide de traitement** : marqué « reporté au chantier Dolibarr ».
- **Fiche données personnelles** : retrait des lignes sur la saisie par e-mail et le suivi interne. Les réponses facultatives du prospect sont conservées.
- **README et CLAUDE.md**.

## 8. Contrôles prévus après validation

- **Commandes** : `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`.
- **Base neuve** : contrôles de l'admin et du devis.
- **Test de migration** : partir d'une base à l'état d'avant le lot 1, avec des demandes fictives. Empreinte identique avant et après ; annulation puis réapplication sans perte.
- **Local** :
  - envoi d'une demande ;
  - fiche de l'admin sans champ commercial ;
  - champ Contexte en lecture seule.
- **Preview** :
  - construction réussie ;
  - lecture SQL seule ;
  - formulaire contrôlé sans envoi ;
  - contrôle SEO.

## 9. Décisions (rendues le 25/12/2026)

1. Valider le périmètre recentré (§ 2), y compris le traitement du champ Contexte historique.
2. Choisir l'option de migration : A (recommandée) ou B. Avec l'option A, autoriser l'annulation de la migration du lot 1 sur la seule base de la preview, après sauvegarde Neon.

Les deux décisions sont rendues : périmètre recentré validé, option A retenue, annulation autorisée sur la seule preview. Préalables exigés avant l'opération destructive : sept colonnes toujours vides, sauvegarde restaurable, migration jamais appliquée en production.

## 10. Mise en œuvre (25/12/2026)

**Code.**

- `src/collections/QuoteRequests.ts` : retour à la version d'avant le lot 1, plus les trois champs du formulaire public. Le champ Contexte devient « Contexte (historique) », en lecture seule, affiché seulement s'il est renseigné.
- `src/lib/quote/qualification.ts` : ne contient plus que les listes Statut fichier et Délai et les règles de date.
- Formulaire, endpoint et validation : inchangés depuis le lot 1.

**Migration.**

- La migration `20261225_162820_phase05_rfq_qualification` est retirée du code.
- Elle est remplacée par `20261225_181054_phase05_rfq_form`, générée par Payload : deux listes, trois colonnes facultatives, sans remplissage.

**Contrôles locaux** (base neuve, jetable) :

- `pnpm typecheck`, `pnpm lint` et `pnpm build` réussis ;
- `pnpm test` : 103 sur 103 réussis, dont les tests de qualification et de validation du devis ;
- `pnpm verify:content` : 21 contrôles réussis. Ils couvrent les réponses du prospect et le contexte historique préservé à la modification.
- **Test de migration**, sur une base à l'état d'avant le lot 1 avec 31 demandes fictives, 30 lignes et 20 tags de contexte :
  - empreinte des demandes identique avant la migration, après, après son annulation et après sa réapplication ;
  - les trois colonnes restent vides ;
  - neuf statuts et 13 tags inchangés.
- **Formulaire** :
  - listes exactes ;
  - date proposée seulement avec une date précise, du jour même à trois ans ;
  - aucun débordement à 1440 et 390 pixels.
  - Envoi local enregistré avec les trois réponses.
  - Envoi forgé : statut, contexte et anciens champs commerciaux ignorés.
  - Dates passée, inexistante ou au-delà de trois ans refusées, comme une valeur hors liste (422).
- **Admin** :
  - aucun champ commercial, aucune colonne Canal ;
  - réponses du prospect affichées ;
  - Contexte absent à la création ;
  - pour une demande historique, Contexte en lecture seule : les tags ne peuvent pas être retirés, la base les conserve.

**Preview** (25/12/2026, accord explicite du propriétaire) :

1. **Préalables vérifiés juste avant l'opération**, en lecture seule :
   - les sept colonnes du lot 1 sont vides sur la preview, colonne par colonne ;
   - la production n'a ni migration RFQ ni colonne du lot 1 (dernière migration : `20261219_174349_phase04_readiness`, 0 demande).
2. **Sauvegarde Neon** `backup/preview-avant-recentrage-rfq-2026-12-25` (`br-sparkling-cherry-bghmq7og`), branche de la preview. Elle est restaurable : on peut l'interroger, et ses données sont identiques à celles de la preview :
   - même empreinte des demandes ;
   - 94 produits, 31 tags, 5 collections, 16 migrations ;
   - sept colonnes et migration du lot 1 présentes.

   Elle est conservée ; sa suppression demandera l'accord du propriétaire.

3. **Annulation de la migration du lot 1** sur la seule preview, en une transaction :
   - un garde-fou interrompt tout si une colonne n'est pas vide ;
   - suppression des sept colonnes et des cinq listes ;
   - suppression de l'inscription de la migration.

   Résultat : 31 demandes, 19 lignes, empreinte inchangée.

4. **Envoi du code** (commit `c0d3617`) : construction Vercel réussie, nouvelle migration `20261225_181054_phase05_rfq_form` appliquée.
5. **Contrôles après déploiement** :
   - 31 demandes, 19 lignes et 0 relation, empreinte identique (`480a22d4…`) ;
   - trois colonnes seulement, vides ;
   - neuf statuts et 13 tags inchangés ;
   - formulaire contrôlé sans envoi : listes exactes, date conditionnelle et bornée, aucun débordement à 1440 et 390 pixels ;
   - contrôle SEO sans problème ;
   - GA4/GTM non modifié ;
   - production inchangée.

## 11. Clôture (25/12/2026)

Le propriétaire a validé la preview corrigée et clôturé le chantier RFQ le 25/12/2026.

**Baseline définitive :**

- périmètre recentré (§ 2) ;
- formulaire public avec trois questions facultatives (statut fichier, délai, date souhaitée bornée à trois ans), validées par le serveur ;
- migration additive `phase05_rfq_form` ;
- neuf statuts, demandes, relations et 13 tags inchangés ;
- contexte historique en lecture seule.

**Éléments reportés**, traités dans leurs chantiers :

| Élément                                                                                         | Chantier                                            |
| ----------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Gestion commerciale (§ 2), avec le guide `docs/rfq/guide-traitement.md` comme document d'entrée | Futur chantier Dolibarr                             |
| Notification des nouvelles demandes (lot 2), D8 inchangée                                       | Décision séparée                                    |
| Nettoyage des demandes de test, levée de R1                                                     | Gate de lancement                                   |
| Conservation des données                                                                        | Chantier juridique                                  |
| Sauvegarde `backup/preview-avant-recentrage-rfq-2026-12-25`, conservée                          | Suppression sur accord du propriétaire              |
| Format de la date souhaitée, affiché selon la langue du navigateur                              | Design system et UI/UX                              |
| Mise en production (devis fermé en production jusqu'au gate, D7)                                | Lancement global, fusion sur accord du propriétaire |
