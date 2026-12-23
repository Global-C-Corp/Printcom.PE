# Taxonomie technique V2 : référentiel canonique

Document du 23/12/2026, référentiel canonique des caractéristiques techniques des 92 fiches produits (décision du propriétaire du 23/12/2026) : il prévaut sur la table de correspondance et les propositions antérieures. Il réunit les décisions du questionnaire par famille, les points T1 et T2, les décisions R1 à R5 (toutes validées le 23/12/2026), le bilan des relations, le registre des mentions non résolues et des capacités à étudier, et les contrôles de cohérence. Toute évolution passe par une décision du propriétaire, puis par Git et une preview.

Mise en œuvre sur la preview uniquement (section 12) : migration additive et import idempotent. Aucun changement en production, aucune fusion dans `main`, aucune modification GA4/GTM. Les contenus éditoriaux validés, l’architecture V5.1, le Shared Commercial Offer et les autres chantiers clôturés ne sont pas concernés.

Sources : taxonomie actuelle (CDC Partie III §11, lue en production le 23/12/2026), fichier validé « PRINTCOM-92-produits-contenu-SEO-VALIDE », V2 validée à 91 termes et réponses du questionnaire du 23/12/2026.

## 1. Consignes du propriétaire appliquées

- Taxonomie maintenue à 91 termes ; aucune nouvelle entité Payload.
- Conditions et réserves techniques, documentaires et réglementaires conservées mot pour mot ; une capacité conditionnelle n’est jamais affichée comme confirmée.
- Aucune compatibilité déduite par simple analogie entre deux produits. Une mention générique n’est résolue que par votre décision ; sinon elle reste au registre des mentions non résolues, pour enrichissement ultérieur.
- « Papier épais » = Bristol uniquement sur Cartes promotionnelles et Fourreaux, jamais en règle générale.
- Vocabulaire « lamination » conservé dans le contenu public des trois fiches vinyles, sous forme de variante, sans nouvelle entité ; films de protection des vinyles distincts des pelliculages papier.
- Support photoluminescent : support rigide seulement. Protection antidérapante : lamination de protection pour marquage au sol.
- Aucune certification, classe de résistance au glissement ni conformité réglementaire déclarée sans justificatif.
- Doctrine SEO : taxonomie compacte, sémantique riche, relations précises, contenu dans le HTML initial, aucune page taxonomique indexable.

## 2. Décisions du questionnaire

| N° | Famille | Mention | Fiches | Décision |
|---|---|---|---|---|
| G1 | Toutes | « papier couché », « couché » | 21 | Couché mat et Couché brillant. |
| G2 | Toutes | « pelliculage » | 11 | Pelliculage mat et Pelliculage brillant, sans exception. |
| G3 | Toutes | « dorure » | 4 | Dorure à chaud. |
| G4 | Papeterie, Supports marketing, Édition | carton des couvertures | 6 | Carton compact ; Thèses et mémoires : Carton compact et Carton gris. |
| G5 | Papeterie | carton des fonds et supports | 2 | Carton gris (Blocs-notes, Calendriers). |
| E1 | Papeterie | Chemises à rabats, « découpe » | 1 | Forme personnalisée. |
| E2 | Papeterie | Agendas, « marquage couverture » | 1 | Dorure à chaud. |
| E3 | Supports marketing | Cartes promotionnelles, « papier épais, carton » | 1 | Bristol et Carton compact. |
| — | Édition et documents | — | 10 | Aucune question : réglée par G1, G2, G4 ; confirmée telle quelle. |
| G6 | Packaging | « découpe » | 8 | Forme personnalisée. |
| E4 | Packaging | Boîtes alimentaires, carton | 1 | Carton compact (adapté au contact alimentaire, sous réserve documentaire) ; remplacée par T2 : non importée tant que le justificatif manque. |
| E5 | Packaging | Boîtes pharmaceutiques, « braille à étudier » | 1 | Reste à étudier. |
| E6 | Packaging | Fourreaux, « papier épais » | 1 | Bristol. |
| E7 | Packaging | Pochettes, « papier », « carton léger », « film selon usage » | 1 | Papier offset et Kraft ; Carton compact ; film non résolu. |
| G7 | Étiquettes et stickers | « découpe » des étiquettes | 6 | Mi-chair. |
| G8 | Étiquettes et stickers | « vernis » | 3 | Vernis UV. |
| G9 | Étiquettes et stickers | « protection de surface » | 2 | Non résolu. |
| E8 | Étiquettes et stickers | Étiquettes pharmaceutiques, « film à spécification validée » | 1 | Non résolu. |
| E9 | Étiquettes et stickers | Étiquettes en planche, « film adhésif » | 1 | Non résolu. |
| E10 | Étiquettes et stickers | Étiquettes transparentes, « flexographie avec blanc » | 1 | Reste à étudier. |
| E11 | Étiquettes et stickers | Étiquettes de sécurité, « film témoin » | 1 | Reste à étudier. |
| G10 | PLV, Affichage, Signalétique | « PVC » | 15 | PVC expansé ; « adapté » conservé sur la Signalétique extérieure. |
| G11 | PLV | « carton » | 6 | Non résolu. |
| G12 | PLV | « découpe » | 7 | Non résolu. |
| E12 | PLV | Kakémonos, « film » | 1 | Non résolu. |
| G13 | Affichage et grand format | « découpe » | 6 | Cas 1 (fiche précisant sa découpe) : réglée par la Découpe numérique ; cas 2 : non résolu. |
| G14 | Affichage et grand format | « lamination » | 3 | Pelliculage mat et brillant, variante « lamination ». |
| G15 | Affichage et grand format | « protection » | 3 | Non résolu ; « selon usage » conservé (Affiches). |
| E13 | Affichage et grand format | Bâches, « mesh » | 1 | Variante « mesh » de la Bâche. |
| E14 | Affichage et grand format | Habillage de vitrines, « microperforé » | 1 | Variante « microperforé » du Vinyle. |
| E15 | Affichage et grand format | Impression événementielle, « papier », « panneaux rigides » | 1 | Non résolus. |
| G16 | Signalétique | « découpe » | 9 | Cas 1 (Enseignes, Marquage au sol) : réglée par la Découpe numérique ; cas 2 : non résolu. |
| E16 | Signalétique | Signalétique extérieure, « protection » | 1 | Non résolu. |
| E17 | Signalétique | Marquage au sol, « adhésif industriel » | 1 | Reste à étudier. |
| E18 | Signalétique | Support photoluminescent | 1 | Supports rigides et objets ; support rigide seulement. |
| E19 | Signalétique | Protection antidérapante | 1 | Groupe Pelliculage ; lamination de protection pour marquage au sol. |
| G17 | Goodies | portée d’une condition en fin de liste | 9 | Lecture prudente : la condition s’applique à chaque matière. |
| E20 | Goodies | Parapluies, « fibre » | 1 | Non résolu ; Métal (selon modèle) seul affiché. |
| E21 | Goodies | Batteries externes, « gravure » | 1 | Reste à étudier. |
| E22 | Goodies | Coffrets cadeaux, « carton », « découpe » | 1 | Non résolus. |
| T1 | Toutes | libellés Offset, Texturé, Recyclé | — | Papier offset, Papier texturé, Papier recyclé ; identifiants et slugs inchangés ; anciens libellés en synonymes. |
| T2 | Packaging | Boîtes alimentaires, « adapté au contact alimentaire » | 1 | Relation non importée tant que Printcom n’a pas fourni le justificatif ; mention au registre. |

## 3. Bilan consolidé

| Élément | Nombre |
|---|---|
| Relations produit-terme validées | 558 (supports et matières 201, finitions 176, technologies 181) |
| dont relations sans condition | 529 |
| dont relations conditionnelles (réserve affichée) | 29 |
| dont relations avec variantes | 26 |
| dont relations issues d’une décision du questionnaire | 126 |
| Mentions réglées par la fiche elle-même (découpe) | 4 |
| Mentions non résolues (registre, sans relation) | 40 |
| Capacités à étudier (sans relation) | 6 |
| Mentions hors taxonomie (sans relation) | 23 |
| Termes reliés à au moins une fiche | 77 sur 91 |

### 3.1 Relations validées

Le détail par fiche figure en annexe. Une relation « sans condition » est affichée seule ; une variante précise le terme sans le conditionner.

### 3.2 Relations conditionnelles

| Fiche | Relation affichée | Origine |
|---|---|---|
| Enveloppes | Impression offset (impression des zones accessibles) | fichier validé |
| Enveloppes | Impression numérique (impression des zones accessibles) | fichier validé |
| Boîtes alimentaires | Collage (adapté) | fichier validé |
| Boîtes pharmaceutiques | Carton compact (à spécification validée) | fichier validé |
| Étiquettes alimentaires | Film polypropylène (à spécification validée) | fichier validé |
| Présentoirs de sol | Bois (selon étude) | fichier validé |
| Chevalets | Métal — aluminium (selon structure) | fichier validé |
| Roll-ups | Textile (adapté) | fichier validé |
| Signalétique extérieure | PVC expansé (adapté) | G10 |
| Batteries externes personnalisées | Plastique (selon référence) | fichier validé |
| Batteries externes personnalisées | Métal (selon référence) | fichier validé |
| Parapluies personnalisés | Métal (selon modèle) | fichier validé |
| Clés USB personnalisées | Plastique (selon modèle) | fichier validé |
| Clés USB personnalisées | Métal (selon modèle) | fichier validé |
| Clés USB personnalisées | Bois (selon modèle) | fichier validé |
| Porte-clés personnalisés | Métal (selon modèle) | fichier validé |
| Porte-clés personnalisés | Plastique (selon modèle) | fichier validé |
| Porte-clés personnalisés | Textile (selon modèle) | fichier validé |
| Casquettes personnalisées | Textile — coton, polyester (selon modèle) | fichier validé |
| Polos personnalisés | Textile — coton piqué, polyester, mélange (selon modèle) | fichier validé |
| T-shirts personnalisés | Textile — coton, polyester (selon modèle) | fichier validé |
| Tote bags personnalisés | Textile — coton, polyester (selon modèle) | fichier validé |
| Tote bags personnalisés | Toile (selon modèle) | fichier validé |
| Gourdes et bouteilles personnalisées | Métal — inox, aluminium (selon référence) | fichier validé |
| Gourdes et bouteilles personnalisées | Plastique (selon référence) | fichier validé |
| Mugs personnalisés | Céramique (selon modèle) | fichier validé |
| Mugs personnalisés | Métal (selon modèle) | fichier validé |
| Stylos personnalisés | Plastique (selon modèle) | fichier validé |
| Stylos personnalisés | Métal (selon modèle) | fichier validé |

### 3.3 Registre des mentions non résolues

Conservées pour enrichissement ultérieur. Aucune relation n’est créée ; une mention ne sera résolue que par une décision explicite, avec ses conditions.

| Mention | Taxonomie | Fiche | Conditions conservées | Décision |
|---|---|---|---|---|
| Carton | Supports et matières | Boîtes alimentaires | adapté au contact alimentaire, sous réserve documentaire | E4, T2 |
| Film | Supports et matières | Pochettes | selon usage | E7c |
| Protection de surface | Finitions | Étiquettes alimentaires | — | G9 |
| Film | Supports et matières | Étiquettes pharmaceutiques | à spécification validée | E8 |
| Protection de surface | Finitions | Étiquettes pharmaceutiques | — | G9 |
| Film adhésif | Supports et matières | Étiquettes en planche | — | E9 |
| Découpe | Finitions | Présentoirs de comptoir | — | G12 |
| Découpe | Finitions | Présentoirs de sol | — | G12 |
| Carton | Supports et matières | Stop-rayons | — | G11 |
| Carton | Supports et matières | Frontons | — | G11 |
| Découpe | Finitions | Frontons | — | G12 |
| Carton | Supports et matières | Totems | — | G11 |
| Découpe | Finitions | Totems | — | G12 |
| Carton | Supports et matières | Chevalets | — | G11 |
| Découpe | Finitions | Chevalets | — | G12 |
| Film | Supports et matières | Kakémonos | — | E12 |
| Carton | Supports et matières | Displays | — | G11 |
| Découpe | Finitions | Displays | — | G12 |
| Carton | Supports et matières | Habillage de linéaires | — | G11 |
| Découpe | Finitions | Habillage de linéaires | — | G12 |
| Protection | Finitions | Affiches | selon usage | G15 |
| Découpe | Finitions | Panneaux publicitaires | — | G13 cas 2 |
| Protection | Finitions | Panneaux publicitaires | — | G15 |
| Découpe | Finitions | Habillage de vitrines | — | G13 cas 2 |
| Découpe | Finitions | Habillage mural | — | G13 cas 2 |
| Protection | Finitions | Habillage mural | — | G15 |
| Papier | Supports et matières | Impression événementielle | — | E15a |
| Panneaux rigides | Supports et matières | Impression événementielle | — | E15b |
| Découpe | Finitions | Impression événementielle | — | G13 cas 2 |
| Découpe | Finitions | Plaques professionnelles | — | G16 cas 2 |
| Découpe | Finitions | Signalétique intérieure | — | G16 cas 2 |
| Découpe | Finitions | Signalétique extérieure | — | G16 cas 2 |
| Protection | Finitions | Signalétique extérieure | — | E16 |
| Découpe | Finitions | Signalétique directionnelle | — | G16 cas 2 |
| Découpe | Finitions | Signalétique de sécurité | — | G16 cas 2 |
| Découpe | Finitions | Panneaux de chantier | — | G16 cas 2 |
| Découpe | Finitions | Signalétique sur mesure | — | G16 cas 2 |
| Carton | Supports et matières | Coffrets cadeaux d’entreprise | — | E22 |
| Découpe | Finitions | Coffrets cadeaux d’entreprise | — | E22 |
| Fibre (structure) | Supports et matières | Parapluies personnalisés | selon modèle | E20 |

### 3.4 Capacités à étudier

Le fichier les déclare non confirmées : aucune relation, aucun affichage avant confirmation de Printcom.

| Fiche | Mention | Taxonomie | Si Printcom confirme | Décision |
|---|---|---|---|---|
| Boîtes pharmaceutiques | Braille à étudier | Finitions | Variante « braille » du Gaufrage ou du Vernis sélectif 3D, selon le procédé, sans nouveau terme. | E5 |
| Étiquettes transparentes | Flexographie avec blanc à étudier | Technologies | Flexographie avec la variante « avec blanc ». | E10 |
| Étiquettes de sécurité | Film témoin à étudier | Supports et matières | Variante du Film destructible ou nouveau terme, à soumettre au propriétaire. | E11 |
| Stop-rayons | Fixation à étudier | Finitions | Aucune relation : la fixation est hors taxonomie. | — |
| Marquage au sol | Adhésif industriel à étudier | Supports et matières | Variante « adhésif industriel » du Film de sol. | E17 |
| Batteries externes personnalisées | Gravure à étudier | Technologies | Technologie Gravure (terme existant). | E21 |

### 3.5 Mentions réglées par la fiche elle-même

| Fiche | Mention | Réglée par | Décision |
|---|---|---|---|
| Vinyles adhésifs | découpe (finitions) | Découpe numérique, citée par la même fiche | G13 cas 1 |
| Habillage de véhicules | découpe (finitions) | Découpe numérique, citée par la même fiche | G13 cas 1 |
| Enseignes | découpe (finitions) | Découpe numérique, citée par la même fiche | G16 cas 1 |
| Marquage au sol | découpe (finitions) | Découpe numérique, citée par la même fiche | G16 cas 1 |

## 4. Contrôles de cohérence

Contrôles exécutés automatiquement sur l’ensemble du référentiel et des 92 fiches.

| Axe | Contrôle | Résultat |
|---|---|---|
| Sémantique | Nombre de termes | 91 termes (58 actuels, 33 nouveaux) ; aucun terme ajouté par le questionnaire. |
| Sémantique | Identifiants et slugs | Les 58 termes actuels gardent identifiant et slug ; slugs uniques dans chaque référentiel. |
| Sémantique | Un concept, une taxonomie | Aucun libellé présent dans deux référentiels ; doublons finitions/technologies rattachés à une seule taxonomie (section 9). |
| Sémantique | Variantes | 22 variantes sur 11 termes, chacune déclarée sur son terme et affichée seulement sur les fiches qui la citent ou que vous avez désignées (G14, E19). |
| Sémantique | Conditions | Toutes les conditions affichées appartiennent à la liste fermée de dix conditions reprises du fichier. |
| Commerciale | Conditions conservées | Aucune condition retirée : 29 relations conditionnelles affichent leur réserve (contrôle automatique sur chaque mention du fichier). |
| Commerciale | Capacités à étudier | 6 mentions « à étudier » : aucune relation, aucun affichage. |
| Commerciale | Mentions non résolues | 40 mentions conservées dans le registre (section 3.3), sans relation : rien n’est déduit par analogie. |
| Commerciale | Engagements | Aucun prix, délai, garantie, certification ni classe de glissance dans les termes, variantes ou conditions affichés. La mention « adapté au contact alimentaire » n’est pas affichée (T2) : la relation reste au registre jusqu’au justificatif. |
| Sémantique | Impression UV et supports rigides | Impression UV sur 16 fiches ; Impression sur supports rigides conservée, reliée à aucune fiche ; Vernis UV (finition) distinct. |
| SEO | Pages taxonomiques | Aucune page de terme, aucune entrée de sitemap ; filtres du catalogue en `noindex, follow`. |
| SEO | HTML initial | Termes, variantes et conditions rendus côté serveur dans la grille Bento. |
| SEO | Données structurées | `material` du JSON-LD : matières sans condition seulement ; 79 fiches en déclarent au moins une ; 26 matières conditionnelles restent visibles mais non déclarées. |
| SEO | Synonymes | 23 synonymes et anciens libellés, pour la recherche interne seulement, jamais affichés. |
| SEO | Termes sans fiche | 14 termes ne sont reliés à aucune fiche ; ceux en brouillon ne sont pas publiés et n’apparaissent pas dans les filtres ; les cinq termes publiés sans fiche restent publiés (R5) : les filtres du catalogue ne proposent que les termes reliés à au moins une fiche publiée (calcul dynamique, décision du 23/12/2026) : ils n’y apparaissent donc pas. |
| SEO | Libellés dans les filtres et le JSON-LD | Libellés de papier explicites (T1) : Papier offset, Papier texturé, Papier recyclé ; plus de confusion avec la technologie Impression offset dans les filtres à plat et le JSON-LD. |

**Contradiction résolue.** E4 affichait « Carton compact (adapté au contact alimentaire, sous réserve documentaire) », contraire à la consigne ultérieure excluant toute conformité réglementaire sans justificatif : résolue par T2 (relation non importée, mention au registre).

**Points de vigilance, sans réouverture.** Pour mémoire, sans réouverture : G4, E4, E7a et E7b ont été tranchés avant votre consigne « aucune compatibilité par analogie » ; ce sont vos choix explicites et ils sont conservés. Printcom pourra les ajuster s’il le souhaite.

**Fiches sans support ou sans finition dans la grille** (mentions non résolues ou fichier muet) :

- Enveloppes : finitions.
- Boîtes alimentaires : supports et matières.
- Habillage mural : finitions.
- Signalétique de sécurité : finitions.
- Coffrets cadeaux d’entreprise : supports et matières.
- Batteries externes personnalisées : finitions.
- Parapluies personnalisés : finitions.
- Clés USB personnalisées : finitions.
- Casquettes personnalisées : finitions.
- Polos personnalisés : finitions.
- T-shirts personnalisés : finitions.
- Tote bags personnalisés : finitions.
- Gourdes et bouteilles personnalisées : finitions.
- Mugs personnalisés : finitions.
- Stylos personnalisés : finitions.

**Termes publiés en production sans aucune fiche après import** (concernés par R5, conservés publiés par décision du propriétaire du 23/12/2026) : Carton kraft, Dorure argent, Débossage, Découpe laser, Impression sur supports rigides.

## 5. Points transverses (tranchés le 23/12/2026)

**T1 : A.** « Offset », « Texturé » et « Recyclé » deviennent « Papier offset », « Papier texturé » et « Papier recyclé » : libellés explicites dans les filtres à plat du catalogue et dans le JSON-LD, sans confusion avec la technologie Impression offset. Identifiants et slugs inchangés ; anciens libellés en synonymes de recherche. Taxonomie maintenue à 91 termes.

**T2 : B.** La relation « Carton compact (adapté au contact alimentaire, sous réserve documentaire) » des Boîtes alimentaires n’est pas importée tant que Printcom n’a pas fourni le justificatif : la mention rejoint le registre (section 3.3), avec ses deux conditions. « Collage (adapté) », sans mention réglementaire, reste affiché.

## 6. Décisions finales (validées le 23/12/2026)

| N° | Point | Décision |
|---|---|---|
| R1 | Référentiel final de 91 termes (section 7), avec ses variantes, ses synonymes et les décisions du questionnaire, y compris T1. | Validé. |
| R2 | Modèle de données : champ `variants` sur les trois référentiels, champ `technicalDetails` sur les produits (terme, variante, conditions de la liste fermée), validation côté serveur ; nouvelle valeur de groupe `faconnage`. Migration additive, sans perte de données. | Validé. |
| R3 | Affichage dans la grille Bento : terme, variantes de la fiche, conditions entre parenthèses, dans le HTML initial ; `material` du JSON-LD limité aux matières sans condition ; descriptions des termes neutres (sans support particulier), rédigées et validées par Printcom, jamais générées. | Validé. |
| R4 | Import idempotent des 558 relations validées (529 sans condition, 29 conditionnelles), sur les fiches sans relation technique ; mentions non résolues et capacités à étudier non importées, conservées dans ce registre. | Validé. |
| R5 | Publication des seuls termes reliés à une fiche publiée, par l’administrateur. Les 5 termes publiés sans fiche (section 4) restent publiés : dépendances vérifiées en production, aucune ; décision du propriétaire du 23/12/2026 (la recommandation initiale prévoyait leur dépublication). Aucun terme supprimé ; toute dépublication ou suppression ultérieure exige un accord administratif. | Validé ; termes conservés publiés. |

## 7. Référentiel final : 91 termes

« Fiches » : nombre de fiches reliées au terme après import. État : production ; sur la preview, tous les termes sont en brouillon.

### Supports et matières

**Papier** (`papier`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Couché mat | 1 · `couche-mat` | brouillon | — | — | 21 | — |
| Couché brillant | 2 · `couche-brillant` | brouillon | — | — | 21 | — |
| Papier offset | 3 · `offset` | brouillon | — | Offset (ancien libellé), papier offset non couché | 26 | — |
| Bristol | 4 · `bristol` | publié | — | — | 2 | — |
| Kraft | 5 · `kraft` | brouillon | — | papier kraft | 4 | — |
| Papier recyclé | 6 · `recycle` | brouillon | — | Recyclé (ancien libellé) | — | — |
| Papier texturé | 7 · `texture` | brouillon | — | Texturé (ancien libellé) | 1 | — |
| Autocollant | 8 · `autocollant` | publié | — | papier adhésif | 7 | — |
| Papier synthétique | 9 · `papier-synthetique` | brouillon | — | — | — | — |
| Papier autocopiant | nouveau · `papier-autocopiant` | à créer, brouillon | — | autocopiant | 2 | — |
| Papier journal | nouveau · `papier-journal` | à créer, brouillon | — | — | 1 | — |
| Papier affiche | nouveau · `papier-affiche` | à créer, brouillon | — | — | 1 | — |
| Papier photo | nouveau · `papier-photo` | à créer, brouillon | — | — | 1 | — |
| Papier de soie | nouveau · `papier-de-soie` | à créer, brouillon | — | — | 1 | — |
| Papier mural | nouveau · `papier-mural` | à créer, brouillon | — | — | 1 | — |

**Carton** (`carton`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Carton compact | 10 · `carton-compact` | publié | — | — | 16 | — |
| Carton ondulé | 11 · `carton-ondule` | publié | — | — | 2 | — |
| Microcannelure | 12 · `microcannelure` | brouillon | — | — | 2 | — |
| Carton gris | 13 · `carton-gris` | publié | — | — | 3 | — |
| Carton kraft | 14 · `carton-kraft` | publié | — | — | — | — |

**Supports souples** (`supports_souples`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Vinyle | 15 · `vinyle` | brouillon | monomère, polymère, coulé, opaque, microperforé | vinyle adhésif | 6 | — |
| Bâche | 16 · `bache` | publié | PVC, mesh | — | 4 | — |
| Toile | 17 · `toile` | brouillon | — | — | 1 | — |
| Textile | 18 · `textile` | brouillon | polyester, coton, coton piqué, mélange | — | 11 | — |
| Film transparent | 19 · `film-transparent` | brouillon | adhésif | — | 2 | — |
| Film polypropylène | nouveau · `film-polypropylene` | à créer, brouillon | — | film pp | 4 | « Film PP » dans le fichier ; distinct du Papier synthétique (taxonomie maintenue à 91 termes). |
| Film dépoli | nouveau · `film-depoli` | à créer, brouillon | — | — | 1 | — |
| Film de sol | nouveau · `film-de-sol` | à créer, brouillon | — | — | 1 | — |
| Film mural | nouveau · `film-mural` | à créer, brouillon | — | — | 1 | — |
| Film roll-up | nouveau · `film-roll-up` | à créer, brouillon | — | — | 1 | — |
| Film destructible | nouveau · `film-destructible` | à créer, brouillon | — | — | 1 | — |

**Supports rigides et objets** (`supports_rigides`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| PVC expansé | 20 · `pvc-forex` | brouillon | — | PVC Forex (ancien libellé), pvc | 15 | « PVC » du fichier = PVC expansé (G10). |
| Plexiglas | 21 · `plexiglas` | brouillon | — | — | 6 | — |
| Aluminium composite | 22 · `dibond` | brouillon | — | Dibond (ancien libellé) | 9 | — |
| Polypropylène alvéolaire | 23 · `akilux` | publié | — | Akilux (ancien libellé) | 2 | — |
| Carton plume | 24 · `carton-plume` | publié | — | — | 1 | — |
| Bois | 25 · `bois` | publié | — | — | 2 | — |
| Métal | 26 · `metal` | brouillon | aluminium, inox | — | 13 | — |
| Support photoluminescent | nouveau · `support-photoluminescent` | à créer, brouillon | — | — | 1 | Support rigide seulement (E18). Aucune certification ni conformité déclarée. |
| Céramique | nouveau · `ceramique` | à créer, brouillon | — | — | 1 | Matière d’objet. |
| Plastique | nouveau · `plastique` | à créer, brouillon | PET | — | 6 | Matière d’objet. |

### Finitions

**Pelliculage** (`pelliculage`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Pelliculage mat | 1 · `pelliculage-mat` | brouillon | lamination | — | 14 | Variante « lamination » réservée aux trois fiches vinyles (G14). Description du terme neutre, sans mention du papier. |
| Pelliculage brillant | 2 · `pelliculage-brillant` | brouillon | lamination | — | 14 | Variante « lamination » réservée aux trois fiches vinyles (G14). Description du terme neutre, sans mention du papier. |
| Pelliculage soft touch | 3 · `pelliculage-soft-touch` | brouillon | — | — | — | — |
| Pelliculage anti-rayures | 4 · `pelliculage-anti-rayures` | brouillon | — | — | — | — |
| Protection antidérapante | nouveau · `protection-antiderapante` | à créer, brouillon | lamination | — | 1 | Groupe Pelliculage (E19) : lamination de protection pour marquage au sol. Aucune classe de glissance, certification ni conformité déclarée. |

**Vernis** (`vernis`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Vernis machine | 5 · `vernis-machine` | brouillon | — | — | — | — |
| Vernis UV | 6 · `vernis-uv` | brouillon | — | — | 3 | — |
| Vernis sélectif | 7 · `vernis-selectif` | brouillon | — | — | — | — |
| Vernis sélectif 3D | 8 · `vernis-selectif-3d` | brouillon | — | — | — | — |

**Ennoblissement** (`ennoblissement`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Dorure à chaud | 9 · `dorure-a-chaud` | publié | — | — | 5 | — |
| Dorure argent | 10 · `dorure-argent` | publié | — | — | — | — |
| Gaufrage | 11 · `gaufrage` | brouillon | — | — | 2 | — |
| Débossage | 12 · `debossage` | publié | — | — | — | — |
| Marquage holographique | 13 · `marquage-holographique` | brouillon | — | — | — | — |

**Découpe** (`decoupe`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Coupe droite | 14 · `coupe-droite` | publié | — | coupe | 14 | — |
| Coins arrondis | 15 · `coins-arrondis` | publié | — | — | 1 | — |
| Forme personnalisée | 16 · `forme-personnalisee` | brouillon | — | découpe contour | 12 | — |
| Découpe laser | 17 · `decoupe-laser` | publié | — | — | — | — |
| Mi-chair | 18 · `mi-chair` | brouillon | — | découpe mi-chair | 9 | — |
| Découpe numérique | nouveau · `decoupe-numerique` | à créer, brouillon | — | — | 5 | Reprend « découpe numérique » et « découpe vinyle », déplacés des technologies. |

**Reliure** (`reliure`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Agrafage | 19 · `agrafage` | publié | — | — | 8 | — |
| Dos carré collé | 20 · `dos-carre-colle` | publié | — | dos collé | 8 | — |
| Spirale | 21 · `spirale` | brouillon | — | — | 7 | — |
| Couture | 22 · `couture` | publié | — | — | 4 | — |
| Wire-O | 23 · `wire-o` | brouillon | — | — | — | — |
| Couverture rigide | 24 · `couverture-rigide` | publié | — | reliure rigide | 1 | — |
| Collage en tête | nouveau · `collage-en-tete` | à créer, brouillon | — | — | 1 | Reliure des blocs-notes. |

**Façonnage** (`faconnage`, nouvelle valeur)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Pliage | nouveau · `pliage` | à créer, brouillon | — | — | 11 | — |
| Rainage | nouveau · `rainage` | à créer, brouillon | — | — | 10 | — |
| Perforation | nouveau · `perforation` | à créer, brouillon | — | — | 2 | Perforation du papier (détachable, classement), distincte du perçage des panneaux. |
| Perçage | nouveau · `percage` | à créer, brouillon | — | — | 6 | Perçage des supports rigides. |
| Numérotation | nouveau · `numerotation` | à créer, brouillon | — | — | 4 | — |
| Collage | nouveau · `collage` | à créer, brouillon | — | — | 7 | Collage des emballages et pochettes ; distinct du collage en tête (reliure). |
| Assemblage | nouveau · `assemblage` | à créer, brouillon | montage poignées, montage cassette, montage attache | montage | 18 | Réunit « assemblage » et « montage » : un seul concept. |
| Ourlets | nouveau · `ourlets` | à créer, brouillon | — | — | 4 | — |
| Œillets | nouveau · `oeillets` | à créer, brouillon | — | — | 2 | — |
| Fourreaux | nouveau · `fourreaux` | à créer, brouillon | — | — | 2 | Fourreaux des bâches et kakémonos (pas le produit Fourreaux ; aucun conflit, les termes n’ont pas de page publique). |
| Renforts | nouveau · `renforts` | à créer, brouillon | — | — | 1 | — |

### Technologies (procédés d’impression et de marquage)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Impression offset | 1 · `impression-offset` | publié | — | offset | 48 | — |
| Impression numérique | 2 · `impression-numerique` | publié | textile | numérique | 53 | — |
| Impression grand format | 3 · `impression-grand-format` | publié | — | numérique grand format | 22 | — |
| Impression sur supports rigides | 4 · `impression-sur-supports-rigides` | publié | — | — | — | Terme distinct d’Impression UV, conservé tel quel ; le fichier validé ne le cite pour aucune fiche. |
| Sérigraphie | 5 · `serigraphie` | publié | — | — | 8 | — |
| Flexographie | 6 · `flexographie` | publié | — | — | 11 | — |
| Impression UV | 7 · `impression-uv` | publié | — | uv | 16 | Distincte d’Impression sur supports rigides et du Vernis UV. |
| Sublimation | 8 · `sublimation` | publié | — | — | 4 | — |
| Tampographie | nouveau · `tampographie` | à créer, brouillon | — | — | 6 | — |
| Gravure | nouveau · `gravure` | à créer, brouillon | — | — | 6 | Marquage par gravure des plaques et des objets ; à ne pas confondre avec l’héliogravure. |
| Transfert textile | nouveau · `transfert-textile` | à créer, brouillon | — | — | 5 | Marquage par transfert des articles textiles ; distinct du film d’application des stickers. |
| Broderie | nouveau · `broderie` | à créer, brouillon | — | — | 2 | — |

## 8. Règles, modèle de données et doctrine SEO

| Classe | Traitement |
|---|---|
| Terme existant | Relation vers le terme, avec ses conditions. |
| Synonyme | Relation vers le terme ; synonyme de recherche, jamais affiché. |
| Variante technique | Relation vers le terme parent ; variante déclarée sur le terme, affichée sur la fiche qui la cite. |
| Nouveau terme | Terme créé en brouillon (inclus dans les 91). |
| Mention composée | Décomposée en termes, condition conservée sur chacun. |
| Catégorie générique | Résolue fiche par fiche par décision du propriétaire, sinon registre des mentions non résolues. |
| Doublon déplacé | Rattaché à la seule taxonomie qui le porte. |
| À étudier | Aucune relation avant confirmation de Printcom. |
| Contrainte hors taxonomie | Aucune relation ; reste dans le texte de la fiche et l’étude du devis. |

**Conditions conservées** (liste fermée, mot pour mot) : « selon modèle », « selon référence », « selon étude », « selon structure », « selon usage », « adapté », « adapté au contact alimentaire », « à spécification validée », « sous réserve documentaire », « impression des zones accessibles ».

**Frontière entre les taxonomies.** Supports et matières : ce sur quoi on imprime ou ce qui compose l’article. Technologies : procédé qui imprime ou marque. Finitions : opération qui transforme, protège, relie ou assemble après impression.

**Doctrine SEO.** Taxonomie compacte (91 termes ; variantes, synonymes et conditions ne créent ni terme, ni filtre, ni page). Sémantique riche (variantes et conditions propres à chaque fiche, vocabulaire métier du fichier validé). Relations précises (aucune relation sans mention du fichier ou décision du propriétaire). HTML initial (grille rendue côté serveur). Aucune page taxonomique indexable (pas de page de terme ni d’entrée de sitemap ; filtres en `noindex, follow`).

## 9. Doublons entre finitions et technologies

| Concept | Référentiel final |
|---|---|
| Broderie, gravure, transfert | Technologies seulement (Transfert textile). Pour Stickers vitrine, « transfert » = film d’application : hors taxonomie. |
| Découpe numérique, découpe vinyle | Finitions, groupe Découpe : Découpe numérique. |
| Marquage, marquage de surface, marquage textile | Aucun terme : procédé porté par les technologies. |
| Montage, assemblage | Assemblage ; montages précis en variantes. |
| Impression UV et Impression sur supports rigides | Deux termes distincts, jamais fusionnés. |

## 10. Contraintes hors taxonomie

| Mention | Fiches | Nature |
|---|---|---|
| accessoires selon référence (supports et matières) | Lanyards et tours de cou | Accessoires de l’article. |
| articles selon composition (supports et matières) | Coffrets cadeaux d’entreprise | Contenu du coffret. |
| calage (supports et matières) | Coffrets cadeaux d’entreprise | Élément d’emballage. |
| calage selon étude (supports et matières) | Packaging sur mesure | Élément d’emballage. |
| sous réserve documentaire (supports et matières) | Boîtes alimentaires | Condition du carton de la même fiche, conservée avec lui. |
| fixation (finitions) | Signalétique de sécurité, Signalétique intérieure, Signalétique sur mesure | Accessoire de pose (décision actée avec la V2). |
| impression des zones accessibles (finitions) | Enveloppes | Condition des technologies de la même fiche, conservée avec elles. |
| impression motif (finitions) | Papier d’emballage | Impression : relève des technologies. |
| marquage (finitions) | Coffrets cadeaux d’entreprise, Porte-clés personnalisés | Le procédé est porté par les technologies de la fiche. |
| marquage de surface (finitions) | Batteries externes personnalisées, Clés USB personnalisées, Gourdes et bouteilles personnalisées, Mugs personnalisés, Stylos personnalisés | Le procédé est porté par les technologies de la fiche. |
| marquage textile (finitions) | Parapluies personnalisés, T-shirts personnalisés, Tote bags personnalisés | Le procédé est porté par les technologies de la fiche. |
| raccords (finitions) | Habillage mural | Préparation et pose en lés. |
| rembobinage (finitions) | Étiquettes en rouleau | Conditionnement des rouleaux. |
| marquage selon objet (technologies) | Coffrets cadeaux d’entreprise | Procédé selon les articles du coffret. |
| couture (finitions) | Lanyards et tours de cou | Couture de la sangle, fabrication de l’article. |
| transfert (finitions) | Stickers vitrine | Film d’application, préparation à la pose. |

## 11. Mapping des 157 termes du fichier

« Résultat » : terme final et statut après le questionnaire. Pour une mention générique, le résultat est donné fiche par fiche.

### Supports et matières

| Terme du fichier | Fiches | Classe | Résultat |
|---|---|---|---|
| aluminium composite | 9 | Terme existant | Aluminium composite — validé |
| bois selon modèle | 1 (Clés USB personnalisées) | Terme existant | Bois (selon modèle) — validé |
| bois selon étude | 1 (Présentoirs de sol) | Terme existant | Bois (selon étude) — validé |
| bâche | 2 (Impression événementielle, Kakémonos) | Terme existant | Bâche — validé |
| carton compact | 7 | Terme existant | Carton compact — validé |
| carton compact à spécification validée | 1 (Boîtes pharmaceutiques) | Terme existant | Carton compact (à spécification validée) — validé |
| carton ondulé | 2 (Packaging sur mesure, Présentoirs de sol) | Terme existant | Carton ondulé — validé |
| carton plume | 1 (Frontons) | Terme existant | Carton plume — validé |
| film transparent | 1 (Stickers vitrine) | Terme existant | Film transparent — validé |
| kraft | 1 (Enveloppes) | Terme existant | Kraft — validé |
| microcannelure | 2 (Boîtes pliantes, Présentoirs de comptoir) | Terme existant | Microcannelure — validé |
| métal | 6 | Terme existant | Métal — validé |
| métal selon modèle | 2 (Mugs personnalisés, Stylos personnalisés) | Terme existant | Métal (selon modèle) — validé |
| plexiglas | 6 | Terme existant | Plexiglas — validé |
| polypropylène alvéolaire | 2 (Panneaux de chantier, Panneaux publicitaires) | Terme existant | Polypropylène alvéolaire — validé |
| textile | 4 | Terme existant | Textile — validé |
| textile adapté | 1 (Roll-ups) | Terme existant | Textile (adapté) — validé |
| textile selon modèle | 1 (Porte-clés personnalisés) | Terme existant | Textile (selon modèle) — validé |
| toile | 1 (Tote bags personnalisés) | Terme existant | Toile — validé |
| vinyle | 1 (Stickers personnalisés) | Terme existant | Vinyle — validé |
| autocopiant | 1 (Factures et bons) | Synonyme | Papier autocopiant — validé |
| offset | 10 | Synonyme | Papier offset — validé |
| papier adhésif | 7 | Synonyme | Autocollant — validé |
| papier kraft | 2 (Papier d’emballage, Sacs en papier) | Synonyme | Kraft — validé |
| papier offset | 14 | Synonyme | Papier offset — validé |
| papier offset non couché | 1 (Papier à en-tête) | Synonyme | Papier offset — validé |
| pvc | 14 | Synonyme | PVC expansé — validé (G10) |
| pvc adapté | 1 (Signalétique extérieure) | Synonyme | PVC expansé (adapté) — validé (G10) |
| texturé | 1 (Cartes de visite) | Synonyme | Papier texturé — validé |
| vinyle adhésif | 2 (Habillage de linéaires, Stickers vitrine) | Synonyme | Vinyle — validé |
| aluminium | 2 (Gourdes et bouteilles personnalisées, Signalétique de sécurité) | Variante technique | Métal — aluminium — validé |
| aluminium selon structure | 1 (Chevalets) | Variante technique | Métal — aluminium (selon structure) — validé |
| bâche pvc | 2 (Banderoles, Bâches) | Variante technique | Bâche — PVC — validé |
| coton | 3 (Casquettes personnalisées, T-shirts personnalisés, Tote bags personnalisés) | Variante technique | Textile — coton — validé |
| coton piqué | 1 (Polos personnalisés) | Variante technique | Textile — coton piqué — validé |
| coulé | 1 (Vinyles adhésifs) | Variante technique | Vinyle — coulé — validé |
| film transparent adhésif | 1 (Étiquettes transparentes) | Variante technique | Film transparent — adhésif — validé |
| inox | 1 (Gourdes et bouteilles personnalisées) | Variante technique | Métal — inox — validé |
| mesh | 1 (Bâches) | Variante technique | Bâche — mesh — validé (E13) |
| microperforé | 1 (Habillage de vitrines) | Variante technique | Vinyle — microperforé — validé (E14) |
| mélange selon modèle | 1 (Polos personnalisés) | Variante technique | Textile — mélange (selon modèle) — validé |
| pet | 1 (Stop-rayons) | Variante technique | Plastique — PET — validé |
| polyester | 2 (Lanyards et tours de cou, Polos personnalisés) | Variante technique | Textile — polyester — validé |
| polyester selon modèle | 3 (Casquettes personnalisées, T-shirts personnalisés, Tote bags personnalisés) | Variante technique | Textile — polyester (selon modèle) — validé |
| polymère | 1 (Vinyles adhésifs) | Variante technique | Vinyle — polymère — validé |
| vinyle coulé | 1 (Habillage de véhicules) | Variante technique | Vinyle — coulé — validé |
| vinyle monomère | 1 (Vinyles adhésifs) | Variante technique | Vinyle — monomère — validé |
| vinyle opaque | 1 (Habillage de vitrines) | Variante technique | Vinyle — opaque — validé |
| vinyle polymère | 1 (Habillage de véhicules) | Variante technique | Vinyle — polymère — validé |
| céramique | 1 (Mugs personnalisés) | Nouveau terme | Céramique — validé |
| film de sol | 1 (Marquage au sol) | Nouveau terme | Film de sol — validé |
| film destructible | 1 (Étiquettes de sécurité) | Nouveau terme | Film destructible — validé |
| film dépoli | 1 (Habillage de vitrines) | Nouveau terme | Film dépoli — validé |
| film mural | 1 (Habillage mural) | Nouveau terme | Film mural — validé |
| film pp | 3 (Étiquettes cosmétiques, Étiquettes en rouleau, Étiquettes produits) | Nouveau terme | Film polypropylène — validé |
| film pp à spécification validée | 1 (Étiquettes alimentaires) | Nouveau terme | Film polypropylène (à spécification validée) — validé |
| film roll-up | 1 (Roll-ups) | Nouveau terme | Film roll-up — validé |
| papier affiche | 1 (Affiches) | Nouveau terme | Papier affiche — validé |
| papier autocopiant | 1 (Formulaires autocopiants) | Nouveau terme | Papier autocopiant — validé |
| papier de soie | 1 (Papier d’emballage) | Nouveau terme | Papier de soie — validé |
| papier journal | 1 (Journaux) | Nouveau terme | Papier journal — validé |
| papier mural | 1 (Habillage mural) | Nouveau terme | Papier mural — validé |
| papier photo | 1 (Posters) | Nouveau terme | Papier photo — validé |
| plastique | 3 (Clés USB personnalisées, Porte-clés personnalisés, Stylos personnalisés) | Nouveau terme | Plastique — validé |
| plastique selon référence | 1 (Gourdes et bouteilles personnalisées) | Nouveau terme | Plastique (selon référence) — validé |
| support photoluminescent | 1 (Signalétique de sécurité) | Nouveau terme | Support photoluminescent — validé |
| boîtier plastique ou métal selon référence | 1 (Batteries externes personnalisées) | Mention composée | Plastique, Métal (selon référence) — validé |
| structure métal ou fibre selon modèle | 1 (Parapluies personnalisés) | Mention composée | Métal (selon modèle) — validé |
| carton | 13 | Catégorie générique | non résolu (G11) : 6 fiches ; non résolu (E22) : Coffrets cadeaux d’entreprise ; Carton gris (G5) : Calendriers ; Carton compact (G4) : Agendas, Documents de formation, Livres ; Carton compact (E3) : Cartes promotionnelles ; Carton compact, Carton gris (G4) : Thèses et mémoires |
| carton adapté au contact alimentaire | 1 (Boîtes alimentaires) | Catégorie générique | non résolu (E4, T2) : Boîtes alimentaires |
| carton de couverture | 2 (Carnets personnalisés, Plaquettes commerciales) | Catégorie générique | Carton compact (G4) : Carnets personnalisés, Plaquettes commerciales |
| carton de fond | 1 (Blocs-notes) | Catégorie générique | Carton gris (G5) : Blocs-notes |
| carton léger | 1 (Pochettes) | Catégorie générique | Carton compact (E7b) : Pochettes |
| couché | 7 | Catégorie générique | Couché mat, Couché brillant (G1) : 7 fiches |
| film | 1 (Kakémonos) | Catégorie générique | non résolu (E12) : Kakémonos |
| film adhésif | 1 (Étiquettes en planche) | Catégorie générique | non résolu (E9) : Étiquettes en planche |
| film selon usage | 1 (Pochettes) | Catégorie générique | non résolu (E7c) : Pochettes |
| film à spécification validée | 1 (Étiquettes pharmaceutiques) | Catégorie générique | non résolu (E8) : Étiquettes pharmaceutiques |
| panneaux rigides | 1 (Impression événementielle) | Catégorie générique | non résolu (E15b) : Impression événementielle |
| papier | 2 (Impression événementielle, Pochettes) | Catégorie générique | non résolu (E15a) : Impression événementielle ; Papier offset, Kraft (E7a) : Pochettes |
| papier couché | 14 | Catégorie générique | Couché mat, Couché brillant (G1) : 14 fiches |
| papier épais | 2 (Cartes promotionnelles, Fourreaux) | Catégorie générique | Bristol (E3) : Cartes promotionnelles ; Bristol (E6) : Fourreaux |
| adhésif industriel à étudier | 1 (Marquage au sol) | À étudier | à étudier (E17) |
| film témoin à étudier | 1 (Étiquettes de sécurité) | À étudier | à étudier (E11) |
| accessoires selon référence | 1 (Lanyards et tours de cou) | Contrainte hors taxonomie | hors taxonomie |
| articles selon composition | 1 (Coffrets cadeaux d’entreprise) | Contrainte hors taxonomie | hors taxonomie |
| calage | 1 (Coffrets cadeaux d’entreprise) | Contrainte hors taxonomie | hors taxonomie |
| calage selon étude | 1 (Packaging sur mesure) | Contrainte hors taxonomie | hors taxonomie |
| sous réserve documentaire | 1 (Boîtes alimentaires) | Contrainte hors taxonomie | condition rattachée |

### Finitions

| Terme du fichier | Fiches | Classe | Résultat |
|---|---|---|---|
| agrafage | 8 | Terme existant | Agrafage — validé |
| coins arrondis | 1 (Cartes promotionnelles) | Terme existant | Coins arrondis — validé |
| couture | 5 | Terme existant | Couture — validé |
| gaufrage | 2 (Boîtes cosmétiques, Cartes de visite) | Terme existant | Gaufrage — validé |
| mi-chair | 1 (Stickers personnalisés) | Terme existant | Mi-chair — validé |
| spirale | 7 | Terme existant | Spirale — validé |
| coupe | 14 | Synonyme | Coupe droite — validé |
| dos collé | 8 | Synonyme | Dos carré collé — validé |
| découpe contour | 3 (Stickers personnalisés, Stickers vitrine, Stop-rayons) | Synonyme | Forme personnalisée — validé |
| découpe mi-chair | 2 (Étiquettes en planche, Étiquettes en rouleau) | Synonyme | Mi-chair — validé |
| montage | 3 (Frontons, Habillage de linéaires, Impression événementielle) | Synonyme | Assemblage — validé |
| reliure rigide | 1 (Thèses et mémoires) | Synonyme | Couverture rigide — validé |
| montage attache | 1 (Lanyards et tours de cou) | Variante technique | Assemblage — montage attache — validé |
| montage cassette | 1 (Roll-ups) | Variante technique | Assemblage — montage cassette — validé |
| montage poignées | 1 (Sacs en papier) | Variante technique | Assemblage — montage poignées — validé |
| assemblage | 12 | Nouveau terme | Assemblage — validé |
| collage | 6 | Nouveau terme | Collage — validé |
| collage adapté | 1 (Boîtes alimentaires) | Nouveau terme | Collage (adapté) — validé |
| collage en tête | 1 (Blocs-notes) | Nouveau terme | Collage en tête — validé |
| fourreaux | 2 (Banderoles, Kakémonos) | Nouveau terme | Fourreaux — validé |
| numérotation | 4 | Nouveau terme | Numérotation — validé |
| ourlets | 4 | Nouveau terme | Ourlets — validé |
| perforation | 2 (Coupons, Documents de formation) | Nouveau terme | Perforation — validé |
| perçage | 6 | Nouveau terme | Perçage — validé |
| pliage | 11 | Nouveau terme | Pliage — validé |
| protection antidérapante | 1 (Marquage au sol) | Nouveau terme | Protection antidérapante — validé |
| rainage | 10 | Nouveau terme | Rainage — validé |
| renforts | 1 (Bâches) | Nouveau terme | Renforts — validé |
| œillets | 2 (Banderoles, Bâches) | Nouveau terme | Œillets — validé |
| dorure | 4 | Catégorie générique | Dorure à chaud (G3) : 4 fiches |
| découpe | 38 | Catégorie générique | non résolu (G12) : 7 fiches ; non résolu (G13 cas 2) : 4 fiches ; réglé par la fiche (G13 cas 1) : Habillage de véhicules, Vinyles adhésifs ; réglé par la fiche (G16 cas 1) : Enseignes, Marquage au sol ; non résolu (G16 cas 2) : 7 fiches ; non résolu (E22) : Coffrets cadeaux d’entreprise ; Forme personnalisée (E1) : Chemises à rabats ; Forme personnalisée (G6) : 8 fiches ; Mi-chair (G7) : 6 fiches |
| lamination | 3 (Habillage de vitrines, Habillage de véhicules, Vinyles adhésifs) | Catégorie générique | Pelliculage mat — lamination, Pelliculage brillant — lamination (G14) : Habillage de vitrines, Habillage de véhicules, Vinyles adhésifs |
| marquage couverture | 1 (Agendas) | Catégorie générique | Dorure à chaud (E2) : Agendas |
| pelliculage | 11 | Catégorie générique | Pelliculage mat, Pelliculage brillant (G2) : 11 fiches |
| protection | 3 (Habillage mural, Panneaux publicitaires, Signalétique extérieure) | Catégorie générique | non résolu (G15) : Habillage mural, Panneaux publicitaires ; non résolu (E16) : Signalétique extérieure |
| protection de surface | 2 (Étiquettes alimentaires, Étiquettes pharmaceutiques) | Catégorie générique | non résolu (G9) : Étiquettes alimentaires, Étiquettes pharmaceutiques |
| protection selon usage | 1 (Affiches) | Catégorie générique | non résolu (G15) : Affiches |
| vernis | 3 (Étiquettes cosmétiques, Étiquettes produits, Étiquettes transparentes) | Catégorie générique | Vernis UV (G8) : Étiquettes cosmétiques, Étiquettes produits, Étiquettes transparentes |
| broderie | 2 (Casquettes personnalisées, Polos personnalisés) | Doublon déplacé | Technologies : Broderie — validé |
| gravure | 1 (Plaques professionnelles) | Doublon déplacé | Technologies : Gravure — validé |
| marquage | 2 (Coffrets cadeaux d’entreprise, Porte-clés personnalisés) | Doublon déplacé | hors taxonomie |
| marquage de surface | 5 | Doublon déplacé | hors taxonomie |
| marquage textile | 3 (Parapluies personnalisés, T-shirts personnalisés, Tote bags personnalisés) | Doublon déplacé | hors taxonomie |
| transfert | 3 (Casquettes personnalisées, Polos personnalisés, Stickers vitrine) | Doublon déplacé | Technologies : Transfert textile — validé |
| braille à étudier | 1 (Boîtes pharmaceutiques) | À étudier | à étudier (E5) |
| fixation à étudier | 1 (Stop-rayons) | À étudier | à étudier (—) |
| fixation | 3 (Signalétique de sécurité, Signalétique intérieure, Signalétique sur mesure) | Contrainte hors taxonomie | hors taxonomie |
| impression des zones accessibles | 1 (Enveloppes) | Contrainte hors taxonomie | condition rattachée |
| impression motif | 1 (Papier d’emballage) | Contrainte hors taxonomie | hors taxonomie |
| raccords | 1 (Habillage mural) | Contrainte hors taxonomie | hors taxonomie |
| rembobinage | 1 (Étiquettes en rouleau) | Contrainte hors taxonomie | hors taxonomie |

### Technologies

| Terme du fichier | Fiches | Classe | Résultat |
|---|---|---|---|
| flexographie | 11 | Terme existant | Flexographie — validé |
| sublimation | 4 | Terme existant | Sublimation — validé |
| sérigraphie | 8 | Terme existant | Sérigraphie — validé |
| numérique | 52 | Synonyme | Impression numérique — validé |
| numérique grand format | 22 | Synonyme | Impression grand format — validé |
| offset | 48 | Synonyme | Impression offset — validé |
| uv | 16 | Synonyme | Impression UV — validé |
| impression textile numérique | 1 (T-shirts personnalisés) | Variante technique | Impression numérique — textile — validé |
| broderie | 2 (Casquettes personnalisées, Polos personnalisés) | Nouveau terme | Broderie — validé |
| gravure | 6 | Nouveau terme | Gravure — validé |
| tampographie | 6 | Nouveau terme | Tampographie — validé |
| transfert | 5 | Nouveau terme | Transfert textile — validé |
| découpe numérique | 1 (Enseignes) | Doublon déplacé | Finitions : Découpe numérique — validé |
| découpe vinyle | 4 | Doublon déplacé | Finitions : Découpe numérique — validé |
| flexographie avec blanc à étudier | 1 (Étiquettes transparentes) | À étudier | à étudier (E10) |
| gravure à étudier | 1 (Batteries externes personnalisées) | À étudier | à étudier (E21) |
| marquage selon objet | 1 (Coffrets cadeaux d’entreprise) | Contrainte hors taxonomie | hors taxonomie |

## 12. Mise en œuvre (preview, 23/12/2026)

1. CDC : Partie III §11 (référentiel, groupes, variantes, conditions, registre), Partie V (décisions du 23/12/2026), MOD-002.A.R2 (grille technique et JSON-LD), MOD-016.
2. Schéma, migration additive `phase05_taxonomy_v2` : valeur de groupe `faconnage`, champ `variants` sur les trois référentiels, champ `technicalDetails` sur les produits (terme, variante, conditions de la liste fermée), contrôlé côté serveur : le terme doit faire partie des relations de la fiche, la variante doit être déclarée sur le terme, les conditions viennent de la liste fermée.
3. Données, migration idempotente `phase05_taxonomy_v2_data` : 33 nouveaux termes en brouillon, 6 libellés retenus (renommés seulement s’ils portent encore l’ancien libellé), synonymes et variantes (ajoutés seulement à un terme qui n’en a pas) ; identifiants, slugs et statuts existants inchangés ; aucune publication, dépublication ni suppression.
4. Relations : 558 relations validées et leurs précisions (variantes et conditions), sur les fiches sans relation technique ni précision (fiche et dernière version) ; les mentions du registre ne sont pas importées.
5. Affichage : grille technique « Terme — variantes (conditions) » dans le HTML initial ; JSON-LD `material` limité aux matières sans condition ; seuls les termes publiés sont affichés.
6. Publication des termes (R5) : action de l’administrateur. Sur la preview, les termes reliés à une fiche sont publiés pour la recette seulement. Les cinq termes publiés sans fiche restent publiés (décision du propriétaire du 23/12/2026). En production, rien n’est modifié avant la fusion autorisée par le propriétaire, précédée d’une sauvegarde Neon.
7. Recette sur la preview (23/12/2026) : 92 fiches en 200 ; 558 termes affichés à l’identique de l’annexe, dont 29 avec leur condition ; registre non affiché ; aucune fuite de brouillon ; JSON-LD conforme ; filtres du catalogue conformes ; contrôle SEO sans problème ; Lighthouse mobile 94 à 97, desktop 100, accessibilité 100, CLS 0. Dépendances des cinq termes publiés sans fiche : aucune (production, lecture seule) ; ils restent publiés.
8. Clôture (23/12/2026) : chantier clôturé sur la preview après la correction des filtres du catalogue (seuls les termes reliés à au moins une fiche publiée y figurent). Les mentions non résolues et les capacités à étudier (sections 3.3 et 3.4) passent au backlog post-lancement du README : intégration seulement sur confirmation écrite de Printcom, avec leurs conditions.

## Annexe : grille technique par fiche

Affichage sur la fiche une fois les termes publiés. Les mentions non résolues, capacités à étudier et contraintes hors taxonomie ne sont pas affichées.

### Papeterie d’entreprise

| Fiche | Supports et matières | Finitions | Technologies | Non résolu | À étudier | Hors taxonomie |
|---|---|---|---|---|---|---|
| Cartes de visite | Papier offset ; Papier texturé ; Couché mat ; Couché brillant | Gaufrage ; Pelliculage mat ; Pelliculage brillant ; Dorure à chaud | Impression offset ; Impression numérique | — | — | — |
| Papier à en-tête | Papier offset | Coupe droite | Impression offset ; Impression numérique | — | — | — |
| Enveloppes | Papier offset ; Kraft | — | Impression offset (impression des zones accessibles) ; Impression numérique (impression des zones accessibles) | — | — | — |
| Chemises à rabats | Carton compact | Rainage ; Forme personnalisée ; Pelliculage mat ; Pelliculage brillant | Impression offset ; Impression numérique | — | — | — |
| Blocs-notes | Papier offset ; Carton gris | Collage en tête ; Coupe droite | Impression offset ; Impression numérique | — | — | — |
| Carnets personnalisés | Papier offset ; Carton compact | Couture ; Spirale ; Dorure à chaud | Impression offset ; Impression numérique | — | — | — |
| Factures et bons | Papier offset ; Papier autocopiant | Coupe droite ; Numérotation ; Assemblage | Impression offset ; Impression numérique | — | — | — |
| Formulaires autocopiants | Papier autocopiant | Assemblage ; Collage ; Numérotation | Impression offset ; Impression numérique | — | — | — |
| Calendriers | Couché mat ; Couché brillant ; Carton gris | Spirale ; Rainage | Impression offset ; Impression numérique | — | — | — |
| Agendas | Papier offset ; Carton compact | Couture ; Spirale ; Dorure à chaud | Impression offset ; Impression numérique | — | — | — |

### Supports marketing

| Fiche | Supports et matières | Finitions | Technologies | Non résolu | À étudier | Hors taxonomie |
|---|---|---|---|---|---|---|
| Flyers | Papier offset ; Couché mat ; Couché brillant | Coupe droite ; Pelliculage mat ; Pelliculage brillant | Impression offset ; Impression numérique | — | — | — |
| Dépliants | Papier offset ; Couché mat ; Couché brillant | Rainage ; Pliage | Impression offset ; Impression numérique | — | — | — |
| Plaquettes commerciales | Couché mat ; Couché brillant ; Carton compact | Pliage ; Agrafage ; Pelliculage mat ; Pelliculage brillant | Impression offset ; Impression numérique | — | — | — |
| Brochures | Papier offset ; Couché mat ; Couché brillant | Agrafage ; Dos carré collé ; Pelliculage mat ; Pelliculage brillant | Impression offset ; Impression numérique | — | — | — |
| Catalogues | Papier offset ; Couché mat ; Couché brillant | Dos carré collé ; Couture ; Spirale | Impression offset ; Impression numérique | — | — | — |
| Fiches produits | Papier offset ; Couché mat ; Couché brillant | Coupe droite ; Pelliculage mat ; Pelliculage brillant | Impression offset ; Impression numérique | — | — | — |
| Prospectus | Papier offset ; Couché mat ; Couché brillant | Coupe droite ; Pliage | Impression offset ; Impression numérique | — | — | — |
| Coupons | Papier offset ; Couché mat ; Couché brillant | Perforation ; Coupe droite ; Numérotation | Impression offset ; Impression numérique | — | — | — |
| Cartes promotionnelles | Bristol ; Carton compact | Coins arrondis ; Coupe droite ; Pelliculage mat ; Pelliculage brillant | Impression offset ; Impression numérique | — | — | — |
| Mailings imprimés | Papier offset ; Couché mat ; Couché brillant | Pliage ; Coupe droite | Impression offset ; Impression numérique | — | — | — |

### Édition et documents

| Fiche | Supports et matières | Finitions | Technologies | Non résolu | À étudier | Hors taxonomie |
|---|---|---|---|---|---|---|
| Livres | Papier offset ; Couché mat ; Couché brillant ; Carton compact | Dos carré collé ; Couture | Impression offset ; Impression numérique | — | — | — |
| Magazines | Papier offset ; Couché mat ; Couché brillant | Agrafage ; Dos carré collé | Impression offset ; Impression numérique | — | — | — |
| Rapports annuels | Papier offset ; Couché mat ; Couché brillant | Dos carré collé ; Agrafage ; Pelliculage mat ; Pelliculage brillant | Impression offset ; Impression numérique | — | — | — |
| Rapports institutionnels | Papier offset ; Couché mat ; Couché brillant | Agrafage ; Dos carré collé | Impression offset ; Impression numérique | — | — | — |
| Manuels | Papier offset ; Couché mat ; Couché brillant | Spirale ; Dos carré collé | Impression offset ; Impression numérique | — | — | — |
| Guides | Papier offset ; Couché mat ; Couché brillant | Agrafage ; Spirale ; Pliage | Impression offset ; Impression numérique | — | — | — |
| Livrets | Papier offset ; Couché mat ; Couché brillant | Agrafage ; Pliage | Impression offset ; Impression numérique | — | — | — |
| Journaux | Papier journal ; Papier offset | Pliage ; Coupe droite | Impression offset ; Impression numérique | — | — | — |
| Thèses et mémoires | Papier offset ; Carton compact ; Carton gris | Dos carré collé ; Couverture rigide | Impression numérique ; Impression offset | — | — | — |
| Documents de formation | Papier offset ; Carton compact | Spirale ; Agrafage ; Perforation | Impression numérique ; Impression offset | — | — | — |

### Packaging

| Fiche | Supports et matières | Finitions | Technologies | Non résolu | À étudier | Hors taxonomie |
|---|---|---|---|---|---|---|
| Boîtes pliantes | Carton compact ; Microcannelure | Rainage ; Collage ; Forme personnalisée | Impression offset ; Impression numérique | — | — | — |
| Étuis produits | Carton compact | Rainage ; Collage ; Forme personnalisée | Impression offset ; Impression numérique | — | — | — |
| Boîtes alimentaires | — | Rainage ; Collage (adapté) ; Forme personnalisée | Impression offset ; Flexographie | Carton (adapté au contact alimentaire, sous réserve documentaire) | — | — |
| Boîtes cosmétiques | Carton compact | Gaufrage ; Dorure à chaud ; Pelliculage mat ; Pelliculage brillant ; Forme personnalisée | Impression offset ; Impression numérique | — | — | — |
| Boîtes pharmaceutiques | Carton compact (à spécification validée) | Rainage ; Forme personnalisée | Impression offset ; Impression numérique | — | Braille à étudier | — |
| Fourreaux | Carton compact ; Bristol | Rainage ; Collage ; Forme personnalisée | Impression offset ; Impression numérique | — | — | — |
| Pochettes | Papier offset ; Kraft ; Carton compact | Pliage ; Collage ; Forme personnalisée | Impression offset ; Flexographie ; Impression numérique | Film (selon usage) | — | — |
| Sacs en papier | Kraft ; Couché mat ; Couché brillant | Pliage ; Collage ; Assemblage — montage poignées | Impression offset ; Flexographie | — | — | — |
| Papier d’emballage | Kraft ; Papier de soie | Coupe droite | Flexographie ; Impression offset | — | — | impression motif |
| Packaging sur mesure | Carton compact ; Carton ondulé | Rainage ; Assemblage ; Forme personnalisée | Impression offset ; Impression numérique ; Flexographie | — | — | calage selon étude |

### Étiquettes et stickers

| Fiche | Supports et matières | Finitions | Technologies | Non résolu | À étudier | Hors taxonomie |
|---|---|---|---|---|---|---|
| Étiquettes produits | Autocollant ; Film polypropylène | Mi-chair ; Vernis UV | Flexographie ; Impression numérique | — | — | — |
| Étiquettes alimentaires | Autocollant ; Film polypropylène (à spécification validée) | Mi-chair | Flexographie ; Impression numérique | Protection de surface | — | — |
| Étiquettes cosmétiques | Film polypropylène ; Autocollant | Mi-chair ; Vernis UV ; Dorure à chaud | Flexographie ; Impression numérique | — | — | — |
| Étiquettes pharmaceutiques | Autocollant | Mi-chair | Flexographie ; Impression numérique | Film (à spécification validée), Protection de surface | — | — |
| Étiquettes en rouleau | Autocollant ; Film polypropylène | Mi-chair | Flexographie ; Impression numérique | — | — | rembobinage |
| Étiquettes en planche | Autocollant | Mi-chair | Impression numérique ; Impression offset | Film adhésif | — | — |
| Stickers personnalisés | Autocollant ; Vinyle | Forme personnalisée ; Mi-chair ; Pelliculage mat ; Pelliculage brillant | Impression numérique ; Sérigraphie | — | — | — |
| Stickers vitrine | Vinyle ; Film transparent | Forme personnalisée ; Découpe numérique | Impression numérique | — | — | transfert (film d’application) |
| Étiquettes transparentes | Film transparent — adhésif | Mi-chair ; Vernis UV | Impression numérique | — | Flexographie avec blanc à étudier | — |
| Étiquettes de sécurité | Film destructible | Numérotation ; Mi-chair | Impression numérique ; Flexographie | — | Film témoin à étudier | — |

### PLV et supports de vente

| Fiche | Supports et matières | Finitions | Technologies | Non résolu | À étudier | Hors taxonomie |
|---|---|---|---|---|---|---|
| Présentoirs de comptoir | Carton compact ; Microcannelure ; PVC expansé | Rainage ; Assemblage | Impression offset ; Impression grand format | Découpe | — | — |
| Présentoirs de sol | Carton ondulé ; PVC expansé ; Bois (selon étude) | Assemblage | Impression grand format ; Impression offset | Découpe | — | — |
| Stop-rayons | PVC expansé ; Plastique — PET | Forme personnalisée | Impression numérique ; Impression offset | Carton | Fixation à étudier | — |
| Frontons | PVC expansé ; Carton plume | Assemblage | Impression grand format | Carton, Découpe | — | — |
| Totems | PVC expansé ; Aluminium composite | Assemblage | Impression grand format ; Impression UV | Carton, Découpe | — | — |
| Chevalets | PVC expansé ; Métal — aluminium (selon structure) | Pliage ; Assemblage | Impression numérique ; Impression offset | Carton, Découpe | — | — |
| Kakémonos | Textile ; Bâche | Ourlets ; Fourreaux | Impression grand format ; Sublimation | Film | — | — |
| Roll-ups | Film roll-up ; Textile (adapté) | Coupe droite ; Assemblage — montage cassette | Impression grand format | — | — | — |
| Displays | PVC expansé ; Plexiglas | Pliage ; Assemblage | Impression numérique ; Impression UV | Carton, Découpe | — | — |
| Habillage de linéaires | PVC expansé ; Vinyle | Assemblage | Impression grand format | Carton, Découpe | — | — |

### Affichage et grand format

| Fiche | Supports et matières | Finitions | Technologies | Non résolu | À étudier | Hors taxonomie |
|---|---|---|---|---|---|---|
| Affiches | Papier affiche ; Couché mat ; Couché brillant | Coupe droite | Impression grand format ; Impression offset | Protection (selon usage) | — | — |
| Posters | Papier photo ; Couché mat ; Couché brillant | Coupe droite ; Pelliculage mat ; Pelliculage brillant | Impression grand format | — | — | — |
| Bâches | Bâche — PVC, mesh | Ourlets ; Œillets ; Renforts | Impression grand format | — | — | — |
| Banderoles | Bâche — PVC ; Textile | Ourlets ; Œillets ; Fourreaux | Impression grand format ; Sublimation | — | — | — |
| Panneaux publicitaires | PVC expansé ; Aluminium composite ; Polypropylène alvéolaire | Perçage | Impression UV ; Impression grand format | Découpe, Protection | — | — |
| Vinyles adhésifs | Vinyle — monomère, polymère, coulé | Découpe numérique ; Pelliculage mat — lamination ; Pelliculage brillant — lamination | Impression grand format | — | — | — |
| Habillage de vitrines | Vinyle — opaque, microperforé ; Film dépoli | Pelliculage mat — lamination ; Pelliculage brillant — lamination | Impression grand format | Découpe | — | — |
| Habillage mural | Film mural ; Papier mural | — | Impression grand format | Découpe, Protection | — | raccords |
| Habillage de véhicules | Vinyle — polymère, coulé | Découpe numérique ; Pelliculage mat — lamination ; Pelliculage brillant — lamination | Impression grand format | — | — | — |
| Impression événementielle | Textile ; Bâche | Ourlets ; Assemblage | Impression grand format ; Impression offset | Papier, Panneaux rigides, Découpe | — | — |

### Signalétique

| Fiche | Supports et matières | Finitions | Technologies | Non résolu | À étudier | Hors taxonomie |
|---|---|---|---|---|---|---|
| Enseignes | Aluminium composite ; Plexiglas ; Métal | Assemblage ; Découpe numérique | Impression UV | — | — | — |
| Plaques professionnelles | Plexiglas ; Aluminium composite ; Métal | Perçage | Gravure ; Impression UV | Découpe | — | — |
| Signalétique intérieure | PVC expansé ; Plexiglas ; Aluminium composite | Perçage | Impression UV ; Impression grand format | Découpe | — | fixation |
| Signalétique extérieure | Aluminium composite ; Métal ; PVC expansé (adapté) | Perçage | Impression UV ; Impression grand format | Découpe, Protection | — | — |
| Signalétique directionnelle | PVC expansé ; Aluminium composite ; Plexiglas | Perçage | Impression UV ; Impression grand format | Découpe | — | — |
| Signalétique de sécurité | PVC expansé ; Métal — aluminium ; Support photoluminescent | — | Impression UV ; Sérigraphie | Découpe | — | fixation |
| Panneaux de chantier | Polypropylène alvéolaire ; Aluminium composite ; PVC expansé | Perçage | Impression UV ; Impression grand format | Découpe | — | — |
| Marquage au sol | Film de sol | Protection antidérapante — lamination ; Découpe numérique | Impression numérique | — | Adhésif industriel à étudier | — |
| Signalétique sur mesure | PVC expansé ; Plexiglas ; Métal ; Aluminium composite | Assemblage | Impression UV ; Impression grand format ; Gravure | Découpe | — | fixation |

### Goodies et objets publicitaires

| Fiche | Supports et matières | Finitions | Technologies | Non résolu | À étudier | Hors taxonomie |
|---|---|---|---|---|---|---|
| Coffrets cadeaux d’entreprise | — | Assemblage | Impression offset ; Impression numérique | Carton, Découpe | — | calage, articles selon composition, marquage, marquage selon objet |
| Batteries externes personnalisées | Plastique (selon référence) ; Métal (selon référence) | — | Tampographie ; Impression UV | — | Gravure à étudier | Marquage de surface |
| Parapluies personnalisés | Textile ; Métal (selon modèle) | — | Sérigraphie ; Transfert textile | Fibre (structure) (selon modèle) | — | Marquage textile |
| Lanyards et tours de cou | Textile — polyester | Assemblage — montage attache | Sublimation ; Sérigraphie | — | — | accessoires selon référence, Couture (couture de la sangle) |
| Clés USB personnalisées | Plastique (selon modèle) ; Métal (selon modèle) ; Bois (selon modèle) | — | Tampographie ; Gravure ; Impression UV | — | — | Marquage de surface |
| Porte-clés personnalisés | Métal (selon modèle) ; Plastique (selon modèle) ; Textile (selon modèle) | Assemblage | Gravure ; Tampographie ; Impression UV | — | — | Marquage |
| Casquettes personnalisées | Textile — coton, polyester (selon modèle) | — | Broderie ; Transfert textile ; Sérigraphie | — | — | — |
| Polos personnalisés | Textile — coton piqué, polyester, mélange (selon modèle) | — | Broderie ; Transfert textile ; Sérigraphie | — | — | — |
| T-shirts personnalisés | Textile — coton, polyester (selon modèle) | — | Sérigraphie ; Transfert textile ; Impression numérique — textile | — | — | Marquage textile |
| Tote bags personnalisés | Textile — coton, polyester (selon modèle) ; Toile (selon modèle) | — | Sérigraphie ; Transfert textile | — | — | Marquage textile |
| Gourdes et bouteilles personnalisées | Métal — inox, aluminium (selon référence) ; Plastique (selon référence) | — | Gravure ; Tampographie ; Impression UV | — | — | Marquage de surface |
| Mugs personnalisés | Céramique (selon modèle) ; Métal (selon modèle) | — | Sublimation ; Tampographie | — | — | Marquage de surface |
| Stylos personnalisés | Plastique (selon modèle) ; Métal (selon modèle) | — | Tampographie ; Gravure ; Impression UV | — | — | Marquage de surface |
