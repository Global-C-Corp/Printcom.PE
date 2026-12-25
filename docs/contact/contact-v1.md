# PRINTCOM — Contact V1

## 1. Architecture V1

Route : `/contact`

Objectif : orienter chaque visiteur vers le canal de contact adapté à son besoin, sans dupliquer le parcours commercial existant.

Réutiliser le Global Header et les composants existants.



| Section | Pattern               | Structure              |
| ------- | --------------------- | ---------------------- |
| 01      | Contact Hero          | Introduction textuelle |
| 02      | Contact Channels      | Grid 2 × 1             |
| 03      | Commercial Conversion | CTA Block              |
| 04      | Global Footer         | Composant partagé      |

La grille Contact Channels passe à une colonne sur mobile.

Aucun formulaire, aucune FAQ, aucune carte, aucun nouveau système de gestion commerciale.

## 2. Editorial V1

### 01 — Contact Hero

Eyebrow :

CONTACTEZ PRINTCOM

H1 :

Parlons de vos besoins.



Introduction :

Un projet d'impression, un événement professionnel ou une question ? Retrouvez le contact adapté à votre demande.

### 02 — Contact Channels

H2 :

Le bon interlocuteur pour votre demande.

#### Card 01 — Demandes commerciales

H3 :

Demandes commerciales

Description :

Vous souhaitez obtenir des informations sur nos produits, préparer un projet d'impression ou organiser votre prochain espace d'exposition ?

Adressez votre demande à notre équipe commerciale.

E-mail :

[sales@printcom.ma](mailto\:sales@printcom.ma)

CTA :

Contacter le service commercial

Destination : `mailto:sales@printcom.ma`

#### Card 02 — Contact général

H3 :

Contact général

Description :

Pour vos demandes d'informations générales, vos échanges administratifs ou toute autre question non commerciale, contactez-nous directement.

E-mail :

[contact@printcom.ma](mailto\:contact@printcom.ma)

CTA :

Nous contacter

Destination : `mailto:contact@printcom.ma`

### 03 — Commercial Conversion

H2 :

Vous souhaitez obtenir un devis ?

Description :
Un besoin précis, plusieurs références ou un projet encore à définir ? Communiquez-nous les informations dont vous disposez.
CTA principal :
Obtenir mon devis
Destination : `/demande-de-devis`
Signature commerciale :
Simplifiez vos démarches. Pas vos exigences.

### 04 — Global Footer
Réutiliser le composant global existant.
La refonte du footer reste différée.

## 3. Technical SEO V1
### Métadonnées
- Title : Contactez Printcom | Impression & Expo au Maroc
- Meta description : Contactez Printcom pour vos demandes de devis, projets d'impression professionnelle et stands d'exposition au Maroc.
- Canonical : [https://printcom.ma/contact](https://printcom.ma/contact)
- HTML Language : fr-MA
- OG Title : Contactez Printcom — Parlons de vos besoins.
- OG Description : Retrouvez le contact adapté à vos demandes commerciales, projets d'impression et événements professionnels.
- OG Locale : fr_MA
- OG Type : website

Image Open Graph différée au chantier médias.

### Structure sémantique
- 1 H1.
- 2 H2.
- 2 H3.
- Hors éléments du header et du footer globaux.
- Eyebrow, signatures et CTA exclus de la hiérarchie des titres.
- Contenu accessible dans le HTML initial.
- Rendu static-first.

### Données structurées
- ContactPage.
- BreadcrumbList : Accueil > Contact.
- Références aux entités Organization et WebSite existantes.
- Réutilisation des identifiants canoniques existants.
- Aucune duplication d'entité.
- Aucune donnée de contact non validée.
- Aucun LocalBusiness.

### Indexation
- Preview : noindex, exclusion du sitemap public.
- Production : respecter le Launch Gate existant.
- Après lancement global : page indexable et intégrée au sitemap.

## 4. Décisions fonctionnelles
- Option A confirmée : aucun formulaire sur la page Contact.
- Le RFQ existant reste l'unique formulaire commercial.
- [sales@printcom.ma](mailto\:sales@printcom.ma) : demandes commerciales, devis et projets Print & Expo.
- [contact@printcom.ma](mailto\:contact@printcom.ma) : informations générales et demandes administratives.
- Ajouter Contact dans la navigation globale et prévoir son lien dans le footer définitif.
- Activer le CTA « Nous contacter » de la page À propos vers `/contact`.
- Réserver les informations relatives aux droits des personnes aux pages légales, après validation juridique.
- Aucun téléphone, adresse, horaire, numéro WhatsApp ou réseau social non communiqué.
- Aucune carte intégrée.
- Aucun Google Business Profile.
- Aucune modification du modèle RFQ, de ses statuts ou de son traitement.

## 5. Mandat d'intégration
Construire la page conformément aux trois baselines :
- Architecture V1.
- Editorial V1.
- Technical SEO V1.
Intégrer les textes mot pour mot.
Réutiliser les composants, tokens, helpers SEO et mécanismes de publication existants.
Ne créer aucune collection Payload ni nouvelle dépendance sans nécessité démontrée et validation préalable.
Exécuter les contrôles :
- Rendu desktop, tablette et mobile.
- Liens, mailto et CTA RFQ.
- SEO, accessibilité et Lighthouse.
- Typecheck, lint, tests et build.
- Absence de régressions et respect du Launch Gate.

Versionner les baselines dans `docs/contact/` et actualiser le CDC, CLAUDE.md, README et les documents de suivi.

## 6. Contraintes générales
- Preview exclusivement.
- Aucun merge vers main.
- Aucune ouverture en production.
- Aucune modification GA4/GTM.
- Design system, UI/UX définitif, icônes et médias différés.
- Délivrabilité des deux adresses e-mail à vérifier avant lancement.
Présenter la Preview, les résultats des contrôles, les commits et les écarts éventuels.
Attendre ma validation visuelle avant de clôturer le chantier Contact.
