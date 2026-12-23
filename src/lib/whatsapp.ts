import type { RfqItem } from './rfq.ts'

/**
 * « Continuer sur WhatsApp » depuis la liste « Ma demande » (décision du propriétaire, 23/12/2026,
 * reprise partielle de MOD-015) : simple lien wa.me avec un message prérempli neutre. Ni WhatsApp
 * Business Platform, ni webhook, ni suivi : un clic ne prouve pas l'envoi et ne crée aucune demande
 * dans l'admin. Aucune donnée personnelle dans le message : produits et quantités seulement.
 *
 * Numéro officiel Printcom, format international (ex. « +212 6 00 00 00 00 ») : à fournir par le
 * propriétaire, jamais inventé. Tant qu'il est vide, le bouton n'apparaît pas (emplacement signalé
 * sur les previews seulement).
 */
export const WHATSAPP_NUMBER: string | null = null

/** Chiffres seuls, indicatif pays compris (8 à 15 chiffres, norme E.164) ; sinon null. */
export const whatsappDigits = (number: string | null): string | null => {
  if (!number) return null
  const digits = number.replace(/[\s().-]/g, '').replace(/^\+/, '').replace(/^00/, '')
  return /^[1-9][0-9]{7,14}$/.test(digits) ? digits : null
}

/** Message prérempli neutre (texte provisoire, à valider avec le copywriting). */
export const whatsappMessage = (items: Pick<RfqItem, 'title' | 'quantity'>[]): string => {
  if (items.length === 0) return 'Bonjour Printcom, je souhaite un devis.'
  const lines = items.map((item) => `- ${item.title}${item.quantity ? ` (quantité : ${item.quantity})` : ''}`)
  return ['Bonjour Printcom, je souhaite un devis pour :', ...lines].join('\n')
}

export const whatsappHref = (number: string | null, items: Pick<RfqItem, 'title' | 'quantity'>[]): string | null => {
  const digits = whatsappDigits(number)
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(whatsappMessage(items))}` : null
}
