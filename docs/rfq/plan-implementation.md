# RFQ Commercial Qualification — plan d'implémentation

Plan établi le 25/12/2026 après les arbitrages du propriétaire du même jour (`docs/rfq/ajustements-cibles.md`, § 7), validé le même jour avec deux corrections : cause de perte conservée quand la demande quitte « Perdu » ; canal non renseigné pour les demandes existantes dont l'origine n'est pas établie. Lot 1 mis en œuvre sur la branche de travail et la preview seulement (état et écarts : § 10) ; lot 2 soumis à une validation séparée. Recentrage du 25/12/2026 : lot 1 non validé ; périmètre recentré et option A validés le même jour (`docs/rfq/recentrage-perimetre.md`). Ce plan reste la trace du lot 1 : seuls le formulaire public et sa validation (§ 2 à 4 pour les champs Statut fichier, Délai et Date souhaitée) sont conservés ; le reste est reporté au futur chantier Dolibarr. Aucun merge dans `main`, aucune modification de la production ni de GA4/GTM.

Exclus : CRM, ERP, scoring, historique complexe, automatisation commerciale. Les neuf statuts, les rôles, les permissions existantes, le moteur de devis unifié et les données existantes restent inchangés.

## 1. Lots

| Lot | Contenu                                                                                                                               | Prérequis                                                                     |
| --- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 1   | Guide de traitement, champs de l'admin, formulaire public simplifié, validation serveur, une migration additive, tests, documentation | Validation de ce plan                                                         |
| 2   | Notification interne vers `sales@printcom.ma` (D8 amendé)                                                                             | Lot 1 ; boîte d'envoi Titan, accord pour la dépendance et les variables (§ 7) |

## 2. Schéma cible de la collection « Demandes de devis »

Champs existants conservés tels quels : référence, statut (neuf valeurs), identifiant d'envoi, nom, entreprise, e-mail, téléphone, besoin, produits demandés (lignes et quantités), produit, configuration historique, page d'origine, page d'arrivée, site d'origine. Le champ « Contexte » (relation vers les étiquettes) est conservé avec ses données et devient la qualification interne de l'équipe.

### Nouveaux champs

| Champ (nom technique) | Libellé dans l'admin | Type                 | Valeurs (libellé — valeur stockée)                                                                                                                                                                                                                                                                           | Rempli par                          | Obligatoire                                                                                                                       |
| --------------------- | -------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `fileStatus`          | Statut fichier       | Liste                | Fichiers prêts — `pret` ; En préparation — `en-preparation` ; Besoin d'accompagnement — `accompagnement` ; Indéterminé — `indetermine`                                                                                                                                                                       | Prospect (formulaire) ; équipe      | Non                                                                                                                               |
| `timing`              | Délai                | Liste                | Pas de date définie — `aucune-date` ; Dès que possible — `des-que-possible` ; J'ai une date précise — `date-precise`                                                                                                                                                                                         | Prospect ; équipe                   | Non                                                                                                                               |
| `desiredDate`         | Date souhaitée       | Date (jour seul)     | —                                                                                                                                                                                                                                                                                                            | Prospect (si date précise) ; équipe | Non                                                                                                                               |
| `internalNotes`       | Notes internes       | Texte long           | —                                                                                                                                                                                                                                                                                                            | Équipe                              | Non                                                                                                                               |
| `lossReason`          | Cause de perte       | Liste                | Prix — `prix` ; Délai — `delai` ; Faisabilité technique — `faisabilite-technique` ; Concurrent retenu — `concurrent-retenu` ; Conditions commerciales — `conditions-commerciales` ; Projet abandonné — `projet-abandonne` ; Absence de réponse — `absence-reponse` ; Autre — `autre` ; Inconnue — `inconnue` | Équipe                              | Oui au statut « Perdu » ; dernière cause conservée si le statut change                                                            |
| `channel`             | Canal de réception   | Liste, lecture seule | Formulaire du site — `site` ; E-mail — `email`                                                                                                                                                                                                                                                               | Serveur                             | Pour toute nouvelle demande (rempli automatiquement) ; non renseigné pour une demande antérieure dont l'origine n'est pas établie |
| `declaredSource`      | Source déclarée      | Liste                | Google — `google` ; LinkedIn — `linkedin` ; Prospection directe — `prospection-directe` ; Recommandation — `recommandation` ; Client existant — `client-existant` ; Autre — `autre` ; Inconnue — `inconnue`                                                                                                  | Équipe                              | Non                                                                                                                               |

Les libellés sont ceux des arbitrages du 25/12/2026, avec une majuscule initiale. Les valeurs stockées sont stables : renommer un libellé ne demande aucune migration ; ajouter une valeur demande une migration additive.

### Trois notions d'origine, distinctes dans l'admin

| Notion                          | Champs                                                     | Origine                                                       |
| ------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------- |
| Canal de réception              | `channel`                                                  | Serveur : formulaire du site ou saisie de l'équipe            |
| Source d'acquisition déclarée   | `declaredSource`                                           | Équipe, selon ce que déclare le prospect                      |
| Attribution technique existante | Page d'origine, page d'arrivée, site d'origine (inchangés) | Navigateur, demandes du site seulement ; vides pour un e-mail |

### Présentation dans l'admin

- **Colonne latérale** : Référence, Statut, Cause de perte (affichée au statut « Perdu » ou dès qu'une cause est renseignée), Canal de réception, Source déclarée, puis l'attribution technique et le produit.
- **Zone principale** : coordonnées ; besoin ; réponses du prospect (Statut fichier, Délai, Date souhaitée) ; produits demandés ; qualification interne (étiquettes) ; Notes internes.
- **Liste** : colonnes Référence, Entreprise, Produit, Statut, Canal, Date ; filtres natifs par statut, canal, cause et source.

Descriptions d'aide, sans changement de schéma :

- sous le Statut, renvoi au guide de traitement ;
- sous la qualification interne : « Réservée à l'équipe : statut fichier, quantité et délai selon la taxonomie (Gabarit requis, BAT requis…). Ne constitue pas une promesse de délai. »

## 3. Migration additive `phase05_rfq_qualification`

Générée par Payload (`pnpm payload migrate:create`) et relue. Payload régénère `payload-types.ts`.

```sql
CREATE TYPE "public"."enum_quote_requests_file_status" AS ENUM('pret', 'en-preparation', 'accompagnement', 'indetermine');
CREATE TYPE "public"."enum_quote_requests_timing" AS ENUM('aucune-date', 'des-que-possible', 'date-precise');
CREATE TYPE "public"."enum_quote_requests_loss_reason" AS ENUM('prix', 'delai', 'faisabilite-technique', 'concurrent-retenu', 'conditions-commerciales', 'projet-abandonne', 'absence-reponse', 'autre', 'inconnue');
CREATE TYPE "public"."enum_quote_requests_channel" AS ENUM('site', 'email');
CREATE TYPE "public"."enum_quote_requests_declared_source" AS ENUM('google', 'linkedin', 'prospection-directe', 'recommandation', 'client-existant', 'autre', 'inconnue');
ALTER TABLE "quote_requests" ADD COLUMN "file_status" "enum_quote_requests_file_status";
ALTER TABLE "quote_requests" ADD COLUMN "timing" "enum_quote_requests_timing";
ALTER TABLE "quote_requests" ADD COLUMN "desired_date" timestamp(3) with time zone;
ALTER TABLE "quote_requests" ADD COLUMN "internal_notes" varchar;
ALTER TABLE "quote_requests" ADD COLUMN "loss_reason" "enum_quote_requests_loss_reason";
ALTER TABLE "quote_requests" ADD COLUMN "declared_source" "enum_quote_requests_declared_source";
-- Aucun remplissage : canal non renseigné pour les demandes existantes (correction du 25/12/2026).
ALTER TABLE "quote_requests" ADD COLUMN "channel" "enum_quote_requests_channel";
```

- **Aucune donnée existante modifiée.** Aucune colonne, table ni relation supprimée ; les étiquettes de contexte déjà liées restent en place.
- **Canal des demandes existantes : non renseigné** (correction du propriétaire du 25/12/2026). Leur origine ne peut pas être établie avec certitude : l'identifiant d'envoi n'en est pas une preuve exclusive, car le script de contrôle `verify-content` en crée aussi. La colonne accepte donc l'absence de valeur ; le hook garantit un canal à toute nouvelle demande.
- **Retour arrière** (`down`) : suppression des sept colonnes et des cinq types ; seules les valeurs saisies dans les nouveaux champs seraient perdues.
- **Où et quand** :
  - la collection n'a pas de versions, donc aucune table de versions n'est concernée ;
  - preview : migration appliquée au déploiement de la branche (`pnpm run ci`), sur la seule base de la preview ;
  - production : avec le lancement global seulement, dans l'ordre des migrations de la Phase 05.
- **Date souhaitée** : enregistrée à midi UTC du jour choisi, ce qui évite tout décalage d'affichage dû au fuseau horaire.

## 4. Règles de validation et règles serveur

### Endpoint public (`POST /demande-de-devis/envoyer`)

Règles existantes inchangées :

- ouverture du devis, origine, type et taille du corps, anti-robot, idempotence ;
- nom, entreprise et e-mail obligatoires ;
- besoin obligatoire (10 caractères) seulement sans produit ;
- 30 produits publiés au plus, quantité de 40 caractères au plus par ligne.

| Donnée reçue                                                                           | Règle                                                                                                                                                                                                                                      |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `fileStatus`                                                                           | Facultatif ; une des quatre valeurs, sinon refus 422 sur ce champ                                                                                                                                                                          |
| `timing`                                                                               | Facultatif ; une des trois valeurs, sinon refus 422                                                                                                                                                                                        |
| `desiredDate`                                                                          | Lue seulement si `timing` vaut `date-precise`, ignorée sinon. Format `AAAA-MM-JJ`, date réelle du calendrier, pas antérieure au jour de l'envoi (heure de Casablanca), au plus trois ans plus tard (borne technique, § 8). Sinon refus 422 |
| `context` (étiquettes)                                                                 | N'est plus lu : le formulaire public ne propose plus d'étiquettes                                                                                                                                                                          |
| `status`, `internalNotes`, `lossReason`, `channel`, `declaredSource`, tout autre champ | Ignorés : l'endpoint ne transmet qu'une liste fermée de champs                                                                                                                                                                             |

Aucun champ public obligatoire ajouté. Une demande valide aujourd'hui reste valide.

### Règles de la collection (admin, endpoint, scripts)

Appliquées par un hook unique, avec la référence et le statut initial existants :

1. **Création** :
   - référence attribuée ;
   - statut « Nouveau » imposé si le créateur n'est pas de l'équipe ;
   - canal « Formulaire du site » pour l'endpoint, « E-mail » pour une saisie de l'équipe.
2. **Modification** : le canal reprend toujours sa valeur d'origine (immuable, y compris par l'API).
3. **Cause de perte** :
   - obligatoire quand le statut est « Perdu » (message : « Cause de perte obligatoire au statut Perdu ») ;
   - conservée quand la demande quitte ce statut (dernière cause renseignée, correction du 25/12/2026). Elle n'est comptée comme perte active qu'au statut « Perdu » : le comptage mensuel filtre toujours sur le statut, puis sur la cause.
4. **Aucune règle de passage entre statuts** : les transitions sont documentées dans le guide, pas imposées (§ 6).

## 5. Permissions

Inchangées au niveau de la collection :

| Action           | Qui                                                          |
| ---------------- | ------------------------------------------------------------ |
| Lire, modifier   | Équipe (administrateur, éditeur)                             |
| Créer            | Équipe (saisie manuelle) ; endpoint du site par l'API locale |
| Supprimer        | Administrateur seulement                                     |
| API REST anonyme | Refusée                                                      |

Au niveau des champs, en défense en profondeur :

- Notes internes, Cause de perte et Source déclarée sont lisibles et modifiables par l'équipe seulement. Une valeur envoyée par l'endpoint (utilisateur anonyme) est retirée par Payload.
- Le canal est piloté par le hook seul et affiché en lecture seule.
- Le site public ne lit jamais les demandes.

Aucun rôle, champ responsable ni attribution ajouté.

## 6. Formulaire public et guide de l'équipe

### Formulaire (`/demande-de-devis`)

- **« Statut fichier (facultatif) »** : la liste existante, remplacée par les quatre réponses. Premier choix vide « À préciser » (non renseigné, § 8).
- **« Délai (facultatif) »** : les trois réponses, avec le même premier choix vide.
- **« Date souhaitée (facultatif) »** : champ date affiché seulement après « J'ai une date précise », masqué et non envoyé sinon. Les dates passées ne sont pas proposées.
- **Tranche de quantité** : supprimée du formulaire.
- **Inchangés** : quantité facultative par produit et besoin en texte libre.
- **Libellés existants inchangés** : Statut fichier, Délai, À préciser, mention des champs obligatoires.
- **Fonctionnement** :
  - la page ne charge plus les étiquettes depuis la base, ce qui supprime la dépendance à leur publication ;
  - aucun événement GA4 ajouté, `quote_started` et `generate_lead` inchangés.

**Parité preview/production.** Les réponses du formulaire sont définies dans le code : le formulaire est identique partout, quelle que soit la publication des étiquettes. Aucune opération sur les données n'est nécessaire. Les 13 étiquettes restent telles quelles (publiées en production, en brouillon sur la preview) et servent à la qualification interne, où l'équipe voit aussi les brouillons.

### Guide de traitement (`docs/rfq/guide-traitement.md`)

Le guide reprend les définitions et les transitions des neuf statuts (`docs/rfq/ajustements-cibles.md`, § 1), avec « Gagné » = devis accepté, sans assimilation à une commande exécutée ni à un chiffre d'affaires réalisé. Il décrit aussi :

- la saisie manuelle d'une demande reçue par e-mail : le jour de la réception, l'essentiel du besoin seulement, la référence citée dans la réponse, un doublon annulé ;
- l'usage des notes, des causes de perte et des sources déclarées ;
- la consolidation mensuelle des leads par canal.

## 7. Notification interne (lot 2)

Principe autorisé le 25/12/2026 : un e-mail interne vers `sales@printcom.ma`, sans donnée personnelle, sans e-mail automatique au prospect.

### Compatibilité constatée le 25/12/2026

| Point                       | Constat                                                                                                                                                                                                                                            |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Messagerie de `printcom.ma` | Titan Email (MX `mx1.titan.email`, `mx2.titan.email`)                                                                                                                                                                                              |
| Authentification du domaine | SPF `include:spf.titan.email` ; DKIM publié (sélecteur `titan1`) ; DMARC `p=none`. Un envoi par le SMTP de Titan depuis une adresse `@printcom.ma` est authentifié                                                                                 |
| Serveur d'envoi             | `smtp.titan.email`, port 465 (SSL) ou 587 (STARTTLS), avec identifiant et mot de passe d'une boîte ; l'accès des applications tierces doit être activé dans le webmail Titan (mot de passe d'application si la double authentification est active) |
| Vercel                      | Connexions SMTP sortantes autorisées depuis les fonctions Node.js, sauf sur le port 25 ; ports 465 et 587 utilisables                                                                                                                              |
| Limites d'envoi de Titan    | Par boîte et par formule (de l'ordre de 50 à 500 messages par heure vers l'extérieur, davantage vers le même domaine) ; le volume du devis est très inférieur, borné par la limite de débit du formulaire                                          |
| Module Payload              | `@payloadcms/email-nodemailer` 3.97.0, même version que Payload (dépendance : `nodemailer`) ; vérification de connexion au démarrage désactivable                                                                                                  |

**Conclusion : compatible.** Titan ne propose que le SMTP (pas d'API HTTP). Vercel recommande plutôt les fournisseurs à API, mais le SMTP sur 465 ou 587 est pris en charge ; pour quelques messages par jour, il évite un nouveau prestataire.

### Conception

- **Envoi** : depuis l'endpoint, seulement après la création réussie d'une demande (réponse 201), avec `after()` de Next.js. Le visiteur reçoit sa confirmation sans attendre ; Vercel garde la fonction active jusqu'à la fin de l'envoi.
- **Exclusions** : aucun envoi pour un renvoi idempotent (200), une saisie de l'équipe ou une erreur.
- **Message** :
  - objet : « Nouvelle demande de devis DV-… » ;
  - corps : la référence, le nombre de produits (ou « demande générale »), la page d'origine et le lien vers la demande dans l'admin ;
  - aucun nom, entreprise, e-mail, téléphone ni besoin.
- **Échec** :
  - délais de connexion bornés (environ 10 secondes) ;
  - erreur journalisée par son seul type ;
  - aucune nouvelle tentative ;
  - la demande reste dans l'admin, seule source de vérité. La consultation quotidienne des demandes « Nouveau » reste la règle.
- **Activation** :
  - module branché seulement si les variables SMTP sont présentes, sinon fonctionnement actuel ;
  - notification seulement si l'adresse destinataire est définie.
- **Variables serveur, jamais `NEXT_PUBLIC_*`** : hôte, port, identifiant et mot de passe SMTP, adresse d'expédition, adresse destinataire de la notification. Le mot de passe est saisi par le propriétaire dans Vercel ; il n'est jamais écrit dans Git, les journaux ni les rapports.
- **Effet secondaire** : les e-mails de l'admin (« mot de passe oublié »), aujourd'hui seulement écrits dans les journaux, partiraient réellement depuis la même adresse.
- **Sécurité** : une boîte d'envoi dédiée, avec son propre mot de passe, limite l'exposition en cas de fuite, plutôt que la boîte `sales@`.

### Prérequis du propriétaire

1. Créer dans Titan une boîte d'envoi dédiée (adresse à choisir) et y activer l'accès des applications tierces.
2. Accord pour la dépendance `@payloadcms/email-nodemailer`.
3. Saisir les identifiants dans les variables Vercel de la preview ; celles de la production seulement au lancement, avec accord.
4. Destinataire sur la preview : `sales@printcom.ma` ou une adresse de test.
5. Accord pour un envoi de test sur la preview. La demande de test sera nettoyée avec les autres avant le lancement.

À la mise en œuvre : amendement de D8 dans le CDC (T9, Partie V), README et CLAUDE.md.

## 8. Points résiduels (décisions du 25/12/2026)

| #   | Point                                                                                                                                                               | Décision                                                                                                              |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| P1  | Premier choix vide « À préciser » dans les deux listes : non renseigné, distinct de « Indéterminé » et « Pas de date définie »                                      | Validé : conservé                                                                                                     |
| P2  | Borne technique de la date souhaitée : trois ans au plus après l'envoi (contre les saisies erronées, sans portée commerciale)                                       | Validé : trois ans                                                                                                    |
| P3  | Les 13 étiquettes de la Partie III, et pas seulement « Gabarit requis » et « BAT requis », deviennent la qualification interne de l'équipe ; aucune n'est supprimée | Validé                                                                                                                |
| P4  | Canal attribué automatiquement (site ou e-mail) plutôt que choisi par l'équipe, puisque seule la saisie des e-mails est autorisée                                   | Validé                                                                                                                |
| P5  | Cause de perte effacée si la demande quitte « Perdu »                                                                                                               | Corrigé : dernière cause conservée, obligatoire au statut « Perdu », comptée comme perte active seulement à ce statut |

## 9. Tests et contrôles

**Tests unitaires** (`pnpm test`) :

1. **Validation du devis** (`src/lib/quote/validate.test.ts`) :
   - valeurs acceptées et refusées pour le statut fichier et le délai ;
   - date souhaitée : acceptée seulement avec « date précise », format, date impossible (31/02), date passée, au-delà de trois ans, jour même accepté ;
   - étiquettes, statut et champs internes ignorés ;
   - une demande minimale d'aujourd'hui reste valide.
2. **Règles de qualification** (nouveau module pur `src/lib/quote/qualification.ts` et son test) :
   - listes et libellés identiques aux arbitrages, dans l'ordre ;
   - canal à la création et immuable ensuite, y compris l'absence de valeur d'une demande antérieure ;
   - cause exigée au statut « Perdu » et conservée en le quittant.
3. **Message de notification** (lot 2) : construit seulement à partir de la référence, du nombre de produits, de la page d'origine et du lien ; aucune donnée personnelle possible.

**Intégration** (`pnpm verify:content`, base locale neuve) :

1. Création anonyme par l'API locale : canal « site », statut « Nouveau », champs internes retirés.
2. Création par l'équipe : canal « e-mail » ; tentative de changement du canal sans effet.
3. « Perdu » sans cause refusé, avec cause accepté ; retour à « Négociation » : cause conservée.
4. Étiquettes de contexte existantes conservées après modification.

**Contrôles locaux** :

- `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build` ;
- migration sur une base neuve et sur la base locale existante : colonnes ajoutées, canal non renseigné pour les demandes existantes, relations intactes (comptages avant et après) ;
- formulaire en mode production avec Playwright :
  - options exactes, plus de tranche de quantité ;
  - date affichée seulement pour une date précise ;
  - envoi local enregistré avec les bonnes valeurs ;
  - date refusée par l'API ;
  - étiquettes en brouillon sélectionnables par l'équipe dans l'admin.

**Preview** :

- déploiement réussi ;
- colonnes et valeurs vérifiées en lecture seule sur la base de la preview, demandes existantes inchangées ;
- formulaire contrôlé sans envoi ;
- `pnpm seo:check` sans régression ;
- événements GA4 inchangés ;
- relecture de l'admin par le propriétaire.

**Documentation à la mise en œuvre** :

- CDC : T8 (modèle), T9 (formulaire), T15 (leads par canal, `generate_lead` limité au site), Partie III (note d'usage des étiquettes), Partie V ;
- README (guide de l'admin), CLAUDE.md ;
- fiche données personnelles : notes, canal, source déclarée, réponses et date souhaitée ;
- guide de traitement.

## 10. État du lot 1 (25/12/2026)

Lot 1 mis en œuvre sur la branche de travail, preview uniquement. Lot 2 non commencé.

Réalisé :

- listes fermées et règles pures : `src/lib/quote/qualification.ts` (tests `qualification.test.ts`) ;
- collection : champs du § 2, accès des champs du § 5, hook de canal, contrôle de la cause de perte ;
- migration `20261225_162820_phase05_rfq_qualification` : cinq types et sept colonnes facultatives, sans remplissage ni valeur par défaut ;
- endpoint et validation (§ 4) ; formulaire public (§ 6) ; lecture des tags retirée de la page et de la couche de données ;
- guide `docs/rfq/guide-traitement.md` ; CDC, README, CLAUDE.md et fiche données personnelles mis à jour.

Écarts par rapport au plan, sans effet sur les décisions :

1. **Cause de perte contrôlée par un hook de collection** (avant validation) plutôt que par la validation du champ : Payload ne valide pas un champ absent d'une modification partielle par l'API. Même règle et même message, contrôle plus sûr ; l'erreur s'affiche sous le champ dans l'admin.
2. **Script `verify-content`** : deux comptages périmés depuis le référentiel technique V2 du 23/12/2026 (33 termes, 558 relations validées) corrigés pour que le script passe à nouveau sur une base neuve. Aucun changement de données.
3. **Libellés** avec apostrophe typographique (« Besoin d’accompagnement », « J’ai une date précise »), comme le reste de l'interface.
4. **Formulaire** : Statut fichier et Délai sur deux colonnes en desktop, Date souhaitée sous Délai ; une colonne sur mobile.
5. **Format de la date** : le sélecteur natif du navigateur affiche la date dans la langue du navigateur du visiteur.
