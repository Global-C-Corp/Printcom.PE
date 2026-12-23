import type { ConfigImage } from '../configurator/index.ts'
import { FINISH_GROUPS, MATERIAL_GROUPS, TECHNICAL_CONDITIONS, groupLabel } from '../taxonomy.ts'

/** Précision d'un terme pour un produit : variante facultative, conditions (valeurs stockées). */
export type TechnicalDetail = { variant?: string | null; conditions: readonly string[] }

/** Terme technique validé et publié pour un produit (support, finition, technologie). */
export type TechnicalTerm = {
  slug: string
  title: string
  group?: string | null
  description?: string | null
  image?: ConfigImage | null
  /** Précisions du produit pour ce terme (référentiel technique V2). */
  details?: readonly TechnicalDetail[]
}

const conditionLabel = (value: string): string =>
  TECHNICAL_CONDITIONS.find((condition) => condition.value === value)?.label ?? value

/**
 * Précision affichée après le nom du terme (référentiel technique V2) : variantes citées pour ce
 * produit, puis conditions entre parenthèses, mot pour mot. « Textile — coton, polyester (selon
 * modèle) », « Bois (selon étude) ». Les variantes de mêmes conditions sont regroupées. Chaîne vide :
 * terme sans précision.
 */
export const termPrecision = (details: readonly TechnicalDetail[] = []): string => {
  const parens = (conditions: readonly string[]) =>
    conditions.length ? ` (${conditions.map(conditionLabel).join(', ')})` : ''
  const plain = [...new Set(details.filter((d) => !d.variant).flatMap((d) => d.conditions))]
  const groups = new Map<string, { conditions: readonly string[]; variants: string[] }>()
  for (const detail of details) {
    if (!detail.variant) continue
    const key = detail.conditions.join('|')
    const group = groups.get(key) ?? { conditions: detail.conditions, variants: [] }
    group.variants.push(detail.variant)
    groups.set(key, group)
  }
  const variants = [...groups.values()]
    .map((group) => group.variants.join(', ') + parens(group.conditions))
    .join(' ; ')
  return parens(plain) + (variants ? ` — ${variants}` : '')
}

/** Un terme est conditionnel si une condition l'accompagne (variante comprise). */
export const isConditional = (term: TechnicalTerm): boolean =>
  (term.details ?? []).some((detail) => detail.conditions.length > 0)

/** Carte de la section « Caractéristiques techniques » : un groupe de termes validés. */
export type TechnicalCard = {
  key: string
  /** Nature de la caractéristique (Support, Finition, Technologie). */
  kind: string
  /** Titre de la carte : groupe de la taxonomie (Papier, Vernis…) ou « Technologies ». */
  title: string
  items: TechnicalTerm[]
}

const grouped = (
  prefix: string,
  kind: string,
  terms: TechnicalTerm[],
  groups: readonly { readonly label: string; readonly value: string }[],
): TechnicalCard[] => {
  const cards = new Map<string, TechnicalCard>()
  for (const term of terms) {
    const group = term.group ?? ''
    const key = `${prefix}-${group || 'autres'}`
    const card = cards.get(key) ?? {
      key,
      kind,
      title: group ? groupLabel(groups, group) : kind,
      items: [],
    }
    card.items.push(term)
    cards.set(key, card)
  }
  // Ordre de la taxonomie (Partie III §11), puis groupes inconnus.
  const order = (card: TechnicalCard) => {
    const index = groups.findIndex((group) => `${prefix}-${group.value}` === card.key)
    return index === -1 ? groups.length : index
  }
  return [...cards.values()].sort((a, b) => order(a) - order(b))
}

/**
 * Cartes techniques d'un produit (fiche V5.1, section 3), construites uniquement à partir des
 * relations validées et publiées : une carte par groupe de supports, par groupe de finitions, puis
 * une carte des technologies. Aucune compatibilité, option ou valeur déduite ; aucun terme : aucune carte.
 */
export const technicalCards = (product: {
  materials: TechnicalTerm[]
  finishes: TechnicalTerm[]
  technologies: TechnicalTerm[]
}): TechnicalCard[] => [
  ...grouped('support', 'Support', product.materials, MATERIAL_GROUPS),
  ...grouped('finition', 'Finition', product.finishes, FINISH_GROUPS),
  ...(product.technologies.length
    ? [
        {
          key: 'technologies',
          kind: 'Technologie',
          title: 'Technologies',
          items: product.technologies,
        },
      ]
    : []),
]

/**
 * Largeurs de la grille Bento (desktop, 3 colonnes ; tablette, 2 colonnes), indépendantes du
 * contenu : cartes par paires alternées (2 + 1, puis 1 + 2) ; une carte seule en fin de grille
 * occupe toute la ligne. Chaque ligne est pleine, quel que soit le nombre de cartes.
 */
export const bentoSpans = (count: number): { lg: 1 | 2 | 3; md: 1 | 2 }[] =>
  Array.from({ length: count }, (_, index) => {
    const lastAlone = count % 2 === 1 && index === count - 1
    if (lastAlone) return { lg: 3, md: 2 }
    const pair = Math.floor(index / 2)
    const first = index % 2 === 0
    return { lg: (pair % 2 === 0) === first ? 2 : 1, md: 1 }
  })
