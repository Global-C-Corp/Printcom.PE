import Link from 'next/link'
import { Suspense } from 'react'

import { KindTag } from '@/components/about/AboutStructure'
import {
  STRUCTURE_KINDS,
  type StructureKind,
  structureModeActive,
} from '@/lib/about-content/structure'
import { paths } from '@/lib/urls'

/**
 * Mode de validation structurelle de la landing Expo : même mécanisme que « À propos »
 * (`?validation=structure`, hors production seulement, jamais indexable ; `StructureGate` et
 * `StructureMarker` partagés). Ce module ajoute le bandeau propre à Expo, le rendu inverse (public
 * seulement) et le placeholder des textes à fournir. Aucune donnée inventée ni donnée structurée.
 */

export type ModeParams = Promise<Record<string, string | string[] | undefined>> | null

async function PublicGate({
  params,
  children,
}: {
  params: NonNullable<ModeParams>
  children: React.ReactNode
}) {
  return structureModeActive(await params) ? null : children
}

/**
 * Affiche `children` seulement dans le rendu public. En production (`params` vaut `null`) : rendu
 * direct, page statique ; hors production : remplacé par la variante du mode de validation.
 */
export function PublicOnly({
  params,
  children,
}: {
  params: ModeParams
  children: React.ReactNode
}) {
  if (!params) return <>{children}</>
  return (
    <Suspense fallback={null}>
      <PublicGate params={params}>{children}</PublicGate>
    </Suspense>
  )
}

/**
 * Texte à fournir ou donnée à documenter (décision du propriétaire du 24/12/2026) : emplacement
 * identifié, visible dans le seul mode de validation, jamais dans le rendu public.
 */
export function Placeholder({
  label,
  status = 'À fournir',
  block = false,
}: {
  label: string
  status?: string
  block?: boolean
}) {
  const className =
    'rounded-md border border-dashed border-border-strong bg-surface-alt px-8 py-4 text-14 font-medium text-muted'
  return block ? (
    <p data-placeholder="" className={`mt-8 ${className}`}>
      {status} · {label}
    </p>
  ) : (
    <span data-placeholder="" className={`inline-flex ${className}`}>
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
        Rendu de contrôle des dix sections de l’architecture Expo V5, dans leur ordre. Non public,
        non indexable et indisponible en production. Les éléments « Placeholder » signalent un texte
        à fournir ou une donnée à documenter : rien n’est inventé. Dans le rendu public, seules les
        sections complètes sont affichées ; les contenus restent provisoires jusqu’à validation.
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
