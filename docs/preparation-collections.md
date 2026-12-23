# Collections : préparation du chantier

Chantier lancé le 23/12/2026 à la demande du propriétaire. C'est la dernière étape des contenus commerciaux de la Phase 05 (axe 2), après les familles, les fiches produits et le référentiel technique (CDC, Partie V, « Contenus commerciaux »).

Références normatives : CDC Partie II §8 (MOD-008), T6 (routes), T10 (landing), T14 (SEO), Partie V. Ce document ne contient aucun contenu commercial : il dit ce qu'il faut fournir. Décisions du propriétaire du 23/12/2026 : C1 B, C2 A, C3 A et C4 A, précisées le même jour (section 5) : chaque collection aura sa propre landing dédiée. Architecture de référence du 23/12/2026 (CDC T10) : socle réutilisable en place sur la branche de travail, preview uniquement (README, Phase 05, « Collections ») ; prochaine étape : le brief commercial et UI/UX de la landing Ramadan et ses contenus validés.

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

## 3. Architecture de référence (non imposée)

Chaque collection aura sa propre landing page dédiée, codée dans Git, avec une structure, une direction artistique et une stratégie commerciale propres, définies par son brief commercial et UI/UX (précision du 23/12/2026). Les huit sections ci-dessous forment l'architecture de référence (23/12/2026, CDC T10) : une landing dédiée les compose librement, dans son ordre, et une section vide n'est pas affichée. Header, navigation et footer globaux conservés. « Code » : texte du fichier validé, intégré à l'identique dans `src/lib/campaign-content/` ; « admin » : saisi dans Payload.

| # | Section | Contenu | Source |
|---|---|---|---|
| 01 | Hero éditorial immersif | Surtitre facultatif, H1, accroche, dates, bouton « Obtenir mon devis » (collection d'origine enregistrée), visuel principal en pleine largeur, chargé en priorité | code (surtitre, H1, accroche) ; admin (dates, visuel principal) |
| 02 | Opportunité commerciale | Titre, introduction facultative, bénéfices (titre, texte, visuel facultatif) en grille Bento ; contenu utile aussi hors saison | code (textes, emplacements) ; admin (visuels) |
| 03 | Offres et packs | Une carte par offre publiée, jamais de carte ajoutée (référence 3 × 2 sur desktop) : visuel, nom, hook, packs et leurs produits, bouton « Obtenir mon devis » de l'offre ; aucun prix, remise, configurateur ni page d'offre | admin (offres, packs, produits, « Visuel de l'offre ») ; code (titre, introduction, hook de chaque offre) |
| 04 | Catalogue contextuel | Carrousel des fiches produits : produits mis en avant, puis produits des packs, sans doublon | admin (produits) ; code (titre et introduction facultatifs) |
| 05 | Personnalisation | Titre, texte, visuel facultatif ; bouton « Envoyer ma demande par e-mail » vers `sales@printcom.ma`, objet « Collection … » | code (textes, emplacement) ; admin (visuel) |
| 06 | Processus d'achat | Étapes (titre et texte), réassurance vérifiée, visuel facultatif | code (textes, emplacement) ; admin (visuel) |
| 07 | Conversion | Titre et texte ; « Obtenir mon devis » et e-mail | code (texte générique du site sans contenu) |
| 08 | FAQ | Questions et réponses de la collection, accordéon natif | code |

Devis depuis une offre : la carte ouvre `/demande-de-devis?collection=<slug>&offre=<slug de l'offre>`. L'offre n'est reconnue que si elle figure dans la collection publiée ; la page de devis affiche « Collection : … · Offre : … » et la demande garde la page d'origine `/collections/<slug>#offre-<slug>` (colonne « Page d'origine » de l'admin). Le nom de l'offre sert d'identifiant : le renommer dans l'admin impose de mettre à jour son hook dans le code.

Visuels (décision du 23/12/2026) : toutes les ressources visuelles sont dans la médiathèque existante, avec leur texte alternatif (obligatoire), leur crédit et la case « Visuel illustratif » ; la composition, les layouts et la direction artistique restent dans le code. Dans la collection : « Visuel principal » (hero), « Visuel de l'offre » dans chaque offre, et « Visuels de la landing » pour les blocs éditoriaux. Chaque ligne de cette liste associe un emplacement à un visuel. L'emplacement est un identifiant stable en minuscules, chiffres et tirets (par exemple `personnalisation`, `benefice-1`), défini par la landing codée et jamais tiré d'un titre ; l'admin refuse un format invalide ou un doublon ; un emplacement que la landing ne prévoit pas n'est pas affiché. Emplacements de la composition de référence : ceux nommés dans le fichier de textes de la collection (bénéfices, personnalisation, processus d'achat) ; une landing dédiée donne sa propre liste dans sa fiche. Un média utilisé ne peut pas être supprimé de la médiathèque. Seul le visuel du hero est chargé en priorité ; les autres sont chargés en différé. Crédits et droits (décision du 23/12/2026) : deux champs distincts dans chaque média. « Mention d'attribution (publique) » s'affiche sous le visuel (« Crédit : … ») : seulement le texte exigé par la licence, vide sinon. « Droits et licence (interne) » n'est jamais affiché ni envoyé au site : source, licence, durée, territoire, justificatif, référence d'achat ; seule l'équipe le lit. Les anciennes mentions ne sont pas déplacées automatiquement : les relire une par une.

Socle technique : blocs dans `src/components/campaign/CampaignSections.tsx`, composition de référence `ReferenceLanding.tsx`, landings dédiées déclarées par slug dans `CollectionLanding.tsx`, règles communes dans `src/lib/campaign/landing.ts` et `slots.ts` (contrôle des emplacements). Aucune landing dédiée n'est encore codée.

Indexation (après le lancement), même principe que les familles : une collection n'est indexable et au sitemap que si elle est publiée et a son contenu validé dans le code ; sinon elle reste affichée en version réduite, non indexable. Le hub n'est indexable qu'avec au moins une collection complète.

## 4. Fiche de préparation (une par collection)

Données à fournir pour chaque collection, en complément de son brief commercial et UI/UX, qui fixe la structure et la direction artistique de sa landing. À remplir par Printcom pour Coupe du monde, Ramadan et Nouvel An amazigh. Brand Activation viendra plus tard, une fois l'offre validée. Les champs marqués « admin » restent modifiables dans l'admin, pour les mises à jour de saison sans déploiement ; les autres sont livrés dans le fichier validé (décision C3 A).

| Champ | Section | Obligatoire | Consignes |
|---|---|---|---|
| Nom affiché (H1) | 01 | oui | Le slug et l'adresse ne changent pas |
| Accroche orientée résultat | 01 | oui | Une ou deux phrases sur le résultat attendu par le client |
| Dates réelles de la saison (admin) | 01 | non | Début et fin si utiles ; sinon page permanente avec contenu utile hors saison |
| Visuel principal (admin) | 01 | oui | 16:10, au moins 1600 × 1000 px, texte alternatif, mention d'attribution si la licence l'exige, droits renseignés dans « Droits et licence (interne) » |
| Surtitre | 01 | non | Quelques mots au-dessus du H1 |
| Opportunité commerciale | 02 | conseillé | Titre, introduction facultative, bénéfices (titre et texte de chacun) ; contenu utile aussi hors saison |
| Offres (admin) | 03 | oui | Pour chaque offre : nom, besoin ou segment approuvé par Printcom |
| Hook de chaque offre | 03 | non | Une phrase courte ; sinon la carte reprend le besoin saisi dans l'admin |
| Visuel de chaque offre (admin) | 03 | non | « Visuel de l'offre » : 4:3, au moins 1200 × 900 px, texte alternatif, mention d'attribution si la licence l'exige, droits renseignés dans « Droits et licence (interne) » |
| Visuels des blocs (admin) | 02, 05, 06… | non | « Visuels de la landing » : un emplacement de la liste de la landing + un visuel ; mêmes règles de texte alternatif, d'attribution et de droits |
| Packs (admin) | 03 | oui | Nom, description, composition en produits parmi les 92 du catalogue, précision facultative ; aucun prix, remise ni quantité minimale |
| Produits mis en avant (admin) | 04 | non | Produits du catalogue ; les produits des packs s'y ajoutent automatiquement |
| Personnalisation | 05 | non | Titre et texte : ce qui est adaptable sur demande, sans capacité ni délai non validés |
| Processus d'achat | 06 | non | Étapes (titre et texte) et réassurance : uniquement des faits vérifiables par Printcom |
| Conversion | 07 | non | Titre et texte ; sinon texte générique du site |
| FAQ | 08 | conseillé | Questions et réponses propres à la collection |
| Title et meta description | SEO | oui | Comme pour les familles et les fiches |
| Hub /collections | — | non | H1, introduction, title et meta description de la page qui liste les collections |

Visuels : tous saisis dans la médiathèque et reliés dans la collection (« Visuel principal », « Visuel de l'offre », « Visuels de la landing »), jamais intégrés dans le code (décision du 23/12/2026, section 3).

Interdits, comme pour les autres contenus : prix, remises, délais, capacités ou garanties non validés, certifications sans justificatif, contenu fictif, marques ou visuels d'événements sans droits vérifiés (CDC §8 et T10).

## 5. Décisions prises (23/12/2026)

- **C1 B.** Le lancement exige au moins une collection complète. Les autres restent en brouillon jusqu'à ce qu'elles soient prêtes, puis sont publiées par l'administrateur. Brand Activation reste en brouillon (CDC T6).
- **C2 A.** Les quatre collections vides publiées en production repassent en brouillon, sans suppression et de façon réversible : par l'administrateur dans l'admin, ou par l'agent sur accord explicite pour cette écriture en production. Chacune est republiée quand elle est complète. Le hub devient vide, donc non indexable, comme prévu.
- **C3 A.** Architecture hybride, comme les familles et les fiches produits : structure, UI/UX, textes éditoriaux et SEO dans le code ; offres, bundles, relations produits, dates, médias et statuts de publication dans Payload. Composants existants réutilisés ; aucun page builder, aucune refonte du CMS, aucune migration de schéma.
- **C4 A.** Règle d'indexation « publiée et contenu validé ». Les sections de la section 3 ne constituent pas un gabarit obligatoire (précision ci-dessous).
- **Précision du 23/12/2026.** Chaque collection aura sa propre landing dédiée, codée dans Git, avec sa structure, sa direction artistique et sa stratégie commerciale. Composants réutilisables et mécanismes de publication, d'indexation et de devis conservés. Aucun champ ni migration.
- **Visuels administrables, 23/12/2026.** Ressources visuelles dans la médiathèque existante ; deux ajouts additifs et facultatifs validés par le propriétaire (« Visuel de l'offre », « Visuels de la landing ») ; migration `phase05_campaign_visuals` sans modification ni suppression de données ; emplacements stables, médias utilisés protégés, chargement différé hors hero, crédit public quand il est renseigné.
- **Droits des médias, 23/12/2026.** « Mention d'attribution (publique) » (`credit`) et « Droits et licence (interne) » (`rightsNote`, équipe seulement, contrôle d'accès du champ côté serveur) ; migration additive `phase05_media_rights_note` ; aucune reprise automatique des anciens crédits.
- **Architecture de référence, 23/12/2026.** Mission du propriétaire « Collections Landing Page Architecture » (CDC T10) : socle réutilisable et modulaire mis en place (section 3), devis contextualisé par offre, catalogue contextuel, e-mail `sales@printcom.ma`, SEO dans le HTML initial. Aucun contenu de collection rédigé, aucune offre, aucun pack, aucun visuel ni aucune promesse inventés. La landing Ramadan, première landing dédiée, attend son brief et ses contenus validés.
- **C2 A, exécution.** Faite le 23/12/2026 sur accord explicite du propriétaire (section 1, mise à jour).

## 6. Éléments attendus de Printcom (indépendants des décisions)

1. Brief commercial et UI/UX de la landing Ramadan, première landing dédiée : structure, direction artistique et stratégie commerciale, puis textes validés (fiche de la section 4). Aucune implémentation de cette landing avant leur réception.
2. Segments et compositions des offres et des bundles : ils doivent être approuvés par Printcom (CDC §8). Les exemples du CDC (fan zone café, retail, entreprise, hôtel, agence, niveaux Essential, Business, Signature) ne sont pas validés.
3. Dates réelles de chaque saison : le Nouvel An amazigh (mi-janvier) et Ramadan (début février 2027 environ) sont trop proches pour le calendrier indicatif du CDC (publication environ trois mois avant). Le choix de la première saison visée revient à Printcom.
4. Visuels et preuves de droits, pour les collections comme pour le catalogue, qui n'a aujourd'hui aucune image.
5. Droits de marque : nom et visuels des événements à vérifier avant publication (CDC §8 et T10), notamment pour la Coupe du monde.
