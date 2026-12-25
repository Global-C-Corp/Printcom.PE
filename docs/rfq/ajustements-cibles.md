# RFQ Commercial Qualification — étude des ajustements ciblés

> **RFQ recentré (25/12/2026).** Le périmètre a été recentré sur les responsabilités du site : seule la simplification du formulaire public (axe 5) est mise en œuvre. Les axes 1 à 3 (statuts documentés, notes et causes de perte, saisie des e-mails, canal et source) sont reportés au futur chantier Dolibarr ; l'axe 4 (D8) relève du lot 2, non commencé. Référence : `docs/rfq/recentrage-perimetre.md`.

Décision du propriétaire du 25/12/2026, après l'état des lieux (`docs/rfq/qualification-etat-des-lieux.md`) : le chantier n'est pas limité aux procédures hors site. L'étude d'ajustements ciblés du RFQ existant est autorisée, sans transformer Payload en CRM.

Doctrine : **réduire l'effort du client sans réduire la rigueur commerciale.** Exclus : CRM, ERP, scoring, pipeline supplémentaire, automatisation complexe. La conservation des données relève du chantier juridique ; le nettoyage des demandes de test relève du chantier de lancement.

Ce document est une **étude**. Aucun code, schéma, donnée ni statut n'a été modifié. Chaque axe présente la solution minimale, son intérêt commercial, son impact technique et ses implications sur le CDC ; les arbitrages sont regroupés au § 6.

## 1. Définition opérationnelle des neuf statuts

### Solution minimale

Valider une définition et des règles de passage pour chacun des neuf statuts existants, sans en ajouter, en retirer ni les renommer. Les règles sont des **consignes de l'équipe** et ne sont pas imposées par le logiciel : aucun workflow. Une seule règle serait contrôlée par le serveur, celle de l'axe 2 (cause obligatoire pour « Perdu »).

| Statut       | Définition proposée                                                                                                                                                     | Entrée                                     | Suites possibles                      | Final |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ------------------------------------- | ----- |
| Nouveau      | Demande enregistrée, pas encore examinée                                                                                                                                | Automatique (site) ou saisie de l'équipe   | Qualifié, Non qualifié, Annulé        | Non   |
| Qualifié     | Besoin compris et recevable (professionnel, dans l'offre Print ou Expo) ; informations suffisantes pour établir un devis, complétées au besoin auprès du prospect       | Premier examen ou échange de qualification | Devis envoyé, Différé, Annulé         | Non   |
| Devis envoyé | Proposition commerciale transmise au prospect, hors site                                                                                                                | Envoi du devis                             | Négociation, Gagné, Perdu, Différé    | Non   |
| Négociation  | Retour du prospect sur le devis ; ajustement en cours (une nouvelle version du devis reste dans ce statut)                                                              | Retour du prospect                         | Gagné, Perdu, Différé                 | Non   |
| Gagné        | Devis accepté par le prospect. Ni une commande ni un chiffre d'affaires (CDC Partie I §3)                                                                               | Accord du prospect                         | Aucune                                | Oui   |
| Perdu        | Devis refusé, concurrent retenu ou sans suite après relances. **Seulement après un devis envoyé** ; cause obligatoire (axe 2)                                           | Refus ou absence de suite                  | Aucune                                | Oui   |
| Différé      | Projet reporté par le prospect, à reprendre plus tard                                                                                                                   | Report annoncé                             | Qualifié, Devis envoyé, Perdu, Annulé | Non   |
| Non qualifié | Demande non recevable **avant tout devis** : hors cible (particulier, hors offre), sollicitation commerciale, ou informations impossibles à obtenir malgré les relances | Premier examen ou qualification sans issue | Aucune                                | Oui   |
| Annulé       | Demande retirée par le prospect avant devis, doublon ou erreur de saisie. Un doublon est annulé, jamais supprimé, pour garder sa référence                              | Retrait, doublon, erreur                   | Aucune                                | Oui   |

Distinctions clés : « Perdu » suppose un devis envoyé ; « Non qualifié » et « Annulé » interviennent avant. « Non qualifié » est une décision de Printcom, « Annulé » une initiative du prospect ou une correction.

### Intérêt commercial

Une même lecture des statuts dans toute l'équipe. Comptages mensuels fiables (demandes, devis envoyés, issues) ; causes de perte rattachées aux seuls devis réellement envoyés.

### Impact technique

Aucun schéma ni migration. Optionnel : une description courte sous le champ « Statut » de l'admin, renvoyant au guide de l'équipe (texte d'interface, sans migration). Le guide de traitement est un document du dépôt (`docs/rfq/`), remis à l'équipe.

### Implications CDC

Partie I §5 : le pipeline « proposé » devient le pipeline défini, sans changement de valeur. Partie V : nouvelle ligne de décision. Statuts, rôles et permissions de l'étape 2 inchangés.

## 2. Notes commerciales internes et causes de perte

### Solution minimale

Deux champs, visibles et modifiables par l'équipe seulement :

1. **Notes internes** : un champ texte unique pour les échanges, les relances et les objections. Convention d'écriture : « date — initiales — note ». Variante plus rigoureuse : un journal de notes dont la date et l'auteur sont remplis automatiquement (voir § 6, A3).
2. **Cause de perte** : une liste fermée, affichée et obligatoire seulement au statut « Perdu », effacée si la demande quitte ce statut. Les précisions vont dans les notes.

La liste des causes relève du propriétaire. Exemples courants du métier, à valider, modifier ou remplacer : prix, délai, faisabilité technique, concurrent retenu, projet abandonné, sans réponse du prospect, autre (précisé dans les notes).

### Intérêt commercial

L'historique de la relation reste attaché à la référence `DV-…` et non dans une boîte e-mail personnelle. Les causes de perte sont comptées chaque mois avec les filtres de la liste, sans tableau de bord (CDC Partie I §5 : « identifier les causes de perte et objections »).

### Impact technique

- Migration additive : deux colonnes facultatives (texte, liste). Aucune donnée existante modifiée.
- Accès aux champs : équipe seulement (même principe que la note interne des médias). Le site ne lit jamais les demandes ; l'endpoint ignore tout champ inconnu, donc un visiteur ne peut pas les remplir.
- Contrôle serveur : cause obligatoire si « Perdu ».
- Variante journal : une table de lignes et un petit hook (date et auteur). L'auteur d'une note sert à la traçabilité ; ce n'est ni un responsable ni une attribution.
- Une nouvelle valeur de cause demandera plus tard une migration additive (liste stockée en type énuméré).

### Implications CDC

- Partie V, étape 2 : la ligne « système actuel conservé » est amendée pour ces deux champs ; l'interdiction d'un champ responsable et d'une attribution est maintenue.
- T8 (modèle « Demandes de devis ») mis à jour.
- Fiche données personnelles : les notes peuvent contenir des données personnelles ; consigne d'écrire seulement ce qui est utile au traitement de la demande. Leur conservation relève du chantier juridique.

## 3. Enregistrement manuel des demandes reçues par e-mail

### Solution minimale

L'admin permet déjà de créer une demande ; elle reçoit une référence `DV-…`. Il manque deux informations, distinctes l'une de l'autre :

1. **Canal de réception** (comment la demande est arrivée) : liste obligatoire « Formulaire du site » ou « E-mail ».
   - Rempli par le serveur, jamais par le visiteur : toute demande du site reçoit « Formulaire du site ».
   - Une saisie de l'équipe ne peut pas prendre cette valeur.
   - Non modifiable après la création.
   - Les demandes existantes reçoivent « Formulaire du site », ce qui correspond à leur origine.
2. **Source d'acquisition déclarée** (comment le prospect a connu Printcom) : liste fermée facultative, remplie par l'équipe quand le prospect l'indique, quel que soit le canal. Elle complète l'origine technique déjà enregistrée pour le site (page d'arrivée, site d'origine), qui reste vide pour un e-mail. La liste relève du propriétaire ; aucune question n'est ajoutée au formulaire.

Procédure associée, hors logiciel :

- enregistrer la demande le jour de sa réception ;
- coller dans « Besoin » l'essentiel de la demande, pas tout le fil d'e-mails ;
- répondre au prospect en citant la référence ;
- annuler un doublon (même prospect par e-mail et par le formulaire) en le signalant dans les notes.

### Intérêt commercial

- Toutes les demandes sont dans un seul registre, avec une référence et un statut.
- Les leads comptés (T15) couvrent tous les canaux.
- La distinction canal/source montre si les e-mails viennent du site, de recommandations ou de clients existants, sans demander d'effort au client.

### Impact technique

- Migration additive : canal (obligatoire, valeur par défaut pour l'existant) et source déclarée (facultative).
- Hook de création : canal imposé selon l'origine (endpoint ou équipe) et verrouillé ensuite.
- Colonne « Canal » ajoutée à la liste de l'admin ; filtre natif.
- Nom, entreprise et e-mail restent obligatoires (règle B2B).
- Une saisie manuelle n'émet pas `generate_lead` : GA4 ne mesure que les conversions du site. Aucune lecture de boîte e-mail, aucune importation automatique.

### Implications CDC

- T15 : leads = demandes enregistrées dans l'admin, tous canaux, distinguées par canal ; `generate_lead` = conversions du site seulement. L'écart entre les deux chiffres est attendu.
- T9 et T8 mis à jour ; Partie V : nouvelle ligne.
- Fiche données personnelles : demandes reçues par e-mail et source déclarée.
- Stockage des UTM toujours reporté.

## 4. Réexamen de D8 (notification des nouvelles demandes)

État actuel (T9, confirmé le 20/12/2026) : « Notification dans l'admin seulement, sans e-mail ni fournisseur ». En pratique, une nouvelle demande apparaît en tête de liste au statut « Nouveau ». Aucun compteur, aucune alerte. Aucun service d'e-mail n'est configuré dans Payload : les e-mails de l'admin (« mot de passe oublié ») ne partent pas.

### Solution minimale

**Un e-mail interne par nouvelle demande reçue du site**, envoyé à `sales@printcom.ma` :

- **Contenu** : la référence, le nombre de produits et le lien vers la demande dans l'admin. **Aucune donnée personnelle** (ni nom, ni entreprise, ni message) : la demande se lit dans l'admin, seule source de vérité.
- **Moment d'envoi** : après l'enregistrement et la réponse au visiteur, sans retarder sa confirmation. Un échec d'envoi ne bloque rien et n'est journalisé que par son type d'erreur.
- **Périmètre** : production seulement, ou une adresse de test sur la preview. Aucun envoi pour une saisie manuelle. Aucun accusé de réception au prospect : celui-ci demanderait un texte commercial et juridique et n'est pas proposé.

Si D8 est maintenu, l'alternative sans fournisseur est un compteur « Nouvelles demandes : N » sur le tableau de bord de l'admin. Il rend la file visible mais ne prévient personne : le délai de prise en charge dépend toujours de la consultation de l'admin.

### Intérêt commercial

Prise en charge rapide sans surveiller l'admin. Le délai de première réponse est souvent décisif dans une demande de devis B2B. Aucun engagement public de délai n'est créé.

### Impact technique

| Élément     | Détail                                                                                                                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fournisseur | À choisir. Recommandé : le serveur d'envoi (SMTP) de la messagerie existante de `printcom.ma`, sans nouveau prestataire. Autre possibilité : un service d'envoi transactionnel (nouveau prestataire, enregistrements DNS) |
| Dépendance  | Adaptateur officiel Payload `@payloadcms/email-nodemailer` (accord requis, CLAUDE.md). Il rendrait aussi fonctionnels les e-mails de l'admin (« mot de passe oublié »)                                                    |
| Secrets     | Identifiants d'envoi dans les variables Vercel (preview et production), jamais dans Git ; modification des variables de production soumise à accord                                                                       |
| Code        | Envoi déclenché par l'endpoint du devis après création ; aucune modification du schéma                                                                                                                                    |
| Volume      | Borné par la limite de débit existante et l'anti-robot                                                                                                                                                                    |
| Lien        | Vérification de délivrabilité de `sales@printcom.ma`, déjà prévue avant le lancement                                                                                                                                      |
| Coût        | Nul avec la messagerie existante si l'envoi SMTP est inclus ; toute offre payante soumise à accord                                                                                                                        |
| Données     | Aucune donnée de prospect transmise au fournisseur d'envoi                                                                                                                                                                |

### Implications CDC

D8 est amendé : la ligne T9 « sans e-mail ni fournisseur » et la ligne Partie V de l'étape 2 (« aucune notification supplémentaire ») sont modifiées. Mises à jour de README et CLAUDE.md. Mesure, GA4 et GTM inchangés.

## 5. Champs de contexte du formulaire et parité preview/production

### Constat

| Liste            | Options montrées au client                                                                                | Problème                                                                                                                         |
| ---------------- | --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Statut fichier   | Fichier prêt, Fichier à contrôler, Adaptation nécessaire, Création nécessaire, Gabarit requis, BAT requis | « Gabarit requis » et « BAT requis » sont des exigences de production déterminées par Printcom, pas un état du fichier du client |
| Quantité (plage) | Petite série, Série intermédiaire, Volume important                                                       | Doublon de la quantité par produit déjà demandée ; seuils non définis                                                            |
| Délai            | Standard, Prioritaire, Urgent, Date impérative                                                            | « Date impérative » sans date                                                                                                    |

### Solution minimale

Aucune étiquette créée, renommée ni supprimée dans la taxonomie (Partie III).

1. **Statut fichier** : quatre options proposées au client (Fichier prêt, Fichier à contrôler, Adaptation nécessaire, Création nécessaire). « Gabarit requis » et « BAT requis » restent dans la taxonomie, à la disposition de l'équipe dans l'admin pour qualifier la demande.
2. **Quantité (plage)** : liste affichée seulement pour une demande sans produit. Avec des produits, la quantité par produit (« si connue ») suffit.
3. **Délai** : quatre options inchangées. Si « Date impérative » est choisie, un champ facultatif « Date souhaitée » apparaît.

Effet pour le client :

- avec des produits : une liste en moins, et deux options techniques en moins dans la liste du fichier ;
- sans produit : la même chose, plus la date possible.

Tout reste facultatif sauf ce qui l'est déjà. L'équipe obtient l'échéance demandée par le CDC (Partie I §5) quand elle existe.

**Parité preview/production.** Les 13 étiquettes sont publiées en production depuis le 19/12/2026 (21 h 13 UTC), après la copie de la base de la preview, où elles sont restées en brouillon. La preview ne montre donc aucune des trois listes. Solution : publier les 13 étiquettes sur la preview seulement, sans toucher à la production. Pas de réinitialisation de la branche de preview, qui détruirait ses données.

### Intérêt commercial

Le client répond à ce qu'il sait (son fichier, sa quantité, sa date) et Printcom détermine le reste. Les informations utiles au chiffrage sont conservées. La recette sur la preview devient représentative du lancement.

### Impact technique

- Choix des options proposées : liste fixe dans le code (les quatre étiquettes du fichier), sans champ ni migration ; les étiquettes ne sont reliées à aucun produit (filtre déjà en place).
- Plage de quantité conditionnelle : formulaire seulement.
- Date souhaitée : migration additive (une colonne date facultative) ; contrôle serveur (date valide, pas antérieure au jour de l'envoi) ; affichage dans l'admin ; tests de validation.
- Parité : publication des 13 étiquettes sur la preview, par l'administrateur dans l'admin ou par un script Payload exécuté sur la seule base de la preview, avec votre accord.
- GA4/GTM : aucun changement.

### Implications CDC

- T9 : champs du formulaire.
- Partie III : note d'usage (« Gabarit requis » et « BAT requis » : qualification par Printcom, non proposés au client), sans changement de la liste des termes.
- Partie V : nouvelle ligne.
- Fiche données personnelles : date souhaitée (donnée commerciale, sans caractère personnel).

## 6. Arbitrages nécessaires avant toute implémentation

| #   | Arbitrage                                                                                                                                                                                                                         | Recommandation                                          |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| A1  | Définitions et règles de passage des neuf statuts (§ 1), notamment : « Perdu » seulement après un devis ; prospect injoignable avant devis = « Non qualifié » ; doublon = « Annulé », jamais supprimé ; « Gagné » = devis accepté | Valider le tableau du § 1                               |
| A2  | Description courte du statut dans l'admin, renvoyant au guide de l'équipe                                                                                                                                                         | Oui                                                     |
| A3  | Notes internes : champ unique (minimal) ou journal daté avec auteur automatique                                                                                                                                                   | Champ unique                                            |
| A4  | Cause de perte : liste fermée, obligatoire au statut « Perdu » ; liste des causes à fournir ou à valider                                                                                                                          | Oui, liste fournie par vous                             |
| A5  | Canal de réception : valeurs « Formulaire du site » et « E-mail » seulement (téléphone exclu sauf décision contraire) ; verrouillé après création                                                                                 | Oui                                                     |
| A6  | Source d'acquisition déclarée : facultative, remplie par l'équipe ; liste fermée à fournir                                                                                                                                        | Oui, liste fournie par vous                             |
| A7  | D8 : maintien (compteur dans l'admin) ou amendement (e-mail interne sans donnée personnelle à `sales@printcom.ma`)                                                                                                                | Amendement                                              |
| A8  | Si A7 = amendement : fournisseur (SMTP de la messagerie existante recommandé), adresse d'expédition, accord pour la dépendance `@payloadcms/email-nodemailer` et pour les variables de production                                 | SMTP existant ; adresse d'expédition à fournir par vous |
| A9  | Formulaire : quatre options du statut fichier, plage de quantité seulement sans produit, date facultative avec « Date impérative »                                                                                                | Oui                                                     |
| A10 | Parité : publication des 13 étiquettes sur la preview, par vous dans l'admin ou par moi (script Payload, preview seulement)                                                                                                       | Par moi, avec votre accord                              |
| A11 | Seuils des plages de quantité                                                                                                                                                                                                     | Sans seuil pour l'instant (`[À CONFIRMER]` maintenu)    |

Ordre de mise en œuvre proposé, après arbitrage, preview exclusivement :

1. **Lot 1, sans code ni schéma** : guide des statuts (A1), publication des étiquettes sur la preview (A10).
2. **Lot 2, une migration additive unique** : notes, cause de perte, canal, source déclarée, date souhaitée ; ajustements de l'admin et du formulaire ; tests ; CDC, README, CLAUDE.md et fiche données personnelles mis à jour.
3. **Lot 3, après A7 et A8** : notification interne, avec vérification de la délivrabilité de `sales@printcom.ma`.

Inchangés dans tous les cas : les neuf statuts, les rôles et permissions, l'absence de champ responsable et d'attribution, le moteur de devis unifié, GA4/GTM et la production.

## 7. Décisions du propriétaire (25/12/2026)

Principe des ajustements ciblés validé. Plan d'implémentation : `docs/rfq/plan-implementation.md`.

Corrections du propriétaire au lancement du lot 1 (25/12/2026), qui remplacent les passages contraires des § 2 et § 3 : la dernière cause de perte est conservée quand la demande quitte « Perdu » (obligatoire à ce statut, perte active seulement à ce statut) ; le canal des demandes existantes reste non renseigné lorsque leur origine ne peut pas être établie. Lot 1 mis en œuvre sur la preview ; guide de l'équipe : `docs/rfq/guide-traitement.md`.

| #   | Décision                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A1  | Neuf statuts conservés ; définitions et transitions documentées, sans workflow logiciel. « Gagné » signifie devis accepté, sans assimilation automatique à une commande exécutée ni à un chiffre d'affaires réalisé                                                                                                                                                                                                                                                                                                         |
| A2  | Inclus dans le guide de traitement ; description courte dans l'admin                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| A3  | Notes commerciales internes ajoutées (champ unique, aucun historique complexe)                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| A4  | Cause de perte obligatoire au statut « Perdu » : Prix, Délai, Faisabilité technique, Concurrent retenu, Conditions commerciales, Projet abandonné, Absence de réponse, Autre, Inconnue                                                                                                                                                                                                                                                                                                                                      |
| A5  | Saisie manuelle des demandes reçues par e-mail autorisée ; canal de réception, source d'acquisition déclarée et attribution technique existante distingués                                                                                                                                                                                                                                                                                                                                                                  |
| A6  | Sources déclaratives : Google, LinkedIn, Prospection directe, Recommandation, Client existant, Autre, Inconnue                                                                                                                                                                                                                                                                                                                                                                                                              |
| A7  | Principe d'une notification interne vers `sales@printcom.ma` autorisé, sans donnée personnelle ni e-mail automatique au prospect ; compatibilité avec la messagerie et Vercel étudiée avant implémentation (plan, § 7)                                                                                                                                                                                                                                                                                                      |
| A8  | Messagerie existante (Titan Email) retenue sous réserve des prérequis du plan                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| A9  | Remplacé : état des fichiers simplifié (fichiers prêts, en préparation, besoin d'accompagnement, indéterminé) ; « Gabarit requis » et « BAT requis » conservés comme informations internes ; tranches de quantité supprimées du formulaire public, quantités facultatives par produit et besoin libre conservés ; délai simplifié (Pas de date définie, Dès que possible, J'ai une date précise) ; date souhaitée facultative si date précise ; aucun champ obligatoire ajouté ; données et relations existantes préservées |
| A10 | Remplacé : parité fonctionnelle rétablie par conception (réponses du formulaire dans le code), sans opération sur les données                                                                                                                                                                                                                                                                                                                                                                                               |
| A11 | Sans objet pour le formulaire public (tranches supprimées) ; seuils toujours `[À CONFIRMER]` pour la qualification interne                                                                                                                                                                                                                                                                                                                                                                                                  |
