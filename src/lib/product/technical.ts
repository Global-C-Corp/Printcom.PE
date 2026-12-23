import type { ConfigImage } from '../configurator/index.ts'
import { FINISH_GROUPS, MATERIAL_GROUPS, groupLabel } from '../taxonomy.ts'

/** Terme technique validé et publié pour un produit (support, finition, technologie). */
export type TechnicalTerm = {
  slug: string
  title: string
  group?: string | null
  description?: string | null
  image?: ConfigImage | null
}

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
