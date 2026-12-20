/**
 * Pages légales (CDC T16, T6) : liste fermée. La clé sert d'adresse publique (/mentions-legales…).
 * Les libellés identifient la page dans l'admin ; le titre affiché et le texte viennent du juriste,
 * saisis dans l'admin. Aucun texte légal dans le code.
 */
export const LEGAL_PAGES = [
  { value: 'mentions-legales', label: 'Mentions légales' },
  { value: 'confidentialite', label: 'Confidentialité' },
  { value: 'cookies', label: 'Cookies' },
  { value: 'conditions-commerciales', label: 'Conditions commerciales' },
] as const

export type LegalPageKey = (typeof LEGAL_PAGES)[number]['value']
