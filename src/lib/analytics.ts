/**
 * Mesure d'audience : GA4 par un conteneur GTM unique (src/components/Analytics.tsx), Consent Mode v2
 * en mode Basic. Rien n'est poussé dans le Data Layer avant l'acceptation : en attendant le choix, les
 * événements de la page restent en mémoire ; refus, ils sont effacés. Jamais de donnée personnelle :
 * le slug produit au plus. Contrat d'événements et réglages GTM : README, « Mesure commerciale ».
 */
// Configurateur public supprimé le 22/12/2026 : configurator_started et configurator_completed ne
// sont plus émis (historique GA4 conservé). Événements de sélection : à spécifier avant publication GTM.
export type TrackedEvent = 'view_item' | 'quote_started' | 'generate_lead'
export type Consent = 'granted' | 'denied'
export type ConsentState = Consent | 'ask' | 'off'

type Message = Record<string, unknown>
type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  __pcGtm?: () => void
}

export const CONSENT_KEY = 'pc-consent'
export const CONSENT_EVENT = 'pc-consent-change'
const MAX_PENDING = 30

const pending: Message[] = []
const leads = new Set<string>()
let managing = false

const win = (): AnalyticsWindow | null => (typeof window === 'undefined' ? null : (window as AnalyticsWindow))

/** Script d'initialisation présent sur la page : local, previews, production après le lancement. */
export const analyticsActive = (): boolean => typeof win()?.gtag === 'function'

export const readConsent = (): Consent | null => {
  try {
    const value = localStorage.getItem(CONSENT_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

/** État affiché par la bannière ; `ask` aussi quand le visiteur rouvre ses préférences. */
export const consentState = (): ConsentState => {
  if (!analyticsActive()) return 'off'
  if (managing) return 'ask'
  return readConsent() ?? 'ask'
}

const notify = () => win()?.dispatchEvent(new Event(CONSENT_EVENT))

export const openConsent = (): void => {
  managing = true
  notify()
}

/**
 * Messages du Data Layer pour un événement du contrat. `product_slug` est toujours présent, vide pour
 * une demande générale : le modèle de données de GTM garderait sinon celui d'un événement précédent.
 * `view_item` vide d'abord l'objet `ecommerce` (recommandation GA4).
 */
export const eventMessages = (event: TrackedEvent, productSlug?: string | null, extra?: Message): Message[] => {
  const message: Message = { event, product_slug: productSlug || undefined, ...extra }
  return event === 'view_item' ? [{ ecommerce: null }, message] : [message]
}

/** Schéma GA4 recommandé pour `view_item`, sans prix ni valeur. */
export const viewItemEcommerce = (product: { slug: string; title: string; family?: string | null }): Message => ({
  ecommerce: {
    items: [
      {
        item_id: product.slug,
        item_name: product.title,
        ...(product.family ? { item_category: product.family } : {}),
      },
    ],
  },
})

/** Domaines où GA a pu poser ses cookies : l'hôte et ses parents, sans l'extension seule. */
export const cookieDomains = (host: string): string[] => {
  const parts = host.split('.')
  return parts.slice(0, -1).map((_, index) => parts.slice(index).join('.'))
}

const push = (messages: Message[]): void => {
  const w = win()
  if (w && messages.length > 0) (w.dataLayer ??= []).push(...messages)
}

export const track = (event: TrackedEvent, productSlug?: string | null, extra?: Message): void => {
  if (!analyticsActive()) return
  const messages = eventMessages(event, productSlug, extra)
  const consent = readConsent()
  if (consent === 'granted') push(messages)
  else if (consent === null && pending.length + messages.length <= MAX_PENDING) pending.push(...messages)
}

/** Une seule conversion par référence de devis (doubles clics, nouvelles tentatives, remontage). */
export const trackLead = (reference: string, productSlug?: string | null): void => {
  if (leads.has(reference)) return
  leads.add(reference)
  track('generate_lead', productSlug)
}

const clearGaCookies = (): void => {
  const names = document.cookie
    .split(';')
    .map((cookie) => cookie.split('=')[0].trim())
    .filter((name) => /^_ga($|_)|^_gid$|^_gat/.test(name))
  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; path=/`
    for (const domain of cookieDomains(location.hostname)) document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`
  }
}

/**
 * Choix du visiteur. Acceptation : consentement `analytics_storage` accordé, chargement de GTM, envoi
 * des événements en attente. Refus : rien n'est envoyé. Retrait après acceptation : consentement
 * refusé, cookies GA effacés, page rechargée sans GTM.
 */
export const setConsent = (choice: Consent): void => {
  const w = win()
  if (!w?.gtag) return
  const previous = readConsent()
  try {
    localStorage.setItem(CONSENT_KEY, choice)
  } catch {
    // Stockage indisponible : le choix vaut pour cette page seulement.
  }
  managing = false
  if (choice === 'granted') {
    w.gtag('consent', 'update', { analytics_storage: 'granted' })
    w.__pcGtm?.()
    push(pending.splice(0))
    notify()
    return
  }
  pending.length = 0
  notify()
  if (previous === 'granted') {
    w.gtag('consent', 'update', { analytics_storage: 'denied' })
    clearGaCookies()
    location.reload()
  }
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
