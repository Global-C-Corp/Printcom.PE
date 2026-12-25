import Link from 'next/link'

import { KindTag } from '@/components/about/AboutStructure'
import { STRUCTURE_KINDS, type StructureKind } from '@/lib/about-content/structure'
import { paths } from '@/lib/urls'

/**
 * Mode de validation structurelle de la landing Expo : même mécanisme que « À propos »
 * (`?validation=structure`, hors production seulement, jamais indexable ; `StructureGate` et
 * `StructureMarker` partagés). Ce module ajoute le bandeau propre à Expo et le placeholder des données
 * à documenter (Portfolio). Aucune donnée inventée ni donnée structurée.
 */

export type ModeParams = Promise<Record<string, string | string[] | undefined>> | null

/**
 * Donnée à documenter (décision du propriétaire du 24/12/2026) : emplacement identifié, visible dans
 * le seul mode de validation, jamais dans le rendu public.
 */
export function Placeholder({
  label,
  status = 'À documenter',
}: {
  label: string
  status?: string
}) {
  return (
    <span
      data-placeholder=""
      className="inline-flex rounded-md border border-dashed border-border-strong bg-surface-alt px-8 py-4 text-14 font-medium text-muted"
    >
      {status} · {label}
    </span>
  )
}

/** Bandeau du mode : statut, isolement et légende. */
export function ExpoStructureBanner() {
  return (
    <div
      data-structure-banner=""
      className="mb-40 rounded-xl border border-dashed border-border-strong bg-surface-alt p-16 text-14 md:p-24"
    >
      <p className="text-17 font-semibold">Mode de validation structurelle — preview uniquement</p>
      <p className="mt-8 max-w-reading text-muted">
        Rendu de contrôle des dix sections de l’architecture Expo V5, dans leur ordre, avec les
        textes de l’Editorial V2. Non public, non indexable et indisponible en production. Les
        éléments « Placeholder » signalent une donnée à documenter : rien n’est inventé. Le
        Portfolio reste masqué dans le rendu public tant qu’aucune réalisation documentée et
        autorisée n’est disponible.
      </p>
      <ul className="mt-12 flex flex-wrap gap-8" aria-label="Légende">
        {(Object.keys(STRUCTURE_KINDS) as StructureKind[]).map((kind) => (
          <li key={kind}>
            <KindTag kind={kind} />
          </li>
        ))}
      </ul>
      <p className="mt-12">
        <Link href={paths.expo()} className="font-medium underline">
          Voir le rendu public
        </Link>
      </p>
    </div>
  )
}
