# Collections : préparation du chantier

Chantier lancé le 23/12/2026 à la demande du propriétaire. C'est la dernière étape des contenus commerciaux de la Phase 05 (axe 2), après les familles, les fiches produits et le référentiel technique (CDC, Partie V, « Contenus commerciaux »).

Références normatives : CDC Partie II §8 (MOD-008), T6 (routes), T10 (landing), T14 (SEO), Partie V. Ce document ne contient aucun contenu commercial : il dit ce qu'il faut fournir. Décisions du propriétaire du 23/12/2026 : C1 B, C2 A, C3 A et C4 A, précisées le même jour (section 5) : chaque collection aura sa propre landing dédiée. Les mécanismes communs sont en place sur la branche de travail, preview uniquement (README, Phase 05, « Collections ») ; prochaine étape : le brief commercial et UI/UX de la landing Ramadan.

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

Mise à jour du 23/12/2026, après le constat : C2 A exécuté sur accord explicite du propriétaire. Les quatre collections sont en brouillon en production (nouvelle version brouillon de chacune, rien de supprimé, sauvegarde Neon `backup/main-avant-c2-collections-2026-12-23`) ; le hub affiche « Aucune collection n'est publiée pour le moment » et les quatre adresses répondent 404. La règle d'indexation C4 A est en place sur la preview.

## 2. Ce qui existait au lancement du chantier

- Modèle Payload « Collections » : nom, slug, dates de début et de fin, visuel principal, contenu riche, produits mis en avant, offres (besoin ou segment) avec leurs bundles (composition en produits existants, précision facultative), FAQ, SEO (title, description, image OG, `noindex`).
- Landing `/collections/[slug]` : en-tête (titre, dates, bouton « Obtenir mon devis », visuel), contenu, offres et bundles, produits, FAQ ; fil d'Ariane et JSON-LD sans prix.
- Hub `/collections` : non indexable tant qu'aucune collection n'est publiée.
- Demande de devis depuis une collection : le bouton ouvre `/demande-de-devis?collection=<slug>` et la collection d'origine est enregistrée avec la demande. Les leads par collection sont donc déjà mesurables (MOD-008).

## 3. Sections de référence (non imposées)

Précision du propriétaire du 23/12/2026 : chaque collection aura sa propre landing page dédiée, codée dans Git, avec une structure, une direction artistique et une stratégie commerciale propres, définies par son brief commercial et UI/UX. Les huit sections ci-dessous, mises en œuvre le 23/12/2026, ne sont pas un gabarit obligatoire : elles restent en place, sans nouvelle modification, comme rendu actuel et réserve de composants. Communs à toutes les landings : composants réutilisables, architecture hybride (ci-dessous), publication par l'administrateur, règle d'indexation et parcours de devis avec la collection d'origine.

Sections tirées de la liste du CDC (§8 et T10). Dans le rendu actuel, elles suivent cet ordre et une section vide n'est pas affichée. « Code » : texte du fichier validé, intégré à l'identique dans `src/lib/campaign-content/` ; « admin » : saisi dans Payload.

| # | Section | Contenu | Source |
|---|---|---|---|
| 01 | Hero orienté résultat | H1, accroche, dates, bouton « Obtenir mon devis » (collection d'origine enregistrée), visuel principal | code (H1, accroche) ; admin (dates, visuel) |
| 02 | Opportunité | Contexte de la saison ou du besoin, utile aussi hors saison | code |
| 03 | Offres et bundles | Offres par besoin ou segment approuvé ; bundles prédéfinis composés de produits du catalogue ; aucun prix ni remise | admin (offres, bundles) ; code (titre et introduction facultatifs) |
| 04 | Personnalisation sur étude | Ce qui peut être adapté sur demande, sans capacité ni délai non validés | code |
| 05 | Réassurance vérifiée | Faits vérifiés seulement | code |
| 06 | Produits de la collection | Produits du catalogue cités ; section secondaire, jamais la structure principale | admin (produits) ; code (titre et introduction facultatifs) |
| 07 | FAQ | Questions et réponses de la collection | code |
| 08 | Appel au devis final | Rappel du bouton « Obtenir mon devis » | code (texte générique du site sans contenu) |

Indexation (après le lancement), même principe que les familles : une collection n'est indexable et au sitemap que si elle est publiée et a son contenu validé dans le code ; sinon elle reste affichée en version réduite, non indexable. Le hub n'est indexable qu'avec au moins une collection complète.

## 4. Fiche de préparation (une par collection)

Données à fournir pour chaque collection, en complément de son brief commercial et UI/UX, qui fixe la structure et la direction artistique de sa landing. À remplir par Printcom pour Coupe du monde, Ramadan et Nouvel An amazigh. Brand Activation viendra plus tard, une fois l'offre validée. Les champs marqués « admin » restent modifiables dans l'admin, pour les mises à jour de saison sans déploiement ; les autres sont livrés dans le fichier validé (décision C3 A).

| Champ | Section | Obligatoire | Consignes |
|---|---|---|---|
| Nom affiché (H1) | 01 | oui | Le slug et l'adresse ne changent pas |
| Accroche orientée résultat | 01 | oui | Une ou deux phrases sur le résultat attendu par le client |
| Dates réelles de la saison (admin) | 01 | non | Début et fin si utiles ; sinon page permanente avec contenu utile hors saison |
| Visuel principal (admin) | 01 | oui | 16:10, au moins 1600 × 1000 px, texte alternatif, preuve des droits |
| Opportunité | 02 | oui | Titre et texte : contexte et besoin du client ; contenu utile aussi hors saison |
| Offres (admin) | 03 | oui | Pour chaque offre : nom, besoin ou segment approuvé par Printcom |
| Bundles (admin) | 03 | oui | Nom, description, composition en produits parmi les 92 du catalogue, précision facultative ; aucun prix, remise ni quantité minimale |
| Personnalisation sur étude | 04 | non | Titre et texte : ce qui est adaptable sur demande |
| Réassurance | 05 | non | Titre et éléments : uniquement des faits vérifiables par Printcom |
| Produits mis en avant (admin) | 06 | non | Produits du catalogue |
| FAQ | 07 | conseillé | Questions et réponses propres à la collection |
| Appel au devis final | 08 | non | Titre et texte ; sinon texte générique du site |
| Title et meta description | SEO | oui | Comme pour les familles et les fiches |
| Hub /collections | — | non | H1, introduction, title et meta description de la page qui liste les collections |

Visuels contextuels de la section 02 : non prévus. Ils demanderaient un nouveau champ dans l'admin, donc une migration de schéma, exclue par la décision C3 A ; à décider séparément si le besoin se confirme.

Interdits, comme pour les autres contenus : prix, remises, délais, capacités ou garanties non validés, certifications sans justificatif, contenu fictif, marques ou visuels d'événements sans droits vérifiés (CDC §8 et T10).

## 5. Décisions prises (23/12/2026)

- **C1 B.** Le lancement exige au moins une collection complète. Les autres restent en brouillon jusqu'à ce qu'elles soient prêtes, puis sont publiées par l'administrateur. Brand Activation reste en brouillon (CDC T6).
- **C2 A.** Les quatre collections vides publiées en production repassent en brouillon, sans suppression et de façon réversible : par l'administrateur dans l'admin, ou par l'agent sur accord explicite pour cette écriture en production. Chacune est republiée quand elle est complète. Le hub devient vide, donc non indexable, comme prévu.
- **C3 A.** Architecture hybride, comme les familles et les fiches produits : structure, UI/UX, textes éditoriaux et SEO dans le code ; offres, bundles, relations produits, dates, médias et statuts de publication dans Payload. Composants existants réutilisés ; aucun page builder, aucune refonte du CMS, aucune migration de schéma.
- **C4 A.** Règle d'indexation « publiée et contenu validé ». Les huit sections de la section 3 sont mises en œuvre, mais ne constituent pas un gabarit obligatoire (précision ci-dessous).
- **Précision du 23/12/2026.** Chaque collection aura sa propre landing dédiée, codée dans Git, avec sa structure, sa direction artistique et sa stratégie commerciale. Composants réutilisables et mécanismes de publication, d'indexation et de devis conservés. Aucune modification supplémentaire du code, aucun champ ni migration. Aucune nouvelle implémentation avant le brief commercial et UI/UX de la landing Ramadan.
- **C2 A, exécution.** Faite le 23/12/2026 sur accord explicite du propriétaire (section 1, mise à jour).

## 6. Éléments attendus de Printcom (indépendants des décisions)

1. Brief commercial et UI/UX de la landing Ramadan, première landing dédiée : structure, direction artistique et stratégie commerciale. Aucune implémentation avant sa réception.
2. Segments et compositions des offres et des bundles : ils doivent être approuvés par Printcom (CDC §8). Les exemples du CDC (fan zone café, retail, entreprise, hôtel, agence, niveaux Essential, Business, Signature) ne sont pas validés.
3. Dates réelles de chaque saison : le Nouvel An amazigh (mi-janvier) et Ramadan (début février 2027 environ) sont trop proches pour le calendrier indicatif du CDC (publication environ trois mois avant). Le choix de la première saison visée revient à Printcom.
4. Visuels et preuves de droits, pour les collections comme pour le catalogue, qui n'a aujourd'hui aucune image.
5. Droits de marque : nom et visuels des événements à vérifier avant publication (CDC §8 et T10), notamment pour la Coupe du monde.
