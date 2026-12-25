/**
 * Réponses facultatives du prospect dans le formulaire de devis (CDC T9, RFQ recentré du 25/12/2026).
 * Listes fermées validées par le propriétaire : les valeurs stockées sont stables, les libellés peuvent
 * évoluer sans migration ; une valeur nouvelle demande une migration additive. Aucun prix, délai ni
 * engagement. Le suivi commercial relève du futur chantier Dolibarr, pas de ce module.
 * Module pur, sans dépendance : partagé par le formulaire, l'endpoint et la collection Payload.
 */

type Option = { readonly value: string; readonly label: string }

/** État des fichiers déclaré par le prospect (formulaire public). */
export const FILE_STATUS_OPTIONS = [
  { value: 'pret', label: 'Fichiers prêts' },
  { value: 'en-preparation', label: 'En préparation' },
  { value: 'accompagnement', label: 'Besoin d’accompagnement' },
  { value: 'indetermine', label: 'Indéterminé' },
] as const satisfies readonly Option[]

/** Délai déclaré par le prospect (formulaire public). Ne constitue pas une promesse de délai. */
export const TIMING_OPTIONS = [
  { value: 'aucune-date', label: 'Pas de date définie' },
  { value: 'des-que-possible', label: 'Dès que possible' },
  { value: 'date-precise', label: 'J’ai une date précise' },
] as const satisfies readonly Option[]

/** Réponse qui ouvre le champ facultatif « Date souhaitée ». */
export const TIMING_WITH_DATE = 'date-precise'

export type FileStatus = (typeof FILE_STATUS_OPTIONS)[number]['value']
export type Timing = (typeof TIMING_OPTIONS)[number]['value']

/** Options mutables pour un champ `select` de Payload (copie, sans `as const`). */
export const selectOptions = (options: readonly Option[]): { value: string; label: string }[] =>
  options.map(({ value, label }) => ({ value, label }))

/** Valeur d'une liste fermée : absente (null), connue, ou invalide (undefined). */
export const readOption = <T extends readonly Option[]>(
  options: T,
  value: unknown,
): T[number]['value'] | null | undefined => {
  if (value === undefined || value === null || value === '') return null
  return options.find((option) => option.value === value)?.value
}

// --- Date souhaitée -------------------------------------------------------------------------------

/** Borne technique contre les saisies erronées (décision P2 du 25/12/2026), sans portée commerciale. */
export const DESIRED_DATE_MAX_YEARS = 3

const DAY = /^(\d{4})-(\d{2})-(\d{2})$/

const isoDay = (date: Date): string => date.toISOString().slice(0, 10)

/** Jour courant à Casablanca, au format AAAA-MM-JJ (fuseau des références DV-…). */
export const casablancaToday = (now: Date = new Date()): string =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Casablanca',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)

/** Vrai pour une date réelle du calendrier (refuse le 31/02, le 30/13…). */
export const isCalendarDay = (value: string): boolean => {
  const match = DAY.exec(value)
  if (!match) return false
  const [year, month, day] = match.slice(1).map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  )
}

/** Bornes proposées par le formulaire et contrôlées par le serveur : aujourd'hui, + 3 ans. */
export const desiredDateBounds = (now: Date = new Date()): { min: string; max: string } => {
  const min = casablancaToday(now)
  const [year, month, day] = min.split('-').map(Number)
  return { min, max: isoDay(new Date(Date.UTC(year + DESIRED_DATE_MAX_YEARS, month - 1, day))) }
}

/** Contrôle d'une date souhaitée : null si valide, sinon le motif du refus. */
export const desiredDateProblem = (
  value: string,
  now: Date = new Date(),
): 'format' | 'past' | 'far' | null => {
  if (!isCalendarDay(value)) return 'format'
  const { min, max } = desiredDateBounds(now)
  if (value < min) return 'past'
  if (value > max) return 'far'
  return null
}

/** Stockage d'un jour seul à midi UTC : aucun décalage d'affichage selon le fuseau. */
export const storedDay = (day: string): string => `${day}T12:00:00.000Z`
