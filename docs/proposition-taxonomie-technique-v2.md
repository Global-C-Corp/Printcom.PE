# Taxonomie technique V2 : référentiel final avant migration et import

Document du 23/12/2026. Le propriétaire a validé la taxonomie technique V2 à 91 termes, avec des exigences complémentaires. Ce document présente le référentiel final qui en découle, à valider avant toute migration ou tout import.

Rien n’est modifié à ce stade : ni le CDC, ni le schéma, ni Payload, ni les données. Les contenus éditoriaux validés, l’architecture V5.1, le Shared Commercial Offer et les autres chantiers clôturés ne sont pas concernés.

Sources : taxonomie actuelle (CDC Partie III §11, lue en production le 23/12/2026, identique sur la preview), fichier validé « PRINTCOM-92-produits-contenu-SEO-VALIDE », première proposition V2 et table de correspondance du 23/12/2026, que ce document remplace.

## 1. Exigences du propriétaire et traitement

| Exigence | Traitement dans le référentiel final |
|---|---|
| Distinguer synonymes, variantes et catégories génériques, sans multiplier les entités Payload | 91 termes, aucun de plus. Synonyme : autre nom du même terme, servant à la recherche, jamais affiché. Variante : précision d’un terme, déclarée sur le terme et affichée seulement sur les fiches qui la citent. Générique : aucun stockage, remplacée par des termes fiche par fiche. Aucune nouvelle collection. |
| Enrichir le vocabulaire des contenus publics et de la grille Bento, variantes contextualisées par produit, selon les compatibilités validées | Chaque relation produit-terme peut porter les variantes et les conditions citées pour ce produit par le fichier validé. La grille les affiche, dans le HTML initial (section 3). |
| Ne jamais transformer une capacité conditionnelle en capacité confirmée | Les conditions du fichier (« selon modèle », « adapté »…) sont conservées et affichées à côté du terme. Les mentions « à étudier » ne sont pas importées. En cas de doute sur la portée d’une condition, elle s’applique à toute la liste concernée (section 8). |
| Libellés Aluminium composite, Polypropylène alvéolaire, PVC expansé et Transfert textile | Retenus. Les anciens libellés (Dibond, Akilux, PVC Forex) deviennent des synonymes de recherche ; identifiants et slugs inchangés. |
| Ne pas assimiler Impression UV à Impression sur supports rigides | Deux termes distincts, sans synonyme ni variante commune. Impression sur supports rigides est conservé tel quel ; le fichier validé ne le cite pour aucune fiche. |
| Préserver identifiants, slugs et relations existants | Les 58 termes gardent identifiant et slug. Aucune relation technique n’existe en production ; sur la preview, seules les deux fiches [DÉMO] en ont, et l’import ne touche pas une fiche déjà renseignée. |

## 2. Règles de classement

| Classe | Définition | Traitement |
|---|---|---|
| Terme existant | Même libellé qu’un terme du référentiel. | Relation vers le terme, avec ses conditions éventuelles. |
| Synonyme | Autre nom du même concept. | Relation vers le terme ; le nom est ajouté aux synonymes du terme (recherche seulement, jamais affiché). |
| Variante technique | Précision d’un terme : type de vinyle, fibre, métal… | Relation vers le terme parent ; la variante est déclarée sur le terme et rattachée à la fiche qui la cite. Jamais un terme ni un filtre. |
| Nouveau terme | Matière, finition ou procédé réel, nommé dans le fichier, sans équivalent. | Terme créé en brouillon. |
| Mention composée | Plusieurs matières dans une même mention. | Décomposée en termes, condition conservée sur chacun. |
| Catégorie générique | Mot qui désigne un groupe entier. | Aucun stockage. Printcom choisit les termes fiche par fiche ; les conditions de la mention les accompagnent. |
| Doublon déplacé | Concept noté dans la mauvaise taxonomie. | Rattaché à la seule taxonomie qui le porte. |
| À étudier | Capacité que le fichier déclare non confirmée. | Aucune relation avant validation commerciale. |
| Contrainte hors taxonomie | Composant, accessoire, conditionnement, étape de préparation ou de pose, procédé déjà porté ailleurs. | Aucune relation ; reste dans le texte de la fiche et dans l’étude du devis. |

**Conditions conservées.** Liste fermée, reprise mot pour mot du fichier : « selon modèle », « selon référence », « selon étude », « selon structure », « selon usage », « adapté », « adapté au contact alimentaire », « à spécification validée », « sous réserve documentaire », « impression des zones accessibles ». Une condition reste attachée au terme ou à la variante qu’elle qualifie et s’affiche avec lui. Elle n’est jamais retirée lors d’un import.

**Frontière entre les taxonomies.** Supports et matières : ce sur quoi on imprime ou ce qui compose l’article. Technologies : procédé qui imprime ou marque le visuel. Finitions : opération qui transforme, protège, relie ou assemble après impression. Un concept appartient à une seule taxonomie.

## 3. Modèle de données proposé

Aucune nouvelle collection ni nouveau type de terme. Deux nouveaux champs, additifs : `variants` sur les trois référentiels et `technicalDetails` sur les produits ; le champ `synonyms` existant est réutilisé.

| Où | Champ proposé | Contenu | Règle |
|---|---|---|---|
| Supports et matières, Finitions, Technologies | `synonyms` (existant) | Synonymes véritables et anciens libellés. | Recherche interne ; jamais affichés. |
| Supports et matières, Finitions, Technologies | `variants` (nouveau) | Vocabulaire des variantes du terme (section 6). | Liste validée ; une fiche ne peut citer qu’une variante déclarée sur le terme. |
| Produits | `technicalDetails` (nouveau) | Une ligne par terme ou variante qui demande une précision : terme, variante (facultative), conditions (liste fermée, facultatives). | Validation côté serveur : le terme doit faire partie des relations de la fiche, la variante doit être déclarée sur le terme, chaque condition doit appartenir à la liste fermée. |

Les relations actuelles des fiches (supports, finitions, technologies) restent la référence ; `technicalDetails` les précise sans les remplacer. Un terme sans précision s’affiche seul.

**Affichage proposé dans la grille Bento** (rendu serveur, présent dans le HTML initial ; composition visuelle définitive en phase UI/UX) : le terme, puis les variantes citées pour ce produit, puis les conditions entre parenthèses. Exemples tirés de l’annexe :

- Vinyles adhésifs : « Vinyle — monomère, polymère, coulé ».
- Casquettes personnalisées : « Textile — coton, polyester (selon modèle) ».
- Présentoirs de sol : « Bois (selon étude) ».
- Enveloppes : « Impression offset (impression des zones accessibles) » ; « Impression numérique (impression des zones accessibles) ».
- Gourdes et bouteilles personnalisées : « Métal — inox, aluminium (selon référence) » ; « Plastique (selon référence) ».

**Données structurées.** Proposition : la propriété `material` du JSON-LD Product reprend les seuls supports et matières confirmés sans condition. Les matières conditionnelles restent visibles dans la grille, avec leur condition, mais ne sont pas déclarées dans le JSON-LD, qui ne sait pas exprimer une condition.

## 4. Doctrine SEO appliquée

- **Taxonomie compacte** : 91 termes ; variantes, synonymes et conditions ne créent ni terme, ni filtre, ni page.
- **Sémantique riche** : chaque fiche affiche ses variantes et ses conditions propres, dans le vocabulaire du fichier validé. Les synonymes servent à la recherche interne et ne sont jamais affichés, pour éviter toute accumulation de mots-clés.
- **Relations précises** : une relation n’est créée que si le fichier la cite pour ce produit ; une condition n’est jamais retirée.
- **HTML initial** : la grille est rendue côté serveur, sans chargement différé de son contenu.
- **Aucune page taxonomique indexable** : les termes n’ont pas de page publique ni d’entrée dans le sitemap. Les pages du catalogue filtrées par support ou finition restent en `noindex, follow` (Phase 04). Les termes publiés apparaissent dans les filtres du catalogue, comme aujourd’hui. Recommandation : ne publier que les termes reliés à au moins une fiche publiée, pour garder des filtres courts.

## 5. Synthèse

Classement des 157 termes du fichier (termes distincts, puis mentions dans les fiches) :

| Classe | Supports et matières | Finitions | Technologies | Total |
|---|---|---|---|---|
| Terme existant | 22 (63) | 6 (24) | 3 (23) | 31 (110) |
| Synonyme | 8 (42) | 6 (31) | 4 (138) | 18 (211) |
| Variante technique | 19 (26) | 3 (3) | 1 (1) | 23 (30) |
| Nouveau terme | 17 (21) | 14 (63) | 4 (19) | 35 (103) |
| Mention composée | 2 (2) | 0 (0) | 0 (0) | 2 (2) |
| Catégorie générique | 14 (48) | 9 (66) | 0 (0) | 23 (114) |
| Doublon déplacé | 0 (0) | 6 (16) | 2 (5) | 8 (21) |
| À étudier | 2 (2) | 2 (2) | 2 (2) | 6 (6) |
| Contrainte hors taxonomie | 5 (5) | 5 (7) | 1 (1) | 11 (13) |
| **Total** | **89** (209) | **51** (212) | **17** (189) | **157** (610) |

| Référentiel | Termes actuels conservés | Nouveaux termes | Total V2 |
|---|---|---|---|
| Supports et matières | 26 | 15 | 41 |
| Finitions | 24 | 14 | 38 |
| Technologies | 8 | 4 | 12 |
| **Total** | **58** | **33** | **91** |

Effet sur les 92 fiches :

| Relations produit-terme | Nombre |
|---|---|
| Importables après validation de ce référentiel | 435, dont 19 avec variantes et 28 avec condition |
| En attente : équivalence à confirmer | 17 |
| En attente : mention générique à résoudre par Printcom | 114 mentions |
| En attente : mention « à étudier » | 6 mentions |
| Hors taxonomie (non importées) | 23 mentions |

## 6. Référentiel final : 91 termes

« Fiches » : fiches qui recevraient le terme à l’import, puis, entre parenthèses, fiches en attente d’une confirmation (section 8). L’état est celui de la production ; sur la preview, tous les termes sont en brouillon.

### Supports et matières

**Papier** (`papier`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Couché mat | 1 · `couche-mat` | brouillon | — | — | — | — |
| Couché brillant | 2 · `couche-brillant` | brouillon | — | — | — | — |
| Offset | 3 · `offset` | brouillon | — | papier offset, papier offset non couché | 25 | — |
| Bristol | 4 · `bristol` | publié | — | — | — | — |
| Kraft | 5 · `kraft` | brouillon | — | papier kraft | 3 | — |
| Recyclé | 6 · `recycle` | brouillon | — | — | — | — |
| Texturé | 7 · `texture` | brouillon | — | — | 1 | — |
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
| Carton compact | 10 · `carton-compact` | publié | — | — | 8 | — |
| Carton ondulé | 11 · `carton-ondule` | publié | — | — | 2 | — |
| Microcannelure | 12 · `microcannelure` | brouillon | — | — | 2 | — |
| Carton gris | 13 · `carton-gris` | publié | — | — | — | — |
| Carton kraft | 14 · `carton-kraft` | publié | — | — | — | — |

**Supports souples** (`supports_souples`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Vinyle | 15 · `vinyle` | brouillon | coulé, monomère, polymère, opaque, microperforé (à confirmer) | vinyle adhésif | 6 | — |
| Bâche | 16 · `bache` | publié | PVC, mesh (à confirmer) | — | 4 | — |
| Toile | 17 · `toile` | brouillon | — | — | 1 | — |
| Textile | 18 · `textile` | brouillon | coton, coton piqué, polyester, mélange | — | 11 | — |
| Film transparent | 19 · `film-transparent` | brouillon | adhésif | — | 2 | — |
| Film polypropylène | nouveau · `film-polypropylene` | à créer, brouillon | — | film pp | 4 | « Film PP » dans le fichier. Proche du Papier synthétique existant, sans être le même support : à confirmer par Printcom. |
| Film dépoli | nouveau · `film-depoli` | à créer, brouillon | — | — | 1 | — |
| Film de sol | nouveau · `film-de-sol` | à créer, brouillon | — | — | 1 | — |
| Film mural | nouveau · `film-mural` | à créer, brouillon | — | — | 1 | — |
| Film roll-up | nouveau · `film-roll-up` | à créer, brouillon | — | — | 1 | — |
| Film destructible | nouveau · `film-destructible` | à créer, brouillon | — | — | 1 | — |

**Supports rigides et objets** (`supports_rigides`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| PVC expansé | 20 · `pvc-forex` | brouillon | — | PVC Forex (ancien libellé), pvc | — (15) | — |
| Plexiglas | 21 · `plexiglas` | brouillon | — | — | 6 | — |
| Aluminium composite | 22 · `dibond` | brouillon | — | Dibond (ancien libellé) | 9 | — |
| Polypropylène alvéolaire | 23 · `akilux` | publié | — | Akilux (ancien libellé) | 2 | — |
| Carton plume | 24 · `carton-plume` | publié | — | — | 1 | — |
| Bois | 25 · `bois` | publié | — | — | 2 | — |
| Métal | 26 · `metal` | brouillon | aluminium, inox | — | 13 | — |
| Support photoluminescent | nouveau · `support-photoluminescent` | à créer, brouillon | — | — | 1 | Groupe à confirmer (panneau rigide ou film). |
| Céramique | nouveau · `ceramique` | à créer, brouillon | — | — | 1 | Matière d’objet. |
| Plastique | nouveau · `plastique` | à créer, brouillon | PET | — | 6 | Matière d’objet. |

### Finitions

**Pelliculage** (`pelliculage`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Pelliculage mat | 1 · `pelliculage-mat` | brouillon | — | — | — | — |
| Pelliculage brillant | 2 · `pelliculage-brillant` | brouillon | — | — | — | — |
| Pelliculage soft touch | 3 · `pelliculage-soft-touch` | brouillon | — | — | — | — |
| Pelliculage anti-rayures | 4 · `pelliculage-anti-rayures` | brouillon | — | — | — | — |
| Protection antidérapante | nouveau · `protection-antiderapante` | à créer, brouillon | — | — | 1 | Groupe à confirmer (pelliculage ou vernis). |

**Vernis** (`vernis`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Vernis machine | 5 · `vernis-machine` | brouillon | — | — | — | — |
| Vernis UV | 6 · `vernis-uv` | brouillon | — | — | — | — |
| Vernis sélectif | 7 · `vernis-selectif` | brouillon | — | — | — | — |
| Vernis sélectif 3D | 8 · `vernis-selectif-3d` | brouillon | — | — | — | — |

**Ennoblissement** (`ennoblissement`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Dorure à chaud | 9 · `dorure-a-chaud` | publié | — | — | — | — |
| Dorure argent | 10 · `dorure-argent` | publié | — | — | — | — |
| Gaufrage | 11 · `gaufrage` | brouillon | — | — | 2 | — |
| Débossage | 12 · `debossage` | publié | — | — | — | — |
| Marquage holographique | 13 · `marquage-holographique` | brouillon | — | — | — | — |

**Découpe** (`decoupe`)

| Terme | Identifiant · slug | État | Variantes | Synonymes (recherche) | Fiches | Remarque |
|---|---|---|---|---|---|---|
| Coupe droite | 14 · `coupe-droite` | publié | — | coupe | 14 | — |
| Coins arrondis | 15 · `coins-arrondis` | publié | — | — | 1 | — |
| Forme personnalisée | 16 · `forme-personnalisee` | brouillon | — | découpe contour | 3 | — |
| Découpe laser | 17 · `decoupe-laser` | publié | — | — | — | — |
| Mi-chair | 18 · `mi-chair` | brouillon | — | découpe mi-chair | 3 | — |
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
| Assemblage | nouveau · `assemblage` | à créer, brouillon | montage attache, montage cassette, montage poignées | montage | 18 | Réunit « assemblage » et « montage » : un seul concept. |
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

## 7. Doublons entre finitions et technologies

| Concept | Dans le fichier | Référentiel final |
|---|---|---|
| Broderie | Finitions (2 fiches) et Technologies (2) | Technologies seulement. |
| Transfert | Finitions (3 fiches) et Technologies (5) | Technologies seulement, terme Transfert textile. Pour Stickers vitrine, « transfert » désigne le film d’application : hors taxonomie. |
| Gravure | Finitions (1 fiche) et Technologies (6, plus 1 « à étudier ») | Technologies seulement. |
| Découpe numérique, découpe vinyle | Technologies (5 fiches) | Finitions, groupe Découpe, un seul terme : Découpe numérique. |
| Marquage, marquage de surface, marquage textile | Finitions (10 fiches) | Aucun terme : le procédé est porté par les technologies de chaque fiche. |
| Montage, assemblage | Finitions | Un seul terme, Assemblage ; les montages précis sont des variantes. |
| Impression UV et Impression sur supports rigides | Technologies | Deux termes distincts, jamais fusionnés. |

Restent distincts : Vernis UV (finition) et Impression UV (technologie) ; Découpe laser (finition) et Gravure (technologie) ; Gaufrage et Débossage (ennoblissement) et Gravure ; Collage (façonnage) et Collage en tête (reliure).

## 8. Compatibilités isolées : validation commerciale requise

Rien de cette section n’est importé avant la réponse de Printcom, sauf le point C, importé avec la lecture prudente.

**A. Mentions « à étudier »** : aucune relation.

| Fiche | Mention |
|---|---|
| Boîtes pharmaceutiques | Braille à étudier (finitions) |
| Étiquettes transparentes | Flexographie avec blanc à étudier (technologies) |
| Étiquettes de sécurité | Film témoin à étudier (supports et matières) |
| Stop-rayons | Fixation à étudier (finitions) |
| Marquage au sol | Adhésif industriel à étudier (supports et matières) |
| Batteries externes personnalisées | Gravure à étudier (technologies) |

**B. Mentions génériques** : Printcom choisit, pour chaque fiche, les termes qu’il propose réellement. Les conditions indiquées les accompagneront.

| Mention | Termes possibles | Fiches |
|---|---|---|
| carton (supports et matières) | Groupe Carton : Carton compact, Carton ondulé, Microcannelure, Carton gris ou Carton kraft. | 13 : Agendas, Calendriers, Cartes promotionnelles, Chevalets, Coffrets cadeaux d’entreprise, Displays, Documents de formation, Frontons, Habillage de linéaires, Livres, Stop-rayons, Thèses et mémoires, Totems |
| carton adapté au contact alimentaire (supports et matières) | Groupe Carton : Carton compact, Carton ondulé, Microcannelure, Carton gris ou Carton kraft. | 1 : Boîtes alimentaires (adapté au contact alimentaire, sous réserve documentaire) |
| carton de couverture (supports et matières) | Groupe Carton : Carton compact, Carton ondulé, Microcannelure, Carton gris ou Carton kraft. « De couverture » décrit le rôle du carton. | 2 : Carnets personnalisés, Plaquettes commerciales |
| carton de fond (supports et matières) | Groupe Carton : Carton compact, Carton ondulé, Microcannelure, Carton gris ou Carton kraft. « De fond » décrit le rôle du carton. | 1 : Blocs-notes |
| carton léger (supports et matières) | Groupe Carton ou Papier ; « léger » décrit un grammage. | 1 : Pochettes |
| couché (supports et matières) | Couché mat ou Couché brillant. | 7 : Coupons, Guides, Livres, Livrets, Mailings imprimés, Manuels, Rapports institutionnels |
| film (supports et matières) | Films du groupe Supports souples. | 1 : Kakémonos |
| film adhésif (supports et matières) | Films adhésifs (Film polypropylène, Film transparent, Vinyle…). | 1 : Étiquettes en planche |
| film selon usage (supports et matières) | Films du groupe Supports souples. | 1 : Pochettes (selon usage) |
| film à spécification validée (supports et matières) | Films du groupe Supports souples. | 1 : Étiquettes pharmaceutiques (à spécification validée) |
| panneaux rigides (supports et matières) | Groupe Supports rigides et objets. | 1 : Impression événementielle |
| papier (supports et matières) | Groupe Papier. | 2 : Impression événementielle, Pochettes |
| papier couché (supports et matières) | Couché mat ou Couché brillant. | 14 : Affiches, Brochures, Calendriers, Cartes de visite, Catalogues, Dépliants, Fiches produits, Flyers, Magazines, Plaquettes commerciales, Posters, Prospectus, Rapports annuels, Sacs en papier |
| papier épais (supports et matières) | Groupe Papier ; « épais » décrit un grammage. | 2 : Cartes promotionnelles, Fourreaux |
| dorure (finitions) | Dorure à chaud ou Dorure argent. | 4 : Boîtes cosmétiques, Carnets personnalisés, Cartes de visite, Étiquettes cosmétiques |
| découpe (finitions) | Groupe Découpe : Coupe droite, Forme personnalisée, Découpe laser, Découpe numérique… | 38 : Boîtes alimentaires, Boîtes cosmétiques, Boîtes pharmaceutiques, Boîtes pliantes, Chemises à rabats, Chevalets, Coffrets cadeaux d’entreprise, Displays, Enseignes, Fourreaux, Frontons, Habillage de linéaires, Habillage de vitrines, Habillage de véhicules, Habillage mural, Impression événementielle, Marquage au sol, Packaging sur mesure, Panneaux de chantier, Panneaux publicitaires, Plaques professionnelles, Pochettes, Présentoirs de comptoir, Présentoirs de sol, Signalétique de sécurité, Signalétique directionnelle, Signalétique extérieure, Signalétique intérieure, Signalétique sur mesure, Totems, Vinyles adhésifs, Étiquettes alimentaires, Étiquettes cosmétiques, Étiquettes de sécurité, Étiquettes pharmaceutiques, Étiquettes produits, Étiquettes transparentes, Étuis produits |
| lamination (finitions) | Groupe Pelliculage. | 3 : Habillage de vitrines, Habillage de véhicules, Vinyles adhésifs |
| marquage couverture (finitions) | Groupe Ennoblissement (dorure, débossage…). | 1 : Agendas |
| pelliculage (finitions) | Groupe Pelliculage : mat, brillant, soft touch ou anti-rayures. | 11 : Boîtes cosmétiques, Brochures, Cartes de visite, Cartes promotionnelles, Chemises à rabats, Fiches produits, Flyers, Plaquettes commerciales, Posters, Rapports annuels, Stickers personnalisés |
| protection (finitions) | Groupe Pelliculage ou Vernis. | 3 : Habillage mural, Panneaux publicitaires, Signalétique extérieure |
| protection de surface (finitions) | Groupe Pelliculage ou Vernis. | 2 : Étiquettes alimentaires, Étiquettes pharmaceutiques |
| protection selon usage (finitions) | Groupe Pelliculage ou Vernis. | 1 : Affiches (selon usage) |
| vernis (finitions) | Groupe Vernis : machine, UV, sélectif ou sélectif 3D. | 3 : Étiquettes cosmétiques, Étiquettes produits, Étiquettes transparentes |

**C. Portée d’une condition en fin de liste.** Dans ces listes, une condition finale (« selon modèle », « selon référence ») peut porter sur le dernier élément ou sur toute la liste. Lecture prudente retenue jusqu’à confirmation : la condition s’applique à toute la liste. Printcom peut ensuite indiquer les matières confirmées sans condition.

| Fiche | Mention du fichier | Affichage prudent |
|---|---|---|
| Clés USB personnalisées | Plastique, métal, bois selon modèle | Plastique (selon modèle) ; Métal (selon modèle) ; Bois (selon modèle) |
| Porte-clés personnalisés | Métal, plastique, textile selon modèle | Métal (selon modèle) ; Plastique (selon modèle) ; Textile (selon modèle) |
| Casquettes personnalisées | Coton, polyester selon modèle | Textile — coton, polyester (selon modèle) |
| Polos personnalisés | Coton piqué, polyester, mélange selon modèle | Textile — coton piqué, polyester, mélange (selon modèle) |
| T-shirts personnalisés | Coton, polyester selon modèle | Textile — coton, polyester (selon modèle) |
| Tote bags personnalisés | Coton, toile, polyester selon modèle | Textile — coton, polyester (selon modèle) ; Toile (selon modèle) |
| Gourdes et bouteilles personnalisées | Inox, aluminium, plastique selon référence | Métal — inox, aluminium (selon référence) ; Plastique (selon référence) |
| Mugs personnalisés | Céramique, métal selon modèle | Céramique (selon modèle) ; Métal (selon modèle) |
| Stylos personnalisés | Plastique, métal selon modèle | Plastique (selon modèle) ; Métal (selon modèle) |

**D. Équivalences à confirmer**

| Point | Fiches | En attendant |
|---|---|---|
| « PVC » du fichier = PVC expansé | 15 : Chevalets, Displays, Frontons, Habillage de linéaires, Panneaux de chantier, Panneaux publicitaires, Présentoirs de comptoir, Présentoirs de sol, Signalétique de sécurité, Signalétique directionnelle, Signalétique extérieure, Signalétique intérieure, Signalétique sur mesure, Stop-rayons, Totems | Relation non importée. |
| « microperforé » = variante du Vinyle | Habillage de vitrines | Variante non importée ; Vinyle importé avec la variante opaque. |
| « mesh » = variante de la Bâche | Bâches | Variante non importée ; Bâche importée avec la variante PVC. |
| « fibre » de la structure des parapluies | Parapluies personnalisés | Non retenu ; Métal importé « selon modèle ». |

Points de classement, sans effet sur les compatibilités : groupe du Support photoluminescent (proposé : Supports rigides et objets) ; groupe de la Protection antidérapante (proposé : Pelliculage) ; Film polypropylène distinct du Papier synthétique.

## 9. Contraintes hors taxonomie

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

## 10. Mapping des 157 termes du fichier

### Supports et matières

| Terme du fichier | Fiches | Classe | Terme final | Variante | Condition conservée | Import | Remarque |
|---|---|---|---|---|---|---|---|
| aluminium composite | 9 | Terme existant | Aluminium composite | — | — | importable | Libellé retenu par le propriétaire. |
| bois selon modèle | 1 (Clés USB personnalisées) | Terme existant | Bois | — | selon modèle | importable | — |
| bois selon étude | 1 (Présentoirs de sol) | Terme existant | Bois | — | selon étude | importable | — |
| bâche | 2 (Impression événementielle, Kakémonos) | Terme existant | Bâche | — | — | importable | — |
| carton compact | 7 | Terme existant | Carton compact | — | — | importable | — |
| carton compact à spécification validée | 1 (Boîtes pharmaceutiques) | Terme existant | Carton compact | — | à spécification validée | importable | — |
| carton ondulé | 2 (Packaging sur mesure, Présentoirs de sol) | Terme existant | Carton ondulé | — | — | importable | — |
| carton plume | 1 (Frontons) | Terme existant | Carton plume | — | — | importable | — |
| film transparent | 1 (Stickers vitrine) | Terme existant | Film transparent | — | — | importable | — |
| kraft | 1 (Enveloppes) | Terme existant | Kraft | — | — | importable | — |
| microcannelure | 2 (Boîtes pliantes, Présentoirs de comptoir) | Terme existant | Microcannelure | — | — | importable | — |
| métal | 6 | Terme existant | Métal | — | — | importable | — |
| métal selon modèle | 2 (Mugs personnalisés, Stylos personnalisés) | Terme existant | Métal | — | selon modèle | importable | — |
| offset | 10 | Terme existant | Offset | — | — | importable | Papier offset. |
| plexiglas | 6 | Terme existant | Plexiglas | — | — | importable | — |
| polypropylène alvéolaire | 2 (Panneaux de chantier, Panneaux publicitaires) | Terme existant | Polypropylène alvéolaire | — | — | importable | Libellé retenu par le propriétaire. |
| textile | 4 | Terme existant | Textile | — | — | importable | — |
| textile adapté | 1 (Roll-ups) | Terme existant | Textile | — | adapté | importable | — |
| textile selon modèle | 1 (Porte-clés personnalisés) | Terme existant | Textile | — | selon modèle | importable | — |
| texturé | 1 (Cartes de visite) | Terme existant | Texturé | — | — | importable | — |
| toile | 1 (Tote bags personnalisés) | Terme existant | Toile | — | — | importable | — |
| vinyle | 1 (Stickers personnalisés) | Terme existant | Vinyle | — | — | importable | — |
| autocopiant | 1 (Factures et bons) | Synonyme | Papier autocopiant | — | — | importable | — |
| papier adhésif | 7 | Synonyme | Autocollant | — | — | importable | — |
| papier kraft | 2 (Papier d’emballage, Sacs en papier) | Synonyme | Kraft | — | — | importable | — |
| papier offset | 14 | Synonyme | Offset | — | — | importable | — |
| papier offset non couché | 1 (Papier à en-tête) | Synonyme | Offset | — | — | importable | Le papier offset est par définition non couché. |
| pvc | 14 | Synonyme | PVC expansé | — | — | équivalence à confirmer | « PVC » du fichier lu comme PVC expansé : à confirmer pour chaque fiche. |
| pvc adapté | 1 (Signalétique extérieure) | Synonyme | PVC expansé | — | adapté | équivalence à confirmer | Idem. |
| vinyle adhésif | 2 (Habillage de linéaires, Stickers vitrine) | Synonyme | Vinyle | — | — | importable | — |
| aluminium | 2 (Gourdes et bouteilles personnalisées, Signalétique de sécurité) | Variante technique | Métal | aluminium | — | importable | — |
| aluminium selon structure | 1 (Chevalets) | Variante technique | Métal | aluminium | selon structure | importable | — |
| bâche pvc | 2 (Banderoles, Bâches) | Variante technique | Bâche | PVC | — | importable | — |
| coton | 3 (Casquettes personnalisées, T-shirts personnalisés, Tote bags personnalisés) | Variante technique | Textile | coton | — | importable | — |
| coton piqué | 1 (Polos personnalisés) | Variante technique | Textile | coton piqué | — | importable | — |
| coulé | 1 (Vinyles adhésifs) | Variante technique | Vinyle | coulé | — | importable | Liste « Vinyle monomère, polymère, coulé ». |
| film transparent adhésif | 1 (Étiquettes transparentes) | Variante technique | Film transparent | adhésif | — | importable | — |
| inox | 1 (Gourdes et bouteilles personnalisées) | Variante technique | Métal | inox | — | importable | — |
| mesh | 1 (Bâches) | Variante technique | Bâche | mesh | — | équivalence à confirmer | Lu comme bâche mesh : à confirmer. |
| microperforé | 1 (Habillage de vitrines) | Variante technique | Vinyle | microperforé | — | équivalence à confirmer | Lu comme vinyle microperforé : à confirmer. |
| mélange selon modèle | 1 (Polos personnalisés) | Variante technique | Textile | mélange | selon modèle | importable | — |
| pet | 1 (Stop-rayons) | Variante technique | Plastique | PET | — | importable | — |
| polyester | 2 (Lanyards et tours de cou, Polos personnalisés) | Variante technique | Textile | polyester | — | importable | — |
| polyester selon modèle | 3 (Casquettes personnalisées, T-shirts personnalisés, Tote bags personnalisés) | Variante technique | Textile | polyester | selon modèle | importable | — |
| polymère | 1 (Vinyles adhésifs) | Variante technique | Vinyle | polymère | — | importable | Liste « Vinyle monomère, polymère, coulé ». |
| vinyle coulé | 1 (Habillage de véhicules) | Variante technique | Vinyle | coulé | — | importable | — |
| vinyle monomère | 1 (Vinyles adhésifs) | Variante technique | Vinyle | monomère | — | importable | — |
| vinyle opaque | 1 (Habillage de vitrines) | Variante technique | Vinyle | opaque | — | importable | — |
| vinyle polymère | 1 (Habillage de véhicules) | Variante technique | Vinyle | polymère | — | importable | — |
| céramique | 1 (Mugs personnalisés) | Nouveau terme | Céramique | — | — | importable | — |
| film de sol | 1 (Marquage au sol) | Nouveau terme | Film de sol | — | — | importable | — |
| film destructible | 1 (Étiquettes de sécurité) | Nouveau terme | Film destructible | — | — | importable | — |
| film dépoli | 1 (Habillage de vitrines) | Nouveau terme | Film dépoli | — | — | importable | — |
| film mural | 1 (Habillage mural) | Nouveau terme | Film mural | — | — | importable | — |
| film pp | 3 (Étiquettes cosmétiques, Étiquettes en rouleau, Étiquettes produits) | Nouveau terme | Film polypropylène | — | — | importable | — |
| film pp à spécification validée | 1 (Étiquettes alimentaires) | Nouveau terme | Film polypropylène | — | à spécification validée | importable | — |
| film roll-up | 1 (Roll-ups) | Nouveau terme | Film roll-up | — | — | importable | — |
| papier affiche | 1 (Affiches) | Nouveau terme | Papier affiche | — | — | importable | — |
| papier autocopiant | 1 (Formulaires autocopiants) | Nouveau terme | Papier autocopiant | — | — | importable | — |
| papier de soie | 1 (Papier d’emballage) | Nouveau terme | Papier de soie | — | — | importable | — |
| papier journal | 1 (Journaux) | Nouveau terme | Papier journal | — | — | importable | — |
| papier mural | 1 (Habillage mural) | Nouveau terme | Papier mural | — | — | importable | — |
| papier photo | 1 (Posters) | Nouveau terme | Papier photo | — | — | importable | — |
| plastique | 3 (Clés USB personnalisées, Porte-clés personnalisés, Stylos personnalisés) | Nouveau terme | Plastique | — | — | importable | — |
| plastique selon référence | 1 (Gourdes et bouteilles personnalisées) | Nouveau terme | Plastique | — | selon référence | importable | — |
| support photoluminescent | 1 (Signalétique de sécurité) | Nouveau terme | Support photoluminescent | — | — | importable | — |
| boîtier plastique ou métal selon référence | 1 (Batteries externes personnalisées) | Mention composée | Plastique, Métal | — | selon référence | importable | Plastique et Métal, chacun « selon référence ». |
| structure métal ou fibre selon modèle | 1 (Parapluies personnalisés) | Mention composée | Métal | — | selon modèle | importable | Métal « selon modèle » ; « fibre » non retenu (à préciser, section 8). |
| carton | 13 | Catégorie générique | — | — | — | générique à résoudre | Groupe Carton : Carton compact, Carton ondulé, Microcannelure, Carton gris ou Carton kraft. |
| carton adapté au contact alimentaire | 1 (Boîtes alimentaires) | Catégorie générique | — | — | adapté au contact alimentaire | générique à résoudre | Groupe Carton : Carton compact, Carton ondulé, Microcannelure, Carton gris ou Carton kraft. |
| carton de couverture | 2 (Carnets personnalisés, Plaquettes commerciales) | Catégorie générique | — | — | — | générique à résoudre | Groupe Carton : Carton compact, Carton ondulé, Microcannelure, Carton gris ou Carton kraft. « De couverture » décrit le rôle du carton. |
| carton de fond | 1 (Blocs-notes) | Catégorie générique | — | — | — | générique à résoudre | Groupe Carton : Carton compact, Carton ondulé, Microcannelure, Carton gris ou Carton kraft. « De fond » décrit le rôle du carton. |
| carton léger | 1 (Pochettes) | Catégorie générique | — | — | — | générique à résoudre | Groupe Carton ou Papier ; « léger » décrit un grammage. |
| couché | 7 | Catégorie générique | — | — | — | générique à résoudre | Couché mat ou Couché brillant. |
| film | 1 (Kakémonos) | Catégorie générique | — | — | — | générique à résoudre | Films du groupe Supports souples. |
| film adhésif | 1 (Étiquettes en planche) | Catégorie générique | — | — | — | générique à résoudre | Films adhésifs (Film polypropylène, Film transparent, Vinyle…). |
| film selon usage | 1 (Pochettes) | Catégorie générique | — | — | selon usage | générique à résoudre | Films du groupe Supports souples. |
| film à spécification validée | 1 (Étiquettes pharmaceutiques) | Catégorie générique | — | — | à spécification validée | générique à résoudre | Films du groupe Supports souples. |
| panneaux rigides | 1 (Impression événementielle) | Catégorie générique | — | — | — | générique à résoudre | Groupe Supports rigides et objets. |
| papier | 2 (Impression événementielle, Pochettes) | Catégorie générique | — | — | — | générique à résoudre | Groupe Papier. |
| papier couché | 14 | Catégorie générique | — | — | — | générique à résoudre | Couché mat ou Couché brillant. |
| papier épais | 2 (Cartes promotionnelles, Fourreaux) | Catégorie générique | — | — | — | générique à résoudre | Groupe Papier ; « épais » décrit un grammage. |
| adhésif industriel à étudier | 1 (Marquage au sol) | À étudier | — | — | — | à étudier | — |
| film témoin à étudier | 1 (Étiquettes de sécurité) | À étudier | — | — | — | à étudier | — |
| accessoires selon référence | 1 (Lanyards et tours de cou) | Contrainte hors taxonomie | — | — | — | hors taxonomie | Accessoires de l’article. |
| articles selon composition | 1 (Coffrets cadeaux d’entreprise) | Contrainte hors taxonomie | — | — | — | hors taxonomie | Contenu du coffret. |
| calage | 1 (Coffrets cadeaux d’entreprise) | Contrainte hors taxonomie | — | — | — | hors taxonomie | Élément d’emballage. |
| calage selon étude | 1 (Packaging sur mesure) | Contrainte hors taxonomie | — | — | — | hors taxonomie | Élément d’emballage. |
| sous réserve documentaire | 1 (Boîtes alimentaires) | Contrainte hors taxonomie | — | — | sous réserve documentaire | condition rattachée | Condition du carton de la même fiche, conservée avec lui. |

### Finitions

| Terme du fichier | Fiches | Classe | Terme final | Variante | Condition conservée | Import | Remarque |
|---|---|---|---|---|---|---|---|
| agrafage | 8 | Terme existant | Agrafage | — | — | importable | — |
| coins arrondis | 1 (Cartes promotionnelles) | Terme existant | Coins arrondis | — | — | importable | — |
| couture | 5 | Terme existant | Couture | — | — | importable | Reliure cousue ; pour Lanyards, couture de la sangle : hors taxonomie. |
| gaufrage | 2 (Boîtes cosmétiques, Cartes de visite) | Terme existant | Gaufrage | — | — | importable | — |
| mi-chair | 1 (Stickers personnalisés) | Terme existant | Mi-chair | — | — | importable | — |
| spirale | 7 | Terme existant | Spirale | — | — | importable | — |
| coupe | 14 | Synonyme | Coupe droite | — | — | importable | — |
| dos collé | 8 | Synonyme | Dos carré collé | — | — | importable | — |
| découpe contour | 3 (Stickers personnalisés, Stickers vitrine, Stop-rayons) | Synonyme | Forme personnalisée | — | — | importable | — |
| découpe mi-chair | 2 (Étiquettes en planche, Étiquettes en rouleau) | Synonyme | Mi-chair | — | — | importable | — |
| montage | 3 (Frontons, Habillage de linéaires, Impression événementielle) | Synonyme | Assemblage | — | — | importable | — |
| reliure rigide | 1 (Thèses et mémoires) | Synonyme | Couverture rigide | — | — | importable | — |
| montage attache | 1 (Lanyards et tours de cou) | Variante technique | Assemblage | montage attache | — | importable | — |
| montage cassette | 1 (Roll-ups) | Variante technique | Assemblage | montage cassette | — | importable | — |
| montage poignées | 1 (Sacs en papier) | Variante technique | Assemblage | montage poignées | — | importable | — |
| assemblage | 12 | Nouveau terme | Assemblage | — | — | importable | — |
| collage | 6 | Nouveau terme | Collage | — | — | importable | — |
| collage adapté | 1 (Boîtes alimentaires) | Nouveau terme | Collage | — | adapté | importable | — |
| collage en tête | 1 (Blocs-notes) | Nouveau terme | Collage en tête | — | — | importable | — |
| fourreaux | 2 (Banderoles, Kakémonos) | Nouveau terme | Fourreaux | — | — | importable | Finition des bâches et kakémonos, pas le produit Fourreaux. |
| numérotation | 4 | Nouveau terme | Numérotation | — | — | importable | — |
| ourlets | 4 | Nouveau terme | Ourlets | — | — | importable | — |
| perforation | 2 (Coupons, Documents de formation) | Nouveau terme | Perforation | — | — | importable | — |
| perçage | 6 | Nouveau terme | Perçage | — | — | importable | — |
| pliage | 11 | Nouveau terme | Pliage | — | — | importable | — |
| protection antidérapante | 1 (Marquage au sol) | Nouveau terme | Protection antidérapante | — | — | importable | — |
| rainage | 10 | Nouveau terme | Rainage | — | — | importable | — |
| renforts | 1 (Bâches) | Nouveau terme | Renforts | — | — | importable | — |
| œillets | 2 (Banderoles, Bâches) | Nouveau terme | Œillets | — | — | importable | — |
| dorure | 4 | Catégorie générique | — | — | — | générique à résoudre | Dorure à chaud ou Dorure argent. |
| découpe | 38 | Catégorie générique | — | — | — | générique à résoudre | Groupe Découpe : Coupe droite, Forme personnalisée, Découpe laser, Découpe numérique… |
| lamination | 3 (Habillage de vitrines, Habillage de véhicules, Vinyles adhésifs) | Catégorie générique | — | — | — | générique à résoudre | Groupe Pelliculage. |
| marquage couverture | 1 (Agendas) | Catégorie générique | — | — | — | générique à résoudre | Groupe Ennoblissement (dorure, débossage…). |
| pelliculage | 11 | Catégorie générique | — | — | — | générique à résoudre | Groupe Pelliculage : mat, brillant, soft touch ou anti-rayures. |
| protection | 3 (Habillage mural, Panneaux publicitaires, Signalétique extérieure) | Catégorie générique | — | — | — | générique à résoudre | Groupe Pelliculage ou Vernis. |
| protection de surface | 2 (Étiquettes alimentaires, Étiquettes pharmaceutiques) | Catégorie générique | — | — | — | générique à résoudre | Groupe Pelliculage ou Vernis. |
| protection selon usage | 1 (Affiches) | Catégorie générique | — | — | selon usage | générique à résoudre | Groupe Pelliculage ou Vernis. |
| vernis | 3 (Étiquettes cosmétiques, Étiquettes produits, Étiquettes transparentes) | Catégorie générique | — | — | — | générique à résoudre | Groupe Vernis : machine, UV, sélectif ou sélectif 3D. |
| broderie | 2 (Casquettes personnalisées, Polos personnalisés) | Doublon déplacé | Technologies : Broderie | — | — | importable | Procédé de marquage : technologies. |
| gravure | 1 (Plaques professionnelles) | Doublon déplacé | Technologies : Gravure | — | — | importable | Procédé de marquage : technologies. |
| marquage | 2 (Coffrets cadeaux d’entreprise, Porte-clés personnalisés) | Doublon déplacé | — | — | — | hors taxonomie | Le procédé est porté par les technologies de la fiche. |
| marquage de surface | 5 | Doublon déplacé | — | — | — | hors taxonomie | Le procédé est porté par les technologies de la fiche. |
| marquage textile | 3 (Parapluies personnalisés, T-shirts personnalisés, Tote bags personnalisés) | Doublon déplacé | — | — | — | hors taxonomie | Le procédé est porté par les technologies de la fiche. |
| transfert | 3 (Casquettes personnalisées, Polos personnalisés, Stickers vitrine) | Doublon déplacé | Technologies : Transfert textile | — | — | importable | Marquage textile : technologies. Pour Stickers vitrine, film d’application : hors taxonomie. |
| braille à étudier | 1 (Boîtes pharmaceutiques) | À étudier | — | — | — | à étudier | — |
| fixation à étudier | 1 (Stop-rayons) | À étudier | — | — | — | à étudier | — |
| fixation | 3 (Signalétique de sécurité, Signalétique intérieure, Signalétique sur mesure) | Contrainte hors taxonomie | — | — | — | hors taxonomie | Accessoire de pose (décision actée avec la V2). |
| impression des zones accessibles | 1 (Enveloppes) | Contrainte hors taxonomie | — | — | impression des zones accessibles | condition rattachée | Condition des technologies de la même fiche, conservée avec elles. |
| impression motif | 1 (Papier d’emballage) | Contrainte hors taxonomie | — | — | — | hors taxonomie | Impression : relève des technologies. |
| raccords | 1 (Habillage mural) | Contrainte hors taxonomie | — | — | — | hors taxonomie | Préparation et pose en lés. |
| rembobinage | 1 (Étiquettes en rouleau) | Contrainte hors taxonomie | — | — | — | hors taxonomie | Conditionnement des rouleaux. |

### Technologies

| Terme du fichier | Fiches | Classe | Terme final | Variante | Condition conservée | Import | Remarque |
|---|---|---|---|---|---|---|---|
| flexographie | 11 | Terme existant | Flexographie | — | — | importable | — |
| sublimation | 4 | Terme existant | Sublimation | — | — | importable | — |
| sérigraphie | 8 | Terme existant | Sérigraphie | — | — | importable | — |
| numérique | 52 | Synonyme | Impression numérique | — | — | importable | — |
| numérique grand format | 22 | Synonyme | Impression grand format | — | — | importable | — |
| offset | 48 | Synonyme | Impression offset | — | — | importable | — |
| uv | 16 | Synonyme | Impression UV | — | — | importable | — |
| impression textile numérique | 1 (T-shirts personnalisés) | Variante technique | Impression numérique | textile | — | importable | — |
| broderie | 2 (Casquettes personnalisées, Polos personnalisés) | Nouveau terme | Broderie | — | — | importable | — |
| gravure | 6 | Nouveau terme | Gravure | — | — | importable | — |
| tampographie | 6 | Nouveau terme | Tampographie | — | — | importable | — |
| transfert | 5 | Nouveau terme | Transfert textile | — | — | importable | — |
| découpe numérique | 1 (Enseignes) | Doublon déplacé | Finitions : Découpe numérique | — | — | importable | Découpe : finitions. |
| découpe vinyle | 4 | Doublon déplacé | Finitions : Découpe numérique | — | — | importable | Découpe : finitions. |
| flexographie avec blanc à étudier | 1 (Étiquettes transparentes) | À étudier | — | — | — | à étudier | Flexographie et option blanc non confirmées pour cette fiche. |
| gravure à étudier | 1 (Batteries externes personnalisées) | À étudier | — | — | — | à étudier | — |
| marquage selon objet | 1 (Coffrets cadeaux d’entreprise) | Contrainte hors taxonomie | — | — | — | hors taxonomie | Procédé selon les articles du coffret. |

## 11. Décisions actées et points à valider

Actées par la validation de la V2 (23/12/2026) : règles de classement, 33 nouveaux termes, groupe Façonnage, groupe « Supports rigides et objets », génériques résolus fiche par fiche, fixation hors taxonomie, amendement du §11 de la Partie III à acter dans le CDC lors de la mise en œuvre. Amendées par les exigences du même jour : conditions conservées (et non plus retirées), libellés Aluminium composite, Polypropylène alvéolaire, PVC expansé et Transfert textile, Impression UV distincte d’Impression sur supports rigides.

À valider avant migration et import :

| N° | Point | Recommandation |
|---|---|---|
| R1 | Référentiel final de 91 termes (section 6), avec ses variantes et synonymes. | Valider. |
| R2 | Modèle de données : champs `variants` sur les trois référentiels et `technicalDetails` sur les produits, liste fermée des conditions (section 3). Migration additive, sans perte de données. | Valider. |
| R3 | Affichage des variantes et conditions dans la grille Bento ; `material` du JSON-LD limité aux matières confirmées sans condition. | Valider. |
| R4 | Import des 435 relations importables, conditions comprises, avec lecture prudente des listes du point C ; fiches déjà renseignées laissées intactes. | Valider ; les compatibilités des points A, B et D attendent Printcom. |
| R5 | Publication des seuls termes reliés à une fiche publiée. | Valider (action de l’administrateur). |

## 12. Mise en œuvre après validation (non réalisée)

1. CDC : Partie III §11 (référentiel, variantes, conditions) et Partie V.
2. Schéma : valeur de groupe `faconnage`, champs `variants` et `technicalDetails` (migration additive) ; libellés de groupe et de termes modifiés sans changement de structure.
3. Données : nouveaux termes en brouillon, libellés retenus, synonymes et variantes (migration de données idempotente) ; aucun identifiant, slug ou relation existant modifié.
4. Relations : import des relations importables, avec variantes et conditions ; points A, B et D après réponse de Printcom.
5. Affichage : variantes et conditions dans la grille Bento ; `material` dans le JSON-LD. Contrôles sur la preview (HTML initial, SEO, Core Web Vitals) avant toute fusion.
6. Publication des termes par l’administrateur.

## Annexe : effet par fiche

Affichage proposé dans la grille, une fois les termes publiés : relations importables (avec variantes et conditions), puis éléments en attente et hors taxonomie.

| Fiche | Supports et matières | Finitions | Technologies | En attente | Hors taxonomie |
|---|---|---|---|---|---|
| Cartes de visite | Offset ; Texturé | Gaufrage | Impression offset ; Impression numérique | Papier couché (générique), Pelliculage (générique), Dorure (générique) | — |
| Papier à en-tête | Offset | Coupe droite | Impression offset ; Impression numérique | — | — |
| Enveloppes | Offset ; Kraft | — | Impression offset (impression des zones accessibles) ; Impression numérique (impression des zones accessibles) | — | — |
| Chemises à rabats | Carton compact | Rainage | Impression offset ; Impression numérique | Découpe (générique), Pelliculage (générique) | — |
| Blocs-notes | Offset | Collage en tête ; Coupe droite | Impression offset ; Impression numérique | Carton de fond (générique) | — |
| Carnets personnalisés | Offset | Couture ; Spirale | Impression offset ; Impression numérique | Carton de couverture (générique), Dorure (générique) | — |
| Factures et bons | Offset ; Papier autocopiant | Coupe droite ; Numérotation ; Assemblage | Impression offset ; Impression numérique | — | — |
| Formulaires autocopiants | Papier autocopiant | Assemblage ; Collage ; Numérotation | Impression offset ; Impression numérique | — | — |
| Calendriers | — | Spirale ; Rainage | Impression offset ; Impression numérique | Papier couché (générique), Carton (générique) | — |
| Agendas | Offset | Couture ; Spirale | Impression offset ; Impression numérique | Carton (générique), Marquage couverture (générique) | — |
| Flyers | Offset | Coupe droite | Impression offset ; Impression numérique | Papier couché (générique), Pelliculage (générique) | — |
| Dépliants | Offset | Rainage ; Pliage | Impression offset ; Impression numérique | Papier couché (générique) | — |
| Plaquettes commerciales | — | Pliage ; Agrafage | Impression offset ; Impression numérique | Papier couché (générique), Carton de couverture (générique), Pelliculage (générique) | — |
| Brochures | Offset | Agrafage ; Dos carré collé | Impression offset ; Impression numérique | Papier couché (générique), Pelliculage (générique) | — |
| Catalogues | Offset | Dos carré collé ; Couture ; Spirale | Impression offset ; Impression numérique | Papier couché (générique) | — |
| Fiches produits | Offset | Coupe droite | Impression offset ; Impression numérique | Papier couché (générique), Pelliculage (générique) | — |
| Prospectus | Offset | Coupe droite ; Pliage | Impression offset ; Impression numérique | Papier couché (générique) | — |
| Coupons | Offset | Perforation ; Coupe droite ; Numérotation | Impression offset ; Impression numérique | Couché (générique) | — |
| Cartes promotionnelles | — | Coins arrondis ; Coupe droite | Impression offset ; Impression numérique | Papier épais (générique), Carton (générique), Pelliculage (générique) | — |
| Mailings imprimés | Offset | Pliage ; Coupe droite | Impression offset ; Impression numérique | Couché (générique) | — |
| Livres | Offset | Dos carré collé ; Couture | Impression offset ; Impression numérique | Couché (générique), Carton (générique) | — |
| Magazines | Offset | Agrafage ; Dos carré collé | Impression offset ; Impression numérique | Papier couché (générique) | — |
| Rapports annuels | Offset | Dos carré collé ; Agrafage | Impression offset ; Impression numérique | Papier couché (générique), Pelliculage (générique) | — |
| Rapports institutionnels | Offset | Agrafage ; Dos carré collé | Impression offset ; Impression numérique | Couché (générique) | — |
| Manuels | Offset | Spirale ; Dos carré collé | Impression offset ; Impression numérique | Couché (générique) | — |
| Guides | Offset | Agrafage ; Spirale ; Pliage | Impression offset ; Impression numérique | Couché (générique) | — |
| Livrets | Offset | Agrafage ; Pliage | Impression offset ; Impression numérique | Couché (générique) | — |
| Journaux | Papier journal ; Offset | Pliage ; Coupe droite | Impression offset ; Impression numérique | — | — |
| Thèses et mémoires | Offset | Dos carré collé ; Couverture rigide | Impression numérique ; Impression offset | Carton (générique) | — |
| Documents de formation | Offset | Spirale ; Agrafage ; Perforation | Impression numérique ; Impression offset | Carton (générique) | — |
| Boîtes pliantes | Carton compact ; Microcannelure | Rainage ; Collage | Impression offset ; Impression numérique | Découpe (générique) | — |
| Étuis produits | Carton compact | Rainage ; Collage | Impression offset ; Impression numérique | Découpe (générique) | — |
| Boîtes alimentaires | — | Rainage ; Collage (adapté) | Impression offset ; Flexographie | Carton — adapté au contact alimentaire, sous réserve documentaire (générique), Découpe (générique) | — |
| Boîtes cosmétiques | Carton compact | Gaufrage | Impression offset ; Impression numérique | Dorure (générique), Pelliculage (générique), Découpe (générique) | — |
| Boîtes pharmaceutiques | Carton compact (à spécification validée) | Rainage | Impression offset ; Impression numérique | Découpe (générique), Braille à étudier (à étudier) | — |
| Fourreaux | Carton compact | Rainage ; Collage | Impression offset ; Impression numérique | Papier épais (générique), Découpe (générique) | — |
| Pochettes | — | Pliage ; Collage | Impression offset ; Flexographie ; Impression numérique | Papier (générique), Carton léger (générique), Film — selon usage (générique), Découpe (générique) | — |
| Sacs en papier | Kraft | Pliage ; Collage ; Assemblage — montage poignées | Impression offset ; Flexographie | Papier couché (générique) | — |
| Papier d’emballage | Kraft ; Papier de soie | Coupe droite | Flexographie ; Impression offset | — | impression motif |
| Packaging sur mesure | Carton compact ; Carton ondulé | Rainage ; Assemblage | Impression offset ; Impression numérique ; Flexographie | Découpe (générique) | calage selon étude |
| Étiquettes produits | Autocollant ; Film polypropylène | — | Flexographie ; Impression numérique | Découpe (générique), Vernis (générique) | — |
| Étiquettes alimentaires | Autocollant ; Film polypropylène (à spécification validée) | — | Flexographie ; Impression numérique | Découpe (générique), Protection de surface (générique) | — |
| Étiquettes cosmétiques | Film polypropylène ; Autocollant | — | Flexographie ; Impression numérique | Découpe (générique), Vernis (générique), Dorure (générique) | — |
| Étiquettes pharmaceutiques | Autocollant | — | Flexographie ; Impression numérique | Film — à spécification validée (générique), Découpe (générique), Protection de surface (générique) | — |
| Étiquettes en rouleau | Autocollant ; Film polypropylène | Mi-chair | Flexographie ; Impression numérique | — | rembobinage |
| Étiquettes en planche | Autocollant | Mi-chair | Impression numérique ; Impression offset | Film adhésif (générique) | — |
| Stickers personnalisés | Autocollant ; Vinyle | Forme personnalisée ; Mi-chair | Impression numérique ; Sérigraphie | Pelliculage (générique) | — |
| Stickers vitrine | Vinyle ; Film transparent | Forme personnalisée ; Découpe numérique | Impression numérique | — | transfert (film d’application) |
| Étiquettes transparentes | Film transparent — adhésif | — | Impression numérique | Découpe (générique), Vernis (générique), Flexographie avec blanc à étudier (à étudier) | — |
| Étiquettes de sécurité | Film destructible | Numérotation | Impression numérique ; Flexographie | Film témoin à étudier (à étudier), Découpe (générique) | — |
| Présentoirs de comptoir | Carton compact ; Microcannelure | Rainage ; Assemblage | Impression offset ; Impression grand format | PVC expansé (à confirmer), Découpe (générique) | — |
| Présentoirs de sol | Carton ondulé ; Bois (selon étude) | Assemblage | Impression grand format ; Impression offset | PVC expansé (à confirmer), Découpe (générique) | — |
| Stop-rayons | Plastique — PET | Forme personnalisée | Impression numérique ; Impression offset | PVC expansé (à confirmer), Carton (générique), Fixation à étudier (à étudier) | — |
| Frontons | Carton plume | Assemblage | Impression grand format | PVC expansé (à confirmer), Carton (générique), Découpe (générique) | — |
| Totems | Aluminium composite | Assemblage | Impression grand format ; Impression UV | PVC expansé (à confirmer), Carton (générique), Découpe (générique) | — |
| Chevalets | Métal — aluminium (selon structure) | Pliage ; Assemblage | Impression numérique ; Impression offset | PVC expansé (à confirmer), Carton (générique), Découpe (générique) | — |
| Kakémonos | Textile ; Bâche | Ourlets ; Fourreaux | Impression grand format ; Sublimation | Film (générique) | — |
| Roll-ups | Film roll-up ; Textile (adapté) | Coupe droite ; Assemblage — montage cassette | Impression grand format | — | — |
| Displays | Plexiglas | Pliage ; Assemblage | Impression numérique ; Impression UV | PVC expansé (à confirmer), Carton (générique), Découpe (générique) | — |
| Habillage de linéaires | Vinyle | Assemblage | Impression grand format | PVC expansé (à confirmer), Carton (générique), Découpe (générique) | — |
| Affiches | Papier affiche | Coupe droite | Impression grand format ; Impression offset | Papier couché (générique), Protection — selon usage (générique) | — |
| Posters | Papier photo | Coupe droite | Impression grand format | Papier couché (générique), Pelliculage (générique) | — |
| Bâches | Bâche — PVC | Ourlets ; Œillets ; Renforts | Impression grand format | Bâche mesh (à confirmer) | — |
| Banderoles | Bâche — PVC ; Textile | Ourlets ; Œillets ; Fourreaux | Impression grand format ; Sublimation | — | — |
| Panneaux publicitaires | Aluminium composite ; Polypropylène alvéolaire | Perçage | Impression UV ; Impression grand format | PVC expansé (à confirmer), Découpe (générique), Protection (générique) | — |
| Vinyles adhésifs | Vinyle — monomère, polymère, coulé | Découpe numérique | Impression grand format | Découpe (générique), Lamination (générique) | — |
| Habillage de vitrines | Vinyle — opaque ; Film dépoli | — | Impression grand format | Vinyle microperforé (à confirmer), Découpe (générique), Lamination (générique) | — |
| Habillage mural | Film mural ; Papier mural | — | Impression grand format | Découpe (générique), Protection (générique) | raccords |
| Habillage de véhicules | Vinyle — polymère, coulé | Découpe numérique | Impression grand format | Découpe (générique), Lamination (générique) | — |
| Impression événementielle | Textile ; Bâche | Ourlets ; Assemblage | Impression grand format ; Impression offset | Papier (générique), Panneaux rigides (générique), Découpe (générique) | — |
| Enseignes | Aluminium composite ; Plexiglas ; Métal | Assemblage ; Découpe numérique | Impression UV | Découpe (générique) | — |
| Plaques professionnelles | Plexiglas ; Aluminium composite ; Métal | Perçage | Gravure ; Impression UV | Découpe (générique) | — |
| Signalétique intérieure | Plexiglas ; Aluminium composite | Perçage | Impression UV ; Impression grand format | PVC expansé (à confirmer), Découpe (générique) | fixation |
| Signalétique extérieure | Aluminium composite ; Métal | Perçage | Impression UV ; Impression grand format | PVC expansé (à confirmer), Découpe (générique), Protection (générique) | — |
| Signalétique directionnelle | Aluminium composite ; Plexiglas | Perçage | Impression UV ; Impression grand format | PVC expansé (à confirmer), Découpe (générique) | — |
| Signalétique de sécurité | Métal — aluminium ; Support photoluminescent | — | Impression UV ; Sérigraphie | PVC expansé (à confirmer), Découpe (générique) | fixation |
| Panneaux de chantier | Polypropylène alvéolaire ; Aluminium composite | Perçage | Impression UV ; Impression grand format | PVC expansé (à confirmer), Découpe (générique) | — |
| Marquage au sol | Film de sol | Protection antidérapante ; Découpe numérique | Impression numérique | Adhésif industriel à étudier (à étudier), Découpe (générique) | — |
| Signalétique sur mesure | Plexiglas ; Métal ; Aluminium composite | Assemblage | Impression UV ; Impression grand format ; Gravure | PVC expansé (à confirmer), Découpe (générique) | fixation |
| Coffrets cadeaux d’entreprise | — | Assemblage | Impression offset ; Impression numérique | Carton (générique), Découpe (générique) | calage, articles selon composition, marquage, marquage selon objet |
| Batteries externes personnalisées | Plastique (selon référence) ; Métal (selon référence) | — | Tampographie ; Impression UV | Gravure à étudier (à étudier) | Marquage de surface |
| Parapluies personnalisés | Textile ; Métal (selon modèle) | — | Sérigraphie ; Transfert textile | — | Marquage textile |
| Lanyards et tours de cou | Textile — polyester | Assemblage — montage attache | Sublimation ; Sérigraphie | — | accessoires selon référence, Couture (couture de la sangle) |
| Clés USB personnalisées | Plastique (selon modèle) ; Métal (selon modèle) ; Bois (selon modèle) | — | Tampographie ; Gravure ; Impression UV | — | Marquage de surface |
| Porte-clés personnalisés | Métal (selon modèle) ; Plastique (selon modèle) ; Textile (selon modèle) | Assemblage | Gravure ; Tampographie ; Impression UV | — | Marquage |
| Casquettes personnalisées | Textile — coton, polyester (selon modèle) | — | Broderie ; Transfert textile ; Sérigraphie | — | — |
| Polos personnalisés | Textile — coton piqué, polyester, mélange (selon modèle) | — | Broderie ; Transfert textile ; Sérigraphie | — | — |
| T-shirts personnalisés | Textile — coton, polyester (selon modèle) | — | Sérigraphie ; Transfert textile ; Impression numérique — textile | — | Marquage textile |
| Tote bags personnalisés | Textile — coton, polyester (selon modèle) ; Toile (selon modèle) | — | Sérigraphie ; Transfert textile | — | Marquage textile |
| Gourdes et bouteilles personnalisées | Métal — inox, aluminium (selon référence) ; Plastique (selon référence) | — | Gravure ; Tampographie ; Impression UV | — | Marquage de surface |
| Mugs personnalisés | Céramique (selon modèle) ; Métal (selon modèle) | — | Sublimation ; Tampographie | — | Marquage de surface |
| Stylos personnalisés | Plastique (selon modèle) ; Métal (selon modèle) | — | Tampographie ; Gravure ; Impression UV | — | Marquage de surface |
