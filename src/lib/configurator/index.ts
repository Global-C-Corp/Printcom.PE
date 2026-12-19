import { slugify } from '../slugify.ts'

/**
 * Configurateur unique (CDC T9) : règles déclaratives pures, partagées par le navigateur et le serveur.
 * Pas de moteur générique : des étapes à choix unique, des options autorisées et des combinaisons
 * impossibles explicites. Le serveur revalide toujours la sélection, indépendamment du client.
 * Aucun choix n'est obligatoire : le prospect peut laisser une étape « à préciser » (Partie I §5).
 */

/** Dimensions possibles (CDC T9). Libellés par défaut affichés si l'étape n'a pas de libellé propre. */
export const DIMENSIONS = [
  { value: 'format', label: 'Format' },
  { value: 'orientation', label: 'Orientation' },
  { value: 'support', label: 'Support' },
  { value: 'grammage', label: 'Grammage ou épaisseur' },
  { value: 'impression', label: 'Impression recto-verso' },
  { value: 'finition', label: 'Finition' },
  { value: 'quantite', label: 'Quantité' },
  { value: 'option', label: 'Option spécifique' },
] as const

export type Dimension = (typeof DIMENSIONS)[number]['value']

/** Dimensions dont les options viennent des relations validées du produit (aucune ressaisie). */
export const RELATION_DIMENSIONS = { support: 'materials', finition: 'finishes' } as const

export const isRelationDimension = (
  dimension: unknown,
): dimension is keyof typeof RELATION_DIMENSIONS =>
  dimension === 'support' || dimension === 'finition'

export const dimensionLabel = (dimension: string): string =>
  DIMENSIONS.find((item) => item.value === dimension)?.label ?? dimension

export type ConfigImage = { url: string; alt: string; width: number; height: number }

export type ConfigOption = { key: string; label: string; image: ConfigImage | null }

export type ConfigStep = {
  key: string
  dimension: Dimension
  label: string
  image: ConfigImage | null
  options: ConfigOption[]
}

export type Configurator = { steps: ConfigStep[]; exclusions: [string, string][] }

/** Choix du visiteur : clé d'étape → clé d'option. Étape absente = à préciser. */
export type Selection = Record<string, string>

export const KEY_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** Identifiant d'un choix, utilisé dans les combinaisons impossibles : « étape:option ». */
export const choiceId = (stepKey: string, optionKey: string): string => `${stepKey}:${optionKey}`

/**
 * Clé d'étape : la dimension, sauf pour une option spécifique, identifiée par son libellé
 * (un produit peut proposer plusieurs options spécifiques).
 */
export const stepKey = (dimension: string, slugifiedLabel: string): string =>
  dimension === 'option' ? `option-${slugifiedLabel}` : dimension

const findStep = (config: Configurator, key: string) => config.steps.find((s) => s.key === key)

const optionLabel = (config: Configurator, step: string, option: string): string => {
  const found = findStep(config, step)
  return `${found?.label ?? step} : ${found?.options.find((o) => o.key === option)?.label ?? option}`
}

/** Choix incompatibles avec `id` d'après les combinaisons impossibles déclarées. */
const conflictsOf = (config: Configurator, id: string): string[] =>
  config.exclusions.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : []))

/** Choix déjà retenus qui empêchent l'option donnée (vide si compatible). */
export const blockersOf = (
  config: Configurator,
  selection: Selection,
  step: string,
  option: string,
): string[] =>
  conflictsOf(config, choiceId(step, option))
    .filter((id) => {
      const [otherStep, otherOption] = id.split(':')
      return otherStep !== step && selection[otherStep] === otherOption
    })
    .map((id) => {
      const [otherStep, otherOption] = id.split(':')
      return optionLabel(config, otherStep, otherOption)
    })

export type Reset = { step: string; message: string }

/**
 * Retient un choix et retire les choix devenus incompatibles, avec une explication pour chacun.
 * `option` null : l'étape repasse « à préciser ».
 */
export const choose = (
  config: Configurator,
  selection: Selection,
  step: string,
  option: string | null,
): { selection: Selection; resets: Reset[] } => {
  const next: Selection = { ...selection }
  if (option === null) {
    delete next[step]
    return { selection: next, resets: [] }
  }
  next[step] = option
  const resets: Reset[] = []
  for (const id of conflictsOf(config, choiceId(step, option))) {
    const [otherStep, otherOption] = id.split(':')
    if (otherStep !== step && next[otherStep] === otherOption) {
      delete next[otherStep]
      resets.push({
        step: otherStep,
        message: `« ${optionLabel(config, otherStep, otherOption)} » a été retiré : incompatible avec « ${optionLabel(config, step, option)} ».`,
      })
    }
  }
  return { selection: next, resets }
}

/** Validation serveur : étapes et options existantes, aucune combinaison impossible. */
export const validateSelection = (
  config: Configurator,
  selection: Selection,
): { ok: true } | { ok: false; message: string } => {
  for (const [step, option] of Object.entries(selection)) {
    const found = findStep(config, step)
    if (!found) return { ok: false, message: 'Une étape choisie n’existe plus pour ce produit.' }
    if (!found.options.some((o) => o.key === option)) {
      return { ok: false, message: `Le choix « ${found.label} » n’est plus disponible.` }
    }
  }
  for (const [a, b] of config.exclusions) {
    const [stepA, optionA] = a.split(':')
    const [stepB, optionB] = b.split(':')
    if (selection[stepA] === optionA && selection[stepB] === optionB) {
      return {
        ok: false,
        message: `Combinaison impossible : « ${optionLabel(config, stepA, optionA)} » et « ${optionLabel(config, stepB, optionB)} ».`,
      }
    }
  }
  return { ok: true }
}

/** Récapitulatif lisible (instantané du devis) : libellés issus des données serveur. */
export const summarize = (config: Configurator, selection: Selection) =>
  config.steps.map((step) => {
    const option = step.options.find((o) => o.key === selection[step.key])
    return {
      step: step.key,
      stepLabel: step.label,
      option: option?.key ?? null,
      optionLabel: option?.label ?? null,
    }
  })

// --- Construction depuis une fiche produit publiée -------------------------------------------

type MediaLike = { url?: string | null; alt?: string | null; width?: number | null; height?: number | null }
type TermLike = { slug?: string | null; title?: string | null; image?: unknown }

export type ProductConfigurationInput = {
  materials?: unknown[] | null
  finishes?: unknown[] | null
  configurationSteps?:
    | {
        dimension?: string | null
        label?: string | null
        image?: unknown
        options?: { key?: string | null; label?: string | null; image?: unknown }[] | null
      }[]
    | null
  configurationExclusions?: { first?: string | null; second?: string | null }[] | null
}

/** Image peuplée et publique uniquement (un identifiant non peuplé est ignoré). */
export const toImage = (value: unknown): ConfigImage | null => {
  const media = value as MediaLike | null
  if (!media || typeof media !== 'object' || !media.url || !media.width || !media.height) return null
  // Stockage disque (développement) : fichier servi par le site lui-même, chemin relatif.
  const url = media.url.replace(/^https?:\/\/[^/]+(?=\/api\/media\/file\/)/, '')
  return { url, alt: media.alt ?? '', width: media.width, height: media.height }
}

/** Termes peuplés (publiés) d'une relation : un brouillon arrive non peuplé et est ignoré. */
const publishedTerms = (values: unknown[] | null | undefined): TermLike[] =>
  (values ?? []).filter(
    (value): value is TermLike =>
      typeof value === 'object' && value !== null && Boolean((value as TermLike).slug),
  )

/**
 * Configurateur affichable d'une fiche publiée. Les étapes support et finition reprennent les
 * relations validées du produit et leurs images (aucune duplication de média). Une étape sans
 * option est omise ; une combinaison qui ne vise plus deux choix existants est ignorée.
 */
export const fromProduct = (product: ProductConfigurationInput): Configurator => {
  const steps: ConfigStep[] = []
  for (const raw of product.configurationSteps ?? []) {
    const dimension = DIMENSIONS.find((d) => d.value === raw.dimension)?.value
    if (!dimension) continue
    const label = raw.label?.trim() || dimensionLabel(dimension)
    const key = stepKey(dimension, slugify(label))
    if (steps.some((s) => s.key === key)) continue
    const options: ConfigOption[] = isRelationDimension(dimension)
      ? publishedTerms(
          dimension === 'support' ? product.materials : product.finishes,
        ).map((term) => ({
          key: term.slug as string,
          label: term.title ?? (term.slug as string),
          image: toImage(term.image),
        }))
      : (raw.options ?? [])
          .filter((o) => o.key && o.label)
          .map((o) => ({ key: o.key as string, label: o.label as string, image: toImage(o.image) }))
    if (options.length === 0) continue
    steps.push({ key, dimension, label, image: toImage(raw.image), options })
  }
  const ids = new Set(steps.flatMap((s) => s.options.map((o) => choiceId(s.key, o.key))))
  const exclusions = (product.configurationExclusions ?? [])
    .map((e) => [e.first?.trim() ?? '', e.second?.trim() ?? ''] as [string, string])
    .filter(([a, b]) => a !== b && ids.has(a) && ids.has(b))
  return { steps, exclusions }
}
