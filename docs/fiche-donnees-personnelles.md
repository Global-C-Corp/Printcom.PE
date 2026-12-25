# Fiche de faits : données personnelles du site Printcom.ma

Destinée au juriste (Phase 05, étape 1). Cette fiche décrit le fonctionnement technique du site au 20/12/2026, mise à jour le 22/12/2026 (catalogue interactif et demande de devis multiproduit, sur la branche de travail) et le 25/12/2026 (qualification commerciale des demandes, sur la branche de travail). Ce n'est pas un texte juridique et elle n'affirme aucune conformité. Le site n'est pas encore lancé : en production, les devis sont fermés et la mesure d'audience est coupée. Aucune donnée client réelle n'a été collectée.

## 1. Données collectées par le site

| Donnée | Quand | Où | Accès | Conservation actuelle |
|---|---|---|---|---|
| Demande de devis : nom, entreprise, e-mail, téléphone (facultatif), besoin décrit (message), réponses facultatives (statut des fichiers, délai, date souhaitée ; depuis le 25/12/2026, les demandes antérieures gardent le contexte choisi : statut du fichier, quantité, délai), produits demandés avec la quantité indiquée (depuis le 22/12/2026 ; les demandes antérieures gardent le produit et la configuration demandés) | À l'envoi du formulaire | Base de données Neon | Équipe Printcom dans l'admin (lecture, suivi) ; suppression réservée à l'admin | Aucune suppression automatique : jusqu'à suppression manuelle |
| Avec la demande : référence `DV-…`, date, statut de suivi, canal de réception (formulaire du site ou e-mail ; vide pour les demandes antérieures au 25/12/2026), page d'origine, page d'arrivée sur le site (chemin sans paramètres), site d'origine (nom de domaine seul), identifiant technique anti-doublon | À l'envoi du formulaire | Idem | Idem | Idem |
| Demande reçue par e-mail et saisie par l'équipe (depuis le 25/12/2026) : mêmes données que ci-dessus, recopiées depuis l'e-mail du prospect ; ni page d'origine, ni page d'arrivée, ni site d'origine | À la saisie dans l'admin | Idem | Idem | Idem |
| Suivi interne de l'équipe (depuis le 25/12/2026) : notes internes (texte libre : échanges, relances, objections), cause de perte (liste fermée), source déclarée (comment le prospect dit avoir connu Printcom, liste fermée), qualification interne (tags) | Pendant le traitement de la demande | Idem | Équipe seulement : jamais lisible ni modifiable depuis le site | Idem |
| Comptes de l'équipe : e-mail, rôle, empreinte du mot de passe (jamais le mot de passe), sessions, tentatives de connexion | Création par l'admin, connexion | Base de données Neon | Admin ; chacun voit son propre compte | Jusqu'à suppression du compte |

« Continuer sur WhatsApp » (liste « Ma demande », 23/12/2026, actif dès que le numéro officiel est fourni) : simple lien qui ouvre WhatsApp chez le visiteur, avec un message prérempli contenant les produits et quantités de sa liste. Le site ne transmet rien à WhatsApp lui-même et n'enregistre ni le clic ni la conversation ; c'est le visiteur qui choisit d'envoyer le message, depuis son propre compte WhatsApp (Meta).

Le site n'enregistre pas l'adresse IP des visiteurs, ne reçoit aucun fichier client (envoi de fichiers reporté), n'envoie aucun e-mail et n'a ni compte client, ni newsletter, ni paiement.

## 2. Stockage dans le navigateur du visiteur

| Élément | Rôle | Durée |
|---|---|---|
| `pc-consent` (stockage local) | Mémorise « accepter » ou « refuser » la mesure d'audience. Jamais envoyé au serveur | Jusqu'à un nouveau choix ou l'effacement du navigateur |
| `pc-rfq` (stockage local) | Liste « Ma demande » : identifiants, noms et quantités des produits sélectionnés, aucune donnée personnelle. Envoyée au serveur seulement avec une demande de devis, vidée après l'envoi | Jusqu'à l'envoi de la demande, au retrait des produits ou à l'effacement du navigateur |
| `pc-origin` (stockage de session) | Page d'arrivée et domaine d'origine, transmis seulement avec une demande de devis | Effacé à la fermeture de l'onglet |
| Cookies Google Analytics `_ga`, `_ga_…` | Mesure d'audience, déposés par Google seulement après acceptation | Fixée par Google (jusqu'à 2 ans par défaut) ; supprimés par le site au retrait du consentement |
| Cookie de session `payload-token` | Connexion à l'admin, équipe seulement | 2 heures (réglage par défaut) |

## 3. Mesure d'audience

- Google Analytics 4, chargé par Google Tag Manager (conteneur unique), en mode « consentement de base » : rien n'est chargé avant l'acceptation du bandeau. Refus ou retrait à tout moment depuis le pied de page (« Mesure d'audience »).
- Événements envoyés : consultation d'un produit, formulaire commencé, demande envoyée (le configurateur et ses deux événements sont supprimés depuis le 22/12/2026). Seul le nom technique du produit est transmis, et seulement pour une demande portant sur un produit unique : ni nom, ni e-mail, ni téléphone, ni message, ni quantité.
- Réglages GA4 (propriétaire) : signaux Google désactivés, masquage des adresses e-mail actif, trafic de test exclu. Durée de conservation des données GA4 : à relever dans GA4 (Administration, collecte et conservation des données).
- Vercel Web Analytics et Speed Insights : mesures de fréquentation et de vitesse, sans cookie. Actifs en production seulement après le lancement.

## 4. Prestataires techniques et lieux d'hébergement

| Prestataire | Rôle | Lieu |
|---|---|---|
| Vercel Inc. (États-Unis) | Hébergement du site, pare-feu et limitation de débit (traite l'adresse IP), journaux techniques, stockage des visuels publics, Web Analytics, Speed Insights | Fonctions en région Francfort (Allemagne) ; diffusion par un réseau mondial |
| Neon (États-Unis) | Base de données | AWS Francfort (Allemagne) |
| Google (États-Unis) | Google Analytics 4, Google Tag Manager, Search Console | Traitement mondial |
| GitHub (États-Unis) | Code source du site, aucune donnée de visiteur | — |
| WhatsApp, Meta Platforms (États-Unis, Irlande pour l'Europe) | Messagerie ouverte par le visiteur depuis « Continuer sur WhatsApp » ; aucune intégration côté site | Traitement par WhatsApp |

Toutes les données sont hébergées hors du Maroc. Le transfert international est à qualifier par le juriste (formalités CNDP).

## 5. Copies et durées techniques

- Restauration de la base : historique de 6 heures (forfait gratuit Neon).
- Branches de sauvegarde (`backup/*`) : copies de la production à une date donnée, conservées jusqu'à leur suppression. Elles contiennent les comptes de l'équipe, aucune donnée client à ce jour.
- Previews (copies privées de test) : copiées depuis la production, comptes de l'équipe compris (dérogation R1). À supprimer avant toute donnée client réelle : c'est une condition du lancement.
- Journaux Vercel : aucun contenu de demande n'y est écrit. Durée de conservation selon le forfait Vercel, à confirmer au moment de la revue.

## 6. Ce que l'admin permet aujourd'hui pour les droits des personnes

- Retrouver une demande par référence, nom, entreprise ou e-mail.
- La consulter, la corriger ou la supprimer (suppression : admin).
- Pas d'export automatique ni d'e-mail envoyé à la personne.

## 7. À fournir par le juriste ou le propriétaire

- Durée de conservation des demandes de devis, et si une suppression automatique est nécessaire.
- Adresse de contact pour les demandes d'accès, de rectification et de suppression.
- Formalités CNDP et encadrement des transferts hors du Maroc.
- Textes définitifs : mentions légales, confidentialité, cookies, conditions commerciales, mention sous le formulaire de devis, texte du bandeau de consentement.
