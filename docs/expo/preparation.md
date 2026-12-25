# Chantier Expo — préparation de la transition

Préparée le 24/12/2026, à la clôture du chantier « À propos », à la demande du propriétaire. Chantier **non ouvert** : MOD-004 (« Expo landing suspendue jusqu'à la fin ; aucun configurateur Expo ») reste en vigueur jusqu'à son ouverture explicite par le propriétaire. Cette préparation ne crée ni code, ni route, ni contenu Expo.

> Mise à jour du 24/12/2026 : chantier ouvert par le propriétaire le même jour (mandat « Implémentation Expo Landing Page V5 », `docs/expo/landing-v5.md`). La landing `/expo` est intégrée en preview et les liens listés ci-dessous y mènent hors production ; en production, ils restent sans lien et `/expo` répond 404 jusqu'à la validation des contenus. Suivi : `docs/expo/integration.md`. Ce document reste l'état de la transition avant ouverture.

> Mise à jour du 25/12/2026 : baselines définitives validées (Architecture V5, Editorial V2 `docs/expo/editorial-v2.md`, Technical SEO V1 actualisé) ; accès « Expo » ajouté à la barre globale hors production ; chantier clôturé le même jour après validation visuelle du propriétaire. Suivi : `docs/expo/integration.md`.

## Cadre du CDC

- Positionnement (Partie II, « Trois parcours commerciaux ») : « Expo = project-led : landing commerciale et contact, contenu et navigation à définir en dernier ».
- MOD-004 (T2, registre normatif) : landing Expo suspendue jusqu'à la fin ; aucun configurateur Expo.
- Table des routes (T6) : `/expo` « Shell privé/preview ; contenu et navigation suspendus ». **Écart constaté** : aucune route `/expo` n'existe dans le code à ce jour, ni shell ; tous les liens Expo du site sont différés.
- Navigation (T7) : la barre globale prévoit l'accès Print/Expo ; non mise en œuvre tant que la navigation Expo est suspendue.
- Limites de décision (CLAUDE.md) : ne jamais inventer ni finaliser le contenu Expo.
- Répartition des intentions (Technical SEO V1 d'« À propos ») : Homepage, proposition commerciale ; À propos, identité, expertises et fonctionnement ; Print, solutions d'impression ; Expo, solutions d'exposition ; catalogue, produits ; collections, campagnes. Maillage cible : expertises Expo d'« À propos » vers `/expo`.

## Liens en attente d'une destination Expo

| Page                                                                  | Libellé verrouillé                        | Emplacement dans le code                                                               | État                   |
| --------------------------------------------------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------- |
| Homepage V7, section 04 (panneau Expo)                                | Découvrir Expo                            | `HOME_LINKS.expo` vaut `null` (`src/lib/home-content/index.ts`)                        | Libellé sans lien      |
| À propos, section 02 (carte « Salons et espaces d'exposition »)       | Découvrir Expo                            | `destination: { kind: 'deferred', route: '/expo' }` (`src/lib/about-content/index.ts`) | Texte simple sans lien |
| À propos, section 02 (carte « Habillage des espaces »)                | Découvrir nos solutions d'exposition      | Idem                                                                                   | Texte simple sans lien |
| À propos, section 02 (carte « Activation de marque et événementiel ») | Découvrir la communication événementielle | Idem                                                                                   | Texte simple sans lien |

Les trois destinations d'« À propos » pointent provisoirement vers la même route `/expo` ; une destination plus précise (section ou page) pour les deux dernières cartes relève du chantier Expo.

## Éléments attendus du propriétaire pour ouvrir le chantier

Même démarche que pour la homepage V7 et « À propos » :

1. Décision d'ouverture du chantier et de levée de MOD-004, au moins pour l'architecture.
2. Référentiels verrouillés : architecture (sections, composants), éditorial (textes définitifs), Technical SEO (intention, métadonnées, structure HTML, données structurées, critères d'acceptation).
3. Décisions de périmètre : route `/expo` seule ou sous-pages ; accès Expo dans la navigation globale ; parcours de conversion (devis unifié `/demande-de-devis`, contact, `sales@printcom.ma`) ; destinations des liens listés ci-dessus.
4. Preuves à documenter avant publication : prestations Expo (rappel du Technical SEO V1 d'« À propos »).
5. Visuels et droits : après la direction artistique (phase médias).

## Points techniques identifiés

- Modèle hybride des chantiers précédents : textes, métadonnées et composition dans Git (recopiés à l'identique, test de correspondance exacte) ; médias dans la médiathèque existante ; aucune nouvelle collection ni migration sans accord.
- Activation des liens en attente (tableau ci-dessus) seulement quand les routes Expo existent et sont publiques.
- Indexation et sitemap selon le Launch Gate (`src/lib/launch.ts`) : `noindex` jusqu'au lancement.
- Aucun configurateur Expo (MOD-004), aucun changement GA4/GTM, aucune publication en production sans accord.
