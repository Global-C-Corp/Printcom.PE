# Page Contact — suivi d'intégration

Chantier Commercial & Operational Foundation, première page. Baselines du propriétaire du 25/12/2026, versionnées à l'identique dans `docs/contact/contact-v1.md` : Architecture V1, Editorial V1, Technical SEO V1, décisions fonctionnelles et mandat d'intégration. Analyse préalable : `docs/contact/etat-des-lieux.md`.

Statut : intégrée sur la branche de travail, **preview uniquement**. Aucune ouverture en production : la page rejoint la production avec le lancement global.

## Clôture (25/12/2026)

Chantier Contact clôturé le 25/12/2026 après validation visuelle du propriétaire sur la preview. Baseline définitive : Architecture V1, Editorial V1 et Technical SEO V1 (`docs/contact/contact-v1.md`), sans modification du rendu contrôlé (commit `0785020`).

- Rien n'est publié en production ; aucun merge dans `main` ; GA4 et GTM inchangés.
- Éléments reportés et non résolus, traités dans leurs chantiers : lien Contact du pied de page définitif (refonte du pied de page global), délivrabilité de `sales@printcom.ma` et `contact@printcom.ma` à vérifier par Printcom avant le lancement, `contactPoint` éventuel après cette vérification, favicon (identité visuelle), design system et UI/UX définitifs, icônes et médias, image Open Graph, droits des personnes dans les pages légales après validation juridique, mise en production avec le lancement global.
- Écarts détaillés ci-dessous (« Écarts et décisions ouvertes »).

## Architecture et état de chaque section

| Section | Pattern               | Rendu                                                                                                                                     | État       |
| ------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 01      | Contact Hero          | Eyebrow (texte), H1 unique, introduction ; texte seul, sans média                                                                         | Implémenté |
| 02      | Contact Channels      | H2 ; grille 2 × 1 dès 735 px, une colonne en dessous ; deux cartes (H3, description, adresse en lien `mailto:`, CTA vers la même adresse) | Implémenté |
| 03      | Commercial Conversion | Bloc CTA : H2, description, CTA principal « Obtenir mon devis » vers `/demande-de-devis`, signature commerciale (texte)                   | Implémenté |
| 04      | Global Footer         | Composant global existant, inchangé ; refonte différée                                                                                    | Inchangé   |

Aucun formulaire, aucune FAQ, aucune carte, aucun script : page statique (`○`), Server Components, liens natifs. Tokens et composants existants (actions des Collections, rythme des sections d'« À propos ») ; design system, UI/UX définitif, icônes et médias différés.

## Fichiers

- `docs/contact/contact-v1.md` : baselines du propriétaire, à l'identique (jamais reformatées).
- `src/lib/contact-content/index.ts` : textes et métadonnées recopiés mot pour mot ; destinations (`mailto:` de chaque canal, devis sans paramètre).
- `src/lib/contact-content/content.test.ts` : correspondance exacte et ordonnée avec l'Editorial V1 (textes et destinations), métadonnées du Technical SEO V1, structure 1 H1, 2 H2, 2 H3.
- `src/components/contact/ContactSections.tsx` : sections 01 à 03.
- `src/app/(frontend)/contact/page.tsx` : page, métadonnées, JSON-LD.
- Modifiés : `src/lib/urls.ts` (`paths.contact()`), `src/lib/seo/jsonld.ts` (`contactPage`), `src/app/sitemap.ts`, `src/components/SiteHeader.tsx`, `src/lib/about-content/` et `src/components/about/AboutSections.tsx` (« Nous contacter »).

Aucune collection, aucun champ, aucune migration, aucune dépendance ; moteur de devis, statuts et traitement des demandes inchangés ; GA4 et GTM inchangés.

## Destinations

| Libellé                                   | Destination                  | Note                                                                  |
| ----------------------------------------- | ---------------------------- | --------------------------------------------------------------------- |
| sales@printcom.ma                         | `mailto:sales@printcom.ma`   | Demandes commerciales, devis et projets Print & Expo                  |
| Contacter le service commercial           | `mailto:sales@printcom.ma`   | CTA secondaire de la carte 01                                         |
| contact@printcom.ma                       | `mailto:contact@printcom.ma` | Informations générales et demandes administratives                    |
| Nous contacter (carte 02)                 | `mailto:contact@printcom.ma` | CTA secondaire de la carte 02                                         |
| Obtenir mon devis                         | `/demande-de-devis`          | Moteur de devis unifié existant, demande générale ; unique formulaire |
| Contact (navigation globale)              | `/contact`                   | Après « À propos de nous », desktop et menu mobile                    |
| Nous contacter (« À propos », section 08) | `/contact`                   | Activé (décision fonctionnelle) ; auparavant texte simple sans lien   |

## SEO (Technical SEO V1)

- Title affiché tel quel : « Contactez Printcom | Impression & Expo au Maroc » ; meta description, `og:title`, `og:description` propres ; `og:type` website, `og:locale` fr_MA, `lang` fr-MA ; carte Twitter `summary` par défaut ; image Open Graph différée au chantier médias.
- Canonical `https://printcom.ma/contact`, aussi en preview, comme « À propos » et Expo (écart déjà documenté avec la convention des autres pages, construite sur `SITE_URL`).
- Hiérarchie : 1 H1, 2 H2, 2 H3, hors en-tête et pied de page ; eyebrow, signature et CTA hors titres ; contenu dans le HTML initial.
- JSON-LD : `ContactPage` (`isPartOf` WebSite, `about` Organization, `breadcrumb`) et `BreadcrumbList` Accueil > Contact, reliés aux `@id` du layout ; aucune entité dupliquée, aucun `contactPoint`, téléphone, adresse ni `LocalBusiness`.
- Indexation : Launch Gate existant ; `noindex, nofollow` (meta et `X-Robots-Tag`) en local, en preview et en production avant le lancement ; hors sitemap jusqu'au lancement global, ensuite indexable et dans le sitemap (canonical).

## Écarts et décisions ouvertes

1. **Pied de page** : la décision prévoit le lien Contact dans le pied de page définitif ; le pied de page actuel est inchangé (refonte différée). Le lien peut y être ajouté plus tôt sur simple accord.
2. **Délivrabilité** de `sales@printcom.ma` et `contact@printcom.ma` à vérifier par Printcom avant le lancement (contrainte du mandat) ; aucun envoi de test depuis le site.
3. **`contactPoint`** : les deux adresses sont désormais validées, mais le Technical SEO V1 ne prévoit pas de `contactPoint` ; l'entité Organization du layout reste inchangée. À décider après la vérification de délivrabilité, le cas échéant.
4. **Fil d'Ariane** : `BreadcrumbList` en JSON-LD seulement, sans fil d'Ariane visible (l'Architecture V1 n'en prévoit pas), comme la landing Expo.
5. **Adresses e-mail en lien** : hauteur de 20 px, sous la cible de 24 px, conforme par l'exception d'espacement du critère WCAG 2.5.8 (aucune autre cible à moins de 24 px) ; à reprendre dans le design system.
6. **En-tête** : cinq liens dans la barre globale ; aucun retour à la ligne ni débordement à 1069 px (premier point de rupture desktop). À recontrôler si d'autres accès y sont ajoutés.
7. **Droits des personnes** (loi 09-08) : réservés aux pages légales, après validation juridique ; absents de `/contact`.
8. **Favicon** : `/favicon.ico` répond 404 sur tout le site (erreur console relevée par Lighthouse, meilleures pratiques 96) ; écart préexistant, sans lien avec la page Contact, traité avec l'identité visuelle et les médias.

## Contrôles

Local (build de la branche) :

- `pnpm typecheck` et `pnpm lint` sans erreur ; `pnpm test` 95/95 (3 nouveaux tests) ; `pnpm build` : `/contact` statique (`○`).
- HTML : 1 H1, 2 H2, 2 H3, textes du référentiel ; title, description, Open Graph, canonical et `lang` conformes ; robots `noindex, nofollow` ; JSON-LD Organization, WebSite, ContactPage, BreadcrumbList ; aucun formulaire dans le contenu (`0`), aucune mention `[DÉMO]` ni `Offer` ; hors sitemap.
- Playwright à 1440, 1069, 900 et 390 px : trois sections dans l'ordre, deux colonnes de 735 px et plus, une colonne à 390 px, aucun débordement horizontal, aucune erreur console ; cinq liens de navigation sur une ligne (44 px) à 1069 et 1440 px ; liens du contenu : deux `mailto:` par carte et `/demande-de-devis` ; 108 liens internes, tous 200 ; « Nous contacter » d'« À propos » mène à `/contact` ; « Obtenir mon devis » mène au formulaire existant.
- Build en mode production (`VERCEL_ENV=production`) : `/contact` 200 en `noindex, nofollow` (meta et en-tête), hors sitemap ; `robots.txt` sans `Sitemap:` ; `/expo` toujours 404.

Preview (`dpl_cSKMZ7brgxyUeFx7mPQ1eiTjKYCx`, commit `0785020`, accès temporaire jamais consigné) :

- `/contact` 200, `x-vercel-cache: PRERENDER` (statique) ; `noindex, nofollow` (meta et `X-Robots-Tag`) ; `lang` fr-MA ; title, description, Open Graph et canonical du Technical SEO V1 ; JSON-LD ContactPage et BreadcrumbList reliés aux `@id` Organization et WebSite du layout ; aucun formulaire dans le contenu, aucune mention `[DÉMO]` ni `Offer` ; hors sitemap ; « Nous contacter » d'« À propos » vers `/contact`.
- `pnpm seo:check` : « Aucun problème détecté » (112 chemins parcourus, 0 page orpheline).
- Playwright à 1440, 1069, 900 et 390 px : mêmes résultats qu'en local (structure, colonnes, aucun débordement, aucune erreur console, cinq liens de navigation sur une ligne dès 1069 px) ; 108 liens internes, tous 200 ; menu mobile : lien Contact visible vers `/contact` ; « Obtenir mon devis » mène au formulaire existant.
- Lighthouse : mobile performance 94 (LCP 2,4 s sur le texte d'introduction, CLS 0, TBT 210 ms), desktop 100 (LCP 0,7 s) ; accessibilité 100 ; meilleures pratiques 96 (favicon, point 8) ; SEO 58, attendu tant que le `noindex` du Launch Gate est actif.
