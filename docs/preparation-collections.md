# Collections : préparation du chantier

Chantier lancé le 23/12/2026 à la demande du propriétaire. C'est la dernière étape des contenus commerciaux de la Phase 05 (axe 2), après les familles, les fiches produits et le référentiel technique (CDC, Partie V, « Contenus commerciaux »).

Références normatives : CDC Partie II §8 (MOD-008), T6 (routes), T10 (landing), T14 (SEO), Partie V. Ce document ne contient aucun contenu commercial : il dit ce qu'il faut fournir et ce qu'il faut décider. Aucun code, modèle CMS ni donnée n'est modifié avant les décisions ci-dessous.

## 1. État constaté (production, lecture seule, 23/12/2026)

| Collection | Adresse | Statut | Texte | Visuel | Offres | Produits | FAQ | Dates |
|---|---|---|---|---|---|---|---|---|
| Coupe du monde | `/collections/coupe-du-monde` | publiée | aucun | aucun | 0 | 0 | 0 | aucune |
| Ramadan | `/collections/ramadan` | publiée | aucun | aucun | 0 | 0 | 0 | aucune |
| Nouvel An amazigh | `/collections/nouvel-an-amazigh` | publiée | aucun | aucun | 0 | 0 | 0 | aucune |
| Brand Activation | `/collections/brand-activation` | publiée | aucun | aucun | 0 | 0 | 0 | aucune |

Constats :

- Les quatre pages sont publiées mais vides. Le CDC interdit de publier des pages vides au lancement (T18, Partie V).
- Brand Activation est publiée alors que le CDC la prévoit en brouillon tant que l'offre n'est pas validée (T6).
- La production ne contient aucun visuel : ni pour les collections, ni pour les 92 fiches, ni pour les 9 familles.
- Aujourd'hui sans effet public : la production reste non indexée et le devis fermé jusqu'au lancement (`src/lib/launch.ts`).
- Règle actuelle du code : après le lancement, une collection publiée est indexable et figure au sitemap même si elle est vide. Les familles, elles, ne le sont qu'avec un contenu validé (règle `familyEmpty`). Voir la décision C4.

## 2. Ce qui existe déjà

- Modèle Payload « Collections » : nom, slug, dates de début et de fin, visuel principal, contenu riche, produits mis en avant, offres (besoin ou segment) avec leurs bundles (composition en produits existants, précision facultative), FAQ, SEO (title, description, image OG, `noindex`).
- Landing `/collections/[slug]` : en-tête (titre, dates, bouton « Obtenir mon devis », visuel), contenu, offres et bundles, produits, FAQ ; fil d'Ariane et JSON-LD sans prix.
- Hub `/collections` : non indexable tant qu'aucune collection n'est publiée.
- Demande de devis depuis une collection : le bouton ouvre `/demande-de-devis?collection=<slug>` et la collection d'origine est enregistrée avec la demande. Les leads par collection sont donc déjà mesurables (MOD-008).

## 3. Architecture proposée de la landing (décision C4)

Sections tirées de la liste du CDC (§8 et T10), dans cet ordre. Une section vide n'est pas affichée, comme sur les fiches produits.

| # | Section | Contenu | Existe aujourd'hui |
|---|---|---|---|
| 01 | Hero orienté résultat | H1, accroche, bouton « Obtenir mon devis » (collection d'origine enregistrée), visuel principal | oui (sans accroche dédiée) |
| 02 | Opportunité | Contexte de la saison ou du besoin, visuels contextuels | dans le contenu riche seulement |
| 03 | Offres et bundles | Offres par besoin ou segment approuvé ; bundles prédéfinis composés de produits du catalogue ; aucun prix ni remise | oui |
| 04 | Personnalisation sur étude | Ce qui peut être adapté sur demande, sans capacité ni délai non validés | non |
| 05 | Réassurance vérifiée | Faits vérifiés seulement | non |
| 06 | Produits de la collection | Produits du catalogue cités ; section secondaire, jamais la structure principale | oui |
| 07 | FAQ | Questions et réponses de la collection | oui |
| 08 | Appel au devis final | Rappel du bouton « Obtenir mon devis » | non |

Indexation proposée (après le lancement) : même principe que les familles. Une collection n'est indexable et au sitemap que si elle est publiée et a son contenu validé ; sinon elle reste non indexable. Le hub n'est indexable qu'avec au moins une collection complète.

## 4. Fiche de préparation (une par collection)

À remplir par Printcom pour Coupe du monde, Ramadan et Nouvel An amazigh. Brand Activation viendra plus tard, une fois l'offre validée. Les champs marqués « admin » restent modifiables dans l'admin quel que soit le choix C3 ; les autres suivent la décision C3.

| Champ | Section | Obligatoire | Consignes |
|---|---|---|---|
| Nom affiché (H1) | 01 | oui | Le slug et l'adresse ne changent pas |
| Accroche orientée résultat | 01 | oui | Une ou deux phrases sur le résultat attendu par le client |
| Dates réelles de la saison (admin) | 01 | non | Début et fin si utiles ; sinon page permanente avec contenu utile hors saison |
| Visuel principal (admin) | 01 | oui | 16:10, au moins 1600 × 1000 px, texte alternatif, preuve des droits |
| Opportunité | 02 | oui | Contexte et besoin du client ; contenu utile aussi hors saison |
| Visuels contextuels (admin) | 02 | non | Mêmes exigences de droits ; aucun logo ni nom protégé sans autorisation |
| Offres (admin) | 03 | oui | Pour chaque offre : nom, besoin ou segment approuvé par Printcom |
| Bundles (admin) | 03 | oui | Nom, description, composition en produits parmi les 92 du catalogue, précision facultative ; aucun prix, remise ni quantité minimale |
| Personnalisation sur étude | 04 | non | Ce qui est adaptable sur demande |
| Réassurance | 05 | non | Uniquement des faits vérifiables par Printcom |
| Produits mis en avant (admin) | 06 | non | Produits du catalogue |
| FAQ | 07 | conseillé | Questions et réponses propres à la collection |
| Title et meta description | SEO | oui | Comme pour les familles et les fiches |

Interdits, comme pour les autres contenus : prix, remises, délais, capacités ou garanties non validés, certifications sans justificatif, contenu fictif, marques ou visuels d'événements sans droits vérifiés (CDC §8 et T10).

## 5. Décisions à prendre

### C1 — Collections au lancement

- **A.** Le lancement attend les trois collections initiales complètes.
- **B (recommandé).** Le lancement exige au moins une collection complète. Les autres restent en brouillon jusqu'à ce qu'elles soient prêtes, puis sont publiées par l'administrateur.

Conséquence : avec B, les collections ne bloquent pas le lancement au-delà d'une seule. Brand Activation reste en brouillon dans les deux cas (CDC T6). Un lancement sans aucune collection laisserait le lien « Collections » de la navigation mener à une page vide, contraire au CDC : non proposé.

### C2 — Collections vides publiées en production

- **A (recommandé).** Les quatre collections repassent en brouillon dès maintenant, sans suppression et de façon réversible : soit par l'administrateur dans l'admin, soit par moi sur votre accord explicite. Chacune est republiée quand elle est complète.
- **B.** Elles restent publiées jusqu'au lancement, la production restant non indexée et le devis fermé.

Conséquence : A met la production en conformité avec le CDC (Brand Activation en brouillon, aucune page vide accessible). Le hub devient vide, donc non indexable, comme prévu.

### C3 — Mode de livraison des textes

- **A (recommandé).** Même principe que les familles et les fiches : les textes (accroche, opportunité, personnalisation, réassurance, FAQ, title, meta description) arrivent dans un fichier validé, intégré à l'identique dans le code, avec relecture sur la preview. Offres, bundles, produits, dates et visuels restent dans l'admin, pour les mises à jour de saison sans déploiement.
- **B.** Tout dans l'admin (modèle actuel). Les sections 02, 04 et 05 se rédigent alors dans le champ « Contenu ».

Conséquence : A demande un petit développement (lecture des textes depuis le code, sans migration de schéma). B ne demande aucun code, mais la qualité et la structure des textes reposent sur la saisie.

### C4 — Architecture de la landing et indexation

- **A (recommandé).** Valider l'architecture de la section 3 (huit sections ordonnées, sections vides omises) et la règle d'indexation « publiée et contenu validé », comme pour les familles.
- **B.** Conserver la landing actuelle (en-tête, contenu, offres, produits, FAQ) et sa règle d'indexation.

Conséquence : A demande un développement limité (sections 04, 05 et 08, règle d'indexation), sans nouvelle dépendance ni migration de schéma si C3 est A. B ne demande aucun code, mais une collection publiée incomplète serait indexée après le lancement.

## 6. Éléments attendus de Printcom (indépendants des décisions)

1. Segments et compositions des offres et des bundles : ils doivent être approuvés par Printcom (CDC §8). Les exemples du CDC (fan zone café, retail, entreprise, hôtel, agence, niveaux Essential, Business, Signature) ne sont pas validés.
2. Dates réelles de chaque saison : le Nouvel An amazigh (mi-janvier) et Ramadan (début février 2027 environ) sont trop proches pour le calendrier indicatif du CDC (publication environ trois mois avant). Le choix de la première saison visée revient à Printcom.
3. Visuels et preuves de droits, pour les collections comme pour le catalogue, qui n'a aujourd'hui aucune image.
4. Droits de marque : nom et visuels des événements à vérifier avant publication (CDC §8 et T10), notamment pour la Coupe du monde.
