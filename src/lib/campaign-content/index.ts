import { isProduction } from '../launch.ts'
import { demoCollection } from './demo.ts'
import type { CampaignContent, CampaignsHubContent } from './types.ts'

export type { CampaignContent, CampaignsHubContent } from './types.ts'

/** Textes du hub /collections : vide jusqu'au texte approuvé (H1 « Collections » par défaut). */
export const CAMPAIGNS_HUB: CampaignsHubContent | null = null

/**
 * Contenus des landing pages Collections (CDC §8, T10 ; décisions C3 A et C4 A du 23/12/2026), un
 * fichier par collection, ajouté seulement à partir du texte approuvé par le propriétaire.
 * Collections attendues : coupe-du-monde, ramadan, nouvel-an-amazigh ; brand-activation après
 * validation de son offre. Une collection publiée sans contenu ici reste affichée, en version
 * réduite, et n'est pas indexable.
 */
export const CAMPAIGN_CONTENTS: readonly CampaignContent[] = []

/** Contenu [DÉMO] : local et previews seulement, jamais en production. */
const registered = (): readonly CampaignContent[] =>
  isProduction() ? CAMPAIGN_CONTENTS : [...CAMPAIGN_CONTENTS, demoCollection]

export const getCampaignContent = (slug: string): CampaignContent | null =>
  registered().find((content) => content.slug === slug) ?? null

export const hasCampaignContent = (slug: string): boolean => getCampaignContent(slug) !== null
