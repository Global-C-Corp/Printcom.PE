# Proposition de taxonomie technique consolidée V2

Proposition du 23/12/2026, soumise à la validation du propriétaire. Rien n’est modifié à ce stade : ni le CDC, ni le schéma, ni Payload, ni les données. Aucun import n’est fait.

Sources :

- taxonomie technique actuelle (CDC Partie III §11), lue dans la base de production le 23/12/2026, identique sur la preview : 26 supports et matières, 24 finitions, 8 technologies ;
- fichier validé « PRINTCOM-92-produits-contenu-SEO-VALIDE », colonnes « Supports et matières », « Finitions » et « Technologies » ;
- table de correspondance `docs/correspondance-termes-techniques.md` (157 termes distincts).

Tous les nouveaux termes reprennent un libellé du fichier validé : aucun terme, aucune capacité et aucune compatibilité ne sont inventés. Les fiches V5.1, leurs textes, métadonnées et FAQ ne sont pas concernés.

## 1. Règles de classement proposées

| Classe | Définition | Traitement en V2 |
|---|---|---|
| Terme existant | Même concept et même libellé qu’un terme actuel. | Relation directe vers ce terme. |
| Synonyme | Même concept sous un autre libellé. | Relation vers le terme existant ; le libellé du fichier est ajouté à ses synonymes (champ existant), sans nouveau terme. |
| Variante technique | Sous-type d’un terme (type de vinyle, fibre textile, métal précis…). | Rattachée au terme parent, ajoutée à ses synonymes pour la recherche ; la précision reste dans le texte de la fiche et dans la demande de devis. |
| Nouveau terme | Matière, finition ou procédé réel, nommé dans le fichier validé, sans équivalent actuel. | Nouveau terme, en brouillon, publié par l’administrateur. |
| Catégorie générique | Mot qui désigne un groupe entier (« pelliculage », « carton », « découpe »…). | Aucun terme. La ou les variantes du groupe sont choisies fiche par fiche par Printcom (section 6). |
| Doublon déplacé | Concept noté dans la mauvaise taxonomie. | Rattaché à la seule taxonomie qui le porte (section 5). |
| Contrainte | Qualificatif, réserve, exigence réglementaire, composant, accessoire ou étape de préparation. | Aucun terme. Reste dans le texte de la fiche ou dans l’étude du devis (section 7). |

Règles complémentaires :

- **Frontière entre les taxonomies.** Supports et matières : ce sur quoi on imprime ou ce qui compose l’article. Technologies : le procédé qui imprime ou marque le visuel. Finitions : l’opération qui transforme, protège, relie ou assemble après impression. Un concept appartient à une seule taxonomie.
- **Qualificatifs.** « selon modèle », « selon référence », « selon étude », « selon structure », « adapté », « à spécification validée » : le terme est relié, le qualificatif est retiré (il décrit une option du projet, pas un matériau).
- **« à étudier ».** Capacité non confirmée : aucune relation tant que Printcom ne l’a pas confirmée (la grille technique n’affiche que des capacités validées).
- **Identifiants et slugs.** Les 58 termes actuels conservent leur identifiant et leur slug. Les nouveaux slugs suivent la règle du site (minuscules, sans accent).
- **Publication.** Un terme n’apparaît dans la grille technique d’une fiche que s’il est publié. Les nouveaux termes seraient créés en brouillon.

## 2. Synthèse

Classement des 157 termes du fichier (nombre de termes distincts, puis de mentions dans les fiches) :

« Terme existant » compte aussi les mentions dont seul un qualificatif est retiré (« bois selon modèle » → Bois, par exemple).

| Classe | Supports et matières | Finitions | Technologies | Total |
|---|---|---|---|---|
| Terme existant | 21 (53) | 6 (24) | 4 (24) | 31 (101) |
| Synonyme | 11 (55) | 6 (31) | 4 (138) | 21 (224) |
| Variante technique | 17 (23) | 4 (4) | 1 (1) | 22 (28) |
| Nouveau terme | 17 (21) | 13 (62) | 4 (19) | 34 (102) |
| Catégorie générique | 14 (48) | 9 (66) | 0 (0) | 23 (114) |
| Doublon déplacé | 0 (0) | 6 (16) | 2 (5) | 8 (21) |
| Contrainte | 9 (9) | 7 (9) | 2 (2) | 18 (20) |
| **Total** | **89** (209) | **51** (212) | **17** (189) | **157** (610) |

Taxonomie V2 proposée :

| Référentiel | Termes actuels conservés | Nouveaux termes | Total V2 | dont nouveaux termes utilisés par une seule fiche |
|---|---|---|---|---|
| Supports et matières | 26 | 15 | 41 | 12 |
| Finitions | 24 | 14 | 38 | 3 |
| Technologies | 8 | 4 | 12 | 0 |
| **Total** | **58** | **33** | **91** | **15** |

Un seul nouveau groupe est proposé : **Façonnage**, dans les finitions. Aucun terme actuel n’est supprimé, renommé dans son slug, ni déplacé de groupe.

## 3. Taxonomie V2 consolidée

« Fiches » : nombre de fiches du fichier validé qui seraient reliées directement au terme (hors catégories génériques à résoudre). « Rattachés » : libellés du fichier ajoutés aux synonymes du terme (synonymes et variantes).

### Supports et matières

**Papier** (`papier`)

| Terme | Identifiant et slug | État | Fiches | Rattachés | Remarque |
|---|---|---|---|---|---|
| Couché mat | 1 · `couche-mat` | brouillon | — | — | — |
| Couché brillant | 2 · `couche-brillant` | brouillon | — | — | — |
| Offset | 3 · `offset` | brouillon | 25 | papier offset, papier offset non couché | — |
| Bristol | 4 · `bristol` | publié | — | — | — |
| Kraft | 5 · `kraft` | brouillon | 3 | papier kraft | — |
| Recyclé | 6 · `recycle` | brouillon | — | — | — |
| Texturé | 7 · `texture` | brouillon | 1 | — | — |
| Autocollant | 8 · `autocollant` | publié | 7 | papier adhésif | — |
| Papier synthétique | 9 · `papier-synthetique` | brouillon | — | — | — |
| Papier autocopiant | nouveau · `papier-autocopiant` | à créer (brouillon) | 2 | autocopiant | — |
| Papier journal | nouveau · `papier-journal` | à créer (brouillon) | 1 | — | — |
| Papier affiche | nouveau · `papier-affiche` | à créer (brouillon) | 1 | — | — |
| Papier photo | nouveau · `papier-photo` | à créer (brouillon) | 1 | — | — |
| Papier de soie | nouveau · `papier-de-soie` | à créer (brouillon) | 1 | — | — |
| Papier mural | nouveau · `papier-mural` | à créer (brouillon) | 1 | — | — |

**Carton** (`carton`)

| Terme | Identifiant et slug | État | Fiches | Rattachés | Remarque |
|---|---|---|---|---|---|
| Carton compact | 10 · `carton-compact` | publié | 8 | — | — |
| Carton ondulé | 11 · `carton-ondule` | publié | 2 | — | — |
| Microcannelure | 12 · `microcannelure` | brouillon | 2 | — | — |
| Carton gris | 13 · `carton-gris` | publié | — | — | — |
| Carton kraft | 14 · `carton-kraft` | publié | — | — | — |

**Supports souples** (`supports_souples`)

| Terme | Identifiant et slug | État | Fiches | Rattachés | Remarque |
|---|---|---|---|---|---|
| Vinyle | 15 · `vinyle` | brouillon | 6 | microperforé, vinyle adhésif, vinyle coulé, vinyle monomère, vinyle opaque, vinyle polymère | — |
| Bâche | 16 · `bache` | publié | 4 | bâche pvc, mesh | — |
| Toile | 17 · `toile` | brouillon | 1 | — | — |
| Textile | 18 · `textile` | brouillon | 11 | coton, coton piqué, mélange, polyester | — |
| Film transparent | 19 · `film-transparent` | brouillon | 2 | film transparent adhésif | — |
| Film polypropylène | nouveau · `film-polypropylene` | à créer (brouillon) | 4 | film pp | « Film PP » dans le fichier. Proche du Papier synthétique existant, sans être le même support : à confirmer par Printcom. |
| Film dépoli | nouveau · `film-depoli` | à créer (brouillon) | 1 | — | — |
| Film de sol | nouveau · `film-de-sol` | à créer (brouillon) | 1 | — | — |
| Film mural | nouveau · `film-mural` | à créer (brouillon) | 1 | — | — |
| Film roll-up | nouveau · `film-roll-up` | à créer (brouillon) | 1 | — | — |
| Film destructible | nouveau · `film-destructible` | à créer (brouillon) | 1 | — | — |

**Supports rigides** (`supports_rigides`)

| Terme | Identifiant et slug | État | Fiches | Rattachés | Remarque |
|---|---|---|---|---|---|
| PVC Forex | 20 · `pvc-forex` | brouillon | 15 | pvc | — |
| Plexiglas | 21 · `plexiglas` | brouillon | 6 | — | — |
| Dibond | 22 · `dibond` | brouillon | 9 | aluminium composite | — |
| Akilux | 23 · `akilux` | publié | 2 | polypropylène alvéolaire | — |
| Carton plume | 24 · `carton-plume` | publié | 1 | — | — |
| Bois | 25 · `bois` | publié | 2 | — | — |
| Métal | 26 · `metal` | brouillon | 13 | aluminium, inox | — |
| Support photoluminescent | nouveau · `support-photoluminescent` | à créer (brouillon) | 1 | — | Groupe à confirmer (panneau rigide ou film). |
| Céramique | nouveau · `ceramique` | à créer (brouillon) | 1 | — | Matière d’objet (voir décision D5). |
| Plastique | nouveau · `plastique` | à créer (brouillon) | 6 | pet | Matière d’objet (voir décision D5). |

### Finitions

**Pelliculage** (`pelliculage`)

| Terme | Identifiant et slug | État | Fiches | Rattachés | Remarque |
|---|---|---|---|---|---|
| Pelliculage mat | 1 · `pelliculage-mat` | brouillon | — | — | — |
| Pelliculage brillant | 2 · `pelliculage-brillant` | brouillon | — | — | — |
| Pelliculage soft touch | 3 · `pelliculage-soft-touch` | brouillon | — | — | — |
| Pelliculage anti-rayures | 4 · `pelliculage-anti-rayures` | brouillon | — | — | — |
| Protection antidérapante | nouveau · `protection-antiderapante` | à créer (brouillon) | 1 | — | Groupe à confirmer (pelliculage ou vernis). |

**Vernis** (`vernis`)

| Terme | Identifiant et slug | État | Fiches | Rattachés | Remarque |
|---|---|---|---|---|---|
| Vernis machine | 5 · `vernis-machine` | brouillon | — | — | — |
| Vernis UV | 6 · `vernis-uv` | brouillon | — | — | — |
| Vernis sélectif | 7 · `vernis-selectif` | brouillon | — | — | — |
| Vernis sélectif 3D | 8 · `vernis-selectif-3d` | brouillon | — | — | — |

**Ennoblissement** (`ennoblissement`)

| Terme | Identifiant et slug | État | Fiches | Rattachés | Remarque |
|---|---|---|---|---|---|
| Dorure à chaud | 9 · `dorure-a-chaud` | publié | — | — | — |
| Dorure argent | 10 · `dorure-argent` | publié | — | — | — |
| Gaufrage | 11 · `gaufrage` | brouillon | 2 | — | — |
| Débossage | 12 · `debossage` | publié | — | — | — |
| Marquage holographique | 13 · `marquage-holographique` | brouillon | — | — | — |

**Découpe** (`decoupe`)

| Terme | Identifiant et slug | État | Fiches | Rattachés | Remarque |
|---|---|---|---|---|---|
| Coupe droite | 14 · `coupe-droite` | publié | 14 | coupe | — |
| Coins arrondis | 15 · `coins-arrondis` | publié | 1 | — | — |
| Forme personnalisée | 16 · `forme-personnalisee` | brouillon | 3 | découpe contour | — |
| Découpe laser | 17 · `decoupe-laser` | publié | — | — | — |
| Mi-chair | 18 · `mi-chair` | brouillon | 3 | découpe mi-chair | — |
| Découpe numérique | nouveau · `decoupe-numerique` | à créer (brouillon) | 5 | — | Reprend « découpe numérique » et « découpe vinyle », déplacés des technologies. |

**Reliure** (`reliure`)

| Terme | Identifiant et slug | État | Fiches | Rattachés | Remarque |
|---|---|---|---|---|---|
| Agrafage | 19 · `agrafage` | publié | 8 | — | — |
| Dos carré collé | 20 · `dos-carre-colle` | publié | 8 | dos collé | — |
| Spirale | 21 · `spirale` | brouillon | 7 | — | — |
| Couture | 22 · `couture` | publié | 4 | — | — |
| Wire-O | 23 · `wire-o` | brouillon | — | — | — |
| Couverture rigide | 24 · `couverture-rigide` | publié | 1 | reliure rigide | — |
| Collage en tête | nouveau · `collage-en-tete` | à créer (brouillon) | 1 | — | Reliure des blocs-notes. |

**Façonnage (nouveau groupe proposé)** (`faconnage`, valeur proposée)

| Terme | Identifiant et slug | État | Fiches | Rattachés | Remarque |
|---|---|---|---|---|---|
| Pliage | nouveau · `pliage` | à créer (brouillon) | 11 | — | — |
| Rainage | nouveau · `rainage` | à créer (brouillon) | 10 | — | — |
| Perforation | nouveau · `perforation` | à créer (brouillon) | 2 | — | Perforation du papier (détachable, classement), distincte du perçage des panneaux. |
| Perçage | nouveau · `percage` | à créer (brouillon) | 6 | — | Perçage des supports rigides. |
| Numérotation | nouveau · `numerotation` | à créer (brouillon) | 4 | — | — |
| Collage | nouveau · `collage` | à créer (brouillon) | 7 | — | Collage des emballages et pochettes ; distinct du collage en tête (reliure). |
| Assemblage | nouveau · `assemblage` | à créer (brouillon) | 18 | montage, montage attache, montage cassette, montage poignées | Réunit « assemblage » et « montage » : un seul concept. |
| Ourlets | nouveau · `ourlets` | à créer (brouillon) | 4 | — | — |
| Œillets | nouveau · `oeillets` | à créer (brouillon) | 2 | — | — |
| Fourreaux | nouveau · `fourreaux` | à créer (brouillon) | 2 | — | Fourreaux des bâches et kakémonos (pas le produit Fourreaux ; aucun conflit, les termes n’ont pas de page publique). |
| Renforts | nouveau · `renforts` | à créer (brouillon) | 1 | — | — |

### Technologies (procédés d’impression et de marquage)

| Terme | Identifiant et slug | État | Fiches | Rattachés | Remarque |
|---|---|---|---|---|---|
| Impression offset | 1 · `impression-offset` | publié | 48 | offset | — |
| Impression numérique | 2 · `impression-numerique` | publié | 53 | impression textile numérique, numérique | — |
| Impression grand format | 3 · `impression-grand-format` | publié | 22 | numérique grand format | — |
| Impression sur supports rigides | 4 · `impression-sur-supports-rigides` | publié | — | — | — |
| Sérigraphie | 5 · `serigraphie` | publié | 8 | — | — |
| Flexographie | 6 · `flexographie` | publié | 12 | — | — |
| Impression UV | 7 · `impression-uv` | publié | 16 | uv | — |
| Sublimation | 8 · `sublimation` | publié | 4 | — | — |
| Tampographie | nouveau · `tampographie` | à créer (brouillon) | 6 | — | — |
| Gravure | nouveau · `gravure` | à créer (brouillon) | 6 | — | Marquage par gravure des plaques et des objets ; à ne pas confondre avec l’héliogravure. |
| Transfert | nouveau · `transfert` | à créer (brouillon) | 5 | — | Marquage par transfert (textile, objets) ; distinct du film d’application des stickers. |
| Broderie | nouveau · `broderie` | à créer (brouillon) | 2 | — | — |

L’état « publié » ou « brouillon » est celui de la production ; sur la preview, tous les termes sont en brouillon.

## 4. Synonymes et variantes

Synonymes véritables (même concept, autre libellé) :

- Supports et matières : « aluminium composite » → Dibond ; « autocopiant » → Papier autocopiant ; « bâche pvc » → Bâche ; « film transparent adhésif » → Film transparent ; « papier adhésif » → Autocollant ; « papier kraft » → Kraft ; « papier offset » → Offset ; « papier offset non couché » → Offset ; « polypropylène alvéolaire » → Akilux ; « pvc » → PVC Forex ; « vinyle adhésif » → Vinyle.
- Finitions : « coupe » → Coupe droite ; « dos collé » → Dos carré collé ; « découpe contour » → Forme personnalisée ; « découpe mi-chair » → Mi-chair ; « montage » → Assemblage ; « reliure rigide » → Couverture rigide.
- Technologies : « numérique » → Impression numérique ; « numérique grand format » → Impression grand format ; « offset » → Impression offset ; « uv » → Impression UV.

Variantes techniques (rattachées au terme parent, sans nouveau terme) :

- Supports et matières : Métal ← aluminium, aluminium selon structure, inox ; Textile ← coton, coton piqué, mélange selon modèle, polyester, polyester selon modèle ; Vinyle ← coulé, microperforé, polymère, vinyle coulé, vinyle monomère, vinyle opaque, vinyle polymère ; Bâche ← mesh ; Plastique ← pet.
- Finitions : Collage ← collage adapté ; Assemblage ← montage attache, montage cassette, montage poignées.
- Technologies : Impression numérique ← impression textile numérique.

Les variantes ne deviennent pas des termes : la grille technique reste lisible et la précision (vinyle coulé, coton, inox…) reste dans le texte de la fiche et dans la demande de devis. Une variante pourra devenir un terme plus tard, sur décision du propriétaire.

## 5. Doublons entre finitions et technologies

| Concept | Où il apparaît dans le fichier | V2 |
|---|---|---|
| Broderie | Finitions (2 fiches) et Technologies (2 fiches) | Technologies seulement (nouveau terme Broderie). |
| Transfert | Finitions (3 fiches) et Technologies (5 fiches) | Technologies seulement (nouveau terme Transfert). Pour Stickers vitrine, « transfert » désigne le film d’application : contrainte, aucune relation. |
| Gravure | Finitions (1 fiche) et Technologies (7 fiches, dont 1 « à étudier ») | Technologies seulement (nouveau terme Gravure). |
| Découpe numérique, découpe vinyle | Technologies (5 fiches) | Finitions, groupe Découpe : un seul terme, Découpe numérique. La découpe n’imprime pas. |
| Marquage, marquage de surface, marquage textile | Finitions (10 fiches) | Aucun terme : le procédé (tampographie, gravure, UV, sérigraphie, transfert, broderie, sublimation) est déjà porté par les technologies de chaque fiche. |
| Marquage selon objet | Technologies (1 fiche) | Contrainte : le procédé dépend des articles du coffret. |
| Impression motif, impression des zones accessibles | Finitions (2 fiches) | Contraintes : l’impression relève des technologies. |
| Lamination, protection | Finitions | Catégories génériques des groupes Pelliculage ou Vernis. |
| Montage et assemblage | Finitions | Un seul terme, Assemblage. |
| Impression sur supports rigides (terme actuel) | Aucune fiche du fichier | Recoupe Impression UV et le groupe Supports rigides : conservé tel quel, non relié par l’import (décision D6). |

Ne sont pas des doublons, et restent distincts : Vernis UV (finition, couche de vernis) et Impression UV (technologie, encres séchées aux UV) ; Découpe laser (finition, découpe du support) et Gravure (technologie, marquage du visuel) ; Gaufrage et Débossage (ennoblissement, relief par pression) et Gravure ; Collage (façonnage des emballages) et Collage en tête (reliure des blocs).

## 6. Catégories génériques à résoudre fiche par fiche

Aucune variante n’est déduite : Printcom indique, pour chaque fiche, les variantes qu’il propose réellement. Sans réponse, la fiche ne reçoit pas de relation pour cette mention.

| Mention du fichier | Variantes possibles | Fiches |
|---|---|---|
| carton (supports et matières) | Groupe Carton : Carton compact, Carton ondulé, Microcannelure, Carton gris ou Carton kraft. | 13 : Agendas, Calendriers, Cartes promotionnelles, Chevalets, Coffrets cadeaux d’entreprise, Displays, Documents de formation, Frontons, Habillage de linéaires, Livres, Stop-rayons, Thèses et mémoires, Totems |
| carton adapté au contact alimentaire (supports et matières) | Groupe Carton. L’aptitude au contact alimentaire est une exigence réglementaire, pas un terme. | 1 : Boîtes alimentaires |
| carton de couverture (supports et matières) | Groupe Carton ; « de couverture » décrit le rôle du carton, pas sa nature. | 2 : Carnets personnalisés, Plaquettes commerciales |
| carton de fond (supports et matières) | Groupe Carton ; « de fond » décrit le rôle du carton, pas sa nature. | 1 : Blocs-notes |
| carton léger (supports et matières) | Groupe Carton ou Papier (Bristol, par exemple) ; « léger » décrit un grammage. | 1 : Pochettes |
| couché (supports et matières) | Couché mat ou Couché brillant. | 7 : Coupons, Guides, Livres, Livrets, Mailings imprimés, Manuels, Rapports institutionnels |
| film (supports et matières) | Famille des films (Film transparent, Film polypropylène…). | 1 : Kakémonos |
| film adhésif (supports et matières) | Famille des films adhésifs (Film polypropylène, Film transparent, Vinyle…). | 1 : Étiquettes en planche |
| film selon usage (supports et matières) | Famille des films. | 1 : Pochettes |
| film à spécification validée (supports et matières) | Famille des films. | 1 : Étiquettes pharmaceutiques |
| panneaux rigides (supports et matières) | Groupe Supports rigides. | 1 : Impression événementielle |
| papier (supports et matières) | Groupe Papier. | 2 : Impression événementielle, Pochettes |
| papier couché (supports et matières) | Couché mat ou Couché brillant. | 14 : Affiches, Brochures, Calendriers, Cartes de visite, Catalogues, Dépliants, Fiches produits, Flyers, Magazines, Plaquettes commerciales, Posters, Prospectus, Rapports annuels, Sacs en papier |
| papier épais (supports et matières) | Groupe Papier (Bristol, par exemple) ; « épais » décrit un grammage. | 2 : Cartes promotionnelles, Fourreaux |
| dorure (finitions) | Dorure à chaud ou Dorure argent. | 4 : Boîtes cosmétiques, Carnets personnalisés, Cartes de visite, Étiquettes cosmétiques |
| découpe (finitions) | Groupe Découpe : Forme personnalisée, Découpe laser, Découpe numérique… | 38 : Boîtes alimentaires, Boîtes cosmétiques, Boîtes pharmaceutiques, Boîtes pliantes, Chemises à rabats, Chevalets, Coffrets cadeaux d’entreprise, Displays, Enseignes, Fourreaux, Frontons, Habillage de linéaires, Habillage de vitrines, Habillage de véhicules, Habillage mural, Impression événementielle, Marquage au sol, Packaging sur mesure, Panneaux de chantier, Panneaux publicitaires, Plaques professionnelles, Pochettes, Présentoirs de comptoir, Présentoirs de sol, Signalétique de sécurité, Signalétique directionnelle, Signalétique extérieure, Signalétique intérieure, Signalétique sur mesure, Totems, Vinyles adhésifs, Étiquettes alimentaires, Étiquettes cosmétiques, Étiquettes de sécurité, Étiquettes pharmaceutiques, Étiquettes produits, Étiquettes transparentes, Étuis produits |
| lamination (finitions) | Groupe Pelliculage (film de protection des adhésifs). | 3 : Habillage de vitrines, Habillage de véhicules, Vinyles adhésifs |
| marquage couverture (finitions) | Groupe Ennoblissement (dorure, débossage…). | 1 : Agendas |
| pelliculage (finitions) | Groupe Pelliculage : mat, brillant, soft touch ou anti-rayures. | 11 : Boîtes cosmétiques, Brochures, Cartes de visite, Cartes promotionnelles, Chemises à rabats, Fiches produits, Flyers, Plaquettes commerciales, Posters, Rapports annuels, Stickers personnalisés |
| protection (finitions) | Groupe Pelliculage ou Vernis. | 3 : Habillage mural, Panneaux publicitaires, Signalétique extérieure |
| protection de surface (finitions) | Groupe Pelliculage ou Vernis. | 2 : Étiquettes alimentaires, Étiquettes pharmaceutiques |
| protection selon usage (finitions) | Groupe Pelliculage ou Vernis. | 1 : Affiches |
| vernis (finitions) | Groupe Vernis : machine, UV, sélectif ou sélectif 3D. | 3 : Étiquettes cosmétiques, Étiquettes produits, Étiquettes transparentes |

## 7. Contraintes hors taxonomie

| Mention du fichier | Nature | Fiches | Où elle reste |
|---|---|---|---|
| accessoires selon référence (supports et matières) | accessoires selon référence | Lanyards et tours de cou | Texte de la fiche et étude du devis. |
| adhésif industriel à étudier (supports et matières) | à étudier | Marquage au sol | Aucune relation tant que Printcom n’a pas confirmé la capacité. |
| aluminium selon structure (supports et matières) | selon structure | Chevalets | Qualificatif retiré ; le terme de base est relié. |
| articles selon composition (supports et matières) | selon composition | Coffrets cadeaux d’entreprise | Texte de la fiche et étude du devis. |
| bois selon modèle (supports et matières) | selon modèle | Clés USB personnalisées | Qualificatif retiré ; le terme de base est relié. |
| bois selon étude (supports et matières) | selon étude | Présentoirs de sol | Qualificatif retiré ; le terme de base est relié. |
| boîtier plastique ou métal selon référence (supports et matières) | selon référence | Batteries externes personnalisées | Mention composée : le terme de base est relié (section 8), la précision reste dans le texte de la fiche. |
| calage (supports et matières) | composant d’emballage | Coffrets cadeaux d’entreprise | Texte de la fiche et étude du devis. |
| calage selon étude (supports et matières) | composant, selon étude | Packaging sur mesure | Texte de la fiche et étude du devis. |
| carton adapté au contact alimentaire (supports et matières) | adapté au contact alimentaire | Boîtes alimentaires | Texte de la fiche ; la matière ou la finition est choisie fiche par fiche (section 6). |
| carton compact à spécification validée (supports et matières) | à spécification validée | Boîtes pharmaceutiques | Qualificatif retiré ; le terme de base est relié. |
| carton de couverture (supports et matières) | rôle : couverture | Carnets personnalisés, Plaquettes commerciales | Texte de la fiche ; la matière ou la finition est choisie fiche par fiche (section 6). |
| carton de fond (supports et matières) | rôle : fond de bloc | Blocs-notes | Texte de la fiche ; la matière ou la finition est choisie fiche par fiche (section 6). |
| carton léger (supports et matières) | grammage | Pochettes | Texte de la fiche ; la matière ou la finition est choisie fiche par fiche (section 6). |
| film pp à spécification validée (supports et matières) | à spécification validée | Étiquettes alimentaires | Qualificatif retiré ; le terme de base est relié. |
| film selon usage (supports et matières) | selon usage | Pochettes | Texte de la fiche ; la matière ou la finition est choisie fiche par fiche (section 6). |
| film témoin à étudier (supports et matières) | à étudier | Étiquettes de sécurité | Aucune relation tant que Printcom n’a pas confirmé la capacité. |
| film à spécification validée (supports et matières) | à spécification validée | Étiquettes pharmaceutiques | Texte de la fiche ; la matière ou la finition est choisie fiche par fiche (section 6). |
| mélange selon modèle (supports et matières) | selon modèle | Polos personnalisés | Qualificatif retiré ; le terme de base est relié. |
| métal selon modèle (supports et matières) | selon modèle | Mugs personnalisés, Stylos personnalisés | Qualificatif retiré ; le terme de base est relié. |
| papier épais (supports et matières) | grammage | Cartes promotionnelles, Fourreaux | Texte de la fiche ; la matière ou la finition est choisie fiche par fiche (section 6). |
| plastique selon référence (supports et matières) | selon référence | Gourdes et bouteilles personnalisées | Qualificatif retiré ; le terme de base est relié. |
| polyester selon modèle (supports et matières) | selon modèle | Casquettes personnalisées, T-shirts personnalisés, Tote bags personnalisés | Qualificatif retiré ; le terme de base est relié. |
| pvc adapté (supports et matières) | adapté | Signalétique extérieure | Qualificatif retiré ; le terme de base est relié. |
| sous réserve documentaire (supports et matières) | sous réserve documentaire | Boîtes alimentaires | Texte de la fiche et étude du devis. |
| structure métal ou fibre selon modèle (supports et matières) | selon modèle | Parapluies personnalisés | Mention composée : le terme de base est relié (section 8), la précision reste dans le texte de la fiche. |
| textile adapté (supports et matières) | adapté | Roll-ups | Qualificatif retiré ; le terme de base est relié. |
| textile selon modèle (supports et matières) | selon modèle | Porte-clés personnalisés | Qualificatif retiré ; le terme de base est relié. |
| braille à étudier (finitions) | à étudier | Boîtes pharmaceutiques | Aucune relation tant que Printcom n’a pas confirmé la capacité. |
| collage adapté (finitions) | adapté | Boîtes alimentaires | Qualificatif retiré ; le terme de base est relié. |
| fixation (finitions) | accessoire de pose | Signalétique de sécurité, Signalétique intérieure, Signalétique sur mesure | Texte de la fiche et étude du devis. |
| fixation à étudier (finitions) | à étudier | Stop-rayons | Aucune relation tant que Printcom n’a pas confirmé la capacité. |
| impression des zones accessibles (finitions) | zones imprimables | Enveloppes | Texte de la fiche et étude du devis. |
| impression motif (finitions) | impression | Papier d’emballage | Texte de la fiche et étude du devis. |
| protection selon usage (finitions) | selon usage | Affiches | Texte de la fiche ; la matière ou la finition est choisie fiche par fiche (section 6). |
| raccords (finitions) | pose en lés | Habillage mural | Texte de la fiche et étude du devis. |
| rembobinage (finitions) | conditionnement | Étiquettes en rouleau | Texte de la fiche et étude du devis. |
| flexographie avec blanc à étudier (technologies) | blanc à étudier | Étiquettes transparentes | Terme de base relié ; l’option à étudier n’est pas affichée. |
| gravure à étudier (technologies) | à étudier | Batteries externes personnalisées | Aucune relation tant que Printcom n’a pas confirmé la capacité. |
| marquage selon objet (technologies) | selon objet | Coffrets cadeaux d’entreprise | Texte de la fiche et étude du devis. |
| transfert (finitions) | film d’application | Stickers vitrine | Texte de la fiche et étude du devis. |
| couture (finitions) | couture de la sangle | Lanyards et tours de cou | Texte de la fiche et étude du devis. |

## 8. Classement des 157 termes du fichier

### Supports et matières

| Terme du fichier | Fiches | Classe | Terme V2 | Contrainte retirée | Remarque |
|---|---|---|---|---|---|
| bois selon modèle | 1 (Clés USB personnalisées) | Terme existant | Bois | selon modèle | — |
| bois selon étude | 1 (Présentoirs de sol) | Terme existant | Bois | selon étude | — |
| bâche | 2 (Impression événementielle, Kakémonos) | Terme existant | Bâche | — | — |
| carton compact | 7 | Terme existant | Carton compact | — | — |
| carton compact à spécification validée | 1 (Boîtes pharmaceutiques) | Terme existant | Carton compact | à spécification validée | — |
| carton ondulé | 2 (Packaging sur mesure, Présentoirs de sol) | Terme existant | Carton ondulé | — | — |
| carton plume | 1 (Frontons) | Terme existant | Carton plume | — | — |
| film transparent | 1 (Stickers vitrine) | Terme existant | Film transparent | — | — |
| kraft | 1 (Enveloppes) | Terme existant | Kraft | — | — |
| microcannelure | 2 (Boîtes pliantes, Présentoirs de comptoir) | Terme existant | Microcannelure | — | — |
| métal | 6 | Terme existant | Métal | — | — |
| métal selon modèle | 2 (Mugs personnalisés, Stylos personnalisés) | Terme existant | Métal | selon modèle | — |
| offset | 10 | Terme existant | Offset | — | Papier offset. |
| plexiglas | 6 | Terme existant | Plexiglas | — | — |
| pvc adapté | 1 (Signalétique extérieure) | Terme existant | PVC Forex | adapté | Voir décision D4 (libellé « PVC »). |
| textile | 4 | Terme existant | Textile | — | — |
| textile adapté | 1 (Roll-ups) | Terme existant | Textile | adapté | — |
| textile selon modèle | 1 (Porte-clés personnalisés) | Terme existant | Textile | selon modèle | — |
| texturé | 1 (Cartes de visite) | Terme existant | Texturé | — | — |
| toile | 1 (Tote bags personnalisés) | Terme existant | Toile | — | — |
| vinyle | 1 (Stickers personnalisés) | Terme existant | Vinyle | — | — |
| aluminium composite | 9 | Synonyme | Dibond | — | Dibond est une marque de panneau aluminium composite (décision D4). |
| autocopiant | 1 (Factures et bons) | Synonyme | Papier autocopiant | — | — |
| bâche pvc | 2 (Banderoles, Bâches) | Synonyme | Bâche | — | — |
| film transparent adhésif | 1 (Étiquettes transparentes) | Synonyme | Film transparent | — | — |
| papier adhésif | 7 | Synonyme | Autocollant | — | — |
| papier kraft | 2 (Papier d’emballage, Sacs en papier) | Synonyme | Kraft | — | — |
| papier offset | 14 | Synonyme | Offset | — | — |
| papier offset non couché | 1 (Papier à en-tête) | Synonyme | Offset | — | Le papier offset est par définition non couché. |
| polypropylène alvéolaire | 2 (Panneaux de chantier, Panneaux publicitaires) | Synonyme | Akilux | — | Akilux est une marque de polypropylène alvéolaire (décision D4). |
| pvc | 14 | Synonyme | PVC Forex | — | Plaque PVC des PLV et de la signalétique ; Forex est une marque (décision D4). Équivalence à confirmer par Printcom. |
| vinyle adhésif | 2 (Habillage de linéaires, Stickers vitrine) | Synonyme | Vinyle | — | — |
| aluminium | 2 (Gourdes et bouteilles personnalisées, Signalétique de sécurité) | Variante technique | Métal | — | — |
| aluminium selon structure | 1 (Chevalets) | Variante technique | Métal | selon structure | — |
| coton | 3 (Casquettes personnalisées, T-shirts personnalisés, Tote bags personnalisés) | Variante technique | Textile | — | — |
| coton piqué | 1 (Polos personnalisés) | Variante technique | Textile | — | — |
| coulé | 1 (Vinyles adhésifs) | Variante technique | Vinyle | — | Vinyle coulé. |
| inox | 1 (Gourdes et bouteilles personnalisées) | Variante technique | Métal | — | — |
| mesh | 1 (Bâches) | Variante technique | Bâche | — | Bâche microperforée. |
| microperforé | 1 (Habillage de vitrines) | Variante technique | Vinyle | — | Vinyle microperforé de vitrine : à confirmer par Printcom. |
| mélange selon modèle | 1 (Polos personnalisés) | Variante technique | Textile | selon modèle | Mélange de fibres. |
| pet | 1 (Stop-rayons) | Variante technique | Plastique | — | — |
| polyester | 2 (Lanyards et tours de cou, Polos personnalisés) | Variante technique | Textile | — | — |
| polyester selon modèle | 3 (Casquettes personnalisées, T-shirts personnalisés, Tote bags personnalisés) | Variante technique | Textile | selon modèle | — |
| polymère | 1 (Vinyles adhésifs) | Variante technique | Vinyle | — | Vinyle polymère. |
| vinyle coulé | 1 (Habillage de véhicules) | Variante technique | Vinyle | — | — |
| vinyle monomère | 1 (Vinyles adhésifs) | Variante technique | Vinyle | — | — |
| vinyle opaque | 1 (Habillage de vitrines) | Variante technique | Vinyle | — | — |
| vinyle polymère | 1 (Habillage de véhicules) | Variante technique | Vinyle | — | — |
| céramique | 1 (Mugs personnalisés) | Nouveau terme | Céramique | — | — |
| film de sol | 1 (Marquage au sol) | Nouveau terme | Film de sol | — | — |
| film destructible | 1 (Étiquettes de sécurité) | Nouveau terme | Film destructible | — | — |
| film dépoli | 1 (Habillage de vitrines) | Nouveau terme | Film dépoli | — | — |
| film mural | 1 (Habillage mural) | Nouveau terme | Film mural | — | — |
| film pp | 3 (Étiquettes cosmétiques, Étiquettes en rouleau, Étiquettes produits) | Nouveau terme | Film polypropylène | — | — |
| film pp à spécification validée | 1 (Étiquettes alimentaires) | Nouveau terme | Film polypropylène | à spécification validée | — |
| film roll-up | 1 (Roll-ups) | Nouveau terme | Film roll-up | — | — |
| papier affiche | 1 (Affiches) | Nouveau terme | Papier affiche | — | — |
| papier autocopiant | 1 (Formulaires autocopiants) | Nouveau terme | Papier autocopiant | — | — |
| papier de soie | 1 (Papier d’emballage) | Nouveau terme | Papier de soie | — | — |
| papier journal | 1 (Journaux) | Nouveau terme | Papier journal | — | — |
| papier mural | 1 (Habillage mural) | Nouveau terme | Papier mural | — | — |
| papier photo | 1 (Posters) | Nouveau terme | Papier photo | — | — |
| plastique | 3 (Clés USB personnalisées, Porte-clés personnalisés, Stylos personnalisés) | Nouveau terme | Plastique | — | — |
| plastique selon référence | 1 (Gourdes et bouteilles personnalisées) | Nouveau terme | Plastique | selon référence | — |
| support photoluminescent | 1 (Signalétique de sécurité) | Nouveau terme | Support photoluminescent | — | — |
| carton | 13 | Catégorie générique | — | — | Groupe Carton : Carton compact, Carton ondulé, Microcannelure, Carton gris ou Carton kraft. |
| carton adapté au contact alimentaire | 1 (Boîtes alimentaires) | Catégorie générique | — | adapté au contact alimentaire | Groupe Carton. L’aptitude au contact alimentaire est une exigence réglementaire, pas un terme. |
| carton de couverture | 2 (Carnets personnalisés, Plaquettes commerciales) | Catégorie générique | — | rôle : couverture | Groupe Carton ; « de couverture » décrit le rôle du carton, pas sa nature. |
| carton de fond | 1 (Blocs-notes) | Catégorie générique | — | rôle : fond de bloc | Groupe Carton ; « de fond » décrit le rôle du carton, pas sa nature. |
| carton léger | 1 (Pochettes) | Catégorie générique | — | grammage | Groupe Carton ou Papier (Bristol, par exemple) ; « léger » décrit un grammage. |
| couché | 7 | Catégorie générique | — | — | Couché mat ou Couché brillant. |
| film | 1 (Kakémonos) | Catégorie générique | — | — | Famille des films (Film transparent, Film polypropylène…). |
| film adhésif | 1 (Étiquettes en planche) | Catégorie générique | — | — | Famille des films adhésifs (Film polypropylène, Film transparent, Vinyle…). |
| film selon usage | 1 (Pochettes) | Catégorie générique | — | selon usage | Famille des films. |
| film à spécification validée | 1 (Étiquettes pharmaceutiques) | Catégorie générique | — | à spécification validée | Famille des films. |
| panneaux rigides | 1 (Impression événementielle) | Catégorie générique | — | — | Groupe Supports rigides. |
| papier | 2 (Impression événementielle, Pochettes) | Catégorie générique | — | — | Groupe Papier. |
| papier couché | 14 | Catégorie générique | — | — | Couché mat ou Couché brillant. |
| papier épais | 2 (Cartes promotionnelles, Fourreaux) | Catégorie générique | — | grammage | Groupe Papier (Bristol, par exemple) ; « épais » décrit un grammage. |
| accessoires selon référence | 1 (Lanyards et tours de cou) | Contrainte | — | accessoires selon référence | Accessoires de l’article, pas une matière. |
| adhésif industriel à étudier | 1 (Marquage au sol) | Contrainte | — | à étudier | Capacité non confirmée : aucune relation. |
| articles selon composition | 1 (Coffrets cadeaux d’entreprise) | Contrainte | — | selon composition | Contenu du coffret, pas une matière. |
| boîtier plastique ou métal selon référence | 1 (Batteries externes personnalisées) | Contrainte | Plastique, Métal | selon référence | Mention composée : Plastique et Métal retenus. |
| calage | 1 (Coffrets cadeaux d’entreprise) | Contrainte | — | composant d’emballage | Élément du packaging, pas un support d’impression. |
| calage selon étude | 1 (Packaging sur mesure) | Contrainte | — | composant, selon étude | Élément du packaging, pas un support d’impression. |
| film témoin à étudier | 1 (Étiquettes de sécurité) | Contrainte | — | à étudier | Capacité non confirmée : aucune relation. |
| sous réserve documentaire | 1 (Boîtes alimentaires) | Contrainte | — | sous réserve documentaire | Réserve, pas une matière. |
| structure métal ou fibre selon modèle | 1 (Parapluies personnalisés) | Contrainte | Métal | selon modèle | Mention composée : Métal retenu ; « fibre » trop imprécis pour un terme. |

### Finitions

| Terme du fichier | Fiches | Classe | Terme V2 | Contrainte retirée | Remarque |
|---|---|---|---|---|---|
| agrafage | 8 | Terme existant | Agrafage | — | — |
| coins arrondis | 1 (Cartes promotionnelles) | Terme existant | Coins arrondis | — | — |
| couture | 5 | Terme existant | Couture | — | Reliure cousue ; pour Lanyards, couture de la sangle : aucune relation (fabrication de l’article). |
| gaufrage | 2 (Boîtes cosmétiques, Cartes de visite) | Terme existant | Gaufrage | — | — |
| mi-chair | 1 (Stickers personnalisés) | Terme existant | Mi-chair | — | — |
| spirale | 7 | Terme existant | Spirale | — | — |
| coupe | 14 | Synonyme | Coupe droite | — | — |
| dos collé | 8 | Synonyme | Dos carré collé | — | — |
| découpe contour | 3 (Stickers personnalisés, Stickers vitrine, Stop-rayons) | Synonyme | Forme personnalisée | — | Découpe suivant le contour du visuel. |
| découpe mi-chair | 2 (Étiquettes en planche, Étiquettes en rouleau) | Synonyme | Mi-chair | — | — |
| montage | 3 (Frontons, Habillage de linéaires, Impression événementielle) | Synonyme | Assemblage | — | — |
| reliure rigide | 1 (Thèses et mémoires) | Synonyme | Couverture rigide | — | — |
| collage adapté | 1 (Boîtes alimentaires) | Variante technique | Collage | adapté | — |
| montage attache | 1 (Lanyards et tours de cou) | Variante technique | Assemblage | — | — |
| montage cassette | 1 (Roll-ups) | Variante technique | Assemblage | — | — |
| montage poignées | 1 (Sacs en papier) | Variante technique | Assemblage | — | — |
| assemblage | 12 | Nouveau terme | Assemblage | — | — |
| collage | 6 | Nouveau terme | Collage | — | — |
| collage en tête | 1 (Blocs-notes) | Nouveau terme | Collage en tête | — | — |
| fourreaux | 2 (Banderoles, Kakémonos) | Nouveau terme | Fourreaux | — | Correction de la table du 23/12/2026 : finition des bâches et kakémonos, pas le produit Fourreaux. |
| numérotation | 4 | Nouveau terme | Numérotation | — | — |
| ourlets | 4 | Nouveau terme | Ourlets | — | — |
| perforation | 2 (Coupons, Documents de formation) | Nouveau terme | Perforation | — | — |
| perçage | 6 | Nouveau terme | Perçage | — | — |
| pliage | 11 | Nouveau terme | Pliage | — | — |
| protection antidérapante | 1 (Marquage au sol) | Nouveau terme | Protection antidérapante | — | — |
| rainage | 10 | Nouveau terme | Rainage | — | — |
| renforts | 1 (Bâches) | Nouveau terme | Renforts | — | — |
| œillets | 2 (Banderoles, Bâches) | Nouveau terme | Œillets | — | — |
| dorure | 4 | Catégorie générique | — | — | Dorure à chaud ou Dorure argent. |
| découpe | 38 | Catégorie générique | — | — | Groupe Découpe : Forme personnalisée, Découpe laser, Découpe numérique… |
| lamination | 3 (Habillage de vitrines, Habillage de véhicules, Vinyles adhésifs) | Catégorie générique | — | — | Groupe Pelliculage (film de protection des adhésifs). |
| marquage couverture | 1 (Agendas) | Catégorie générique | — | — | Groupe Ennoblissement (dorure, débossage…). |
| pelliculage | 11 | Catégorie générique | — | — | Groupe Pelliculage : mat, brillant, soft touch ou anti-rayures. |
| protection | 3 (Habillage mural, Panneaux publicitaires, Signalétique extérieure) | Catégorie générique | — | — | Groupe Pelliculage ou Vernis. |
| protection de surface | 2 (Étiquettes alimentaires, Étiquettes pharmaceutiques) | Catégorie générique | — | — | Groupe Pelliculage ou Vernis. |
| protection selon usage | 1 (Affiches) | Catégorie générique | — | selon usage | Groupe Pelliculage ou Vernis. |
| vernis | 3 (Étiquettes cosmétiques, Étiquettes produits, Étiquettes transparentes) | Catégorie générique | — | — | Groupe Vernis : machine, UV, sélectif ou sélectif 3D. |
| broderie | 2 (Casquettes personnalisées, Polos personnalisés) | Doublon déplacé | Technologies : Broderie | — | Procédé de marquage : technologies. |
| gravure | 1 (Plaques professionnelles) | Doublon déplacé | Technologies : Gravure | — | Procédé de marquage : technologies. |
| marquage | 2 (Coffrets cadeaux d’entreprise, Porte-clés personnalisés) | Doublon déplacé | — | — | Le procédé de marquage est porté par les technologies de la fiche. |
| marquage de surface | 5 | Doublon déplacé | — | — | Le procédé de marquage est porté par les technologies de la fiche. |
| marquage textile | 3 (Parapluies personnalisés, T-shirts personnalisés, Tote bags personnalisés) | Doublon déplacé | — | — | Le procédé de marquage est porté par les technologies de la fiche. |
| transfert | 3 (Casquettes personnalisées, Polos personnalisés, Stickers vitrine) | Doublon déplacé | Technologies : Transfert | — | Marquage textile : technologies. Pour Stickers vitrine, « transfert » désigne le film d’application : contrainte, aucune relation. |
| braille à étudier | 1 (Boîtes pharmaceutiques) | Contrainte | — | à étudier | Capacité non confirmée : aucune relation. |
| fixation | 3 (Signalétique de sécurité, Signalétique intérieure, Signalétique sur mesure) | Contrainte | — | accessoire de pose | Accessoire, pas une opération sur le support ; à préciser au devis (décision D8). |
| fixation à étudier | 1 (Stop-rayons) | Contrainte | — | à étudier | Capacité non confirmée : aucune relation. |
| impression des zones accessibles | 1 (Enveloppes) | Contrainte | — | zones imprimables | Contrainte d’impression. |
| impression motif | 1 (Papier d’emballage) | Contrainte | — | impression | Impression : relève des technologies. |
| raccords | 1 (Habillage mural) | Contrainte | — | pose en lés | Contrainte de préparation et de pose. |
| rembobinage | 1 (Étiquettes en rouleau) | Contrainte | — | conditionnement | Conditionnement des rouleaux. |

### Technologies

| Terme du fichier | Fiches | Classe | Terme V2 | Contrainte retirée | Remarque |
|---|---|---|---|---|---|
| flexographie | 11 | Terme existant | Flexographie | — | — |
| flexographie avec blanc à étudier | 1 (Étiquettes transparentes) | Terme existant | Flexographie | blanc à étudier | Flexographie retenue ; l’option blanc reste à étudier (à confirmer par Printcom). |
| sublimation | 4 | Terme existant | Sublimation | — | — |
| sérigraphie | 8 | Terme existant | Sérigraphie | — | — |
| numérique | 52 | Synonyme | Impression numérique | — | — |
| numérique grand format | 22 | Synonyme | Impression grand format | — | — |
| offset | 48 | Synonyme | Impression offset | — | — |
| uv | 16 | Synonyme | Impression UV | — | — |
| impression textile numérique | 1 (T-shirts personnalisés) | Variante technique | Impression numérique | — | — |
| broderie | 2 (Casquettes personnalisées, Polos personnalisés) | Nouveau terme | Broderie | — | — |
| gravure | 6 | Nouveau terme | Gravure | — | — |
| tampographie | 6 | Nouveau terme | Tampographie | — | — |
| transfert | 5 | Nouveau terme | Transfert | — | — |
| découpe numérique | 1 (Enseignes) | Doublon déplacé | Finitions : Découpe numérique | — | Découpe : finitions, groupe Découpe. |
| découpe vinyle | 4 | Doublon déplacé | Finitions : Découpe numérique | — | Découpe : finitions, groupe Découpe. |
| gravure à étudier | 1 (Batteries externes personnalisées) | Contrainte | — | à étudier | Capacité non confirmée : aucune relation. |
| marquage selon objet | 1 (Coffrets cadeaux d’entreprise) | Contrainte | — | selon objet | Procédé selon les articles du coffret. |

## 9. Décisions à prendre

| N° | Décision | Recommandation |
|---|---|---|
| D1 | Valider les règles de classement (section 1), dont la frontière entre les trois taxonomies et la définition des technologies comme « procédés d’impression et de marquage ». | Oui. |
| D2 | Valider les 33 nouveaux termes (section 3). 15 ne concernent qu’une fiche : Papier journal, Papier affiche, Papier photo, Papier de soie, Papier mural, Film dépoli, Film de sol, Film mural, Film roll-up, Film destructible, Support photoluminescent, Céramique, Renforts, Collage en tête, Protection antidérapante. | Oui pour tous : chacun nomme le support ou l’opération propre à sa fiche. Chaque terme peut être retiré individuellement. |
| D3 | Créer le groupe de finitions « Façonnage » (pliage, rainage, perforation, perçage, numérotation, collage, assemblage, ourlets, œillets, fourreaux, renforts). | Oui. Il exigera une migration additive du schéma lors de la mise en œuvre. |
| D4 | Remplacer les noms de marque des libellés par les noms génériques du fichier validé : Dibond → Aluminium composite, Akilux → Polypropylène alvéolaire, PVC Forex → PVC. Identifiants et slugs conservés, anciens libellés en synonymes. | Oui : le site n’affirme pas une marque que Printcom n’utilise peut-être pas. À défaut, conserver les libellés et ajouter les noms génériques en synonymes. |
| D5 | Céramique et Plastique (matières d’objets) dans le groupe Supports rigides, affiché « Supports rigides et objets ». Valeur du groupe conservée. | Oui : évite un nouveau groupe de matières et garde Métal, Bois, Céramique et Plastique sur la même carte. |
| D6 | Impression sur supports rigides : terme conservé tel quel (identifiant, slug, état), non relié par l’import, car il recoupe Impression UV et le groupe Supports rigides. | Le conserver en réserve ; le redéfinir ou le dépublier plus tard si Printcom le souhaite. |
| D7 | Catégories génériques : choix des variantes fiche par fiche par Printcom (section 6), sans variante déduite. | Oui. |
| D8 | Fixation (signalétique) : contrainte hors taxonomie (accessoire de pose) plutôt que finition. | Oui : ce n’est pas une opération sur le support et le terme pourrait laisser croire à une prestation de pose. |
| D9 | Points techniques à confirmer par Printcom : « PVC » = plaque de type PVC Forex ; « microperforé » = vinyle ; « mesh » = bâche ; groupe du support photoluminescent ; groupe de la protection antidérapante ; Film polypropylène distinct du Papier synthétique ; flexographie confirmée pour les étiquettes transparentes (seule l’option blanc reste à étudier). | Confirmation avant tout import. |
| D10 | Statut de la taxonomie : la taxonomie Partie III a été déclarée définitive le 19/12/2026. La validation de la V2 amenderait le §11 (taxonomies techniques) seulement. | Acter l’amendement dans le CDC lors de la mise en œuvre. |

## 10. Mise en œuvre après validation (non réalisée)

Chaque étape attend l’accord du propriétaire ; rien n’est fait à ce stade.

1. CDC : mise à jour de la Partie III §11 et de la Partie V.
2. Schéma : ajout de la valeur de groupe `faconnage` aux finitions (migration additive, sans perte de données). Libellés de groupe et de termes (D4, D5) : changement de texte sans changement de structure.
3. Données : création des nouveaux termes en brouillon et ajout des synonymes (migration de données idempotente) ; aucun terme actuel supprimé ni renommé dans son slug.
4. Relations : import des relations directes de la section 3, après les réponses de Printcom sur les génériques (section 6) et les points D9 ; fiches déjà renseignées laissées intactes.
5. Publication des termes par l’administrateur : un terme non publié n’apparaît pas dans la grille technique.

## 11. Corrections de la table du 23/12/2026

- « fourreaux » (finitions, Kakémonos et Banderoles) : finition des bâches, et non le produit Fourreaux.
- « transfert » (finitions) : marquage textile pour Casquettes et Polos ; film d’application pour Stickers vitrine.
- « couture » (finitions) : reliure pour Carnets, Agendas, Catalogues et Livres ; couture de la sangle pour Lanyards, sans relation.

## Annexe : effet par fiche

Relations directes que la V2 permettrait (avant publication des termes), mentions génériques à résoudre et contraintes retirées.

| Fiche | Supports et matières | Finitions | Technologies | À résoudre (génériques) | Qualificatifs retirés et hors taxonomie |
|---|---|---|---|---|---|
| Cartes de visite | Offset, Texturé | Gaufrage | Impression offset, Impression numérique | Papier couché, Pelliculage, dorure | — |
| Papier à en-tête | Offset | Coupe droite | Impression offset, Impression numérique | — | — |
| Enveloppes | Offset, Kraft | — | Impression offset, Impression numérique | — | Impression des zones accessibles |
| Chemises à rabats | Carton compact | Rainage | Impression offset, Impression numérique | découpe, pelliculage | — |
| Blocs-notes | Offset | Collage en tête, Coupe droite | Impression offset, Impression numérique | carton de fond | — |
| Carnets personnalisés | Offset | Couture, Spirale | Impression offset, Impression numérique | carton de couverture, dorure | — |
| Factures et bons | Offset, Papier autocopiant | Coupe droite, Numérotation, Assemblage | Impression offset, Impression numérique | — | — |
| Formulaires autocopiants | Papier autocopiant | Assemblage, Collage, Numérotation | Impression offset, Impression numérique | — | — |
| Calendriers | — | Spirale, Rainage | Impression offset, Impression numérique | Papier couché, carton | — |
| Agendas | Offset | Couture, Spirale | Impression offset, Impression numérique | carton, marquage couverture | — |
| Flyers | Offset | Coupe droite | Impression offset, Impression numérique | Papier couché, pelliculage | — |
| Dépliants | Offset | Rainage, Pliage | Impression offset, Impression numérique | Papier couché | — |
| Plaquettes commerciales | — | Pliage, Agrafage | Impression offset, Impression numérique | Papier couché, carton de couverture, pelliculage | — |
| Brochures | Offset | Agrafage, Dos carré collé | Impression offset, Impression numérique | Papier couché, pelliculage | — |
| Catalogues | Offset | Dos carré collé, Couture, Spirale | Impression offset, Impression numérique | Papier couché | — |
| Fiches produits | Offset | Coupe droite | Impression offset, Impression numérique | Papier couché, pelliculage | — |
| Prospectus | Offset | Coupe droite, Pliage | Impression offset, Impression numérique | Papier couché | — |
| Coupons | Offset | Perforation, Coupe droite, Numérotation | Impression offset, Impression numérique | couché | — |
| Cartes promotionnelles | — | Coins arrondis, Coupe droite | Impression offset, Impression numérique | Papier épais, carton, pelliculage | — |
| Mailings imprimés | Offset | Pliage, Coupe droite | Impression offset, Impression numérique | couché | — |
| Livres | Offset | Dos carré collé, Couture | Impression offset, Impression numérique | couché, carton | — |
| Magazines | Offset | Agrafage, Dos carré collé | Impression offset, Impression numérique | Papier couché | — |
| Rapports annuels | Offset | Dos carré collé, Agrafage | Impression offset, Impression numérique | Papier couché, pelliculage | — |
| Rapports institutionnels | Offset | Agrafage, Dos carré collé | Impression offset, Impression numérique | couché | — |
| Manuels | Offset | Spirale, Dos carré collé | Impression offset, Impression numérique | couché | — |
| Guides | Offset | Agrafage, Spirale, Pliage | Impression offset, Impression numérique | couché | — |
| Livrets | Offset | Agrafage, Pliage | Impression offset, Impression numérique | couché | — |
| Journaux | Papier journal, Offset | Pliage, Coupe droite | Impression offset, Impression numérique | — | — |
| Thèses et mémoires | Offset | Dos carré collé, Couverture rigide | Impression numérique, Impression offset | carton | — |
| Documents de formation | Offset | Spirale, Agrafage, Perforation | Impression numérique, Impression offset | carton | — |
| Boîtes pliantes | Carton compact, Microcannelure | Rainage, Collage | Impression offset, Impression numérique | Découpe | — |
| Étuis produits | Carton compact | Rainage, Collage | Impression offset, Impression numérique | Découpe | — |
| Boîtes alimentaires | — | Rainage, Collage | Impression offset, Flexographie | Carton adapté au contact alimentaire, Découpe | sous réserve documentaire, collage adapté |
| Boîtes cosmétiques | Carton compact | Gaufrage | Impression offset, Impression numérique | Dorure, pelliculage, découpe | — |
| Boîtes pharmaceutiques | Carton compact | Rainage | Impression offset, Impression numérique | Découpe | Carton compact à spécification validée, braille à étudier |
| Fourreaux | Carton compact | Rainage, Collage | Impression offset, Impression numérique | papier épais, découpe | — |
| Pochettes | — | Pliage, Collage | Impression offset, Flexographie, Impression numérique | Papier, carton léger, film selon usage, découpe | — |
| Sacs en papier | Kraft | Pliage, Collage, Assemblage | Impression offset, Flexographie | papier couché | — |
| Papier d’emballage | Kraft, Papier de soie | Coupe droite | Flexographie, Impression offset | — | impression motif |
| Packaging sur mesure | Carton compact, Carton ondulé | Rainage, Assemblage | Impression offset, Impression numérique, Flexographie | Découpe | calage selon étude |
| Étiquettes produits | Autocollant, Film polypropylène | — | Flexographie, Impression numérique | Découpe, vernis | — |
| Étiquettes alimentaires | Autocollant, Film polypropylène | — | Flexographie, Impression numérique | Découpe, protection de surface | film PP à spécification validée |
| Étiquettes cosmétiques | Film polypropylène, Autocollant | — | Flexographie, Impression numérique | Découpe, vernis, dorure | — |
| Étiquettes pharmaceutiques | Autocollant | — | Flexographie, Impression numérique | film à spécification validée, Découpe, protection de surface | — |
| Étiquettes en rouleau | Autocollant, Film polypropylène | Mi-chair | Flexographie, Impression numérique | — | rembobinage |
| Étiquettes en planche | Autocollant | Mi-chair | Impression numérique, Impression offset | film adhésif | — |
| Stickers personnalisés | Autocollant, Vinyle | Forme personnalisée, Mi-chair | Impression numérique, Sérigraphie | pelliculage | — |
| Stickers vitrine | Vinyle, Film transparent | Forme personnalisée, Découpe numérique | Impression numérique | — | transfert (finitions) |
| Étiquettes transparentes | Film transparent | — | Impression numérique, Flexographie | Découpe, vernis | flexographie avec blanc à étudier |
| Étiquettes de sécurité | Film destructible | Numérotation | Impression numérique, Flexographie | Découpe | film témoin à étudier |
| Présentoirs de comptoir | Carton compact, Microcannelure, PVC Forex | Rainage, Assemblage | Impression offset, Impression grand format | Découpe | — |
| Présentoirs de sol | Carton ondulé, PVC Forex, Bois | Assemblage | Impression grand format, Impression offset | Découpe | bois selon étude |
| Stop-rayons | PVC Forex, Plastique | Forme personnalisée | Impression numérique, Impression offset | Carton | fixation à étudier |
| Frontons | PVC Forex, Carton plume | Assemblage | Impression grand format | Carton, Découpe | — |
| Totems | PVC Forex, Dibond | Assemblage | Impression grand format, Impression UV | Carton, Découpe | — |
| Chevalets | PVC Forex, Métal | Pliage, Assemblage | Impression numérique, Impression offset | Carton, découpe | aluminium selon structure |
| Kakémonos | Textile, Bâche | Ourlets, Fourreaux | Impression grand format, Sublimation | film | — |
| Roll-ups | Film roll-up, Textile | Coupe droite, Assemblage | Impression grand format | — | textile adapté |
| Displays | PVC Forex, Plexiglas | Pliage, Assemblage | Impression numérique, Impression UV | Carton, Découpe | — |
| Habillage de linéaires | PVC Forex, Vinyle | Assemblage | Impression grand format | Carton, Découpe | — |
| Affiches | Papier affiche | Coupe droite | Impression grand format, Impression offset | papier couché, protection selon usage | — |
| Posters | Papier photo | Coupe droite | Impression grand format | papier couché, pelliculage | — |
| Bâches | Bâche | Ourlets, Œillets, Renforts | Impression grand format | — | — |
| Banderoles | Bâche, Textile | Ourlets, Œillets, Fourreaux | Impression grand format, Sublimation | — | — |
| Panneaux publicitaires | PVC Forex, Dibond, Akilux | Perçage | Impression UV, Impression grand format | Découpe, protection | — |
| Vinyles adhésifs | Vinyle | Découpe numérique | Impression grand format | Découpe, lamination | — |
| Habillage de vitrines | Vinyle, Film dépoli | — | Impression grand format | Découpe, lamination | — |
| Habillage mural | Film mural, Papier mural | — | Impression grand format | Découpe, protection | raccords |
| Habillage de véhicules | Vinyle | Découpe numérique | Impression grand format | Découpe, lamination | — |
| Impression événementielle | Textile, Bâche | Ourlets, Assemblage | Impression grand format, Impression offset | papier, panneaux rigides, Découpe | — |
| Enseignes | Dibond, Plexiglas, Métal | Assemblage, Découpe numérique | Impression UV | Découpe | — |
| Plaques professionnelles | Plexiglas, Dibond, Métal | Perçage | Gravure, Impression UV | Découpe | — |
| Signalétique intérieure | PVC Forex, Plexiglas, Dibond | Perçage | Impression UV, Impression grand format | Découpe | fixation |
| Signalétique extérieure | Dibond, Métal, PVC Forex | Perçage | Impression UV, Impression grand format | Découpe, protection | PVC adapté |
| Signalétique directionnelle | PVC Forex, Dibond, Plexiglas | Perçage | Impression UV, Impression grand format | Découpe | — |
| Signalétique de sécurité | PVC Forex, Métal, Support photoluminescent | — | Impression UV, Sérigraphie | Découpe | fixation |
| Panneaux de chantier | Akilux, Dibond, PVC Forex | Perçage | Impression UV, Impression grand format | Découpe | — |
| Marquage au sol | Film de sol | Protection antidérapante, Découpe numérique | Impression numérique | Découpe | adhésif industriel à étudier |
| Signalétique sur mesure | PVC Forex, Plexiglas, Métal, Dibond | Assemblage | Impression UV, Impression grand format, Gravure | Découpe | fixation |
| Coffrets cadeaux d’entreprise | — | Assemblage | Impression offset, Impression numérique | Carton, Découpe | calage, articles selon composition, marquage selon objet |
| Batteries externes personnalisées | Plastique, Métal | — | Tampographie, Impression UV | — | Boîtier plastique ou métal selon référence, gravure à étudier |
| Parapluies personnalisés | Textile, Métal | — | Sérigraphie, Transfert | — | structure métal ou fibre selon modèle |
| Lanyards et tours de cou | Textile | Assemblage | Sublimation, Sérigraphie | — | accessoires selon référence, Couture (finitions) |
| Clés USB personnalisées | Plastique, Métal, Bois | — | Tampographie, Gravure, Impression UV | — | bois selon modèle |
| Porte-clés personnalisés | Métal, Plastique, Textile | Assemblage | Gravure, Tampographie, Impression UV | — | textile selon modèle |
| Casquettes personnalisées | Textile | — | Broderie, Transfert, Sérigraphie | — | polyester selon modèle |
| Polos personnalisés | Textile | — | Broderie, Transfert, Sérigraphie | — | mélange selon modèle |
| T-shirts personnalisés | Textile | — | Sérigraphie, Transfert, Impression numérique | — | polyester selon modèle |
| Tote bags personnalisés | Textile, Toile | — | Sérigraphie, Transfert | — | polyester selon modèle |
| Gourdes et bouteilles personnalisées | Métal, Plastique | — | Gravure, Tampographie, Impression UV | — | plastique selon référence |
| Mugs personnalisés | Céramique, Métal | — | Sublimation, Tampographie | — | métal selon modèle |
| Stylos personnalisés | Plastique, Métal | — | Tampographie, Gravure, Impression UV | — | métal selon modèle |
