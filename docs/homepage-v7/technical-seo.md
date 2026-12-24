# Printcom.ma — Homepage V7 — Technical SEO

Statut : spécifications de travail issues des échanges V7, à vérifier dans le dépôt et en Preview. Le verrouillage du contenu éditorial ne constitue pas une approbation technique définitive.

## Metadata

- Title : Impression professionnelle au Maroc | Printcom
- Meta description : Papeterie, packaging, PLV, affichage et objets publicitaires. Découvrez nos solutions d'impression professionnelle et regroupez vos besoins dans un seul devis.
- Canonical de production : https://printcom.ma/
- Langue HTML : fr-MA
- Open Graph type : website
- Open Graph title : Printcom — L'impression professionnelle, pensée pour votre entreprise
- Open Graph description : reprendre la meta description (proposition).
- Open Graph URL : canonical de production.
- Open Graph image : 1200 × 630, média réel validé ; ne pas inventer d'URL ou publier de placeholder comme visuel définitif.

## Intentions et architecture

Homepage : impression professionnelle au Maroc. `/print` : solutions et supports d'impression. `/catalogue` : découverte du catalogue. `/expo` : exposition. `/collections` : campagnes. Familles : intentions de catégorie ; produits : intentions spécifiques. Cette répartition est éditoriale, sans validation de volumes de recherche.

Un H1 (Hero), H2 pour les sections 02 à 07, H3 pour les familles, bénéfices, univers, collections et questions FAQ. Les titres de sections techniques du fichier Markdown ne sont pas des titres publics. Contenu éditorial dans le HTML initial, sans dépendance à une interaction. Liens HTML natifs, descriptifs, vers routes canoniques éligibles. FAQ accessible au clavier, réponses disponibles dans le HTML initial. Aucun lien mort ni lien vers contenu non publié. Préserver la navigation globale.

## Données structurées

Organization et WebSite avec identifiants stables, réutiliser le graphe existant et ses @id ; éviter les entités dupliquées. Nom, URL, logo, contacts et sameAs uniquement s'ils sont vérifiés et applicables. Aucun faux avis, prix, stock, adresse, capacité de production ou délai. Pas de Product ou Offer sur la homepage pour représenter le catalogue entier. FAQPage non requis. Vérifier cohérence JSON-LD et contenu visible.

## Performance et accessibilité

Réutiliser les composants et tokens existants, Rubik, rendu serveur/statique selon architecture existante. Réserver dimensions des médias, images responsives, formats optimisés, priorité au visuel Hero si élément LCP, lazy loading des médias hors écran. Pas de chargement prioritaire généralisé. Focus visible, navigation clavier, contrastes, reduced motion, alt descriptif pour images informatives et alt vide pour décoratives. Aucun débordement horizontal.

Objectifs terrain au 75e percentile : LCP ≤ 2,5 s ; INP ≤ 200 ms ; CLS ≤ 0,1. Lighthouse en Preview est un contrôle de laboratoire, pas une preuve de conformité terrain.

## Publication et données

Préserver les launch gates existants. Preview et site avant lancement : noindex selon politique existante ; vérifier HTML et headers. Ne pas ouvrir l'indexation ou les demandes commerciales de production dans ce chantier. Sitemap de production : uniquement URLs canoniques éligibles après autorisation de lancement. Ne pas modifier GA4/GTM, schéma CMS ou publication des collections. Éditorial Git ; données commerciales et médias Payload. Pas de configurateur.

## Contrôles attendus

1. Vérifier le contenu V7 section par section, les routes et conditions d'affichage, le HTML initial, metadata et JSON-LD.
2. Tester CTA devis, catalogue, e-mail et liens publiés ; contrôler les cas de zéro à quatre collections publiées et Expo indisponible.
3. Vérifier responsive desktop/tablette/mobile, clavier, absence d'erreurs et de débordement ; captures intégrales.
4. Exécuter lint, typecheck, tests pertinents, build et audit Lighthouse ; rapporter résultats mesurés et limites.
5. Fournir URL Preview, inventaire des médias manquants, écarts éditoriaux/techniques et arbitrages ouverts. Aucun merge main ni déploiement Production.

Direction artistique non validée : Corporate Serious, Swiss et Apple-inspired restent des pistes. Les layouts du brief sont une proposition Preview, pas une validation graphique.
