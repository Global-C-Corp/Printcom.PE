/**
 * Interrupteur de lancement commercial (Phase 04). Passe à `true` par une PR unique, avec l'accord
 * explicite du propriétaire, au gate de lancement : jamais par variable d'environnement.
 *
 * Tant qu'il vaut `false` :
 * - aucune page n'est indexable (meta robots et en-tête X-Robots-Tag `noindex, nofollow`) ;
 * - robots.txt ne déclare pas le sitemap ;
 * - l'envoi de devis reste fermé en production (décision D7), bandeau d'annonce commerciale compris ;
 * - la mesure d'audience reste coupée en production (décision C, validation légale en Phase 05).
 *
 * Les previews et le local ne sont jamais indexables, mais devis et mesure y restent actifs (tests).
 */
export const COMMERCIAL_LAUNCH = false as boolean

export const isProduction = (): boolean => process.env.VERCEL_ENV === 'production'

/** Pages indexables : production lancée uniquement. */
export const indexingEnabled = (): boolean => COMMERCIAL_LAUNCH && isProduction()

/** Devis et mesure d'audience : partout sauf en production avant le lancement. */
export const liveFeaturesEnabled = (): boolean => COMMERCIAL_LAUNCH || !isProduction()
