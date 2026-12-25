# Guide de traitement des demandes de devis

> **Reporté au futur chantier Dolibarr (RFQ recentré, décision du propriétaire du 25/12/2026).** Ce guide n'a aucun effet sur le site : les champs qu'il décrit (cause de perte, canal de réception, source déclarée, notes internes, qualification interne par tags) n'existent pas dans l'admin. Il est conservé comme document d'entrée du chantier Dolibarr. Référence : `docs/rfq/recentrage-perimetre.md`.

Document de l'équipe commerciale, remis avec le lot 1 de la RFQ Commercial Qualification (arbitrages du propriétaire du 25/12/2026, `docs/rfq/ajustements-cibles.md` § 7, plan `docs/rfq/plan-implementation.md`).

L'admin Payload (**Commercial > Demandes de devis**) est le registre unique des demandes, quel que soit leur canal. Ce n'est ni un CRM ni un ERP : pas de workflow imposé, pas de scoring, pas de relance automatique. Les règles ci-dessous sont des consignes de l'équipe. Le logiciel ne contrôle qu'une seule règle : la cause de perte au statut « Perdu ».

Le site n'affiche aucun prix, délai ni engagement. Aucune réponse du prospect n'est une promesse de Printcom.

## 1. Statuts

Neuf statuts, inchangés. Chaque statut a une définition et des suites possibles. Le logiciel n'impose aucune transition.

| Statut       | Définition                                                                                                                                                          | Entrée                                     | Suites possibles                      | Final |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ------------------------------------- | ----- |
| Nouveau      | Demande enregistrée, pas encore examinée                                                                                                                            | Automatique (site) ou saisie de l'équipe   | Qualifié, Non qualifié, Annulé        | Non   |
| Qualifié     | Besoin compris et recevable (professionnel, dans l'offre Print ou Expo) ; informations suffisantes pour établir un devis, complétées au besoin auprès du prospect   | Premier examen ou échange de qualification | Devis envoyé, Différé, Annulé         | Non   |
| Devis envoyé | Proposition commerciale transmise au prospect, hors site                                                                                                            | Envoi du devis                             | Négociation, Gagné, Perdu, Différé    | Non   |
| Négociation  | Retour du prospect sur le devis ; ajustement en cours (une nouvelle version du devis reste dans ce statut)                                                          | Retour du prospect                         | Gagné, Perdu, Différé                 | Non   |
| Gagné        | Devis accepté par le prospect                                                                                                                                       | Accord du prospect                         | Aucune                                | Oui   |
| Perdu        | Devis refusé, concurrent retenu ou sans suite après relances. Seulement après un devis envoyé ; cause obligatoire                                                   | Refus ou absence de suite                  | Aucune                                | Oui   |
| Différé      | Projet reporté par le prospect, à reprendre plus tard                                                                                                               | Report annoncé                             | Qualifié, Devis envoyé, Perdu, Annulé | Non   |
| Non qualifié | Demande non recevable avant tout devis : hors cible (particulier, hors offre), sollicitation commerciale, ou informations impossibles à obtenir malgré les relances | Premier examen ou qualification sans issue | Aucune                                | Oui   |
| Annulé       | Demande retirée par le prospect avant devis, doublon ou erreur de saisie. Un doublon est annulé, jamais supprimé, pour garder sa référence                          | Retrait, doublon, erreur                   | Aucune                                | Oui   |

Repères :

- « Gagné » signifie **devis accepté**. Ce n'est ni une commande exécutée ni un chiffre d'affaires réalisé.
- « Perdu » suppose un devis envoyé. « Non qualifié » et « Annulé » interviennent avant tout devis.
- « Non qualifié » est une décision de Printcom. « Annulé » vient du prospect ou corrige une erreur.
- Une demande n'est jamais supprimée pour la retirer du suivi : elle prend un statut final. La suppression reste réservée à l'administrateur.

## 2. Fiche d'une demande

| Zone                         | Champs                                                                                  | Rempli par                              | Visible par                                 |
| ---------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------- | ------------------------------------------- |
| Coordonnées                  | Nom, Entreprise, Email (obligatoires), Téléphone                                        | Prospect (site) ou équipe (e-mail)      | Équipe                                      |
| Besoin                       | Message, Produits demandés (quantité facultative par ligne)                             | Prospect ou équipe                      | Équipe                                      |
| Réponses du prospect         | Statut fichier, Délai, Date souhaitée                                                   | Prospect (facultatif) ou équipe         | Équipe                                      |
| Qualification interne (tags) | Statut fichier, quantité et délai selon la taxonomie, dont Gabarit requis et BAT requis | Équipe                                  | Équipe                                      |
| Notes internes               | Texte libre                                                                             | Équipe                                  | Équipe seulement                            |
| Suivi (colonne de droite)    | Référence, Statut, Cause de perte, Canal de réception, Source déclarée                  | Serveur (référence, canal) ou équipe    | Équipe seulement pour la cause et la source |
| Attribution technique        | Produit, Page d'origine, Page d'arrivée, Site d'origine                                 | Automatique, demandes du site seulement | Équipe                                      |

### Réponses du prospect

Trois questions facultatives du formulaire public :

- **Statut fichier** : Fichiers prêts, En préparation, Besoin d'accompagnement, Indéterminé.
- **Délai** : Pas de date définie, Dès que possible, J'ai une date précise.
- **Date souhaitée** : proposée seulement après « J'ai une date précise ». Ni passée ni plus de trois ans plus tard (borne technique contre les erreurs de saisie).

Ce sont des déclarations du prospect, jamais des engagements de Printcom. Vide signifie « non répondu ». L'équipe peut les compléter après un échange.

### Qualification interne (tags)

Les 13 tags de la taxonomie (Partie III) restent disponibles pour l'équipe, brouillons compris. Ils ne sont plus proposés au visiteur.

- Statut fichier : Fichier prêt, Fichier à contrôler, Adaptation nécessaire, Création nécessaire, Gabarit requis, BAT requis.
- Quantité : Petite série, Série intermédiaire, Volume important (seuils `[À CONFIRMER]` par le propriétaire).
- Délai : Standard, Prioritaire, Urgent, Date impérative.

### Notes internes

Un seul champ, sans historique automatique. Convention : une ligne par échange, « date — initiales — note », la plus récente en bas. Exemples d'usage : relance, objection, précision technique, raison d'un doublon.

Données personnelles : ne noter que ce qui sert au traitement de la demande. Pas de jugement sur la personne, pas de donnée sensible, pas de copie intégrale d'un fil d'e-mails.

### Cause de perte

Liste fermée : Prix, Délai, Faisabilité technique, Concurrent retenu, Conditions commerciales, Projet abandonné, Absence de réponse, Autre, Inconnue.

- **Obligatoire au statut « Perdu »** : l'enregistrement est refusé sans cause (« Cause de perte obligatoire au statut Perdu. »).
- **Conservée** si la demande quitte « Perdu » (reprise du projet) : c'est la dernière cause renseignée. Elle reste visible mais **n'est pas une perte active**.
- Une perte se compte **seulement au statut « Perdu »** : filtrer d'abord sur le statut, puis lire la cause.
- « Autre » : préciser dans les notes. « Inconnue » : le prospect n'a pas donné de raison.

### Canal de réception

Rempli par le serveur, non modifiable :

- **Formulaire du site** : demande envoyée depuis `/demande-de-devis`.
- **E-mail** : demande saisie par l'équipe dans l'admin.
- **Vide** : demande enregistrée avant le 25/12/2026, dont l'origine n'est pas établie. La valeur n'est jamais complétée après coup.

### Source déclarée

Comment le prospect dit avoir connu Printcom : Google, LinkedIn, Prospection directe, Recommandation, Client existant, Autre, Inconnue. Facultative, remplie par l'équipe quand le prospect l'indique, quel que soit le canal.

- **Inconnue** : la question a été posée, sans réponse.
- **Vide** : la question n'a pas été posée.

Aucune question n'est ajoutée au formulaire public. La source déclarée ne remplace pas l'attribution technique.

### Trois notions d'origine, à ne pas confondre

| Notion                | Question                                    | Qui la remplit     | Exemple                                                          |
| --------------------- | ------------------------------------------- | ------------------ | ---------------------------------------------------------------- |
| Canal de réception    | Par où la demande est-elle arrivée ?        | Serveur            | E-mail                                                           |
| Source déclarée       | Comment le prospect a-t-il connu Printcom ? | Équipe             | Recommandation                                                   |
| Attribution technique | Quelles pages du site ont précédé l'envoi ? | Automatique (site) | Page d'arrivée `/catalogue/goodies`, site d'origine `google.com` |

## 3. Saisir une demande reçue par e-mail

1. Enregistrer la demande **le jour de sa réception** : **Créer** dans Commercial > Demandes de devis.
2. Renseigner Nom, Entreprise et Email (obligatoires, règle B2B), et le Téléphone s'il est fourni.
3. Coller dans « Message » l'essentiel du besoin, pas tout le fil d'e-mails.
4. Ajouter les produits dans « Produits demandés » s'ils sont identifiés, avec la quantité si elle est indiquée.
5. Compléter les réponses du prospect et la source déclarée si elles sont connues.
6. Enregistrer : la référence `DV-…` est attribuée et le canal passe à « E-mail ».
7. Répondre au prospect en citant la référence.
8. Doublon (même prospect par e-mail et par le formulaire) : garder une seule demande active, passer l'autre au statut « Annulé » et indiquer la référence conservée dans les notes.

Aucune lecture de boîte e-mail ni importation automatique. Une saisie manuelle n'émet pas d'événement GA4.

## 4. Consolidation mensuelle

Pilotage réduit à deux KPI (arbitrage du 20/12/2026) : trafic organique et leads. Aucun tableau de bord, CRM, suivi financier ni calcul de rentabilité.

- **Leads du mois** : liste des demandes filtrée sur « Créé(e) à » dans le mois, tous canaux, détaillée par canal (Formulaire du site, E-mail, vide pour les demandes antérieures au 25/12/2026).
- **Conversions du site (GA4)** : événement `generate_lead`, émis seulement pour les envois du site acceptés et après consentement. L'écart avec le nombre de leads de l'admin est attendu (saisies par e-mail, refus du consentement).
- **Lecture qualitative, facultative** : demandes au statut « Perdu » et leurs causes ; sources déclarées. Ce ne sont pas des KPI supplémentaires.

## 5. Ce que le site ne fait pas

- Aucun e-mail automatique au prospect.
- Aucune notification de nouvelle demande pour l'instant (D8 : notification dans l'admin). La notification interne vers `sales@printcom.ma`, sans donnée personnelle, fait l'objet d'un lot séparé, soumis à une validation distincte du propriétaire.
- Aucune transition, relance, attribution ni échéance automatique.
- La conservation des données relève du chantier juridique ; le nettoyage des demandes de test, du chantier de lancement.
