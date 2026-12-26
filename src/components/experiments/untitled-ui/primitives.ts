/*
 * Primitives de mise en page de l'essai Untitled UI (page /essais/untitled-ui). Uniquement des classes
 * des fondations officielles (src/styles/experiments/untitled-ui) : tokens sémantiques (`text-primary`,
 * `bg-secondary`, `border-secondary`…), échelle typographique (`text-md` à `text-display-xl`),
 * espacements standard de Tailwind (unité de 4 px) et points de rupture par défaut. Aucun token Printcom, aucune valeur arbitraire, aucune seconde couche de tokens :
 * ces chaînes ne font que nommer les combinaisons employées par la grammaire des pages marketing.
 */

/** Document : police Inter (variable `--font-inter`, lue par `--font-body`), fond et texte du thème. */
export const documentBody = 'flex min-h-dvh flex-col bg-primary text-primary antialiased'

/**
 * Conteneur de page (demande du propriétaire du 26/12/2026) : contenu de 1680 px sur un écran de
 * 1920 px, marges de 120 px. Largeur totale plafonnée à 1920 px (`max-w-480`), contenu centré au-delà ;
 * marges de 16, 32, 80 puis 120 px (`2xl`, 1536 px), toutes dans l'échelle d'espacement standard.
 * Largeur du contenu : 358 px à 390, 704 à 768, 960 à 1024, 1120 à 1280, 1280 à 1440, 1680 à 1920.
 */
export const container = 'mx-auto w-full max-w-480 px-4 md:px-8 xl:px-20 2xl:px-30'

/** Espacement vertical des sections : 64 px, puis 96 px à partir de `md`. */
export const sectionSpacing = 'py-16 md:py-24'

/**
 * Soulignement permanent du bouton « link-color » d'Untitled UI (lien fléché) : la couleur du
 * soulignement, transparente au repos dans le composant, prend celle de son état de survol.
 */
export const underlined = '*:data-text:decoration-fg-brand-secondary_alt *:data-text:underline-offset-4'

export const text = {
  /** Sur-titre de section (« subheading » Untitled UI). */
  eyebrow: 'text-sm font-semibold text-brand-secondary md:text-md',
  h1: 'text-display-md font-semibold text-balance text-primary md:text-display-lg xl:text-display-xl',
  h2: 'text-display-sm font-semibold text-balance text-primary md:text-display-md',
  h3: 'text-display-xs font-semibold text-balance text-primary md:text-display-sm',
  /** Titre de carte, de bénéfice ou de question. */
  title: 'text-lg font-semibold text-balance text-primary md:text-xl',
  /** Texte d'introduction (« supporting text »). */
  lead: 'text-lg text-pretty text-tertiary md:text-xl',
  body: 'text-md text-pretty text-tertiary',
  small: 'text-sm text-tertiary',
} as const
