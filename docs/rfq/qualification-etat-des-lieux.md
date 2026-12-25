# RFQ Commercial Qualification — état des lieux

Chantier ouvert le 25/12/2026 par le propriétaire, deuxième étape du Commercial & Operational Foundation (après la page Contact, clôturée le 25/12/2026). Objectif : qualifier efficacement les demandes de devis sans augmenter la friction d'achat ni imposer au client de maîtriser les spécifications techniques.

Ce document est une **analyse en lecture seule**. Aucun code, schéma Payload, statut ni donnée n'a été modifié. État décrit : avant le lot 1 du 25/12/2026 (formulaire, champs de l'admin et canal modifiés depuis, voir `docs/rfq/plan-implementation.md` § 10). Contraintes : aucun nouveau CRM, ERP, formulaire, scoring automatisé ni workflow complexe ; preview exclusivement ; aucun merge dans `main`, aucune modification de la production, de GA4 ni de GTM.

Sources : CDC maître (Partie I §3 et §5, Partie II §9, Partie III « Tags contrôlés », T5, T9, T13, T15, T16, Partie V), `src/collections/QuoteRequests.ts`, `src/components/QuoteForm.tsx`, `src/lib/quote/validate.ts`, `src/app/(frontend)/demande-de-devis/`, `src/lib/access.ts`, `src/lib/analytics.ts`, `docs/fiche-donnees-personnelles.md` ; comptages en lecture seule sur les bases (aucune donnée personnelle consultée).

## 0. Cadre du CDC

| Référence                                                                                               | Ce qu'elle fixe                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MOD-011                                                                                                 | Aucun prix affiché ; le devis est le parcours initial                                                                                                                                                                                                                                                                                                                                                                         |
| MOD-012                                                                                                 | Ressources Artwork & Prepress (préparation des fichiers, formats, fonds perdus, résolution, couleurs, gabarits, BAT) : **différées** le 20/12/2026, hors Payload, sans modèle, page, navigation, template ni migration                                                                                                                                                                                                        |
| MOD-013                                                                                                 | Ressources Commercial Operations (délais, livraison lorsque validés) : **différées** dans les mêmes conditions                                                                                                                                                                                                                                                                                                                |
| Partie V, étape 2 « Commercial Operations (traitement des demandes) », distincte des ressources MOD-013 | Système actuel de réception et de suivi conservé : statuts, rôles et permissions inchangés sauf nécessité de sécurité ou de conformité démontrée ; aucun champ responsable, attribution, workflow d'approbation ni notification supplémentaire ; Payload n'est ni CRM ni ERP ; procédures commerciales internes définies et gérées hors du site                                                                               |
| Partie V, modèle de vente (MOD-005, étape 2)                                                            | Devis seul, clientèle B2B, Entreprise obligatoire ; minimums, TVA et conditions de paiement hors site                                                                                                                                                                                                                                                                                                                         |
| Partie I §5 (MOD-005.B)                                                                                 | Qualification progressive : coordonnées utiles, entreprise, produit ou projet, quantité si connue, contexte, échéance souhaitée, état des fichiers ; ne pas demander de données sans usage ; pipeline manuel nouveau → qualifié → devis envoyé → négociation → gagné/perdu, différé, non qualifié ou annulé selon cas ; identifier les causes de perte et objections ; pas de CRM propriétaire, Dolibarr dédié ultérieurement |
| T9 (moteur de devis unifié)                                                                             | Trois entrées, liste non transactionnelle, quantité facultative, Entreprise obligatoire, aucun choix technique imposé, **qualification humaine selon procédures existantes** ; une soumission = une demande = un lead ; notification dans l'admin seulement (D8) ; pièces jointes différées                                                                                                                                   |
| T15                                                                                                     | Deux KPI : trafic organique et leads (demandes enregistrées dans l'admin, référence `DV-…`, page d'arrivée, domaine d'origine, événement `generate_lead`) ; closing, chiffre d'affaires et marge hors périmètre                                                                                                                                                                                                               |
| T16                                                                                                     | Minimisation des données et de la durée de conservation ; procédure d'accès et de suppression à définir avant le lancement                                                                                                                                                                                                                                                                                                    |
| Partie III, tags contrôlés                                                                              | Statut fichier (6), quantité (3 plages, seuils `[À CONFIRMER]`), délai (4) : décrivent la demande, ne constituent pas une promesse de délai                                                                                                                                                                                                                                                                                   |

**Point de périmètre à arbitrer.** Le nom « RFQ Commercial Qualification » recouvre en partie les ressources Commercial Operations (MOD-013) et Artwork & Prepress (MOD-012), différées, ainsi que la décision de l'étape 2 (traitement des demandes conservé tel quel, procédures internes hors site). Sans levée explicite, ce chantier reste dans ce cadre : améliorer la qualification **avec les outils existants**, procédures définies hors du site.

## 1. Données actuellement collectées auprès du prospect

Formulaire unique `/demande-de-devis` (`QuoteForm`), trois entrées : produit présélectionné (`?produit=`), liste « Ma demande » du catalogue (jusqu'à 30 produits, stockage local `pc-rfq`), demande générale sans produit ; contexte d'une collection et de son offre (`?collection=`, `?offre=`) ou d'Expo (`?univers=expo`).

| Donnée               | Libellé affiché                                                                                                                | Obligatoire                                                  | Contrôle serveur                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ | -------------------------------------------------------------------- |
| Produits demandés    | « Produits de ma demande »                                                                                                     | Non                                                          | 30 au plus, produits publiés seulement, doublons fusionnés           |
| Quantité par produit | « Quantité (si connue) », texte libre                                                                                          | Non                                                          | 40 caractères au plus                                                |
| Besoin               | « Votre besoin » ; aide : « Contexte, usage, contraintes ou questions : Printcom prend en charge la qualification technique. » | Oui sans produit (10 caractères au moins) ; sinon facultatif | 4 000 caractères au plus                                             |
| Statut du fichier    | « Statut fichier (facultatif) », liste, défaut « À préciser »                                                                  | Non                                                          | Étiquette publiée du groupe seulement                                |
| Quantité (plage)     | « Quantité (facultatif) », liste                                                                                               | Non                                                          | Idem                                                                 |
| Délai                | « Délai (facultatif) », liste                                                                                                  | Non                                                          | Idem                                                                 |
| Nom                  | « Nom »                                                                                                                        | Oui                                                          | 2 à 120 caractères                                                   |
| Entreprise           | « Entreprise »                                                                                                                 | Oui                                                          | 2 à 160 caractères                                                   |
| E-mail               | « Email professionnel »                                                                                                        | Oui                                                          | Format plausible, 254 caractères au plus (aucun contrôle du domaine) |
| Téléphone            | « Téléphone (facultatif) »                                                                                                     | Non                                                          | 6 à 30 caractères, chiffres et signes usuels                         |

Données techniques jointes à l'envoi, sans saisie : page d'origine (fiche produit, collection et ancre d'offre, `/expo`, sinon `/demande-de-devis`), page d'arrivée sur le site et domaine d'origine (stockage de session `pc-origin`), identifiant d'envoi unique contre le double envoi. Champ piège invisible contre les robots. Mention d'information sous le formulaire : texte provisoire `[À VALIDER]` tant que la page Confidentialité n'est pas publiée.

Les trois listes de contexte n'apparaissent que si leurs étiquettes sont **publiées**. État constaté le 25/12/2026 :

| Environnement                | Étiquettes statut fichier, quantité, délai | Conséquence                                                                                                  |
| ---------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| Production                   | 13 publiées                                | Les trois listes s'afficheront au lancement (formulaire fermé jusque-là, décision D7)                        |
| Preview (branche de travail) | 13 en brouillon                            | Les trois listes **ne s'affichent pas** : la preview ne montre pas le formulaire tel qu'il sera au lancement |
| Local                        | 13 en brouillon                            | Idem                                                                                                         |

Valeurs des listes (Partie III, libellés validés) :

- Statut fichier : Fichier prêt, Fichier à contrôler, Adaptation nécessaire, Création nécessaire, Gabarit requis, BAT requis.
- Quantité : Petite série, Série intermédiaire, Volume important (seuils numériques `[À CONFIRMER]`).
- Délai : Standard, Prioritaire, Urgent, Date impérative.

Non collecté : pièces jointes (différées, T9), date souhaitée précise, budget, adresse ou ville de livraison, fonction du contact, consentement marketing, UTM (stockage reporté).

## 2. Modèle de données RFQ (collection « Demandes de devis », `quote-requests`)

| Champ                                                         | Type                                                                                    | Origine               | Modifiable par l'équipe | Remarque                                                   |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------- | ----------------------- | ---------------------------------------------------------- |
| Référence (`reference`)                                       | Texte unique, indexé                                                                    | Serveur               | Non                     | `DV-AAAAMMJJ-XXXXXX`, date à Casablanca, suffixe aléatoire |
| Statut (`status`)                                             | Liste de 9 valeurs, obligatoire                                                         | Serveur (`nouveau`)   | Oui                     | Voir § 3                                                   |
| Identifiant d'envoi (`submissionId`)                          | Texte unique, masqué                                                                    | Navigateur            | Masqué                  | Idempotence                                                |
| Nom, Entreprise                                               | Texte, obligatoires                                                                     | Prospect              | Oui                     |                                                            |
| Email, Téléphone                                              | E-mail obligatoire, texte facultatif                                                    | Prospect              | Oui                     |                                                            |
| Message (`message`)                                           | Texte long                                                                              | Prospect              | Oui                     | Seul champ libre : besoin du prospect                      |
| Contexte (`context`)                                          | Relation multiple vers Tags (groupes fichier, quantité, délai)                          | Prospect              | Oui                     | « Ne constitue pas une promesse de délai »                 |
| Produits demandés (`items`)                                   | Liste : produit (relation), nom au moment de l'envoi (lecture seule), quantité indiquée | Prospect              | Oui (sauf nom)          | Vide : demande générale                                    |
| Produit (`product`)                                           | Relation vers Products                                                                  | Serveur (1er produit) | Oui                     | Colonne de la liste                                        |
| Configuration (historique)                                    | JSON, lecture seule                                                                     | Ancien configurateur  | Non                     | Demandes antérieures au 22/12/2026 seulement               |
| Page d'origine (`source`)                                     | Texte, lecture seule                                                                    | Serveur               | Non                     | Porte la collection, l'offre ou Expo                       |
| Page d'arrivée (`entryPage`), Site d'origine (`referrerHost`) | Texte, lecture seule                                                                    | Navigateur, validés   | Non                     | Origine du lead (décision D, Phase 04)                     |
| Création, mise à jour                                         | Dates Payload                                                                           | Système               | Non                     | Aucun historique des modifications (versions non activées) |

Relations : Tags (contexte), Products (lignes et premier produit). Aucune relation vers Collections ni vers un utilisateur de l'équipe ; la collection et l'offre d'origine sont conservées sous forme de texte dans la page d'origine.

Accès : lecture et modification par l'équipe (administrateur, éditeur) ; création par l'équipe (saisie manuelle) ou par l'endpoint du site ; suppression par l'administrateur seul ; REST anonyme refusé ; jamais en cache. Un visiteur ne peut créer qu'une demande au statut « Nouveau ».

État des bases le 25/12/2026 (comptages seulement) : production, 0 demande (formulaire fermé) ; preview, 31 demandes de test, toutes « Nouveau » (14 avec produits, 17 générales), à nettoyer avant le gate de lancement (dérogation R1).

## 3. Les neuf statuts

Le CDC fixe les libellés et l'ordre du pipeline (Partie I §5), pas leur définition opérationnelle. La colonne « Lecture d'usage » est une lecture neutre des libellés, **à valider** par le propriétaire dans la procédure interne ; elle n'est appliquée nulle part dans le code.

| Valeur         | Libellé      | Type          | Lecture d'usage (à valider)                                                |
| -------------- | ------------ | ------------- | -------------------------------------------------------------------------- |
| `nouveau`      | Nouveau      | Entrée        | Demande reçue, pas encore examinée ; statut imposé à toute demande du site |
| `qualifie`     | Qualifié     | Pipeline      | Besoin compris et jugé recevable ; informations suffisantes pour chiffrer  |
| `devis-envoye` | Devis envoyé | Pipeline      | Proposition commerciale transmise au prospect (hors site)                  |
| `negociation`  | Négociation  | Pipeline      | Échanges en cours sur la proposition                                       |
| `gagne`        | Gagné        | Issue         | Proposition acceptée (ni commande ni chiffre d'affaires au sens du CDC)    |
| `perdu`        | Perdu        | Issue         | Proposition refusée ou sans suite                                          |
| `differe`      | Différé      | Hors pipeline | Projet reporté à l'initiative du prospect                                  |
| `non-qualifie` | Non qualifié | Hors pipeline | Demande hors cible ou non recevable (hors offre, non B2B, spam humain…)    |
| `annule`       | Annulé       | Hors pipeline | Demande retirée ou doublon                                                 |

Transitions : **aucune règle technique**. Le pipeline du CDC (nouveau → qualifié → devis envoyé → négociation → gagné ou perdu ; différé, non qualifié ou annulé selon cas) est indicatif : l'équipe peut passer de n'importe quel statut à n'importe quel autre, sans motif, date ni trace (aucun historique des changements). Les statuts « Gagné » et « Perdu » servent au suivi ; aucun taux de closing n'est calculé (T15).

## 4. Parcours de traitement dans l'administration

1. **Réception** : la demande est enregistrée avant la confirmation au prospect, qui voit « Demande enregistrée » et sa référence `DV-…`. Aucun e-mail n'est envoyé, ni au prospect ni à l'équipe (D8).
2. **Repérage** : « Commercial > Demandes de devis », tri par date décroissante ; colonnes Référence, Entreprise, Produit, Statut, Date ; recherche par référence, entreprise, nom ou e-mail ; filtres natifs de Payload (statut, dates, produit…) ; colonnes affichées réglables par chaque utilisateur. « Notification dans l'admin » signifie, en pratique, que la demande apparaît en tête de liste au statut « Nouveau » : aucun compteur, badge ni alerte.
3. **Lecture** : coordonnées, besoin, produits et quantités, contexte choisi, page d'origine (produit, collection et offre, Expo), page d'arrivée et site d'origine.
4. **Échange** : hors du site (e-mail, téléphone) ; aucun outil d'envoi depuis l'admin ; fichiers échangés hors site (dépôt client différé).
5. **Suivi** : changement manuel du statut ; aucune note interne, aucun responsable, aucune date de relance ni motif de perte dans Payload.
6. **Saisie manuelle** : l'équipe peut créer une demande dans l'admin (par exemple pour une demande reçue par e-mail) ; elle reçoit une référence ; page d'origine et origine du lead restent vides.
7. **Consolidation mensuelle** (T15) : comptage des demandes par mois et par statut avec les filtres de la liste ; aucun export ni tableau de bord.
8. **Suppression** : administrateur seul ; aucune durée de conservation ni purge automatique définie (T16, question ouverte au juriste).

## 5. Écarts entre l'existant et les exigences commerciales du CDC

### 5.1 Déjà couvert techniquement

- Trois entrées convergentes, une demande et un lead par envoi, contexte produit, collection, offre et Expo conservé (T9).
- Qualification progressive du CDC : coordonnées utiles, entreprise obligatoire, produits ou besoin libre, quantité facultative par ligne, plage de quantité, délai et état des fichiers en listes facultatives, aucun choix technique imposé.
- Endpoint contrôlé : validation stricte, taille bornée, origine vérifiée, anti-robot, idempotence, persistance avant confirmation ; limitation de débit par le pare-feu Vercel (règle unique partagée avec la connexion, 5 envois par 5 minutes et par adresse IP, décision D6), règle propre au devis prévue avec le forfait Pro au lancement.
- Référence unique, pipeline de neuf statuts, accès réservé à l'équipe, suppression par l'administrateur, origine du lead.
- Mesure : `quote_started` à la première saisie, `generate_lead` une seule fois après succès serveur, sans donnée personnelle.

### 5.2 Écarts techniques constatés

| #   | Écart                                                                                                                                                            | Exigence concernée                                                        | Nature                                                                |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| E1  | Étiquettes de contexte en brouillon sur la preview (publiées en production) : la preview ne montre pas les trois listes                                          | Recette représentative                                                    | Donnée de preview ; publication réservée à l'administrateur           |
| E2  | Aucun endroit pour consigner les échanges, objections ou causes de perte                                                                                         | Partie I §5 « identifier les causes de perte et objections »              | Tout champ nouveau suppose un accord (étape 2)                        |
| E3  | Aucun historique des changements de statut ni date de passage (versions non activées)                                                                            | Suivi du pipeline                                                         | Changement de configuration, accord requis                            |
| E4  | « Date impérative » et « Urgent » sans date associée : la date se trouve, au mieux, dans le message                                                              | « Échéance souhaitée » (Partie I §5)                                      | Champ ou consigne d'aide, accord requis                               |
| E5  | Libellés techniques montrés au prospect (« Gabarit requis », « BAT requis », « Adaptation nécessaire ») sans leur description                                    | « Ne pas imposer de choix techniques » (T9) ; objectif de faible friction | Libellés validés (Partie III) ; toute aide affichée = texte à fournir |
| E6  | Plages de quantité sans seuils (`[À CONFIRMER]`) : interprétation variable d'un prospect à l'autre                                                               | Partie III                                                                | Décision commerciale                                                  |
| E7  | Demandes reçues par e-mail (`sales@`, `contact@`, bandeau, fiches, collections, Expo, Contact) absentes de l'admin, donc des leads comptés, sauf saisie manuelle | T15 « demandes enregistrées dans l'admin »                                | Procédure interne (saisie manuelle possible)                          |
| E8  | Aucune alerte de nouvelle demande : délai de prise en charge dépendant de la consultation de l'admin                                                             | D8 (notification dans l'admin seulement)                                  | Choix validé ; procédure interne                                      |
| E9  | L'équipe peut modifier les données saisies par le prospect (nom, e-mail, message)                                                                                | Intégrité de la demande                                                   | Point d'attention, aucun changement proposé                           |
| E10 | Pas d'export des demandes                                                                                                                                        | Consolidation mensuelle manuelle (T15)                                    | Filtres suffisants à ce stade                                         |
| E11 | Aucune durée de conservation ni procédure de suppression                                                                                                         | T16                                                                       | Décision juridique                                                    |
| E12 | 31 demandes de test sur la preview                                                                                                                               | R1, nettoyage avant le gate                                               | Opération de données, accord requis                                   |

### 5.3 Procédures commerciales internes restant à définir (hors site)

Ces points relèvent de Printcom et ne demandent aucun développement :

1. Responsable et fréquence de consultation de l'admin ; délai interne de première réponse (aucun engagement public).
2. Définition de chaque statut et critères de passage (§ 3), dont « Qualifié » et « Non qualifié ».
3. Questions de qualification posées au prospect au premier échange (support, format, quantité, date, fichiers, livraison), sans les exiger dans le formulaire.
4. Échange et contrôle des fichiers, gabarits et BAT tant que le dépôt client est différé (ressources MOD-012 différées).
5. Enregistrement des demandes reçues par e-mail ou téléphone (saisie manuelle dans l'admin ou non).
6. Lieu de consignation des échanges, relances, objections et causes de perte (outil existant de Printcom, tableur, futur Dolibarr).
7. Usage de « Différé », « Annulé » et du traitement des doublons.
8. Consolidation mensuelle des deux KPI.
9. Conservation, suppression et réponse aux demandes d'exercice des droits (avec le juriste).

## 6. Décisions attendues du propriétaire

Décision du 25/12/2026 sur le point 1 : le chantier n'est pas limité aux procédures hors site ; l'étude d'ajustements ciblés du RFQ existant est autorisée, sans transformer Payload en CRM. Les points 2 à 6 sont repris dans l'étude : `docs/rfq/ajustements-cibles.md`.

1. **Périmètre** : chantier limité aux outils existants et aux procédures hors site, ou levée partielle de MOD-012/013 ou de la décision de l'étape 2 pour un ajustement ciblé.
2. **E1** : publication des 13 étiquettes de contexte sur la preview par l'administrateur, pour recetter le formulaire tel qu'il sera au lancement.
3. **Statuts** : validation de la lecture d'usage des neuf statuts (§ 3), statuts et valeurs inchangés.
4. **E2 à E5** : chaque point traité par la procédure interne seule, ou par un ajustement minimal à valider séparément (aucun n'est proposé ici).
5. **E6** : seuils des plages de quantité, ou maintien sans seuil.
6. **E7** : saisie manuelle des demandes reçues par e-mail dans l'admin, ou non.
