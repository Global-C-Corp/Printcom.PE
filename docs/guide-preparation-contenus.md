# Guide de préparation des contenus et de la charte

Phase 05, axes 1 et 2. Ce guide dit ce qu'il faut préparer pour remplir le site, champ par champ, tel que l'admin le demande aujourd'hui. Il n'ajoute aucune fonctionnalité. Les contenus se saisissent dans l'admin (`/admin`) : l'équipe enregistre en brouillon, l'administrateur publie.

Règle générale : aucun prix, délai, capacité de production, garantie ni avis client qui ne soit validé par Printcom. Rien n'apparaît sur le site tant que ce n'est pas publié.

## 1. Ce qui existe déjà

La taxonomie initiale du cahier des charges comprend 9 familles, 79 produits, 26 supports, 24 finitions, 8 technologies, 31 tags et 4 collections. Le référentiel cible validé le 22/12/2026 comprend 92 produits, dont 13 nouveaux produits Goodies à créer après autorisation. Compléter les fiches existantes sans les recréer.

Les 9 familles : Papeterie d'entreprise, Supports marketing, Édition et documents, Packaging, Étiquettes et stickers, PLV et supports de vente, Affichage et grand format, Signalétique, Goodies et objets publicitaires (famille standard, treize produits validés dans la Partie III du CDC).

Un produit ou une famille hors de cette liste peut être ajouté dans l'admin ; le signaler pour que le cahier des charges reste à jour.

## 2. Ordre de saisie conseillé

1. Images dans la médiathèque.
2. Référentiels, par l'administrateur : supports et matériaux, finitions, technologies (nom, description, image), puis publication.
3. Familles.
4. Produits, avec leurs caractéristiques et leur configurateur.
5. Collections (Coupe du monde, Ramadan, Nouvel An amazigh ; Brand Activation reste en brouillon tant que l'offre n'est pas validée).

Un produit ne peut citer que des supports, finitions et technologies déjà créés.

## 3. Images

| Usage | Format conseillé | Affichage sur le site |
|---|---|---|
| Produit (image principale et galerie) | 4:3, au moins 1200 × 900 px | carte catalogue en 4:3, fiche produit jusqu'à 560 px de large |
| Famille, support, finition | 4:3, au moins 1200 × 900 px | cartes et listes en 4:3 |
| Choix du configurateur | 4:3, au moins 800 × 600 px | vignettes en 4:3 |
| Étape du configurateur | 16:7, au moins 1400 × 610 px | bandeau de l'étape |
| Collection (visuel principal) | 16:10, au moins 1600 × 1000 px | carte du hub en 16:10, landing jusqu'à 560 px de large |
| Image de partage (réseaux sociaux) | 1200 × 630 px | aperçu des liens partagés |

- Fichiers acceptés : JPEG, PNG, WebP, AVIF. SVG refusé.
- Le site recadre les images au format de chaque emplacement : garder le sujet au centre.
- Texte alternatif obligatoire : une phrase qui décrit ce que montre l'image.
- Champ « Crédit et droits » : auteur, source ou licence. N'utiliser que des images dont Printcom détient les droits.
- Cocher « Visuel illustratif » si l'image n'est pas une réalisation Printcom réelle.
- Une image téléversée est accessible par son adresse, même si la fiche reste en brouillon : ne pas téléverser de visuel confidentiel.

## 4. Fiche famille

| Champ | Obligatoire | Contenu |
|---|---|---|
| Nom | oui | déjà saisi |
| Ordre | non | position dans la barre des familles et le catalogue |
| Description | conseillé | deux à quatre phrases : à quoi servent les produits de la famille |
| Image | conseillé | voir tableau des images |
| Synonymes | non | autres noms utilisés par les clients, pour la recherche |
| Référencement | non | titre (environ 60 caractères) et description (environ 155) ; vides, ils sont calculés |

## 5. Fiche produit

| Champ | Obligatoire | Contenu |
|---|---|---|
| Nom, famille | oui | déjà saisis |
| Images | conseillé | la première est l'image principale |
| Contenu | conseillé | usages, points utiles au choix, informations à fournir pour le devis |
| Supports, finitions, technologies | non | seulement les combinaisons confirmées pour ce produit |
| Tags | non | objectif et contexte d'usage |
| Produits associés | non | produits complémentaires |
| Configurateur | non | voir section 6 ; sans configurateur, le produit propose une demande d'étude |
| Synonymes, référencement | non | comme pour les familles |

## 6. Configurateur d'un produit

Préparer, pour chaque produit configurable, un tableau simple :

| Étape | Libellé affiché | Choix proposés (libellé et image) |
|---|---|---|
| Format | ex. « Format » | les formats réellement proposés |
| Support | | repris des supports liés au produit |
| Finition | | reprises des finitions liées au produit |
| Quantité | | les paliers réellement proposés |

- Étapes disponibles : format, orientation, support, grammage, impression, finition, quantité, option spécifique. Chaque étape a une image ; chaque choix peut avoir la sienne.
- Combinaisons impossibles : lister les paires de choix incompatibles (ex. tel support avec telle finition). Le site les empêche et l'explique au visiteur.
- Ne proposer que des valeurs réellement disponibles : aucune quantité minimale ni délai inventés.

## 7. Collection

| Champ | Obligatoire | Contenu |
|---|---|---|
| Nom | oui | déjà saisi |
| Début, fin | non | dates réelles de la saison, si utiles |
| Visuel principal | conseillé | voir tableau des images |
| Contenu | conseillé | contexte et résultat attendu pour le client |
| Produits mis en avant | non | produits du catalogue |
| Offres | non | nom, besoin ou segment, et bundles (nom, description, composition en produits) |
| Questions fréquentes | non | question et réponse, affichées sur la landing |

Aucun prix ni remise dans les offres et les bundles.

## 8. Charte graphique (axe 1)

À fournir par le designer, au format DTCG (fichier JSON de tokens), pour remplacer les valeurs de travail de `src/styles/tokens.css` sans modifier les composants :

- Couleurs : échelle de neutres (fond, texte, texte secondaire, bordures) ; couleur d'action (boutons, liens) avec son état survol et la couleur du texte posé dessus ; couleur du focus clavier ; succès et erreur, chacune avec son fond. Contrastes conformes WCAG AA.
- Typographie : police et licence d'usage web auto-hébergé, graisses, échelle de tailles (le site utilise aujourd'hui 12, 14, 17, 19, 21, 24, 28, 32, 40, 48 et 56 px) avec leurs interlignes.
- Rayons d'angle, ombres, et si besoin largeurs de conteneur.
- Logo Printcom en SVG, avec ses règles d'usage.
- Icônes Streamline Core Line : une icône par famille (9), en SVG, avec la preuve de licence.

## 9. Ce qui ne passe pas par ce guide

- Textes légaux, mention du formulaire et texte du bandeau : fournis par le juriste (voir `docs/fiche-donnees-personnelles.md`).
- « À propos de nous », homepage et univers Expo : selon leur structure éditoriale, fournie séparément.
