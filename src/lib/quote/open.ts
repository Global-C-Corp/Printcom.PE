/**
 * Décision D7 (19/12/2026) : l'envoi de devis reste fermé en production jusqu'au gate de lancement
 * commercial (dérogation T5 non levée, aucune donnée client réelle avant). Ouvert en local et sur
 * les previews protégées, avec des données de test.
 */
export const quotesOpen = (): boolean => process.env.VERCEL_ENV !== 'production'
