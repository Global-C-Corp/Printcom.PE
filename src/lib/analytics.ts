/**
 * Événements minimaux T15, envoyés à Vercel Web Analytics s'il est chargé (src/components/Analytics.tsx).
 * Jamais de donnée personnelle : le slug produit au plus. Enregistrés seulement avec le forfait Pro
 * (décision A) ; sans effet ailleurs. Les vues produit sont déjà comptées par les pages vues.
 */
export type TrackedEvent = 'configurator_started' | 'configurator_completed' | 'quote_submitted'

type Va = (type: 'event', payload: { name: string; data?: Record<string, string> }) => void

export const track = (name: TrackedEvent, data?: Record<string, string>): void => {
  if (typeof window === 'undefined') return
  const va = (window as unknown as { va?: Va }).va
  if (typeof va === 'function') va('event', { name, data })
}
