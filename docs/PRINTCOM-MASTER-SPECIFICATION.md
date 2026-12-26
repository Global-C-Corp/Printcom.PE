# PRINTCOM — MASTER BUSINESS & PLATFORM SPECIFICATION

Version 1.3 — CDC maître consolidé — 20 décembre 2026 (arbitrages du propriétaire du 20/12/2026, Partie V)

**Statut :** référence normative de construction greenfield. Les décisions validées sont distinguées des propositions d'implémentation et des arbitrages humains différés. Ce document ne certifie aucun résultat de développement, de conformité ou de performance.

## Sommaire

- Partie I — Doctrine business, modèle économique et croissance
- Partie II — Architecture commerciale, Collections et gouvernance des décisions
- Partie III — Taxonomie produit exhaustive disponible et taxonomies techniques
- Partie IV — Spécification de construction : architecture, CMS, UX, SEO, sécurité, exploitation
- Partie V — Décisions humaines, critères de lancement et réserves

## Partie I — Doctrine business

### 1. Vision et mission

Printcom.ma est une entreprise B2B en ligne de communication physique de marque. Le site n'est ni un simple portfolio ni un laboratoire technique : il constitue un moteur d'acquisition et de ventes rentables. Deux univers commerciaux sous une marque et un domaine : Print (produits imprimés) et Expo (projets de stands). Collections est une couche commerciale transversale, non un troisième univers.

### 2. Doctrine normative

| Principe | Conséquence opérationnelle |
|---|---|
| Business First | Prioriser la contribution économique et la qualité des demandes plutôt que le volume de fonctionnalités. |
| SEO First | Acquisition organique comme moteur de croissance ; architecture indexable et contenu utile aux intentions réelles. |
| Sales First | Chaque page commerciale a une action pertinente et un chemin vers la demande de devis. |
| Lean Engineering | Une seule application, complexité justifiée par valeur, sécurité ou performance. |
| Performance & Security | Exigences non négociables dès la fondation. |
| No-Code Owner First | Administration autonome dans Payload ; évolution par agents IA et validation en preview. |
| Design Excellence | Clarté, confiance, qualité visuelle et conversion ; pas de décoration au détriment de l'usage. |

### 3. Modèle économique et transactionnel

Acquisition organique → entrée produit/catégorie/collection/Expo → découverte et qualification → demande de devis → traitement commercial → vente → production/livraison → réachat et expansion. Les revenus proviennent des produits, projets, bundles, ventes complémentaires et réachats. Aucun prix public au lancement. Aucun panier transactionnel, paiement en ligne ni moteur tarifaire. Une liste de demande de devis non transactionnelle est autorisée (T9). La vente se conclut hors du parcours web initial. La politique tarifaire, fiscalité, conditions de paiement et minimums restent des décisions humaines. Ne pas confondre demande, devis accepté, commande et chiffre d'affaires.

### 4. Pilotage de la performance (MOD-005.C, amendé le 20/12/2026)

Deux KPI prioritaires : trafic organique et leads. Ils sont suivis sur des données réelles, par périodes comparables, avec les outils en place : Google Search Console et GA4 pour le trafic organique ; demandes de devis enregistrées dans l'admin et événement `generate_lead` pour les leads. Aucun objectif chiffré n'est inventé. Consolidation manuelle mensuelle.

Hors périmètre (arbitrage du propriétaire, 20/12/2026) : taux de closing, chiffre d'affaires, marge contributive et tout indicateur dérivé des ventes ou des coûts (CPL, CAC, AOV, RPV, LTV, payback). Aucun système de suivi financier, rapprochement des ventes, calcul de rentabilité ni tableau de bord propriétaire.

### 5. Sales Funnel Engineering (MOD-005.B)

Acquisition organique → découverte et évaluation → expression du besoin → demande de devis unifiée → qualification humaine → devis → vente → réachat. Trois entrées : produit individuel, sélection multiproduit dans le catalogue interactif, demande générale sans sélection obligatoire. Le configurateur public est supprimé ; Printcom prend en charge la qualification technique. Réassurance uniquement vérifiée ; aucun faux avis, délai, capacité ou garantie. Les estimateurs et lead magnets complexes restent différés.

Qualification progressive : coordonnées utiles, entreprise, produit ou projet, quantité si connue, contexte, échéance souhaitée, état des fichiers. Ne pas demander des données sans usage. Pipeline métier proposé (manuel au départ) : nouveau → qualifié → devis envoyé → négociation → gagné/perdu ; différé, non qualifié ou annulé selon cas. Identifier les causes de perte et objections. Pas de CRM propriétaire ; Dolibarr dédié ultérieurement.

### 6. Growth & Retention (MOD-005.E)

Réduire les frictions de conversion : offre, titre, visuel, CTA, sélection, formulaire, preuve, FAQ. Mesurer les leads réellement enregistrés, pas uniquement les clics. Cycle manuel : observer → identifier une friction → prioriser impact/confiance/effort → modifier → mesurer sur période comparable → conserver ou annuler. Aucun moteur d'expérimentation propriétaire. Réachat : conserver les références commerciales nécessaires, proposer renouvellement et produits complémentaires selon besoin, respecter consentement et règles de conservation. Pas d'espace client ni programme de fidélité au lancement. Les campagnes saisonnières servent aussi à réactiver les clients lorsque cela est autorisé.

## Partie II — Architecture commerciale et décisions

### 7. Trois parcours commerciaux

Print = product-led : catalogue interactif, catégories, produits et devis unifié. Collections = campaign-led : vendre un résultat de campagne via bundles prédéfinis. Expo = project-led : landing commerciale et contact, contenu et navigation à définir en dernier. À propos de nous = Institutional Layer (MOD-002.B amendé le 20/12/2026) : page institutionnelle qui remplace la page Expertises ; structure éditoriale et contenus définis séparément. Les taxonomies techniques (supports, finitions, technologies) restent des données du catalogue et de qualification. Les ressources prépresse et opérations sont différées jusqu'à leur préparation éditoriale (MOD-012/013) et ne sont pas gérées dans Payload.

### 8. Collections (MOD-008 amendé)

Collection → Offre (besoin/segment) → Bundle prédéfini (composition) → références produits existants. Aucun produit dupliqué pour une campagne, aucun configurateur de campagne, aucune tarification dynamique. Collections initiales : Coupe du monde, Ramadan, Nouvel An amazigh, Brand Activation (prochainement). Territoires proposés : saisonnier, événementiel, besoins business, activation de marque future. Brand Activation ne devient pas un troisième univers. Les segments et compositions doivent être approuvés ; exemples non validés : fan zone café, retail, entreprise, hôtel, agence ; niveaux Essential/Business/Signature éventuels. Ne pas inventer de remise ou prix.

Landing : hero orienté résultat, opportunité, visuels contextuels, offres, composition, personnalisation sur étude, réassurance vérifiée, FAQ, CTA devis. Pas de grille catalogue comme structure principale. URL stable par campagne, actualisation des dates réelles, contenu hors saison utile, pas de duplication annuelle. Vérifier droits de marques et visuels. Calendrier indicatif proposé : J-120 préparation, J-90 publication, J-60 acquisition, J-30 conversion, après événement bilan. Adapter aux dates et capacités réelles ; aucune garantie de classement. Mesurer les leads par collection. Ces éléments sont une liste de référence, pas un ordre imposé : chaque collection a sa propre landing dédiée, codée dans Git, avec sa structure, sa direction artistique et sa stratégie commerciale (décision du 23/12/2026, T10 et Partie V).

### 9. Gouvernance

Les modifications validées les plus récentes prévalent. MOD-009 simplifie MOD-005 et MOD-008 : deux KPI, trafic organique et leads (arbitrage du 20/12/2026), bundles prédéfinis, un moteur de demande de devis unifié, pas de CRM propriétaire ni attribution complexe. MOD-010 fixe le socle technique. MOD-011 exclut les prix publics pour le moment. MOD-012/013 (ressources prépresse et opérations) sont différés jusqu'à leur préparation éditoriale, hors Payload. MOD-014 fixe français et MAD, conformité à valider. MOD-015 (WhatsApp) est différé intégralement et n'est pas un prérequis au lancement. Homepage et Expo sont traitées en dernier. Les agents IA n'arbitrent pas les décisions commerciales, légales ou éditoriales à la place du propriétaire.

## Partie III — Taxonomie complète disponible

### 10. Taxonomie produit — 9 familles, 92 produits détaillés

Sources : `PRINTCOM-MASTER-WEBSITE-CONTENT-FR (1).md`, section 8 (79 entrées historiques), et validation du propriétaire du 22/12/2026 (13 produits Goodies). Les 92 entrées constituent le référentiel cible, non une preuve de disponibilité commerciale. Aucune sous-catégorie supplémentaire.

#### Papeterie d’entreprise

| Produit | Route |
|---|---|
| Cartes de visite | `/produits/cartes-de-visite` |
| Papier à en-tête | `/produits/papier-a-en-tete` |
| Enveloppes | `/produits/enveloppes` |
| Chemises à rabats | `/produits/chemises-a-rabats` |
| Blocs-notes | `/produits/blocs-notes` |
| Carnets personnalisés | `/produits/carnets-personnalises` |
| Factures et bons | `/produits/factures-et-bons` |
| Formulaires autocopiants | `/produits/formulaires-autocopiants` |
| Calendriers | `/produits/calendriers` |
| Agendas | `/produits/agendas` |

#### Supports marketing

| Produit | Route |
|---|---|
| Flyers | `/produits/flyers` |
| Dépliants | `/produits/depliants` |
| Plaquettes commerciales | `/produits/plaquettes-commerciales` |
| Brochures | `/produits/brochures` |
| Catalogues | `/produits/catalogues` |
| Fiches produits | `/produits/fiches-produits` |
| Prospectus | `/produits/prospectus` |
| Coupons | `/produits/coupons` |
| Cartes promotionnelles | `/produits/cartes-promotionnelles` |
| Mailings imprimés | `/produits/mailings-imprimes` |

#### Édition et documents

| Produit | Route |
|---|---|
| Livres | `/produits/livres` |
| Magazines | `/produits/magazines` |
| Rapports annuels | `/produits/rapports-annuels` |
| Rapports institutionnels | `/produits/rapports-institutionnels` |
| Manuels | `/produits/manuels` |
| Guides | `/produits/guides` |
| Livrets | `/produits/livrets` |
| Journaux | `/produits/journaux` |
| Thèses et mémoires | `/produits/theses-et-memoires` |
| Documents de formation | `/produits/documents-de-formation` |

#### Packaging

| Produit | Route |
|---|---|
| Boîtes pliantes | `/produits/boites-pliantes` |
| Étuis produits | `/produits/etuis-produits` |
| Boîtes alimentaires | `/produits/boites-alimentaires` |
| Boîtes cosmétiques | `/produits/boites-cosmetiques` |
| Boîtes pharmaceutiques | `/produits/boites-pharmaceutiques` |
| Fourreaux | `/produits/fourreaux` |
| Pochettes | `/produits/pochettes` |
| Sacs en papier | `/produits/sacs-en-papier` |
| Papier d’emballage | `/produits/papier-d-emballage` |
| Packaging sur mesure | `/produits/packaging-sur-mesure` |

#### Étiquettes et stickers

| Produit | Route |
|---|---|
| Étiquettes produits | `/produits/etiquettes-produits` |
| Étiquettes alimentaires | `/produits/etiquettes-alimentaires` |
| Étiquettes cosmétiques | `/produits/etiquettes-cosmetiques` |
| Étiquettes pharmaceutiques | `/produits/etiquettes-pharmaceutiques` |
| Étiquettes en rouleau | `/produits/etiquettes-en-rouleau` |
| Étiquettes en planche | `/produits/etiquettes-en-planche` |
| Stickers personnalisés | `/produits/stickers-personnalises` |
| Stickers vitrine | `/produits/stickers-vitrine` |
| Étiquettes transparentes | `/produits/etiquettes-transparentes` |
| Étiquettes de sécurité | `/produits/etiquettes-de-securite` |

#### PLV et supports de vente

| Produit | Route |
|---|---|
| Présentoirs de comptoir | `/produits/presentoirs-de-comptoir` |
| Présentoirs de sol | `/produits/presentoirs-de-sol` |
| Stop-rayons | `/produits/stop-rayons` |
| Frontons | `/produits/frontons` |
| Totems | `/produits/totems` |
| Chevalets | `/produits/chevalets` |
| Kakémonos | `/produits/kakemonos` |
| Roll-ups | `/produits/roll-ups` |
| Displays | `/produits/displays` |
| Habillage de linéaires | `/produits/habillage-de-lineaires` |

#### Affichage et grand format

| Produit | Route |
|---|---|
| Affiches | `/produits/affiches` |
| Posters | `/produits/posters` |
| Bâches | `/produits/baches` |
| Banderoles | `/produits/banderoles` |
| Panneaux publicitaires | `/produits/panneaux-publicitaires` |
| Vinyles adhésifs | `/produits/vinyles-adhesifs` |
| Habillage de vitrines | `/produits/habillage-de-vitrines` |
| Habillage mural | `/produits/habillage-mural` |
| Habillage de véhicules | `/produits/habillage-de-vehicules` |
| Impression événementielle | `/produits/impression-evenementielle` |

#### Signalétique

| Produit | Route |
|---|---|
| Enseignes | `/produits/enseignes` |
| Plaques professionnelles | `/produits/plaques-professionnelles` |
| Signalétique intérieure | `/produits/signaletique-interieure` |
| Signalétique extérieure | `/produits/signaletique-exterieure` |
| Signalétique directionnelle | `/produits/signaletique-directionnelle` |
| Signalétique de sécurité | `/produits/signaletique-de-securite` |
| Panneaux de chantier | `/produits/panneaux-de-chantier` |
| Marquage au sol | `/produits/marquage-au-sol` |
| Signalétique sur mesure | `/produits/signaletique-sur-mesure` |

#### Goodies et objets publicitaires

Famille standard : `/catalogue/goodies`. Les treize produits ci-dessous sont validés le 22/12/2026 et suivent le modèle Products existant, sans sous-catégorie. `/produits/goodies` redirige vers la catégorie.

| Produit | Route |
|---|---|
| Coffrets cadeaux d’entreprise | `/produits/coffrets-cadeaux-d-entreprise` |
| Batteries externes personnalisées | `/produits/batteries-externes-personnalisees` |
| Parapluies personnalisés | `/produits/parapluies-personnalises` |
| Lanyards et tours de cou | `/produits/lanyards-et-tours-de-cou` |
| Clés USB personnalisées | `/produits/cles-usb-personnalisees` |
| Porte-clés personnalisés | `/produits/porte-cles-personnalises` |
| Casquettes personnalisées | `/produits/casquettes-personnalisees` |
| Polos personnalisés | `/produits/polos-personnalises` |
| T-shirts personnalisés | `/produits/t-shirts-personnalises` |
| Tote bags personnalisés | `/produits/tote-bags-personnalises` |
| Gourdes et bouteilles personnalisées | `/produits/gourdes-et-bouteilles-personnalisees` |
| Mugs personnalisés | `/produits/mugs-personnalises` |
| Stylos personnalisés | `/produits/stylos-personnalises` |

### 11. Taxonomies techniques

Source : même document, sections 12 à 15, complété par le référentiel technique V2 (`docs/proposition-taxonomie-technique-v2.md`), **référentiel canonique** validé par le propriétaire le 23/12/2026 (décisions T1, T2, R1 à R5, Partie V) : il prévaut sur la table de correspondance `docs/correspondance-termes-techniques.md` et sur toute proposition antérieure. Conserver comme données CMS, pas comme pages publiques autonomes. Compatibilités et valeurs techniques validées par produit, jamais déduites.

Référentiel compact de 91 termes (58 d'origine, 33 ajoutés le 23/12/2026 depuis le fichier validé des 92 produits) ; identifiants et slugs d'origine inchangés. Libellés retenus le 23/12/2026 : Papier offset (ex-Offset), Papier recyclé (ex-Recyclé), Papier texturé (ex-Texturé), PVC expansé (ex-PVC Forex), Aluminium composite (ex-Dibond), Polypropylène alvéolaire (ex-Akilux), Transfert textile ; anciens libellés conservés comme synonymes de recherche. Impression UV et Impression sur supports rigides restent deux termes distincts.

#### Technologies

Impression offset, Impression numérique, Impression grand format, Impression sur supports rigides, Sérigraphie, Flexographie, Impression UV, Sublimation, Tampographie, Gravure, Transfert textile, Broderie.

#### Supports et matériaux

- **Papier** (15) : Couché mat, Couché brillant, Papier offset, Bristol, Kraft, Papier recyclé, Papier texturé, Autocollant, Papier synthétique, Papier autocopiant, Papier journal, Papier affiche, Papier photo, Papier de soie, Papier mural.
- **Carton** (5) : Carton compact, Carton ondulé, Microcannelure, Carton gris, Carton kraft.
- **Supports souples** (11) : Vinyle, Bâche, Toile, Textile, Film transparent, Film polypropylène, Film dépoli, Film de sol, Film mural, Film roll-up, Film destructible.
- **Supports rigides et objets** (10) : PVC expansé, Plexiglas, Aluminium composite, Polypropylène alvéolaire, Carton plume, Bois, Métal, Support photoluminescent, Céramique, Plastique.

#### Finitions

- **Pelliculage** (5) : Pelliculage mat, Pelliculage brillant, Pelliculage soft touch, Pelliculage anti-rayures, Protection antidérapante.
- **Vernis** (4) : Vernis machine, Vernis UV, Vernis sélectif, Vernis sélectif 3D.
- **Ennoblissement** (5) : Dorure à chaud, Dorure argent, Gaufrage, Débossage, Marquage holographique.
- **Découpe** (6) : Coupe droite, Coins arrondis, Forme personnalisée, Découpe laser, Mi-chair, Découpe numérique.
- **Reliure** (7) : Agrafage, Dos carré collé, Spirale, Couture, Wire-O, Couverture rigide, Collage en tête.
- **Façonnage** (11) : Pliage, Rainage, Perforation, Perçage, Numérotation, Collage, Assemblage, Ourlets, Œillets, Fourreaux, Renforts.

#### Synonymes, variantes, conditions et registre (référentiel V2)

- **Synonyme** : autre nom du même terme (dont les anciens libellés) ; recherche interne seulement, jamais affiché. Un titre ou un synonyme ne désigne qu'un terme par référentiel.
- **Variante** : précision d'un terme (types de vinyle, fibres textiles, montages, « lamination »…), déclarée sur le terme (champ `variants`) et affichée seulement sur les fiches qui la citent ; jamais un terme, un filtre ni une page. 22 variantes sur 11 termes.
- **Catégorie générique** (« papier », « carton », « découpe »…) : jamais stockée ; remplacée fiche par fiche par des termes précis selon les décisions du propriétaire, ou conservée au registre.
- **Précisions d'une fiche** (champ `technicalDetails` des produits) : terme, variante facultative, conditions. Contrôle serveur : le terme fait partie des relations validées de la fiche, la variante est déclarée sur le terme, les conditions appartiennent à la liste fermée. Une précision qualifie une relation sans en créer.
- **Liste fermée des conditions**, reprises mot pour mot du fichier validé et jamais retirées : selon modèle, selon référence, selon étude, selon structure, selon usage, adapté, adapté au contact alimentaire, à spécification validée, sous réserve documentaire, impression des zones accessibles. Une capacité conditionnelle n'est jamais présentée comme confirmée.
- **Registre** (sections 3.3 et 3.4 du référentiel) : 40 mentions non résolues et 6 capacités à étudier, sans relation ni affichage, à enrichir par décision du propriétaire ; aucune compatibilité déduite par analogie entre produits. 23 contraintes hors taxonomie, sans terme.
- **Relations validées** : 558 relations produit-terme (201 supports et matières, 176 finitions, 181 technologies), dont 29 conditionnelles et 26 avec variantes ; détail par fiche en annexe du référentiel.
- **Aucune certification, classe de résistance, conformité réglementaire ou aptitude au contact alimentaire** n'est déclarée sans justificatif fourni par Printcom (décisions E18, E19 et T2).
- **Publication** des termes : par l'administrateur, seulement pour les termes reliés à une fiche publiée (R5). Les cinq termes publiés sans fiche (Carton kraft, Dorure argent, Débossage, Découpe laser, Impression sur supports rigides) restent publiés (décision du propriétaire du 23/12/2026, après vérification de leurs dépendances : aucune) ; ils n'apparaissent pas dans les filtres du catalogue tant qu'aucune fiche publiée ne les utilise (T7). Aucun terme n'est supprimé ; toute dépublication ou suppression ultérieure exige un accord administratif.
- **Descriptions des termes** : neutres, rédigées et validées par Printcom, jamais générées.

#### Tags contrôlés

##### Principe

Les tags ne remplacent pas les catégories, supports ou finitions. Ils servent uniquement à relier les contenus selon une intention transversale.

Ne pas permettre la création libre de tags depuis les fiches produits.

##### Tags d’objectif

| Label | Slug | Description |
|---|---|---|
| Présenter | `presenter` | Expliquer une entreprise, une offre, un produit ou un contenu. |
| Promouvoir | `promouvoir` | Attirer l’attention sur une offre, une opération ou un événement. |
| Informer | `informer` | Transmettre des données, consignes ou éléments de référence. |
| Identifier | `identifier` | Nommer une marque, un produit, un lieu ou un équipement. |
| Orienter | `orienter` | Aider une personne à se déplacer ou prendre une décision. |
| Protéger | `proteger` | Préserver un produit ou un document pendant son usage ou son transport. |
| Emballer | `emballer` | Contenir, présenter ou remettre un produit. |
| Organiser | `organiser` | Regrouper des documents, pages, produits ou informations. |
| Déployer | `deployer` | Distribuer plusieurs supports, versions ou kits sur différents sites. |

##### Tags de contexte

| Label | Slug | Description |
|---|---|---|
| Usage intérieur | `usage-interieur` | Support destiné principalement à un environnement intérieur. |
| Usage extérieur | `usage-exterieur` | Support exposé à des conditions extérieures à préciser. |
| Usage temporaire | `usage-temporaire` | Installation ou campagne de courte durée. |
| Usage durable | `usage-durable` | Support destiné à une utilisation prolongée, selon matière confirmée. |
| Manipulation fréquente | `manipulation-frequente` | Produit souvent touché, ouvert, transporté ou consulté. |
| Lecture à distance | `lecture-distance` | Message vu à plusieurs mètres. |
| Lecture rapprochée | `lecture-rapprochee` | Contenu lu en main ou à courte distance. |
| Multi-sites | `multi-sites` | Projet réparti sur plusieurs destinations. |
| Personnalisation variable | `personnalisation-variable` | Contenu qui change selon le destinataire, le site ou la version. |

##### Tags de statut fichier

| Label | Slug | Description |
|---|---|---|
| Fichier prêt | `fichier-pret` | Fichier annoncé comme final par le demandeur, sous réserve de contrôle. |
| Fichier à contrôler | `fichier-a-controler` | Fichier existant nécessitant une vérification. |
| Adaptation nécessaire | `adaptation-necessaire` | Fichier à redimensionner ou décliner. |
| Création nécessaire | `creation-necessaire` | Aucun fichier final n’est disponible. |
| Gabarit requis | `gabarit-requis` | Le produit nécessite un gabarit validé avant exécution. |
| BAT requis | `bat-requis` | Une validation formelle doit précéder la production. |

##### Tags de quantité

Ne pas encoder des quantités arbitraires en tags. Utiliser des plages configurables :

- petite série ;
- série intermédiaire ;
- volume important.

Les seuils numériques restent `[À CONFIRMER]`.

##### Tags de délai

- standard ;
- prioritaire ;
- urgent ;
- date impérative.

Ces tags décrivent la demande. Ils ne constituent pas une promesse de délai. Depuis le 25/12/2026 (RFQ recentré, Partie V), ils ne sont plus proposés au visiteur : le formulaire public pose ses propres questions facultatives (T9). Les tags choisis auparavant restent visibles en lecture seule dans les demandes concernées (contexte historique) ; aucun tag n'est supprimé.


## Partie IV — Spécification de construction

### T1. Mission et règles de décision

Construire une plateforme B2B française, sur printcom.ma, qui transforme l'acquisition organique en demandes commerciales rentables. Print vend des produits imprimés, Collections vend des campagnes par bundles prédéfinis, Expo vend des projets. Le propriétaire est no-codeur : administration quotidienne dans Payload, changements techniques par agent IA et validation visuelle en preview.

MUST : performance, sécurité, rate limiting distribué, SEO technique, accessibilité, simplicité. SHOULD : solutions natives et managées. AVOID : abstractions anticipées, microservices, dépendances non nécessaires, CRM propriétaire, automatisation sans valeur démontrée. Une décision non validée ne doit pas devenir une promesse publique. Les exigences les plus récentes prévalent.

### T2. Registre normatif

| Modification | Application |
|---|---|
| MOD-001.R1 | Domaine unique, Print et Expo, navigation globale et contextuelle |
| MOD-002.A | Catalogue interactif B2B, filtres, sélection et liste RFQ (T7) |
| MOD-002.A.R1 (R3, 22/12/2026) | Neuf landing pages catégories V5 hard-coded Next.js, produits dynamiques Payload ; aucune exception Goodies (T7) |
| MOD-002.A.R2 (23/12/2026) | Fiches produits V5.1 : gabarit unique des 92 produits, grille Bento technique, offre partagée, carrousels associés et collections, FAQ produit (T7) ; architecture hybride : textes éditoriaux dans Git, données dans Payload |
| MOD-002.B | Amendé le 20/12/2026 : page « À propos de nous » (Institutional Layer) à la place de la page Expertises ; structure et contenus définis séparément ; Locked Baseline V5 du 24/12/2026 (Architecture V5, Editorial V3, Technical SEO V1, `docs/a-propos/`), baseline définitive, chantier clôturé le 24/12/2026 |
| MOD-002.C | Amendé : ressources prépresse et opérations différées (voir MOD-012/013) |
| MOD-002.D | Homepage suspendue jusqu'à la fin |
| MOD-003 | Navigation produits Streamline, mega menu |
| MOD-004 | Expo landing suspendue jusqu'à la fin, levée le 24/12/2026 par l'ouverture du chantier (landing Expo, `docs/expo/`) ; aucun configurateur Expo ; landing en preview seulement, 404 en production avant autorisation d'ouverture |
| MOD-005 | SEO, funnel, suivi commercial simple, rétention ; pilotage réduit à deux KPI, trafic organique et leads (20/12/2026) |
| MOD-007 | SEO engineering et contrôles de lancement |
| MOD-008 | Collections commerciales, bundles prédéfinis, aucun configurateur de campagne |
| MOD-009 | Simplification ; un moteur de demande de devis unifié ; CRM différé |
| MOD-010 | Architecture, sécurité, performance, QA minimale, gestion no-code |
| MOD-011 | Aucun prix affiché actuellement ; devis comme parcours initial |
| MOD-012/013 | Différé le 20/12/2026 : ressources Artwork & Prepress et Commercial Operations reportées jusqu'à leur préparation éditoriale ; hors Payload ; aucun modèle CMS, page publique, navigation, template ni migration ; contenus fournis et intégrés plus tard |
| MOD-014 | Français, MAD, fiscalité et conformité marocaine ; textes et obligations à valider |
| MOD-015 | Différé intégralement le 20/12/2026 (bouton, WhatsApp Business, webhooks, tracking) ; lancement sans WhatsApp ; plus un prérequis au lancement |
| MOD-016 | Headless Content Architecture, Taxonomy & Metadata, Semantic Content Knowledge Graph (T8) |

### T3. Périmètre de construction

Construire d'abord infrastructure, CMS, taxonomie, composants, templates, parcours devis et protections. Ne pas attendre la rédaction finale. Les contenus non approuvés restent en brouillon et les previews protégées. Aucun prix, panier transactionnel, paiement, compte client, préflight automatisé, ERP, synchronisation Dolibarr ou configurateur public au lancement. Les règles commerciales, prépresse, fiscalité, livraison, BAT, contenu, homepage et Expo sont réservées à la validation humaine. Le lancement public est distinct de la fin de construction technique.

### T4. Architecture et stack

```text
Visiteur → Vercel CDN / WAF → Next.js (App Router)
                              ├─ pages publiques pré-rendues / cache
                              ├─ Payload admin et API (même application)
                              └─ Neon PostgreSQL (données)
                                 Vercel Blob (médias)
GitHub → Vercel Preview → validation → Production
Dolibarr : ultérieur, indépendant au lancement
```

Next.js, React, TypeScript, Tailwind CSS, Payload CMS avec adaptateur PostgreSQL, Neon, Vercel Blob, GitHub. Proposition : pnpm et lockfile unique. Choisir les versions stables mutuellement compatibles d'après documentation officielle au démarrage ; ne pas inventer de versions. Un projet Vercel, un projet Neon, une application, un dépôt. Pas de Redis, Elasticsearch, backend séparé, Kubernetes, worker permanent ni CI parallèle sans justification. Vérifier les forfaits WAF, rate limiting, stockage privé, limites de fonctions et restauration avant engagement.

#### Structure proposée (non imposée si le starter officiel diffère)

```text
src/app/(frontend)/
src/app/(payload)/
src/collections/
src/globals/
src/components/
src/lib/          # accès données, validation, SEO, cache
src/styles/       # tokens et styles
src/migrations/   # uniquement migrations nécessaires
public/icons/
README.md
AGENTS.md
SPECIFICATION.md
.env.example
```

Préférer l'intégration officielle Payload/Next.js. Utiliser l'API locale Payload côté serveur pour éviter des appels HTTP internes ; attention aux contrôles d'accès de l'API locale, expliciter les permissions pour les opérations déclenchées par un visiteur. Ne jamais importer les secrets ou l'adaptateur DB dans un composant client.

### T5. Environnements et données

Dev et preview isolés de production (branches Neon ou bases séparées dans le même projet selon forfait). Aucun clonage de données personnelles vers preview sans anonymisation. Secrets distincts par environnement. URL canonique de production configurée explicitement. Variables proposées : DATABASE_URL, PAYLOAD_SECRET, BLOB_READ_WRITE_TOKEN, SITE_URL ; ajouter uniquement celles exigées par les adaptateurs retenus. Les noms exacts sont à vérifier. Aucun secret dans NEXT_PUBLIC_*, Git, logs ou captures.

Connexion Neon mutualisée pour runtime si compatible avec l'adaptateur ; connexion directe pour opérations de schéma si nécessaire. Région Vercel proche de Neon, choix après mesure. Limiter concurrence et profondeur de relations, sélectionner les champs nécessaires. Index sur slugs uniques, relations et filtres réellement utilisés. Pas de connexion DB par carte produit.

Payload est la source de vérité du schéma. Synchronisation en dev seulement. En production, migration versionnée uniquement si nécessaire ; exécuter une fois, vérifier sur preview, sauvegarder avant changement destructif, approbation humaine pour perte de données. Pas de schema push automatique en production. Rollback du code distinct de la restauration DB ; privilégier changements compatibles et documenter restauration dans README. Vérifier la capacité de restauration réelle du forfait.

### T6. Architecture de l'information

| Route | Fonction / statut |
|---|---|
| `/` | Homepage V7 avec section 02 en Product Discovery V3 (décision du 26/12/2026, refonte V8 non retenue, validée visuellement le 26/12/2026, `docs/homepage-v8/integration.md`) ; Homepage V7 (24/12/2026) : architecture fonctionnelle, sémantique et responsive en preview ; contenu verrouillé du propriétaire (`docs/homepage-v7/editorial.md`) intégré à l'identique ; direction artistique non validée ; indexable seulement après le lancement |
| `/print` | Entrée Print ; contenu à valider |
| `/catalogue` | Catalogue B2B |
| `/catalogue/[categorie]` | Proposition de route catégorie canonique, à confirmer avant indexation |
| `/produits/[slug]` | Produit canonique et demande de devis |
| `/catalogue/goodies` | Famille standard, fiches produits individuelles et règles communes de disponibilité, indexation et devis ; `/produits/goodies` redirige en 308 |
| `/a-propos` | « À propos de nous », Institutional Layer, adresse définitive ; aucune redirection depuis `/expertises` ; Locked Baseline V5 (24/12/2026) intégrée en preview : neuf sections de l'Architecture V5, textes de l'Editorial V3, métadonnées et données structurées du Technical SEO V1 ; sections 05 et 07 masquées sans preuves authentiques ; mode de validation structurelle `?validation=structure` réservé au local et aux previews (jamais en production) pour inspecter les neuf sections et les modèles 05 et 07 en placeholders identifiés ; conformité structurelle validée visuellement par le propriétaire et chantier clôturé le 24/12/2026 ; éléments reportés non résolus ; suivi : `docs/a-propos/integration.md` |
| `/collections` | Hub commercial |
| `/collections/coupe-du-monde` | Landing campagne |
| `/collections/ramadan` | Landing campagne |
| `/collections/nouvel-an-amazigh` | Landing campagne |
| `/collections/brand-activation` | Future offre, brouillon tant que non validée |
| `/demande-de-devis` | Capture commerciale |
| `/expo` | Landing Expo (Architecture V5, Editorial V2, 25/12/2026) : servie en local et en preview, 404 en production tant que son ouverture n'est pas autorisée (`EXPO_VALIDATED`) ; mode de validation structurelle `?validation=structure` hors production ; accès « Expo » dans la barre globale là où la page est servie ; suivi `docs/expo/integration.md` |
| `/contact`, pages corporate | Templates, contenu à valider ; page Contact V1 (25/12/2026, `docs/contact/contact-v1.md`) intégrée en preview : trois sections, aucun formulaire, liens vers `sales@printcom.ma`, `contact@printcom.ma` et `/demande-de-devis` ; chantier clôturé le 25/12/2026 ; production avec le lancement global |
| `/mentions-legales`, `/confidentialite`, `/cookies`, `/conditions-commerciales` | Pages légales gérées dans l'admin ; textes fournis par le juriste ; non publiées : « en préparation », noindex, hors sitemap et hors pied de page |
| Ressources | Différées (MOD-012/013) : aucune route ni page avant la préparation des contenus |
| `/admin`, API | Non indexables, accès contrôlé |

Pas de préfixe /print pour les produits, pas de sous-domaines commerciaux. Une seule URL canonique par entité. Les routes proposées sont des décisions d'implémentation à confirmer ; éviter de générer des doublons catégorie/produit pour Goodies. Slugs ASCII stables, uniques dans leur collection. Changement d'URL publié : redirection permanente vers équivalent pertinent.

### T7. Navigation et catalogue

Barre globale fixe : identité Printcom, accès Print/Expo et éléments corporate validés, dont « À propos de nous ». Barre contextuelle Print : Catalogue, Collections, recherche, devis. Barre catégories : neuf familles, icônes Streamline Core Line proposées, registre SVG local par iconKey ; vérifier licence et sélectionner les icônes exactes. Mega menu desktop au survol et clic, noms et icônes produits uniquement ; pas de prix, photos ni descriptions. Escape, clic extérieur, focus visible, navigation clavier, retour du focus. Mobile : accordéons et accès équivalent. Collections : entrée éditoriale distincte, miniatures possibles. Expo : navigation finale différée. Bandeau d'annonce commerciale au-dessus de la barre globale, sur tout le site (ajout approuvé le 23/12/2026, Partie V) : visible à l'arrivée, masqué en descendant, réaffiché en remontant ; barre globale, barre contextuelle Print et barre catégories restent fixes.

Catalogue général (/catalogue) — Interactive Procurement Catalogue (IPC), décision du 22/12/2026 : trois zones desktop (filtres, produits, liste « Ma demande » persistante), proportions indicatives 20/55/25 à valider en preview. Mobile : grille, tiroir de filtres et barre RFQ persistante accessible. Recherche, filtres, tri sans prix et pagination serveur existants conservés. Filtres Supports, Finitions et Usages : seuls les termes publiés reliés à au moins un produit publié, calculés dynamiquement à partir des relations, sans liste d'exclusion ni modification des termes (décision du 23/12/2026) ; le filtre Famille liste toutes les familles publiées. Les cartes permettent la sélection immédiate sans navigation ; action principale « Ajouter à ma demande », état sélectionné et retrait explicite. Nom et lien « Découvrir le produit » restent des liens HTML natifs vers /produits/[slug], distincts du bouton de sélection ; pas de contrôles imbriqués. La sélection survit aux filtres, pagination et navigation ; aucun prix ni engagement d'achat. Projection publiée paginée, aucune requête par carte. Les pages catégories V5 restent distinctes, sans obligation de reproduire les trois zones.

Hiérarchie CTA : homepage et navigation globale « Obtenir mon devis » ; catalogue « Ajouter à ma demande » / « Découvrir le produit » ; catégorie « Découvrir les produits » / « Obtenir mon devis » ; fiche produit « Obtenir mon devis » / « Ajouter à ma demande », puis « Explorer le catalogue » sous la description (MOD-002.A.R2) ; liste RFQ « Obtenir mon devis » / « Continuer ma sélection » (remplacé par « Continuer sur WhatsApp » le 23/12/2026, Partie V ; le formulaire garde son lien de retour au catalogue) ; formulaire « Envoyer ma demande ».

#### MOD-002.A.R1 — Architecture des pages catégories produits (R3, 22/12/2026)

**Référence normative : Product Category Page Architecture V5.** Neuf landing pages commerciales, Product-led, SEO-first et Sales-first, pour acquisition organique, découverte et conversion en devis. Toutes les familles de la Partie III suivent les mêmes règles, y compris Goodies (13 produits validés). Les URL /catalogue/[categorie] sont canoniques ; conserver les slugs et relations existants.

**Architecture hybride.** Next.js possède composition, H1/H2/H3, introductions, contenus éditoriaux, références des visuels éditoriaux, CTA, FAQ et métadonnées SEO/OG spécifiques. Ces contenus hard-coded sont versionnés dans Git, en modules typés ou fichiers de pages selon les conventions existantes. Payload reste la source de vérité de la taxonomie, des produits, médias produits, relations techniques et statuts. Aucun inventaire parallèle, page builder ou administration éditoriale des landing pages. Le rendu et les données structurées sont générés par Next.js.

**Six sections obligatoires, dans cet ordre :**

1. **Hero** — H1 descriptif, introduction commerciale propre à la famille, proposition de valeur, CTA « Découvrir les produits » et « Obtenir mon devis » ; visuel facultatif selon UI/UX.
2. **Product Discovery** — H2 et introduction hard-coded ; produits publiés de la famille récupérés dynamiquement via la couche d'accès existante, image principale, nom, description concise si disponible, lien natif vers la fiche canonique. Présenter la gamme complète si les performances le permettent ; pagination explorable uniquement si nécessaire. Aucun filtre latéral, tiroir mobile, recherche propre à la catégorie ou prix public.
3. **Benefits & Business Applications** — H2/H3, besoins professionnels, applications, bénéfices, personnalisation et caractéristiques validées, liens contextuels vers produits existants publiés ; visuels facultatifs. Pas de guide d'achat autonome ni longueur ou densité de mots-clés artificielle.
4. **Brand Value & Trust** — composant éditorial partagé, marketing angle de réduction des frictions d'achat : « Vous connaissez votre besoin. Nous connaissons l’impression. » et « Simplifiez vos achats d’impression avec Printcom. » Trois piliers : Moins de complexité, Une expertise à vos côtés, Vos exigences au centre. Valeurs : Précision · Expertise · Simplicité · Performance. Positionnement maître : « Tout ce dont votre entreprise a besoin d’imprimer. » Les produits restent l'offre principale ; accompagnement et promesses limités aux capacités validées, efficacité commerciale à mesurer.
5. **Conversion CTA** — titre et texte spécifiques à la famille, CTA « Obtenir mon devis » avant la FAQ, parcours existant ; contexte catégorie transmis si déjà supporté. Aucun nouveau formulaire ou processus commercial.
6. **FAQ** — questions/réponses hard-coded propres à la famille : usages, personnalisation, caractéristiques, préparation du devis, besoins récurrents. Réponses factuelles présentes dans le HTML, accordéon accessible si retenu ; éviter les duplications génériques.

**Réutilisation.** Un template partagé et composants réutilisables (responsabilités indicatives : CategoryPageTemplate, CategoryHero, ProductShowcase, BusinessApplications, BrandValue, CategoryCTA, CategoryFAQ). Réutiliser l'existant ; aucun nom de fichier imposé. Pas de section autonome de cross-selling ou guide d'achat ; maillage intégré au contenu, navigation, fil d'Ariane et fiches. Aucun panier transactionnel, paiement ou prix public.

**Données et publication.** Identifier la famille par les références existantes ; projection publiée minimale, permissions, cache et invalidation ciblée après ajout/modification/dépublication ; aucune requête par carte. Les neuf familles ont les mêmes règles de disponibilité, publication, indexation, sitemap et devis. L'éligibilité éditoriale repose sur le contenu hard-coded validé plutôt que la description CMS ; maintenir les conditions de publication de la famille, présence de produits publiés et gate de lancement. Goodies utilise Products, /produits/[slug] et demande de devis standard ; conserver /catalogue/goodies et la redirection 308 de /produits/goodies. Aucune exception statique ou indexation sans produits. La création des 13 entrées est une opération distincte, sans publication automatique ni migration de schéma.

**SEO et performance.** Recherche de mots-clés et intentions commerciales distinctes, terminologie professionnelle, contenu utile sans cannibalisation inutile. H1 unique, H2/H3, HTML sémantique, breadcrumbs, liens natifs, FAQ rendue côté serveur, title/description/OG spécifiques, canonical et robots cohérents, langue existante. HTTP 200 pour pages éligibles, vraies 404 selon règles existantes, sitemap canonique éligible, pagination crawlable si nécessaire. JSON-LD CollectionPage, BreadcrumbList et ItemList si liste réelle visible ; aucun prix, stock, avis, offre ou capacité inventés. Images optimisées, alt, dimensions, droits et transparence. Server Components/static-first, cache ciblé, pas d'hydratation éditoriale inutile. CWV cibles T12, à mesurer. Pas de promesse de classement ou résultat enrichi.

**Préparation et workflow.** Pour chaque famille : recherche intention/mots-clés/questions ; rédaction des six sections, liens produits vérifiés, CTA et réassurance ; title/description/OG, visuels et alt/droits ; validation de la correspondance taxonomique. Contenu validé → code → Git → Preview Vercel → validation → production. Les données produits suivent le workflow Payload. Une modification éditoriale de landing page nécessite un déploiement. Pas de publication automatique.

**Périmètre et acceptation.** Neuf pages V5 sans exception, 13 produits Goodies selon modèle standard, composants partagés, données publiées dynamiques, SEO/accessibilité/performance vérifiés. Aucune extension CMS (content/faq de catégorie, blocs, collection landing), migration de schéma, dépendance ou infrastructure nouvelle. Ne pas supprimer les champs existants utilisés ailleurs. UI/UX définitive et choix grille/carrousel reportés ; Rubik et tokens Printcom, responsive et accessibilité T11. Collections, procédures commerciales et gate de lancement inchangés. Le catalogue général et le parcours de devis sont amendés par T7/T9 ; le configurateur public est supprimé. Implémentation et création des entrées autorisées et réalisées le 22/12/2026 sur la branche de travail (contenus dans `src/lib/category-content/`, migration de données `phase05_goodies_products`), à valider sur la preview avant toute fusion.

#### MOD-002.A.R2 — Architecture des fiches produits (Product Page V5.1, 23/12/2026)

**Référence normative : Product Page V5.1**, approuvée par le propriétaire le 23/12/2026. Un gabarit unique, piloté par les données, pour les 92 produits de la Partie III, Goodies compris, sur `/produits/[slug]` (URL canoniques, sitemap et contrôles de publication existants conservés). Bandeau d'annonce et navigation globale conservés.

**Sections, dans cet ordre :**

| Ordre | Section | Source |
|---|---|---|
| 01 | Hero : nom (H1), introduction, visuels, CTA « Obtenir mon devis » (produit présélectionné) et « Ajouter à ma demande » (liste RFQ) | Nom et visuels : Payload (`title`, `images`) ; introduction : Git, propre au produit |
| 02 | Description et applications (paragraphe, puis bloc H3 « Applications professionnelles » en liste), puis CTA « Explorer le catalogue » vers `/catalogue` | Git, propre au produit |
| 03 | Caractéristiques techniques : grille Bento dynamique | Payload, relations validées (supports, finitions, technologies) |
| 04 | Offre commerciale partagée (Shared Commercial Offer) | Composant partagé par les 92 fiches, texte dans Git, indépendant du Brand Value des pages familles (décision du propriétaire du 23/12/2026, qui remplace la reprise du Brand Value) |
| 05 | Produits associés, carrousel | Payload, `relatedProducts` publiés |
| 06 | Collections, carrousel | Payload, collections publiées qui citent le produit (liste de produits ou bundle) |
| 07 | FAQ, juste avant le pied de page global | Git, propre au produit |
| 08 | Pied de page global | Composant existant |

Une section optionnelle vide (02, 03, 05, 06, 07) n'est pas rendue. Hero et offre partagée sont toujours présents.

**Section 04 — Shared Commercial Offer (décision du propriétaire, 23/12/2026).** Placée après la grille technique et avant les produits associés. Texte approuvé, à l'identique :

- Titre (H2) : « Simplifiez vos achats d’impression. Pas vos exigences. »
- Texte : « Retrouvez les supports imprimés dont votre entreprise a besoin, regroupez vos demandes et appuyez-vous sur notre expertise pour concrétiser vos projets. »
- Liste : « Vos besoins, réunis dans une seule demande. » ; « Vos exigences, au centre de nos échanges. » ; « Notre expertise, pour vous accompagner. »
- CTA principal : « Obtenir mon devis », vers `/demande-de-devis` avec le produit de la fiche présélectionné.
- CTA secondaire : « Vous avez déjà vos références ? » puis « Envoyer ma demande par e-mail », lien `mailto:sales@printcom.ma`, sans formulaire ni mesure.

Composant `src/components/product/CommercialOffer.tsx`, texte dans `src/lib/product-content/offer.ts`. Le Brand Value des pages familles (MOD-002.A.R1 §4) reste inchangé et n'est plus affiché sur les fiches produits. Aucun événement GA4/GTM.

**Architecture hybride (décision du propriétaire, 23/12/2026).** Même principe que les pages familles (MOD-002.A.R1) :

| Responsabilité | Source |
|---|---|
| Introduction, description et applications, FAQ, title et meta description | Git : `src/lib/product-content/`, un fichier par famille, contenus indexés par slug ; tout changement passe par Git et une preview |
| Identité du produit (nom, slug, famille), publication, taxonomie | Payload |
| Supports, matières, finitions et technologies | Payload, relations validées |
| Produits associés et collections | Payload, publiés seulement |
| Images produits et image Open Graph | Payload, médiathèque |

Le rendu public ne lit aucun champ éditorial de Payload. Les champs `intro`, `content`, `faq`, `seo.title` et `seo.description` des produits sont conservés, sans suppression ni changement de schéma, et signalés « non affichés » dans l'admin ; `seo.image` et `seo.noindex` restent utilisés. Un produit publié sans contenu dans Git reste affiché avec ses données Payload (sans introduction, sections 02 et 07), avec son nom pour title, et n'est pas indexable (hors sitemap), comme une famille sans contenu V5. Un contrôle automatique vérifie qu'à chaque produit de la Partie III correspond un contenu, rangé dans sa famille, sans produit inventé.

**Grille Bento technique.** Remplace les carrousels techniques imbriqués proposés ; inspirée de Magic UI, sans dépendance. Cartes générées depuis les relations validées et publiées du produit : une carte par groupe de supports et de finitions (groupes de la Partie III §11), puis une carte des technologies ; nombre de cartes et catégories variables. Noms, descriptions et options rendus côté serveur ; couche visuelle (largeurs, visuel de carte issu de la médiathèque) indépendante du contenu. Référentiel technique V2 (23/12/2026, décision R3) : chaque terme s'affiche avec les précisions de la fiche, « Terme — variantes (conditions) » (par exemple « Textile — coton, polyester (selon modèle) », « Bois (selon étude) »), dans le HTML initial ; une condition n'est jamais séparée de son terme ni retirée ; variantes et conditions ne créent ni filtre, ni page, ni entrée de sitemap. Le `material` du JSON-LD ne déclare que les matières sans condition (le format ne sait pas exprimer une réserve, qui reste visible dans la grille). Les mentions non résolues, capacités à étudier et contraintes hors taxonomie du registre ne sont pas affichées. Aucune configuration, sélection, prix ni logique de compatibilité. Les données de l'ancien configurateur (archivées le 22/12/2026) ne sont pas affichées. Compositions de cartes, visuels, animations et style définitifs : phase UI/UX.

**Schéma.** Réutilisation des champs et relations existants ; ajouts strictement additifs (migration `phase05_product_v51`) : `intro` et `faq`, conservés sans effet public depuis l'architecture hybride. Aucun champ supprimé ni renommé.

**SEO et performance (T12, T14).** Static-first, HTML sémantique rendu côté serveur, un H1, hiérarchie H2/H3 sans saut, liens internes natifs, breadcrumbs. Title complet (« … – Printcom », affiché tel quel) et meta description propres au produit, définis dans Git et repris en Open Graph et dans la description du JSON-LD ; image de partage depuis Payload. JSON-LD BreadcrumbList et Service/Product fidèles au contenu visible ; aucun Offer, prix, stock ni avis. Pas de FAQPage en JSON-LD (comme les familles). Images optimisées (priorité pour l'image principale seulement), carrousels en CSS sans JavaScript, accordéon FAQ natif ; JavaScript client limité à la liste « Ma demande » et à la mesure existante. Objectifs CWV de T12 inchangés.

**Contenus.** Les textes éditoriaux des 92 produits (introduction, description et applications, FAQ, title, meta description) sont intégrés le 23/12/2026 depuis le fichier validé par le propriétaire (« PRINTCOM-92-produits-contenu-SEO-VALIDE »), à l'identique, sans réécriture ni enrichissement. Ce fichier contient aussi des colonnes relevant de Payload : supports et matières, finitions et technologies, rédigés en texte libre. La table de correspondance `docs/correspondance-termes-techniques.md` (23/12/2026, 157 termes distincts) est remplacée le même jour par le référentiel technique V2 (`docs/proposition-taxonomie-technique-v2.md`, référentiel canonique, Partie III §11), validé famille par famille par le propriétaire : 558 relations validées et leurs précisions (variantes, conditions) sont importées dans Payload par la migration de données idempotente `phase05_taxonomy_v2_data`, uniquement pour les fiches sans relation technique ni précision, sans changement de statut de publication ; les mentions non résolues et capacités à étudier restent au registre ; les produits associés (276 liens, tous vers des produits de la Partie III) sont importés dans Payload par la migration de données `phase05_related_products` (décision du propriétaire du 23/12/2026), uniquement pour les fiches dont les produits associés sont vides, sans changement de schéma ni de statut de publication ; images et image Open Graph sont des briefs pour la phase des visuels. Cartes de visite sert de référence de validation du gabarit. Les fiches [DÉMO] des previews, sans contenu dans Git, montrent les sections pilotées par Payload.

**Statut.** Intégration technique du gabarit clôturée sur la preview le 23/12/2026 (décision du propriétaire) : 92 fiches réelles et 2 fiches [DÉMO] contrôlées (ordre des sections, sections vides omises, liens publiés seulement, H1 unique et hiérarchie des titres, canonical, noindex avant lancement, JSON-LD sans offre, prix ni avis), contrôle SEO sans problème, Lighthouse mobile 93 à 95 (LCP 2,8 à 3,2 s, CLS 0), accessibilité 100. Ces mesures portent sur des fiches presque vides : la validation finale SEO (T14) et Core Web Vitals (T12 : LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 au p75) est faite après intégration des contenus et des visuels, sur la preview, avant toute fusion. Aucune fusion en production ni changement GA4/GTM.

**Statut de l'architecture hybride.** Intégrée et contrôlée sur la preview le 23/12/2026 : les 92 fiches affichent à l'identique les textes du fichier validé (title, meta description, Open Graph, description JSON-LD, introduction, paragraphe, H3 et puces, 276 questions et réponses de FAQ) ; aucun champ éditorial de Payload n'est rendu (contrôlé en local avec des valeurs témoins) ; fiches [DÉMO] sans texte, non indexables et hors sitemap (92 fiches produits au sitemap) ; contrôle SEO du site sans problème. Lighthouse mobile 94 à 98 (LCP 2,4 à 3,0 s en laboratoire, CLS 0), desktop 100, accessibilité 100. Validation finale SEO et Core Web Vitals après intégration des visuels et des relations Payload.

### T8. Modèle CMS minimal (proposition de schéma)

Les champs ci-dessous constituent un contrat logique, pas une migration SQL. Utiliser les relations Payload et ses fonctionnalités natives. N'ajouter un champ que s'il sert un template ou un besoin validé.

| Collection / global | Champs essentiels | Accès |
|---|---|---|
| Users | email, rôle admin/éditeur si nécessaire | admin uniquement ; pas d'inscription publique |
| Categories | title, slug, order, iconKey, image, description, seo, status | lecture publiée |
| Products | title, slug, category, iconKey, intro, images, content, materials, finishes, technologies, attributes, configuration, relatedProducts, faq, seo, status ; `intro`, `content`, `faq`, `seo.title` et `seo.description` conservés sans effet public (textes des fiches dans Git, MOD-002.A.R2) | lecture publiée |
| Materials | title, slug, group, description, image | lecture publiée |
| Finishes | title, slug, group, description, image | lecture publiée |
| Technologies | title, slug, description | lecture publiée |
| Attributes | key, label, type, unit, options contrôlées | lecture publiée si nécessaire |
| Collections | title, slug, type, status, start/end, hero, content, offers/bundles, products, seo | lecture publiée |
| Media | fichier, alt, dimensions, mention d'attribution publique (`credit`) et droits et licence internes (`rightsNote`) si applicable | lecture publique uniquement pour médias publics ; `rightsNote` lisible par l'équipe seulement (contrôle d'accès du champ, côté serveur) |
| QuoteRequests | reference, createdAt, contact, company, lignes produits, snapshot historique conservé, message, réponses facultatives du prospect (fileStatus, timing, desiredDate), context historique (tags Partie III choisis avant le 25/12/2026, lecture seule), attribution technique (source, entryPage, referrerHost), status | lecture/édition interne ; création via endpoint contrôlé ; aucun champ de suivi commercial (notes, causes de perte, source déclarée, canal : futur chantier Dolibarr) |
| LegalPages | page (liste fermée de quatre), title, content, notice (mention sous le formulaire de devis, page confidentialité), status | lecture publiée |
| Expertise (global archivé) | ancienne page Expertises : données conservées, plus affichées (20/12/2026) | interne |
| SiteSettings (global, si nécessaire) | coordonnées vérifiées, liens, paramètres publics | lecture publiée filtrée |

Ressources : aucun modèle Payload (MOD-012/013, 20/12/2026). « À propos de nous » : modèle défini avec sa structure éditoriale. Services, solutions et tags peuvent être des listes contrôlées ou relations si nécessaires ; pas de collections supplémentaires par principe. Bundles et offres : tableaux imbriqués dans Collections au lancement, références produits ; extraire seulement si besoin réel de réutilisation. SEO commun : title, description, image OG, contrôle indexation ; canonical calculée, override réservé aux cas justifiés. Statuts draft/published ; ne pas exposer brouillons, versions, champs privés ou données de leads. Les permissions sont appliquées sur toutes les interfaces (REST, GraphQL si activé, API locale). Désactiver les surfaces inutilisées si supporté.

#### Seed et administration

Seed idempotent par slug, uniquement taxonomie et données de démonstration explicitement identifiées en dev. Aucun écrasement des contenus édités ; aucun produit commercial publié automatiquement. Admin : groupes lisibles en français, libellés métier, aides contextuelles, ordre, champs conditionnels, validation et preview. Une modification de contenu géré dans Payload ne nécessite pas de changement de code. Exception de responsabilité éditoriale : les landing pages catégories V5 sont définies dans Next.js (MOD-002.A.R1), sans ajout ni suppression de champs CMS ; leurs métadonnées et textes hard-coded prévalent pour ces pages. Les règles de sécurité, navigation structurelle et composants restent dans le code.

#### MOD-016 — Content Architecture & Semantic Intelligence (validé)

Les trois layers sont normatifs dès la Phase 02. Ils complètent MOD-007, MOD-009 et MOD-010 sans remplacer les taxonomies validées de la Partie III ni modifier le périmètre commercial.

**A — Headless Content Architecture.** Payload est la source unique des contenus structurés ; Neon assure leur persistance. Séparer données métier et présentation Next.js. Modèles typés, relations réutilisables, médias référencés plutôt que dupliqués, contenu indépendant du canal. API locale Payload côté serveur ; REST uniquement pour les besoins identifiés, GraphQL reste désactivé. Respecter permissions, publication, cache et invalidation ciblée. Pas de page builder universel ni de CMS supplémentaire.

**B — Taxonomy, Tagging & Metadata.** Conserver les familles, produits et taxonomies techniques de la Partie III, dont les treize produits Goodies validés, sans sous-catégorie supplémentaire. Distinguer catégorie hiérarchique, entité métier, attribut typé, relation de compatibilité, tag contrôlé, synonyme, métadonnée formelle et collection commerciale. Les tags complètent les catégories et métadonnées sans les dupliquer. Identifiants stables, slugs uniques dans leur périmètre, libellés français, synonymes rattachés au terme canonique, validation des doublons et des cycles hiérarchiques si applicable. Gouvernance admin/éditeur explicite : création, modification, application, archivage et contrôle des références avant suppression. Appliquer aux médias les métadonnées utiles (alt, droits/crédit si applicable, classification réutilisable), sans dupliquer les fichiers. Tenir compte du cycle de vie et de la conformité. Secteurs, usages, audiences, occasions et thématiques sont des axes candidats : réutiliser les tags déjà validés ; aucune nouvelle entrée ni collection sans besoin démontré et validation humaine. Pas de Smart Tagging IA obligatoire.

**C — Semantic Content Knowledge Graph.** Modéliser les entités et relations explicites dans Payload/PostgreSQL : produit–catégorie, produit–support/finition/technologie, collection–produit (ressource–entité différé avec MOD-012/013). Ne jamais déduire une compatibilité non validée. Référentiel technique V2 (23/12/2026) : les relations produit–terme sont qualifiées, sans nouvelle entité, par les précisions de la fiche (variante déclarée sur le terme, conditions de la liste fermée, Partie III §11) ; une relation conditionnelle n'est jamais présentée comme confirmée ; les compatibilités non résolues restent au registre du référentiel, hors base. Identifiants internes stables ; identifiants publics JSON-LD @id cohérents avec les URL canoniques et réutilisés entre pages. Next.js génère côté serveur un JSON-LD Schema.org cohérent avec le contenu visible publié ; sélectionner les types et propriétés valides selon le contexte, sans prix, avis, offres ou capacités inventés. Les liens externes d'identité ne sont ajoutés que si vérifiés et pertinents. Exploiter les relations pour le maillage interne, la recherche et les audits de couverture éditoriale ; pas de promesse de classement ni de visibilité IA. Les facettes et tags ne créent pas automatiquement de pages indexables. Aucun graphe DB, serveur RDF/SPARQL, service IA ou dépendance externe obligatoire : représentation sémantique des données relationnelles, non moteur graphe complet.

**Gate Phase 02 complémentaire.** Avant implémentation, présenter le mapping des modèles et relations, les règles d'accès, la stratégie de seed et de migration, les identifiants et le mapping Schema.org prévu. Vérifier sur environnement isolé : intégrité des références, absence de doublons/cycles applicables, seed idempotent, édition et réutilisation sans code, exclusion des brouillons et données privées, permissions, publication et invalidation ciblée. Préparer le contrat JSON-LD et des tests ciblés ; valider le rendu public et le maillage lors des phases frontend/SEO. Ne pas démarrer Phase 02 sans accord explicite du propriétaire.

Références méthodologiques (sans dépendance Adobe ni garantie de résultats) :
- Tina Ngo, Adobe, [Qu’est-ce qu’un CMS headless et comment fonctionne-t-il ?](https://business.adobe.com/fr/blog/basics/a-brief-overview-of-headless-cms).
- Katie Junge, Adobe, [Bonnes pratiques en matière de taxonomie et de balisage pour AEM Assets](https://experienceleague.adobe.com/fr/perspectives/taxonomy-and-tagging-best-practices-for-aem-assets), principes adaptés au CMS et à la médiathèque Printcom.
- Martha van Berkel, [How To Leverage Your Content Knowledge Graph To Support Your Marketing Strategy](https://www.searchenginejournal.com/how-to-leverage-your-content-knowledge-graph/533082/), 16 janvier 2025.

### T9. Unified RFQ Engine — demande de devis unifiée (22/12/2026)

Suppression du configurateur public, sans suppression destructive des données techniques ou historiques. Les fiches produits restent des landing pages commerciales utiles et indexables. Trois parcours convergent vers /demande-de-devis : produit présélectionné, liste multiproduit, demande générale sans produit obligatoire. La liste RFQ est non transactionnelle, modifiable, sans compte, prix, paiement ni commande. Quantité facultative par ligne, besoin libre et coordonnées professionnelles nécessaires (Entreprise obligatoire). Questions facultatives (25/12/2026) : statut fichier (Fichiers prêts, En préparation, Besoin d'accompagnement, Indéterminé), délai (Pas de date définie, Dès que possible, J'ai une date précise) et date souhaitée, proposée seulement avec une date précise, ni passée ni au-delà de trois ans ; listes définies dans le code, identiques en preview et en production ; aucune tranche de quantité ni autre champ obligatoire. Ne pas imposer de choix techniques ; qualification humaine selon procédures existantes, hors site ; suivi commercial (notes, causes de perte et objections, source déclarée, canal de réception, saisie des demandes reçues par e-mail) reporté au futur chantier Dolibarr (RFQ recentré du 25/12/2026). Préserver le contexte produit, les références et les demandes historiques. Une soumission persistée = une demande et un lead, indépendamment du nombre de produits. Modèle de lignes multiproduit à implémenter par migration additive compatible, après vérification du schéma réel ; aucun effacement de données ni changement des rôles, statuts ou procédures internes. Les pièces jointes restent différées conformément aux règles de stockage privé existantes.

Endpoint de devis : validation stricte, taille bornée, rate limiting, anti-spam proportionné, identifiant unique, protection contre double soumission, persistance avant confirmation. Ne pas compter un clic comme un lead. Afficher confirmation uniquement après succès ; conserver les choix en cas d'erreur. Collecter seulement les coordonnées nécessaires. Notification dans l'admin seulement (D8, confirmé le 20/12/2026), sans e-mail ni fournisseur ; l'admin permet de retrouver chaque demande. Aucun fichier client dans un bucket public ; upload client différé jusqu'à validation du workflow prépresse et du stockage privé.

### T10. Collections (ressources différées)

Collection → Offre → Bundle prédéfini → références produits. Landing orientée résultat : hero, contexte, visuels, offres, composition, personnalisation étudiée, réassurance vérifiée, FAQ et CTA. Pas de grille catalogue comme structure principale, pas de prix ni remises inventés. URL saisonnière stable, dates réelles validées, contenu hors saison utile, pas de duplication annuelle automatique. Brand Activation future, pas un troisième univers. Vérifier droits de marque et visuels événementiels avant publication.

Landing pages Collections (décisions C1 B, C2 A, C3 A et C4 A du 23/12/2026, précisées le même jour ; architecture de référence du 23/12/2026, Partie V) : chaque collection a sa propre landing page dédiée, codée dans Git, avec une structure, une direction artistique et une stratégie commerciale propres, définies par son brief commercial et UI/UX. Architecture de référence, composée librement et non imposée : 01 Hero éditorial immersif avec CTA ; 02 Opportunité commerciale en grille Bento des bénéfices ; 03 Offres et packs en cartes commerciales statiques (référence 3 colonnes × 2 rangées sur desktop, une carte par offre publiée, jamais de carte ajoutée ; carte : visuel, nom, hook, packs et leurs produits, devis contextualisé ; aucun configurateur, prix automatique ni page d'offre ou de pack) ; 04 Catalogue contextuel en carrousel des fiches produits, juste après les offres (composant des fiches produits, sans autoplay, liens natifs, HTML initial complet) ; 05 Personnalisation, conversion directe par e-mail (`sales@printcom.ma`, libellé de l'offre commerciale partagée) ; 06 Processus d'achat, étapes et réassurance vérifiée ; 07 Conversion, devis et e-mail ; 08 FAQ en accordéon natif. Header, navigation et footer globaux conservés. Socle technique (preview) : blocs réutilisables dans `src/components/campaign/CampaignSections.tsx`, composition de référence `ReferenceLanding.tsx`, registre des landings dédiées par slug `CollectionLanding.tsx` ; landings des briefs éditoriaux du 23/12/2026 (Ramadan V7, Nouvel An amazigh, Brand Activation et Coupe du monde V1) intégrées sur la preview, collections en brouillon : textes à l'identique dans `src/lib/campaign-content/`, composition éditoriale commune `EditorialLanding.tsx` (structure V5.2 des briefs, en attendant la direction artistique de chaque landing), compléments facultatifs des blocs sans champ ni migration ; compositions commerciales des briefs en attente de validation, chargées seulement dans les brouillons du local et des previews, jamais en production ; dates et visuels non saisis (`docs/preparation-collections.md`, section 7) ; sections sans contenu omises ; tokens existants et Rubik, direction artistique propre à chaque landing sans nouveau token inventé. Architecture hybride : composition, layouts, direction artistique, textes, hooks des offres, FAQ et métadonnées dans le code (`src/lib/campaign-content/`, texte validé recopié à l'identique) ; identité, statut, dates, offres, packs, relations produits, publication et toutes les ressources visuelles dans Payload. Visuels (décision du 23/12/2026) : médiathèque existante seulement (texte alternatif obligatoire, « Mention d'attribution (publique) », « Droits et licence (interne) », case « Visuel illustratif ») ; deux ajouts additifs et facultatifs au schéma, migration `phase05_campaign_visuals` sans modification ni suppression de données : « Visuel de l'offre » (`offers.image`) et « Visuels de la landing » (`visuals`, emplacement + visuel), chaque emplacement étant un identifiant stable (minuscules, chiffres, tirets), indépendant des titres éditoriaux, contrôlé côté serveur (format, aucun doublon) et placé par le code ; emplacement non prévu par la landing non affiché ; médias référencés protégés contre la suppression ; chargement prioritaire du seul visuel du hero (LCP), chargement différé des autres ; mention « Crédit : … » affichée avec chaque visuel de la landing quand la « Mention d'attribution (publique) » (`credit`) est renseignée, pour respecter les attributions exigées par les licences. Droits des médias (décision du 23/12/2026) : les informations internes (source, licence, durée, territoire, justificatif, référence d'achat) vont dans « Droits et licence (interne) » (`rightsNote`, migration additive `phase05_media_rights_note`, une colonne facultative) ; lecture, création et modification réservées à l'équipe par le contrôle d'accès du champ côté serveur, absent des API publiques, des relations médias peuplées et des données envoyées au navigateur ; anciennes mentions de crédit non migrées automatiquement. Conversion : parcours de devis unifié, collection transmise (`?collection=`) et, depuis une carte, offre transmise (`?offre=`, slug du nom de l'offre, reconnu seulement s'il figure dans la collection publiée, affiché sur la page de devis et enregistré dans la page d'origine de la demande, `/collections/<slug>#offre-<slug>`) ; e-mail avec l'objet « Collection … » ; aucune configuration technique obligatoire, aucun tunnel, panier ni formulaire propre à une collection. SEO : HTML initial complet (textes, offres, packs, produits), un seul H1, hiérarchie H2/H3, métadonnées propres, URL canonique permanente, maillage Collection ↔ Produits dans les deux sens (catalogue contextuel et section Collections des fiches), JSON-LD CollectionPage limité aux produits affichés, sans Offer ni prix ; aucune page SEO automatique d'offre ou de pack. Conservés : la publication par l'administrateur, la règle d'indexation (collection indexable et au sitemap seulement publiée et dotée de son contenu validé dans le code ; hub seulement avec au moins une collection complète), le `noindex` et l'interrupteur de lancement. Champs « Contenu » et « Questions fréquentes » de l'admin conservés sans effet public. Aucun page builder, aucune gestion dynamique des layouts ni configuration éditoriale générique dans Payload.

Ressources différées le 20/12/2026 (MOD-012/013) : les ressources Artwork & Prepress et Commercial Operations sont reportées jusqu'à leur préparation éditoriale ; le propriétaire les fournira et les intégrera plus tard. Elles ne sont pas gérées dans Payload : aucun modèle CMS, page publique, rubrique de navigation, template ni migration d'ici là. Sujets candidats, pour mémoire : préparation des fichiers, formats, fonds perdus, résolution, couleurs, gabarits, BAT, délais et livraison lorsque validés ; aucun seuil technique universel inventé.

### T11. Design system

Normatif : Rubik, design tokens Printcom, Streamline, approche premium sobre centrée sur le produit, responsive, hiérarchie claire, images matière et finitions, divulgation progressive. Le fichier exact `printcom.tokens.figma.dtcg.json` n'a pas été retrouvé dans les sources accessibles. Ne pas substituer les couleurs Apple à la marque Printcom ni prétendre disposer des valeurs officielles. L'intégration fidèle des tokens est un prérequis à la validation visuelle finale, pas à l'initialisation du backend.

Référence abandonnée le 26/12/2026 (décision du propriétaire, Partie V) : `APPLE-COM-DESIGN-SYSTEM-TOKENS.md`, sections 4–18, système reconstruit (non officiel), n'est plus une référence du design system ; mention conservée pour l'historique. Principes alors repris : neutralité du shell, produit comme héros, espace négatif, typographie structurante, géométrie cohérente, couleurs locales aux campagnes, interactions discrètes, alternatives accessibles. `Precision_in_Print (1).md` est une référence éditoriale, non une preuve de capacités commerciales.

#### Implémentation proposée

Tokens primitifs → sémantiques → composants. CSS variables et mapping Tailwind centralisés ; aucun hex ou espacement dispersé dans les composants. Rubik via chargement optimisé, sous-ensemble utile, fallback système. Prévoir tokens couleur surface/texte/bordure/action/focus/succès/erreur, typographie, espace, rayon, ombre, mouvement, largeur, z-index. Les valeurs ci-dessous sont des valeurs de travail issues de la référence Apple, pas des tokens Printcom validés :

| Dimension | Référence provisoire |
|---|---|
| Espacement px | 0, 2, 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 72, 80, 96, 120, 144, 160 |
| Rayon px | 0, 4, 8, 12, 18, 24, 28, 32, pill |
| Typographie px | 11, 12, 14, 17, 19, 21, 24, 28, 32, 40, 48, 56, 64, 72, 80, 96, 120 |
| Interligne | 1.05 display, 1.14 titre, 1.47 corps (adapter à Rubik) |
| Breakpoints | 735 / 1069 px ; large 1440 px, à valider avec le catalogue |
| Largeurs | lecture 760 px, standard 980 px, large 1200 px, ultra 1440 px |

Composants : GlobalHeader, ContextNav, CategoryNav, MegaMenu, MobileNav, Search, ProductCard, CategoryCard, FilterSidebar/Drawer, Pagination, ProductGallery, RFQBasket, QuoteForm, CollectionHero, BundleCard, FAQ, Breadcrumb, Footer (ResourceArticle et WhatsAppButton différés). États loading, empty, error, disabled, focus, success. WCAG 2.2 AA cible : contraste, labels, clavier, focus non masqué, reflow, alt, reduced motion, annonces d'erreur, cibles tactiles suffisantes. Ne pas charger une bibliothèque d'animation lourde pour des effets décoratifs. Visuels illustratifs identifiés, pas de faux portfolio.

Les pages catégories V5 réutilisent les composants et tokens existants ; composition visuelle définitive reportée, sans imposer grille ou carrousel (MOD-002.A.R1).

### T12. Performance engineering

Objectifs CWV p75 en conditions réelles : LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. Ce sont des critères cibles, pas des mesures obtenues. Static-first et Server Components par défaut ; client uniquement pour interactions. Pré-rendu/cache des pages publiées, invalidation ciblée après publication/dépublication (produit, catégorie, catalogue, navigation, sitemap et relations affectées). Ne jamais mettre en cache public admin, devis, preview ou réponses personnalisées. Vérifier le comportement du cache de la version Next.js retenue, y compris données Payload locales. Prévenir les pages périmées après suppression.

Images optimisées avec dimensions explicites, srcset/sizes, formats modernes, priorité uniquement pour image LCP, lazy hors écran. Fonts limitées, scripts tiers différés et soumis aux règles de consentement. Éviter waterfall DB, N+1, relations profondes, JS global et hydratation du contenu éditorial. Mesurer sur preview mobile et desktop : Lighthouse, waterfall, taille JS, requêtes, cache hit/miss ; après lancement données terrain via GSC et outil natif si disponible. Un score Lighthouse ne remplace pas CWV terrain. Aucun seuil de bundle arbitraire imposé ; établir baseline puis refuser régressions significatives non justifiées.

Pour les landing pages V5, appliquer ces règles à la projection publiée des produits et au contenu hard-coded ; aucune requête par carte ni interaction préalable nécessaire pour accéder au contenu essentiel.

### T13. Sécurité et rate limiting

HTTPS, headers de sécurité adaptés (CSP testée avec admin et médias, HSTS en production après validation, nosniff, referrer policy, protection framing), cookies de session sécurisés, protection CSRF selon mécanismes du framework, CORS restrictif. Auth Payload native, aucun compte admin partagé, mots de passe forts, MFA fournisseur si disponible, accès minimal. Contrôler permissions serveur et accès par identifiant, éviter mass assignment, injection, XSS (rendu rich text sûr), SSRF (sources média autorisées). Logs sans secrets ni contenu de devis ; erreurs publiques génériques. Vérifier dépendances et mises à jour de sécurité. Sauvegarde/restauration Neon vérifiée. Les fichiers publics éditoriaux sont séparés des éventuels fichiers clients privés ; contrôler MIME réel, extension, taille et autorisation ; ne pas accepter d'exécutables ni SVG non assainis.

Rate limiting distribué obligatoire en amont via Vercel WAF si forfait compatible ; pas de compteur mémoire serverless. Couvrir toutes les routes équivalentes et méthodes, notamment login Payload, reset, devis, uploads, recherche et API dynamique. Seuils initiaux indicatifs (à tester, non validés comme définitifs) :

| Surface | Seuil initial |
|---|---|
| Login | 5 / 5 min |
| Devis | 5 / min |
| Upload | 5 / min |
| Recherche | 60 / min |
| API publique dynamique | 120 / min |

Clés IP fiables fournies par plateforme, compléter protection login par compte si mécanisme natif ; tenir compte NAT et IPv6. Réponse 429 et Retry-After lorsque disponible. Vérifier blocage avant accès DB, récupération après fenêtre, absence de contournement via autre route, trafic légitime et robots vérifiés (pas de confiance au seul User-Agent). Ne pas limiter indistinctement les pages publiques statiques. Si WAF ne couvre pas les besoins, signaler le blocage et faire valider une solution distribuée minimale avant production. Ne pas désactiver la protection pour simplifier.

### T14. SEO engineering (MOD-007)

#### Répartition code / CMS — décision proposée

Le code possède les règles de rendu, canonical, robots, sitemap, pagination, redirections, indexation et JSON-LD. Payload possède les titres, descriptions, textes, FAQ, alt et images OG des contenus qu'il administre. Pour les neuf landing pages catégories V5, les contenus éditoriaux, FAQ et métadonnées spécifiques sont définis dans le code (MOD-002.A.R1) ; Payload conserve les données et médias produits et les statuts. Il en va de même pour les 92 fiches produits V5.1 (MOD-002.A.R2, architecture hybride du 23/12/2026) : introduction, description et applications, FAQ, title et meta description dans le code ; identité, taxonomie, relations techniques, produits associés, collections, images et images OG dans Payload. Un contrôle éditorial d’indexation peut être exposé avec validation ; pas de canonical arbitraire ni injection de JSON-LD libre. Générer les métadonnées et le HTML à partir de la même projection publiée, mutualiser les lectures et mettre en cache le résultat. Invalider les pages et métadonnées concernées lors des modifications. Aucun appel CMS côté navigateur pour le SEO initial. Pas de plugin SEO obligatoire ; préférer champs natifs et fonction centralisée. Mesurer cache, requêtes et CWV avant de conclure à un impact négligeable.


Référence : https://github.com/IbramDawwaGmbH/search-central-live-2026-knowledge-base et fichier `seo-scope.md` (source communautaire, pas documentation officielle Google). Le fichier insiste notamment sur l'audit HTML rendu et l'utilité humaine. Documentation officielle https://developers.google.com/search/docs prioritaire. Audit exhaustif du dev kit non réalisé ; ne pas déclarer conformité intégrale. Pas de dépendance logicielle à cette base.

| Exigence P0 | Acceptation / contrôle |
|---|---|
| Crawl et rendu | contenu principal, liens href, titres et CTA visibles dans HTML rendu sans interaction ; comparer HTML initial/rendu |
| Indexation | pages publiées utiles en 200, canonical cohérente, sitemap uniquement URLs canoniques indexables ; brouillons exclus |
| Preview/admin | protection authentifiée des previews ; admin et API non indexables ; robots.txt n'est pas une protection d'accès |
| RFQ et catalogue interactif | HTML initial avec liens produits natifs, contenu utile et pagination crawlable ; sélection client sans URL indexable ni duplication de pages ; /demande-de-devis non indexable et exclue du sitemap ; préserver les canonicals, gate de lancement et objectifs CWV. |
| Facettes | stratégie explicite : pages sélectionnées utiles indexables, combinaisons non destinées à indexation contrôlées ; noindex doit rester crawlable pour être lu |
| Pagination | liens HTML vers pages suivantes, URL distincte et canonical propre ; pas d'infinite scroll seul |
| Erreurs/redirections | 404/410 réelles, pas de soft 404 ; 301/308 vers équivalent pertinent |
| Métadonnées | title/description uniques et utiles, OG, lang=fr, canonical absolue, pas de hreflang artificiel |
| Maillage | breadcrumbs, catégories, produits associés, collections contextuelles ; pas de pages orphelines |
| Schema | Organization/BreadcrumbList/Product ou autres seulement si éligibles et fidèles au contenu visible ; aucun Offer/prix/avis inventé |
| Images | alt descriptif pertinent, src crawlable, dimensions, pas de texte essentiel uniquement dans image |
| Qualité | intention distincte, contenu utile validé, pas de doorway, pages massives ou promesses non vérifiées |
| Monitoring | GSC sitemap, inspection URL, couverture, CWV ; vérification après publication |

P1 : visibilité dans recherches enrichies/IA par contenu utile et extractible, sans promesse de classement. Vidéo/international uniquement si besoin futur. Contrôles SEO ciblés dans la validation de déploiement, pas de pipeline complexe. Vérifier robots et sitemap sur domaine réel avant lancement.

### T15. Commercial performance tracking

Deux KPI prioritaires (arbitrage du 20/12/2026) : trafic organique et leads. Trafic organique : Google Search Console et GA4. Leads : demandes de devis enregistrées dans l'admin (référence unique `DV-…`, page d'arrivée et domaine d'origine) et événement `generate_lead`. Consentement selon obligations ; consolidation mensuelle manuelle. Ne pas attribuer un mot-clé précis à un acheteur à partir de GSC agrégé. Hors périmètre : taux de closing, chiffre d'affaires, marge contributive, rapprochement des ventes, calcul de rentabilité, tableau de bord propriétaire et attribution avancée.

GA4/GTM unique et Consent Mode v2 conservés. Conserver view_item, quote_started et generate_lead (une fois après succès serveur). Retirer les événements du configurateur du nouveau parcours sans effacer l'historique. Événements RFQ de sélection et consultation à spécifier et valider séparément avant publication GTM. Aucun PII ni contenu de demande dans analytics. CRO manuel sur données réelles.

#### WhatsApp (MOD-015) — différé

Différé intégralement le 20/12/2026 : Printcom.ma est lancé sans WhatsApp. Bouton, intégration WhatsApp Business, webhooks et tracking associé sont reportés ; ce module n'est plus un prérequis au lancement. Exigences conservées pour une reprise éventuelle : bouton fixe bas droite, accessible, responsive, ne masquant pas CTA, formulaire, consentement ou navigation. Numéro officiel à fournir, lien wa.me et message prérempli neutre. Un clic ne prouve pas l'envoi. Exigence de messages réellement envoyés : solution proposée WhatsApp Business Platform, webhook de réception vérifié, déduplication par ID message, référence opaque dans le texte prérempli pour rapprochement avec clic (attribution perdue si référence supprimée). Aucun tracking de conversations non attribuables comme conversion du bouton. Vérifier accès compte, fournisseur, coûts, consentement et signature webhook avant implémentation. Construire le composant et événement clic en preview ; ne pas considérer MOD-015 satisfait ni activer publiquement le bouton sans validation du mécanisme de mesure demandé. Pas de CRM WhatsApp propriétaire.

### T16. Localisation et conformité

Français uniquement, devise MAD pour futurs usages commerciaux, aucun prix public. Locale fr-MA proposée, fuseau Africa/Casablanca pour affichage métier, dates stockées de manière non ambiguë. Préparer templates confidentialité, cookies, mentions légales et conditions commerciales. Validation humaine des obligations marocaines (notamment loi 09-08, formalités CNDP applicables, transferts internationaux, sous-traitants, conservation, droits des personnes, fiscalité). Ne pas prétendre conformité juridique sans revue. Bloquer scripts non essentiels avant consentement lorsque requis, permettre retrait, minimiser données et durée de conservation. Définir procédure d'accès/suppression et contacts avant lancement. Aucun texte légal fictif en production.

### T17. QA minimale et exploitation

Pas de suite E2E obligatoire, pas de couverture arbitraire, pas de pipeline bureaucratique. Typecheck et build production obligatoires ; lint ciblé si configuré. Tests automatisés simples pour règles RFQ et accès si utiles. Contrôles manuels ciblés sur preview :

| Parcours | Critère |
|---|---|
| Catalogue | 4/3/2 cartes, filtres, pagination, recherche, liens et état vide |
| Produit | options valides, retour, résumé, rejet serveur des combinaisons invalides |
| Devis | succès persistant, erreur récupérable, double clic sans doublon, données privées |
| CMS | édition, publication/dépublication, cache actualisé, brouillon inaccessible |
| Sécurité | accès anonyme refusé aux données privées, rate limit réellement déclenché, secrets absents |
| SEO | HTML rendu, canonical, sitemap, robots, 404, absence de prix/schema fictif |
| UX | clavier, mobile, focus, contraste, bandeau de consentement sans obstruction |
| Performance | Lighthouse et waterfall représentatifs, absence de régression injustifiée |

Monitoring natif Vercel/Neon : erreurs, latence, consommation DB/stockage, limites et alertes disponibles. Configurer budget/alertes si forfait le permet. Incident : vérifier logs, isoler changement, rollback code si compatible DB, restaurer données uniquement après décision humaine. Pas de promesse de disponibilité chiffrée sans contrat.

### T18. Roadmap et gates

1. Foundation : starter compatible, GitHub, Vercel preview protégée, Neon isolé, Payload admin, Blob, secrets, build, WAF. Gate : admin fonctionnel et persistance vérifiée, protections testées.
2. CMS : schéma minimal, taxonomie seed brouillon, relations, médias, publication et invalidation. Gate : propriétaire peut éditer sans code ; satisfaire également le gate MOD-016 de T8.
3. Frontend : tokens, navigation, catalogue, templates produit/collections/expertises, catalogue interactif et devis unifié. Gate : parcours complet en preview sans prix. Tokens exacts requis pour validation visuelle.
4. Readiness : SEO, performance, sécurité, tracking, contrôles ciblés. Gate : critères techniques vérifiés, réserves explicites.
5. Business & editorial (recentrée le 20/12/2026) : design system et UI/UX, contenus commerciaux, légal et conformité, « À propos de nous », homepage et Expo, préparatifs techniques du lancement ; Commercial Operations conservé tel quel ; ressources (MOD-012/013) et WhatsApp (MOD-015) différés le 20/12/2026. Gate : validation humaine avant mise en production commerciale.

Pas de calendrier contractuel. Respecter les gates et l’autorisation explicite avant chaque phase ; ne pas développer Dolibarr ni les modules différés. Les phases 1–4 peuvent avancer avec données de test privées, sans inventer de contenu commercial. Le lancement ne doit pas exposer des pages incomplètes.

### T19. Contrat agent IA et documentation

README : démarrage, variables, déploiement, restauration et dépannage minimal. AGENTS.md : respecter ce CDC, ne pas ajouter de dépendance sans besoin, ne pas inventer de données, ne pas toucher production sans approbation, signaler décisions et blocages. SPECIFICATION.md : le CDC maître comme source normative unique. .env.example : noms de variables, aucun secret. Workflow : demande en langage naturel → changement limité → build/contrôles → preview → validation propriétaire → production. Ne pas déclarer un test passé sans l'avoir exécuté. Ne pas demander au propriétaire d'exécuter des opérations destructives. Pas de rapports répétitifs.

## Partie V — Arbitrages humains et lancement

| Domaine | Déjà décidé | À décider après construction |
|---|---|---|
| Pricing & Transaction | Aucun prix public | Politique tarifaire, minimums, paiement, fiscalité, éventuel modèle futur |
| Commercial Operations | Devis, Dolibarr différé | Délais, livraison, zones, traitement, réclamations, BAT, fichiers, capacités |
| Content & Copywriting | Français ; ressources différées, hors Payload (20/12/2026) | Textes, offres, preuves, structure et contenus « À propos de nous », homepage et Expo en dernier |
| Legal & Localization | Français, MAD, conformité marocaine | Textes, fiscalité, formalités, cookies, sous-traitants, conservation et droits |

Le socle peut être construit avec données de test privées. Le lancement commercial nécessite validation humaine des contenus, capacités, règles métier et conformité. Ne pas publier de pages vides ou de fausses offres. WhatsApp est différé (MOD-015) : s'il est repris, vérifier le numéro et le mécanisme d'attribution des messages avant activation publique ; les clics ne sont pas des messages.

### Arbitrages du propriétaire (20/12/2026)

| Arbitrage | Décision |
|---|---|
| WhatsApp (MOD-015) | Lancement sans WhatsApp. Bouton, intégration WhatsApp Business, webhooks et tracking associé reportés intégralement ; plus un prérequis au lancement |
| WhatsApp dans la liste « Ma demande » (23/12/2026) | Reprise partielle de MOD-015 à la demande du propriétaire : le CTA secondaire de la liste RFQ devient « Continuer sur WhatsApp » (remplace « Continuer ma sélection » de la hiérarchie T7 ; le formulaire garde son lien de retour au catalogue). Lien wa.me avec message prérempli neutre (produits et quantités de la liste, aucune donnée personnelle), numéro officiel à fournir par le propriétaire. Ni WhatsApp Business Platform, ni webhook, ni bouton flottant, ni suivi : un clic ne prouve pas l'envoi et ne crée aucun lead ; l'événement de clic reste à spécifier (T15). Le reste de MOD-015 demeure différé |
| Fiche produit V5.1 (23/12/2026) | Architecture approuvée par le propriétaire (MOD-002.A.R2) : huit sections ordonnées, grille Bento technique à la place des carrousels techniques imbriqués, sections vides omises, FAQ juste avant le pied de page. Section 04 « offre commerciale partagée » : composant Brand Value existant conservé, sans modification éditoriale ni nouveau bloc commercial (décision du propriétaire du 23/12/2026, remplacée le même jour par le Shared Commercial Offer, voir ci-dessous). Intégration technique clôturée sur la preview le même jour ; validation finale SEO et Core Web Vitals après intégration des contenus et des visuels. Champs additifs `intro` et `faq` ; aucun contenu des 92 produits généré, aucune capacité technique inventée ; aucun changement GA4/GTM |
| Fiches produits : architecture hybride (23/12/2026) | Décision du propriétaire : même principe que les pages familles. Textes éditoriaux des 92 fiches (introduction, description et applications, FAQ, title, meta description) intégrés à l'identique depuis le fichier validé, dans Git (`src/lib/product-content/`), indexés par slug ; identité, taxonomie, supports, matières, finitions, technologies, produits associés, collections, images et images OG dans Payload. Rendu public sans dépendance aux champs éditoriaux de Payload, conservés sans suppression ni changement de schéma. Produit sans contenu dans Git : affiché, non indexable. Colonnes techniques du fichier non importées (texte libre hors taxonomie, rapprochement à valider) ; produits associés importés ensuite (voir ci-dessous) ; visuels reportés. Contrôlée sur la preview le 23/12/2026 (92 fiches conformes au fichier validé). Aucun changement GA4/GTM, aucune fusion en production |
| Référentiel technique V2 (23/12/2026) | Décisions du propriétaire : questionnaire de validation par famille (G1 à G17, E1 à E22) ; T1 A, libellés Papier offset, Papier texturé, Papier recyclé (identifiants et slugs inchangés, anciens libellés en synonymes) ; T2 B, relation « Carton compact (adapté au contact alimentaire, sous réserve documentaire) » des Boîtes alimentaires non importée tant que Printcom n'a pas fourni le justificatif, mention au registre ; R1 référentiel de 91 termes ; R2 champs `variants` et `technicalDetails`, groupe Façonnage, migration additive ; R3 grille « Terme — variantes (conditions) » et JSON-LD limité aux matières sans condition ; R4 import idempotent des 558 relations validées ; R5 publication des termes reliés à une fiche publiée par l'administrateur, cinq termes publiés sans fiche conservés publiés après vérification de leurs dépendances (aucune ; décision du propriétaire du 23/12/2026), aucune suppression. Le référentiel `docs/proposition-taxonomie-technique-v2.md` devient la référence canonique (Partie III §11). Mise en œuvre sur la preview uniquement ; aucun changement en production, aucune fusion dans `main`, aucun changement GA4/GTM ; contenus éditoriaux, architecture V5.1 et Shared Commercial Offer inchangés. Chantier clôturé le 23/12/2026 sur la preview, après la correction des filtres du catalogue ; décisions validées non rouvertes ; améliorations non bloquantes reportées au backlog post-lancement (README) |
| Fiches produits : offre commerciale, produits associés, termes techniques (23/12/2026) | Décisions du propriétaire : section 04 = Shared Commercial Offer propre aux 92 fiches (texte approuvé, CTA « Obtenir mon devis » avec produit présélectionné, CTA secondaire « Envoyer ma demande par e-mail » vers sales@printcom.ma), à la place du Brand Value, qui reste inchangé sur les pages familles ; 276 produits associés du fichier validé importés dans Payload (migration de données `phase05_related_products`, fiches aux produits associés vides seulement) ; table de correspondance des termes techniques préparée (`docs/correspondance-termes-techniques.md`), sans import ni création de terme avant validation. Architecture V5.1, textes, métadonnées, FAQ et autres sections inchangés. Aucun changement GA4/GTM, aucune fusion en production |
| Bandeau d'annonce commerciale (23/12/2026) | Ajout approuvé par le propriétaire, disposition inspirée de la référence fournie (texte à gauche, bouton à droite ; bouton sous le texte sur mobile). Texte : « Vous n’avez ni le temps ni la tête à configurer vos impressions ? On vous facilite la tâche. Envoyez-nous simplement vos besoins par e-mail. » CTA « Envoyer ma demande » vers `mailto:sales@printcom.ma`. Sur toutes les pages publiques, au-dessus de la navigation : visible à l'arrivée, masqué en descendant, réaffiché en remontant ou quand le clavier y place le focus ; navigation principale et barre Print restent fixes ; sans décalage de mise en page ; mouvement réduit respecté ; tokens provisoires et Rubik. Simple lien e-mail : aucune demande créée dans l'admin, aucun événement GA4/GTM, hiérarchie CTA et workflow de devis inchangés. Suit l'interrupteur de lancement comme le devis : local et previews, en production seulement après l'autorisation de lancement. Validé par le propriétaire sur la preview le 23/12/2026 |
| Valeur de marque des pages familles (23/12/2026) | Le texte approuvé par le propriétaire pour la section 4 de MOD-002.A.R1 est conservé tel quel : « Vous connaissez votre besoin. Nous connaissons l’impression. », « Simplifions vos achats d’impression. » (remplace « Simplifiez vos achats d’impression avec Printcom. »), trois piliers et quatre valeurs. Le positionnement « Tout ce dont votre entreprise a besoin d’imprimer. » n'est pas affiché dans cette section |
| Catalogue, colonnes fixes (23/12/2026) | Sur desktop, filtres et liste « Ma demande » restent fixes pendant le défilement ; seuls les produits défilent ; défilement interne si une colonne dépasse la hauteur de l'écran |
| Collections (23/12/2026) | Décisions du propriétaire : C1 B, le lancement exige au moins une collection complète, les autres restent en brouillon jusqu'à ce qu'elles soient prêtes, puis l'administrateur les publie ; Brand Activation reste en brouillon. C2 A, les quatre collections vides publiées en production repassent en brouillon, sans suppression et de façon réversible, chacune étant republiée une fois complète ; exécuté le 23/12/2026 sur accord explicite du propriétaire (nouvelle version brouillon de chaque collection, historique conservé, sauvegarde Neon `backup/main-avant-c2-collections-2026-12-23`). C3 A, textes livrés dans un fichier validé, intégré à l'identique dans le code et relu sur la preview ; offres, bundles, produits, dates, médias et statuts de publication dans Payload. C4 A, règle d'indexation « publiée et contenu validé ». Précision du même jour : chaque collection a sa propre landing dédiée, codée dans Git, avec sa structure, sa direction artistique et sa stratégie commerciale ; les huit sections mises en œuvre ne sont pas un gabarit obligatoire ; composants réutilisables et mécanismes de publication, d'indexation et de devis conservés ; aucun champ ni migration supplémentaire. Architecture de référence du 23/12/2026 (mission du propriétaire, remplace l'attente du brief pour le socle technique seulement) : socle réutilisable des landings, huit sections de référence non imposées, offres en cartes statiques avec packs et devis contextualisé (offre transmise par `?offre=`, sans champ ni migration), catalogue contextuel en carrousel, e-mail `sales@printcom.ma`, registre des landings dédiées ; aucun contenu de collection rédigé, aucune offre, aucun visuel ni aucune promesse inventés ; première landing dédiée (Ramadan) après son brief commercial et UI/UX et ses contenus validés (T10). Visuels administrables (décision du 23/12/2026) : ressources visuelles dans la médiathèque existante, composition et direction artistique dans Git ; deux ajouts additifs et facultatifs validés par le propriétaire, « Visuel de l'offre » (`offers.image`) et « Visuels de la landing » (`visuals`, emplacements stables indépendants des titres), migration `phase05_campaign_visuals` sans modification ni suppression de données, médias référencés protégés, lazy loading hors hero, crédit affiché quand il est renseigné (T10). Droits des médias (décision du 23/12/2026) : `credit` = mention d'attribution publique, `rightsNote` = droits et licence internes, lisible par l'équipe seulement, migration additive `phase05_media_rights_note`, sans reprise automatique des anciens crédits (T10). Briefs éditoriaux des quatre landings (23/12/2026) : intégrés à l'identique sur la preview, collections en brouillon, compositions commerciales, dates et droits des visuels en attente de validation, rien d'inventé (T10). Aucun page builder ni refonte du CMS. Preview uniquement pour le code ; aucune fusion dans `main` |
| Catalogue, filtres utiles (23/12/2026) | Les filtres Supports, Finitions et Usages n'affichent que les termes publiés reliés à au moins un produit publié ; calcul dynamique, sans liste d'exclusion codée ; termes, statuts, identifiants et slugs inchangés ; filtre Famille inchangé |
| Collections, relecture des landings (24/12/2026) | Le propriétaire déclare conforme la relecture des quatre landings des briefs (Ramadan V7, Nouvel An amazigh, Brand Activation et Coupe du monde V1) sur la preview déployée : huit sections, textes identiques aux briefs, offres et packs propres à chaque collection, accroches, FAQ et CTA de devis contextualisés. Publication sur la base de la preview seulement ; en production, les quatre collections restent en brouillon, sans offre. Restent à valider avant toute publication en production : compositions commerciales (offres et packs proposés), dates, visuels et droits, conditions propres à chaque brief (relecture culturelle du Nouvel An amazigh, compétition et droits de la Coupe du monde, Brand Activation en brouillon jusqu'à validation commerciale). Contenus [DÉMO] en brouillon sur les previews, jamais visibles sur le site ; adresse de relecture : celle de la branche de travail. Chantier d'intégration des landings clôturé le 24/12/2026 par le propriétaire ; la validation porte uniquement sur la conformité des landings ; validation commerciale des offres et packs, dates, visuels et droits traités ultérieurement ; quatre collections conservées en l'état : publiées sur la preview, en brouillon en production ; aucune publication en production |
| Homepage V7 (24/12/2026) | Chantier ouvert par le propriétaire après la clôture des landings Collections ; lève la suspension de MOD-002.D pour l'architecture de la homepage. Sources de référence transmises le même jour et versionnées : contenu éditorial verrouillé (`docs/homepage-v7/editorial.md`, intégré sans reformulation ni suppression), spécifications Technical SEO V7 (`docs/homepage-v7/technical-seo.md`, spécifications de travail) et Marketing Angle Research Paper (`docs/homepage-v7/marketing-angle-research-paper.md`, étude conceptuelle, validation empirique en attente, contexte seulement). Architecture hybride : textes dans le code (`src/lib/home-content/`), familles, collections publiées et visuels dans Payload. Sept sections (Hero, familles, Brand Value, Print & Expo, collections, conversion, FAQ) et pied de page global ; layouts du brief proposés pour évaluation en preview, sans validation graphique, sauf les familles, en carrousel (décisions du propriétaire du 24/12/2026, remplacent la grille 3 × 3 : cartes entières, défilement automatique lent en boucle, flèches et pagination, bouton d'arrêt, pause au survol et au focus, aucun défilement automatique si les animations sont réduites ; liens natifs dans le HTML initial) ; pistes Corporate Serious, Swiss Style et Apple-inspired exploratoires. Aucun configurateur ; parcours de devis multiproduit et e-mail direct conservés. Collections : seules les collections publiées et complètes, section masquée sans collection, aucune publication pour la remplir. « Découvrir Print » vers `/catalogue` tant que `/print` n'existe pas ; « Découvrir Expo » sans lien tant que `/expo` n'est pas public, aucune page Expo créée, arbitrage avant le lancement. Aucun contenu rédigé par l'agent ; `noindex` et règles de lancement inchangés ; aucun changement de schéma, GA4 ou GTM ; aucune publication en production. Suivi de l'intégration, écarts et décisions ouvertes : `docs/homepage-v7/integration.md` Clôture du 24/12/2026 (décision du propriétaire) : recette limitée aux vérifications fonctionnelles essentielles (navigation et liens, carrousel, CTA et parcours RFQ, FAQ, responsive, SEO technique), aucun défaut bloquant ; chantier clôturé sur la preview ; refonte graphique et interactive reportée à la fin du projet ; défauts mineurs documentés dans `docs/homepage-v7/integration.md` ; aucune publication en production. |
| Ressources (MOD-012/013) | Artwork & Prepress et Commercial Operations reportées jusqu'à leur préparation éditoriale ; non gérées dans Payload ; aucun modèle CMS, page publique, navigation, template ni migration ; contenus fournis et intégrés plus tard par le propriétaire |
| Institutional Layer (MOD-002.B) | « À propos de nous » remplace la page Expertises ; structure éditoriale et contenus définis séparément ; taxonomies techniques et relations techniques du catalogue conservées ; aucune suppression de donnée CMS sans autorisation Locked Baseline V5 du 24/12/2026 (décisions du propriétaire) : Architecture V5, Editorial V3 et Technical SEO V1 verrouillés, versionnés dans `docs/a-propos/` ; positionnement 50 % Print / 50 % Expo ; ID 027, 030 et 048 = modèles de composants de validation sociale, pas des produits ; sections 05 et 07 construites et masquées sans données authentiques, aucune nouvelle collection ; noms des transporteurs en texte et secteurs sans icônes acceptés provisoirement ; aucune route supplémentaire, liens vers les pages indisponibles différés ; canonical `https://printcom.ma/a-propos` du référentiel, écart avec la convention globale documenté sans modifier les autres pages ; GCC mentionnée dans le texte, sans `parentOrganization` ; intégration en preview, chantier ouvert jusqu'à la validation de la preview par le propriétaire. Clôture du 24/12/2026 (validation visuelle de la conformité structurelle de la preview) : baseline définitive Architecture V5, Editorial V3, Technical SEO V1 et positionnement 50 % Print / 50 % Expo ; mode de validation structurelle conservé exclusivement en preview ; éléments reportés, non résolus, traités dans leurs chantiers respectifs : médias, icônes Streamline, logos des transporteurs, preuves sociales, témoignages, pied de page global, CTA Expo et Contact, écart de LCP mobile en laboratoire (`docs/a-propos/integration.md`, « Clôture du chantier »). |
| Transition vers le chantier Expo (24/12/2026) | Préparée à la clôture du chantier « À propos », à la demande du propriétaire (`docs/expo/preparation.md`) : cadre du CDC, liens Expo en attente (homepage et « À propos »), éléments attendus pour l'ouverture. MOD-004 reste en vigueur : aucune route, aucun contenu ni configurateur Expo avant l'ouverture explicite du chantier par le propriétaire avec ses référentiels verrouillés. |
| Landing Expo V5 (24/12/2026) | Chantier ouvert par le propriétaire (mandat « Implémentation Expo Landing Page V5 », `docs/expo/landing-v5.md`, source de vérité). Architecture validée : dix sections dans l'ordre (Commercial Hero, Commercial Solutions, Scope of Services, Use Cases, Brand Value, Portfolio, Cross-selling Print × Expo, Commercial Conversion, FAQ, Global Footer), sans Project Process. Contenu provisoire : textes du mandat intégrés à l'identique (H1 et title provisoires) ; textes absents du mandat non rédigés, « à fournir » dans le seul mode de validation structurelle (décision du 24/12/2026, « Emplacements à fournir »). Rendu public limité aux sections complètes ; Portfolio sans réalisation documentée et FAQ sans réponses masqués. Une seule landing, aucun configurateur, catalogue de stands, prix public, taxonomie, collection ni migration. Devis unifié existant avec contexte Expo (`?univers=expo`, page d'origine `/expo`). JSON-LD WebPage, Service et BreadcrumbList reliés aux entités du layout, sans Offer. Preview seulement : `/expo` en 404 et liens Expo de la homepage et d'« À propos » sans lien en production jusqu'à la validation des contenus (`EXPO_VALIDATED`, PR avec accord du propriétaire). Éléments différés : textes à fournir, réalisations, médias, icônes Streamline, accès Expo dans la navigation globale. Suivi : `docs/expo/integration.md`. |
| Landing Expo — baselines définitives (25/12/2026) | Le propriétaire valide l'Editorial V2 (`docs/expo/editorial-v2.md`, versionné à l'identique) comme baseline éditoriale définitive de Printcom Expo et confirme le périmètre des prestations commerciales qu'il présente. Baselines définitives : Architecture V5 (`docs/expo/landing-v5.md`), Editorial V2, Technical SEO V1 actualisé avec les métadonnées V2 (title, meta description, Open Graph, canonical `https://printcom.ma/expo`). Textes intégrés mot pour mot (test de correspondance exacte), placeholders éditoriaux supprimés ; Portfolio masqué publiquement tant qu'aucune réalisation documentée et autorisée n'est disponible ; accès « Expo » activé dans la barre globale en preview (T7) ; architecture, JSON-LD (WebPage, Service, BreadcrumbList, sans Offer, avis, LocalBusiness ni FAQPage), devis unifié avec contexte Expo et Launch Gate inchangés. Aucun Google Business Profile. Preview seulement : `/expo`, l'accès de la barre globale et les liens Expo de la homepage et d'« À propos » absents ou sans lien en production tant que `EXPO_VALIDATED` vaut `false` (PR avec accord du propriétaire). Éléments différés : réalisations, médias, icônes Streamline, image Open Graph et carte Twitter, design system et UI/UX définitifs ; écart de LCP mobile en laboratoire consigné pour l'audit final. Chantier clôturé le 25/12/2026 (ligne suivante). Suivi : `docs/expo/integration.md`. |
| Clôture du chantier Expo (25/12/2026) | Le propriétaire valide visuellement la landing Expo sur la preview (code `ab78d83`) et clôture le chantier pour le périmètre actuel de construction du socle fonctionnel, éditorial et technique. Baseline définitive : Architecture V5, Editorial V2, Technical SEO V1 actualisé avec les métadonnées V2. Mode de validation structurelle conservé exclusivement hors production. Éléments reportés, non résolus, traités dans leurs chantiers respectifs : réalisations documentées et autorisées du Portfolio, médias, icônes Streamline, image Open Graph et carte Twitter, design system et UI/UX définitifs, pied de page global, écart de LCP mobile en laboratoire (audit final). Ouverture en production (`EXPO_VALIDATED`) seulement par une PR, avec l'accord du propriétaire. Aucune modification fonctionnelle, graphique, de production ni GA4/GTM à la clôture. Points ouverts : `docs/expo/integration.md`. |
| Expo, confirmation de clôture et lancement global (25/12/2026) | Le propriétaire confirme la clôture structurelle du chantier Expo. Nombre de H3 de la landing : 26 hors Portfolio et navigation globale ; l'instruction technique de l'Editorial V2 (« 22 H3 ») est corrigée dans `docs/expo/editorial-v2.md`, sans changement de rendu. Aucune ouverture d'Expo en production à ce stade : le lancement sera global (`EXPO_VALIDATED` passe à `true` dans la PR de lancement, avec l'accord du propriétaire). |
| Commercial & Operational Foundation (25/12/2026) | Chantier ouvert par le propriétaire, en commençant par la page Contact (`/contact`, T6). Analyse préalable seulement (`docs/contact/etat-des-lieux.md`) : cadre du CDC, points de contact disponibles, parcours de devis, composants réutilisables, contraintes et décisions attendues. Aucune construction avant validation de l'architecture et du contenu éditorial. Règles applicables : preview exclusivement, design et médias différés, aucun nouveau système de gestion commerciale, aucun merge dans `main`, aucune modification GA4/GTM ; ressources Commercial Operations (MOD-012/013) toujours différées sauf levée explicite. |
| Page Contact, formulaire (25/12/2026) | Option A retenue par le propriétaire : aucun formulaire sur `/contact` ; liens natifs vers `/demande-de-devis`, qui reste la page de capture unique, et vers les adresses e-mail confirmées. Aucune nouvelle surface d'envoi, règle WAF ni donnée collectée sur la page ; moteur de devis inchangé. Architecture, contenu éditorial et coordonnées à publier restent à valider avant construction. |
| Page Contact V1 (25/12/2026) | Baselines du propriétaire versionnées à l'identique dans `docs/contact/contact-v1.md` : Architecture V1 (01 Contact Hero, 02 Contact Channels en grille 2 × 1, une colonne sur mobile, 03 Commercial Conversion, 04 pied de page global), Editorial V1 (textes intégrés mot pour mot) et Technical SEO V1 (title, meta, Open Graph, canonical `https://printcom.ma/contact`, 1 H1, 2 H2, 2 H3, ContactPage et BreadcrumbList reliés aux entités existantes, aucun LocalBusiness ni donnée de contact non validée ; Launch Gate, sitemap après le lancement global). Décisions fonctionnelles : option A confirmée, le devis existant reste l'unique formulaire commercial ; `sales@printcom.ma` pour les demandes commerciales, devis et projets Print & Expo, `contact@printcom.ma` pour les informations générales et demandes administratives ; Contact dans la navigation globale, lien prévu dans le pied de page définitif ; « Nous contacter » d'« À propos » vers `/contact` ; droits des personnes réservés aux pages légales après validation juridique ; aucun téléphone, adresse, horaire, numéro WhatsApp, réseau social, carte ni Google Business Profile ; modèle, statuts et traitement des demandes inchangés. Délivrabilité des deux adresses à vérifier avant le lancement. Intégrée en preview le 25/12/2026, clôturée le même jour après validation visuelle du propriétaire (`docs/contact/integration.md`). |
| Clôture du chantier Contact (25/12/2026) | Page Contact validée visuellement par le propriétaire sur la preview ; chantier clôturé. Baseline définitive : Architecture V1, Editorial V1, Technical SEO V1 (`docs/contact/contact-v1.md`). Aucune publication en production : mise en production avec le lancement global. Éléments reportés, traités dans leurs chantiers : lien Contact du pied de page définitif, délivrabilité des deux adresses avant le lancement, `contactPoint` éventuel, favicon, design system, icônes, médias et image Open Graph, droits des personnes dans les pages légales (`docs/contact/integration.md`). |
| RFQ Commercial Qualification (25/12/2026) | Deuxième étape du Commercial & Operational Foundation, ouverte par le propriétaire. Analyse en lecture seule (`docs/rfq/qualification-etat-des-lieux.md`) : données collectées, modèle de la collection des demandes, neuf statuts et transitions, parcours dans l'admin, écarts avec le CDC, distinction entre fonctionnalités implémentées et procédures commerciales internes à définir hors site. Objectif : qualifier les demandes sans augmenter la friction d'achat ni imposer de spécifications techniques au client. Aucun nouveau CRM, ERP, formulaire, scoring automatisé ni workflow complexe ; aucune modification du code, du schéma ni des statuts avant validation ; décision de l'étape 2 et report de MOD-012/013 inchangés sauf levée explicite. Preview exclusivement, aucun merge dans `main`, aucune modification de la production ni de GA4/GTM. |
| RFQ Commercial Qualification, ajustements ciblés (25/12/2026) | Le chantier n'est pas limité aux procédures hors site : étude d'ajustements ciblés du RFQ existant autorisée, sans transformer Payload en CRM. Cinq axes étudiés (`docs/rfq/ajustements-cibles.md`) : définition opérationnelle des neuf statuts sans en ajouter ; notes commerciales internes et causes de perte ; enregistrement manuel des demandes reçues par e-mail, canal de réception distinct de la source d'acquisition ; réexamen de D8 ; simplification des champs de contexte du formulaire et parité preview/production. Doctrine : réduire l'effort du client sans réduire la rigueur commerciale. Aucun CRM, ERP, scoring, pipeline supplémentaire ni automatisation complexe. Conservation des données : chantier juridique ; nettoyage des demandes de test : chantier de lancement. Aucune modification du code, du schéma, des données ni des statuts avant arbitrage ; D8, T9 et la décision de l'étape 2 restent en vigueur jusqu'à décision. |
| RFQ Commercial Qualification, arbitrages (25/12/2026) | Principe des ajustements ciblés validé (`docs/rfq/ajustements-cibles.md` § 7, plan `docs/rfq/plan-implementation.md`). Administration : neuf statuts conservés, définitions et transitions documentées sans workflow logiciel ; « Gagné » = devis accepté, sans assimilation automatique à une commande exécutée ni à un chiffre d'affaires réalisé ; notes commerciales internes ; cause de perte obligatoire au statut Perdu (Prix, Délai, Faisabilité technique, Concurrent retenu, Conditions commerciales, Projet abandonné, Absence de réponse, Autre, Inconnue) ; saisie manuelle des demandes reçues par e-mail ; canal de réception, source d'acquisition déclarée (Google, LinkedIn, Prospection directe, Recommandation, Client existant, Autre, Inconnue) et attribution technique existante distingués. Formulaire public : état des fichiers simplifié (fichiers prêts, en préparation, besoin d'accompagnement, indéterminé) ; Gabarit requis et BAT requis conservés comme informations internes ; tranches de quantité supprimées, quantités facultatives par produit et besoin libre conservés ; délai simplifié (Pas de date définie, Dès que possible, J'ai une date précise) avec date souhaitée facultative ; aucun champ obligatoire ajouté ; données et relations existantes préservées ; parité fonctionnelle preview/production. D8 : principe d'une notification interne vers `sales@printcom.ma` autorisé, sans donnée personnelle ni e-mail automatique au prospect, après étude de compatibilité (messagerie Titan Email, SMTP depuis Vercel). Ces décisions amendent la ligne de l'étape 2 (traitement des demandes conservé tel quel) pour ces seuls points ; T8, T9, T15 et la note d'usage des tags de la Partie III seront mis à jour à la mise en œuvre, D8 au lot de notification. Aucun CRM, ERP, scoring, historique complexe ni automatisation commerciale. Aucune modification du code ni des données avant validation du plan ; preview exclusivement, aucun merge dans `main`, aucune modification de la production ni de GA4/GTM. |
| RFQ Commercial Qualification, plan validé et corrections (25/12/2026) | Plan d'implémentation validé (`docs/rfq/plan-implementation.md`) et lot 1 lancé sur la preview, avec deux corrections. Cause de perte : obligatoire au statut Perdu ; la dernière cause renseignée est conservée quand la demande quitte ce statut et n'est comptée comme perte active qu'au statut Perdu. Canal de réception des demandes existantes : non renseigné lorsque leur origine ne peut pas être établie, sans attribution systématique de « Formulaire du site » ; toute nouvelle demande reçoit un canal. Points résiduels validés : « À préciser » conservé comme absence de réponse, date souhaitée bornée à trois ans (borne technique), les 13 tags de statut fichier, quantité et délai deviennent la qualification interne de l'équipe sans suppression, canal attribué automatiquement. Lot 2 (notification Titan) soumis à une validation séparée. Aucune modification de la production, de GA4/GTM ni merge dans `main`. |
| RFQ Commercial Qualification, lot 1 mis en œuvre (25/12/2026) | Lot 1 intégré sur la branche de travail, preview uniquement. Migration additive `phase05_rfq_qualification` : sept colonnes facultatives sur les demandes, aucune donnée existante modifiée, aucun remplissage (canal vide pour les demandes existantes). Formulaire public : statut fichier, délai et date souhaitée (T9) ; anciens tags de contexte retirés du formulaire, conservés pour la qualification interne. Administration : cause de perte (obligatoire au statut Perdu, contrôlée par le serveur, conservée ensuite), canal de réception (automatique, immuable), source déclarée, notes internes ; champs internes réservés à l'équipe par l'accès du champ, ignorés par l'endpoint. Guide de traitement : `docs/rfq/guide-traitement.md`. T8, T9, T15 et la note des tags de la Partie III mis à jour ; D8 inchangée jusqu'au lot 2 (notification), soumis à une validation séparée. Aucune modification de la production, de GA4/GTM ni merge dans `main`. |
| RFQ Commercial Qualification, recentrage (25/12/2026) | Décision du propriétaire : périmètre du RFQ recentré sur les responsabilités du site Internet, conformément au CDC initial (Partie I §5, T9) ; lot 1 non validé. Analyse différentielle (`docs/rfq/recentrage-perimetre.md`) : améliorations du formulaire public conservées (statut fichier, délai et date souhaitée facultatifs, validation serveur) ; cause de perte, notes internes, source déclarée, canal de réception, procédure de saisie des demandes reçues par e-mail, qualification interne par tags et définitions des statuts reportés au futur chantier Dolibarr. Périmètre détaillé, option de migration et opération sur la preview en attente de validation ; aucun rollback, aucune suppression de champ ni modification de données sans accord ; lot 2 non commencé. Jusqu'à cette validation, le lot 1 reste sur la preview sans changement. |
| RFQ recentré, validation et mise en œuvre (25/12/2026) | Périmètre recentré et option A validés par le propriétaire (`docs/rfq/recentrage-perimetre.md`). Le site recueille la demande : questions facultatives statut fichier, délai et date souhaitée (T9), validation serveur, enregistrement ; neuf statuts, demandes existantes, relations et 13 tags inchangés ; contexte historique en lecture seule, affiché seulement s'il est renseigné. Reportés au futur chantier Dolibarr, sans champ dans Payload : cause de perte et objections, notes internes, source déclarée, canal de réception, procédure de saisie des demandes reçues par e-mail, qualification interne par tags, définitions des statuts ; guide `docs/rfq/guide-traitement.md` conservé comme document d'entrée de ce chantier. Migration du lot 1 (`phase05_rfq_qualification`, jamais appliquée en production) remplacée par la migration additive `phase05_rfq_form` (trois colonnes) ; sur la seule preview, sauvegarde Neon puis annulation de la migration du lot 1, colonnes vides, sur accord explicite. Remplace, pour ce qui précède, les lignes « arbitrages », « plan validé et corrections » et « lot 1 mis en œuvre » du 25/12/2026. KPI leads inchangé (20/12/2026). Lot 2 (notification) non commencé, D8 inchangée : la notification dans l'admin seulement reste la règle jusqu'à une décision séparée. |
| RFQ Commercial Qualification, clôture (25/12/2026) | Chantier clôturé le 25/12/2026 après validation de la preview corrigée par le propriétaire. Baseline définitive : périmètre recentré (`docs/rfq/recentrage-perimetre.md`) ; formulaire public avec trois questions facultatives (statut fichier, délai, date souhaitée bornée à trois ans), validation serveur, migration additive `phase05_rfq_form` ; neuf statuts, demandes, relations et 13 tags inchangés ; contexte historique en lecture seule. Éléments reportés, traités dans leurs chantiers : gestion commerciale (cause de perte et objections, notes internes, source déclarée, canal de réception, saisie des demandes reçues par e-mail, qualification interne, définitions des statuts) au futur chantier Dolibarr ; lot 2 (notification) soumis à une décision séparée, D8 inchangée ; nettoyage des demandes de test et levée de R1 au gate de lancement ; conservation des données au chantier juridique ; sauvegarde Neon `backup/preview-avant-recentrage-rfq-2026-12-25` conservée, suppression sur accord ; mise en production avec le lancement global, devis fermé en production jusqu'au gate (D7). |
| Préparatifs techniques du lancement, état des lieux (25/12/2026) | Axe 5 de la Phase 05 ouvert après la clôture du chantier RFQ, à la demande du propriétaire (poursuite des autres périmètres du CDC ; lot 2 en attente d'une décision ultérieure ; chantier RFQ non rouvert). Analyse en lecture seule (`docs/lancement/etat-des-lieux.md`) : état constaté du code, des bases, de Vercel et du domaine ; registre consolidé des prérequis (contenus et décisions du propriétaire, infrastructure et dépenses, nettoyage et isolation R1 et R2, mise en production technique, points non bloquants) ; séquence proposée ; décisions attendues L1 (fusion dans `main` au lancement ou anticipée, interrupteurs fermés), L2 (calendrier des forfaits Vercel Pro et Neon) et L3 (liste exacte du nettoyage). Aucune modification du code, des données, de l'infrastructure, de la production ni de GA4/GTM ; chaque point exige l'accord du propriétaire. |
| Design system et UI/UX, conception (26/12/2026) | Axe 1 de la Phase 05 : en cours de conception depuis le 26/12/2026, sur décision du propriétaire (remplace le report du 20/12/2026). Le référentiel Apple (`APPLE-COM-DESIGN-SYSTEM-TOKENS.md`, T11) est abandonné : il n'est plus une référence, et la piste « Apple-inspired » de la homepage V7 est close. Les expérimentations UI/UX sont en cours. Inchangés : tokens Printcom (DTCG), icônes Streamline et logo restent des prérequis de la validation visuelle finale ; aucun token inventé. L'axe 5 avance en parallèle sans bloquer ni modifier le périmètre du design. |
| Préparatifs techniques du lancement, arbitrages et vérifications (26/12/2026) | Arbitrages du propriétaire. L1 : fusion dans `main` uniquement au lancement global, sans fusion anticipée. L2 : forfait Vercel Pro avant la validation finale des protections de sécurité ; forfait Neon payant avant la migration finale et l'ouverture commerciale ; aucune souscription sans son accord. L3 : liste exacte du nettoyage présentée avant toute opération destructive ; aucune suppression de branche Neon, même temporaire, sans validation préalable. Vérifications en lecture seule (`docs/lancement/verifications-techniques.md`) : R1 confirmée ; variable de base de données commune à la production et aux previews (risque si l'intégration Neon ne fournit pas les accès d'une preview, garde-fou proposé) ; store Blob partagé ; 9 branches Neon sur 10. Répétition des 10 migrations sur une copie locale reconstruite, aux empreintes identiques à la production : migration additive, données préservées hors les 6 renommages validés, relance sans effet ; ancien code compatible avec la base migrée ; migrations « down » inutilisables pour un retour arrière. Répétition sur une copie Neon en attente d'une décision sur la capacité. Checklist de lancement et plan de retour arrière (`docs/lancement/checklist-lancement.md`) ; liste exacte du nettoyage à valider (`docs/lancement/liste-nettoyage.md`). RFQ clôturé, lot 2 en attente ; aucune modification de la production, de `main` ni de GA4/GTM, aucune dépense. |
| Isolation Preview/Production, protection fail closed (26/12/2026) | Priorité donnée par le propriétaire avant le nettoyage ; principe d'une protection automatique « fail closed » validé. Analyse : l'intégration Neon injecte au déploiement les accès de la branche `preview/<branche-git>` et la valeur enregistrée pour les previews est celle de la production ; repli confirmé dans son principe (documenté si la création de branche est désactivée, non documenté en cas d'échec ou de limite), aucun repli constaté. Mise en œuvre sur la branche de travail : `src/scripts/db-guard.ts` et `src/lib/db-target.ts`, avant les migrations, la démo, les commandes Payload, le serveur de développement et la vérification ; identité réelle déclarée par le serveur Neon (projet, branche, point d'accès) opposée au contexte ; arrêt si identité absente, ambiguë ou incompatible ; aucune dépendance ajoutée. Tests hors production : 11 tests unitaires, 18 scénarios réels sur base locale, chaînage des scripts, build réel de la preview accepté sur sa branche. Retour arrière : retour au code précédent (Vercel, non destructif) distinct de la restauration effective des données (Neon, destructive) ; migrations « down » interdites (état intermédiaire, perte des colonnes annulées, données jamais annulées). Valeur résiduelle des 5 sauvegardes du lot 1 vérifiée : nulle (aucune ligne de contenu supprimée en production, versions conservées, aucune demande de devis en production, sauvegarde RFQ identique à la preview, colonnes du lot 1 vides). Liste définitive du nettoyage soumise au propriétaire (`docs/lancement/liste-nettoyage.md`). Aucune suppression Neon, modification de la production, fusion, dépense ni modification GA4/GTM. |
| Lot 1 du nettoyage, répétition Neon et axe 5 en attente (26/12/2026) | Accord du propriétaire limité aux 5 sauvegardes du lot 1, sauvegarde de production la plus récente conservée : identifiants et absence de dépendance vérifiés (aucune branche enfant ni opération en cours, aucune référence Vercel ni dans le code), 5 branches supprimées, 4 branches Neon sur 10. Répétition des migrations sur une copie temporaire de la production, suppression validée d'avance : copie conforme (6 migrations, 55 tables, 8 empreintes de référence identiques), mot de passe régénéré sur la copie seulement ; migrations impossibles depuis l'environnement de travail, dont le réseau ne transporte que le HTTPS (arrêt de la protection, aucune migration lancée) ; copie supprimée ; répétition à faire par un build Vercel sur une branche Git temporaire, sous accord, ou aux contrôles finaux du lancement. Branches sans la protection : `claude/confident-newton-oqgvrf` (démo de `main` exposée en cas de repli), compatibilité du commit de la protection vérifiée sans pousser ; `docs/mod-016-content-architecture` obsolète, sans écriture ; `main` protégée à la fusion. Axe 5 en attente des contrôles finaux du lancement. Aucune modification de la production, fusion, dépense ni modification GA4/GTM ; RFQ clôturé, lot 2 en attente. |
| Homepage V8, refonte visuelle (26/12/2026) | Mandat du propriétaire « Homepage V8 Design Implementation » : refonte visuelle complète de la homepage, direction Corporate Serious × Swiss Layout × identité Printcom ; Material UI et Apple Design abandonnés comme références, aucune nouvelle bibliothèque, Rubik conservée. Système fixé par le propriétaire : conteneur 1600 px, 12 colonnes, marge extérieure 64 px, gouttière 32 px, unité 8 px, espacement des sections 112 px, adaptation progressive, valeurs centralisées dans les tokens. Architecture V7 et textes validés conservés. Product Discovery V3 : onglets verticaux (neuf familles dans l'ordre fixé, puis Expo distingué sans nouvelle taxonomie), panneau avec titre H3, description, tous les produits commerciaux publiés en cartes de 256 px (photo 4:3, nom, lien natif), CTA « Découvrir la catégorie » ; marquee d'une ligne, défilement lent et continu, pause et reprise, navigation manuelle et tactile, copies hors arbre d'accessibilité, mouvement réduit statique ; Expo : quatre solutions de la landing, CTA « Découvrir Printcom Expo », aucune page créée. Hero pleine largeur avec emplacement d'image, texte lisible sur toute image ; aucune réalisation client inventée, aplats en attendant les médias. Tous les panneaux et liens dans le HTML initial, aucune URL indexable par onglet, métadonnées et données structurées inchangées. Aucun changement de schéma, taxonomie, RFQ, GA4 ni GTM. Mise en œuvre sur la branche de travail et la preview, soumise à la validation visuelle du propriétaire avant toute autre intervention sur le site ; aucune production. Non validée par le propriétaire le 26/12/2026 sur la preview (code `fb93297`). Décision du même jour : homepage V7 conservée telle qu'elle était, seule la section catalogue (02) est remplacée par les onglets de la V8 (Product Discovery V3) ; tokens de la grille V8, hero pleine largeur et autres sections V8 retirés, refonte consultable dans l'historique Git. Résultat validé visuellement par le propriétaire le 26/12/2026 sur la preview (code `faa219a`) ; mise en production avec le lancement global. Détail : `docs/homepage-v8/integration.md`. |
| Essai de design system daisyUI (26/12/2026) | Demande du propriétaire : expérimenter de nouveaux design systems, en commençant par la homepage, avec daisyUI à la place du design actuel. Mise en œuvre sur la branche de travail et la preview : page de travail `/essais/daisyui` (404 en production, `noindex`, hors sitemap et navigation), homepage rendue avec les composants et le thème par défaut « light » de daisyUI 5 (« corporate » écarté : contraste AA insuffisant), mêmes textes, liens, sections et titres ; homepage `/` validée inchangée ; en-tête, pied de page et typographie du site inchangés. Dépendance de développement `daisyui` ajoutée à la demande du propriétaire, isolée (préfixe `d-`, thème limité à la page, composants utilisés seulement). Aucun token Printcom inventé, aucun changement de schéma, taxonomie, RFQ, GA4 ni GTM ; aucune production. Deuxième passe du même jour, à la demande du propriétaire (mise en page, échelle typographique, grille, primitives, débordements) : primitives propres à l'essai reprises de Tailwind CSS et des largeurs T11 (préfixe `dx-`), conteneur aligné sur l'en-tête, grille de 12 colonnes, aucun débordement de 320 à 1920 px ; autres pages inchangées. Troisième passe du même jour, à la demande du propriétaire (« Étendre à l'en-tête ») : en-tête et pied de page de la page d'essai en composants daisyUI, mêmes textes, liens et comportement que ceux du site, par une mise en page propre au groupe de routes `(essais)` ; en-tête et pied de page du site inchangés pour toutes les autres pages ; en production, même page 404 qu'une adresse inconnue. Soumis à l'avis du propriétaire. Détail : `docs/design-system/essai-daisyui.md`. |
| Essai de design system Untitled UI React V1 (26/12/2026) | Demande du propriétaire (« Untitled UI Free Experiment V1 ») : version expérimentale de la homepage avec le design system open-source Untitled UI React, version gratuite seulement. Mise en œuvre sur la branche de travail et la preview : page de travail `/essais/untitled-ui` (404 en production, `noindex`, hors sitemap et navigation), mise en page racine et feuille de style propres, fondations officielles (thème, police Inter, palette native) et composants gratuits (licence MIT, recopiés avec leur licence) ; compositions faites de leurs seules primitives là où la version gratuite n'a pas de composant ; mêmes textes, liens, sections et titres ; Product Discovery V3 conservée (onglets `Tabs`, marquee de la version validée, carrousel Embla non retenu). Homepage `/`, en-tête, pied de page et feuille du site inchangés ; essai daisyUI inchangé. Dépendances ajoutées à la demande du propriétaire (`react-aria-components`, `tailwind-merge`, `@untitledui/icons`, `tailwindcss-react-aria-components`) ; licence des icônes à confirmer avant toute généralisation. Aucun token Printcom inventé, aucun changement de schéma, taxonomie, RFQ, GA4 ni GTM ; aucune production. Untitled UI n'est pas déclaré design system définitif ; validation visuelle du propriétaire attendue avant toute généralisation. Deuxième passe du même jour, sur les retours du propriétaire, essai seulement : contenu de 1680 px sur un écran de 1920 px (marges de 120 px), section Brand Value retirée de l'essai, barre des familles sur une rangée avec une icône par famille, pied de page à colonnes sans texte ajouté, bandeau d'annonce et bloc de conversion en couleurs inversées, liens fléchés soulignés, actions principales des sections en bouton primaire. Détail : `docs/design-system/essai-untitled-ui.md`. |
| Pilotage (MOD-005/009, T15) | Deux KPI : trafic organique et leads. Closing, chiffre d'affaires et marge contributive retirés ; aucun suivi financier, rapprochement des ventes, calcul de rentabilité ni tableau de bord propriétaire ; intégration GA4/GTM conservée, événements adaptés selon T15 |
| Architecture SEO (T6, T14), validation de l'étape 1 de la Phase 05 | `/a-propos` est l'adresse définitive de l'Institutional Layer ; aucune redirection depuis l'ancienne route `/expertises` du nouveau projet. Anciennes adresses du site printcom.ma actuel : redirection 301 uniquement vers un équivalent pertinent, jamais de renvoi systématique vers l'accueil, pour préserver le capital SEO existant (Phase 05, préparatifs du lancement). Une URL publiée sur le nouveau site puis modifiée reste redirigée selon T6 |
| Modèle de vente (MOD-005), décision 1 de l'étape 2 | Devis seul ; clientèle B2B, champ Entreprise obligatoire ; aucun prix public, panier transactionnel, paiement ni compte client. Minimums de commande, TVA et conditions de paiement traités dans le cadre commercial, hors site, sans développement |
| Commercial Operations (traitement des demandes, distinct des ressources MOD-013), étape 2 | Système actuel de réception et de suivi des demandes conservé : statuts, rôles et permissions inchangés sauf nécessité de sécurité ou de conformité démontrée ; aucun champ responsable, système d'attribution, workflow d'approbation ni notification supplémentaire ; Payload n'est ni CRM ni ERP ; procédures commerciales internes définies et gérées hors du site ; décisions organisationnelles hors périmètre de développement |
| Design system et UI/UX (20/12/2026) | Intégration reportée : interface actuelle, composants et tokens provisoires conservés sans modification ; repris avant le lancement commercial, dont il devient un prérequis. Priorité aux contenus commerciaux du catalogue et des collections, sans contenu fictif ni fonctionnalité supplémentaire |
| Contenus commerciaux (20/12/2026) | Périmètre de préparation : 9 familles, 92 entrées produits et collections du CDC. Offres, bundles, contenus de conversion et métadonnées SEO restent dans le périmètre stratégique ; le minimum technique de fonctionnement ne fixe pas le niveau d'exigence commercial et SEO. Préparation progressive, famille par famille, indépendante du développement : familles, puis fiches produits, référentiels techniques et collections. Pendant cette préparation : aucune modification du code, du modèle CMS ni de la base ; aucune publication automatique |
| Goodies (D2 et D5 révisées, 22/12/2026) | Famille standard de treize produits individuels. Adresse canonique `/catalogue/goodies`, redirection permanente depuis `/produits/goodies`. Mêmes règles de publication, disponibilité, indexation, sitemap et demande de devis que les autres familles ; exclusion des familles vides applicable aux neuf familles. Les treize entrées sont créées en brouillon le 22/12/2026 (migration de données `phase05_goodies_products`, idempotente), sans migration de schéma ni publication automatique. |
| Périmètre de la Phase 05 | Cinq axes : design system Printcom et finalisation UI/UX ; contenus commerciaux ; pages légales et conformité ; Institutional Layer, homepage et univers Expo ; préparatifs techniques du lancement. `/collections` et sa navigation conservées, pertinence SEO évaluée ultérieurement. Aucune fonctionnalité sans nécessité démontrée |

### Sources et limites

- `PRINTCOM-MASTER-WEBSITE-CONTENT-FR (1).md` : extraction limitée à la taxonomie, sections 8 et 12–15 ; aucun ancien contenu commercial repris comme norme.
- `APPLE-COM-DESIGN-SYSTEM-TOKENS.md` : référence reconstruite, pas les tokens Printcom ; abandonnée le 26/12/2026 (décision du propriétaire). Fichier DTCG exact manquant ; fournir avant validation graphique.
- `Precision_in_Print (1).md` : référence éditoriale disponible, rédaction finale différée.
- `seo-scope.md` : référence communautaire SEO ; audit complet du dev kit et vérification documentation officielle à réaliser à l'implémentation.
- Décisions MOD validées dans la conversation : autorité pour le périmètre. Les routes catégorie, champs physiques, structure fichiers, événements, seuils WAF, valeurs graphiques provisoires et choix de fournisseurs non verrouillés sont des propositions d'implémentation.

Bloquants avant lancement : tokens exacts et éventuelle taxonomie actualisée, validation des données commerciales, conformité légale, contenu public (dont « À propos de nous »), vérification forfaits et versions, tests effectifs. Aucun de ces points n'interdit de démarrer le socle technique isolé. Aucun compte, dépôt, base ou déploiement n'a été créé par la rédaction de ce CDC.


### Amendement transversal — IPC et RFQ (22/12/2026)

Décision propriétaire : catalogue interactif, suppression du configurateur public, CTA principal « Obtenir mon devis », maintien des fiches produits et de l'architecture SEO. T7 et T9 prévalent sur toute mention historique incompatible du configurateur ou de l'interdiction de panier : seule la liste RFQ non transactionnelle est autorisée. Les mentions de travaux antérieurs ne certifient pas la réalisation du nouvel amendement. Validation preview : sélection/retrait, navigation et filtres, mobile/clavier, trois entrées RFQ, validation serveur, idempotence, confidentialité, liens HTML, canonical/sitemap/robots, performance et analytics. Aucun déploiement production ni fusion automatique. Gains commerciaux à mesurer, non présumés. Validé par le propriétaire sur la preview le 23/12/2026, avec les décisions du même jour (colonnes fixes, « Continuer sur WhatsApp ») ; numéro WhatsApp officiel encore à fournir.
