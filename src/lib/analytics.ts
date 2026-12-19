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

const sent = new Set<string>()

/** Un seul envoi par événement et par produit pendant la visite (navigation interne comprise). */
export const trackOnce = (name: TrackedEvent, data?: Record<string, string>): void => {
  const key = `${name}:${JSON.stringify(data ?? {})}`
  if (sent.has(key)) return
  sent.add(key)
  track(name, data)
}

/** Origine du lead notée par src/components/Analytics.tsx ; validée à nouveau par le serveur. */
export const readOrigin = (): { entryPage?: string; referrerHost?: string } => {
  try {
    const value = JSON.parse(sessionStorage.getItem('pc-origin') ?? '{}') as Record<string, unknown>
    return {
      entryPage: typeof value.entryPage === 'string' ? value.entryPage.slice(0, 200) : undefined,
      referrerHost: typeof value.referrerHost === 'string' ? value.referrerHost.slice(0, 253) : undefined,
    }
  } catch {
    return {}
  }
}
