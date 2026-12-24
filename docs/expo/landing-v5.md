# PRINTCOM — Implémentation Expo Landing Page V5

Implémente la landing page `/expo` conformément au CDC et à l'architecture commerciale V5 désormais validée.

## 1. Architecture verrouillée

| ID | Section | Composant |
|---|---|---|
| 01 | Commercial Hero | Split Hero |
| 02 | Commercial Solutions | Cards Grid 4 × 1 |
| 03 | Scope of Services | Icon Grid 3 × 2 |
| 04 | Use Cases | Media List |
| 05 | Brand Value | Benefits Grid 2 × 2 |
| 06 | Portfolio | Project Grid 2 × 2 |
| 07 | Cross-selling Print × Expo | Category Grid 3 × 1 |
| 08 | Commercial Conversion | Dual CTA Block |
| 09 | FAQ | Accordion |
| 10 | Global Footer | Shared Footer |

Respecte strictement cet ordre. Ne réintroduis pas la section Project Process.

## 2. Périmètre éditorial

**01 — Commercial Hero**
- H1 provisoire : « Conception et réalisation de stands d'exposition au Maroc. »
- Proposition de valeur orientée objectifs commerciaux.
- CTA principal : « Obtenir mon devis ».
- CTA secondaire : « Découvrir nos solutions ».

**02 — Commercial Solutions**
- Stands sur mesure.
- Stands modulaires.
- Stands portables.
- Espaces événementiels.
- Grid desktop 4 × 1, tablette 2 × 2, mobile 1 × 4.
- Visuels 4:3, H3 et descriptions commerciales.
- Aucune sous-page.

**03 — Scope of Services**
- Conception et design 3D.
- Fabrication sur mesure.
- Habillage graphique.
- Mobilier et équipements.
- Transport et logistique.
- Montage et démontage.

**04 — Use Cases**
- Salons professionnels et foires.
- Lancements de produits.
- Activation de marque.
- Expositions et événements corporate.

**05 — Brand Value**
- H2 : « Vous avez un événement à réussir. Pas des fournisseurs à coordonner. »
- Un interlocuteur commercial.
- Une approche orientée objectifs.
- Une coordination des prestations.
- Une proposition adaptée à votre projet.

**06 — Portfolio**
- H2 : « Des projets qui prennent forme. »
- Quatre emplacements structurels.
- Nom du projet, événement, secteur et superficie lorsque documentés.
- Aucune réalisation, référence client ou donnée fictive.

**07 — Cross-selling Print × Expo**
- H2 : « Votre stand n'est que le début. »
- Supports marketing.
- Goodies et objets publicitaires.
- PLV et supports de vente.
- Maillage vers les catégories existantes et publiées.

**08 — Commercial Conversion**
- H2 : « Votre prochain salon commence ici. »
- CTA : « Obtenir mon devis Expo ».
- Alternative directe : sales@printcom.ma.
- Réutilisation du RFQ existant avec contexte Expo, sans créer de tunnel indépendant.

**09 — FAQ**
- Prix d'un stand d'exposition au Maroc.
- Délais de réalisation.
- Différence entre stand modulaire et stand sur mesure.
- Montage et démontage.
- Éléments nécessaires à une demande de devis.

**10 — Global Footer**
- Réutiliser le footer global existant.

## 3. SEO Content & Technical SEO

- Intention commerciale et transactionnelle B2B.
- Sujet principal candidat : stand d'exposition au Maroc.
- Couverture sémantique naturelle des solutions, prestations et applications.
- Un H1, hiérarchie H2/H3 cohérente.
- Contenu accessible dans le HTML initial.
- Title provisoire : « Stand d'exposition au Maroc – Conception & Réalisation | Printcom ».
- Meta description : « Préparez votre prochain salon professionnel avec Printcom Expo. Découvrez nos solutions de stands et de communication événementielle. Demandez votre devis. »
- Canonical : https://printcom.ma/expo.
- JSON-LD WebPage, Service et BreadcrumbList selon les données effectivement validées.
- Réutiliser les identifiants Organization et WebSite existants.
- Respecter le Launch Gate, les règles d'indexation et le sitemap existants.

## 4. Contraintes impératives

- Une seule landing page Expo.
- Aucun configurateur, catalogue de stands, prix public ou nouvelle taxonomie.
- Aucune nouvelle collection Payload.
- Réutiliser les composants, tokens et conventions existants.
- Ne pas repenser le design system ni la direction artistique.
- Utiliser des emplacements médias structurels.
- Ne pas modifier les pages Print, Collections, Homepage et À propos, sauf activation des liens Expo existants en Preview.
- Les prestations et contenus commerciaux restent provisoires jusqu'à validation explicite.
- Réutiliser le mécanisme Preview de validation structurelle pour afficher les sections conditionnelles et contenus non validés.
- Ne pas exposer publiquement de prestations non confirmées, de placeholders ou de preuves sociales fictives.

## 5. Livraison et validation

Travaille exclusivement sur la branche de développement et l'environnement Preview existants.

Vérifie :
- Conformité stricte aux dix sections V5.
- Responsive desktop, tablette et mobile.
- Fonctionnement des CTA, du RFQ et du maillage interne.
- SEO, accessibilité, typecheck, lint, tests et build.
- Absence de régression sur les pages existantes.

Actualise le CDC et la documentation de suivi en distinguant architecture validée, contenu provisoire et éléments différés.

Fournis l'URL Preview de validation structurelle, les commits, les résultats QA et les éventuels blocages.

Aucune modification Production, aucun merge main, aucune intervention GA4/GTM.

Arrête-toi après livraison pour validation visuelle et commerciale.
