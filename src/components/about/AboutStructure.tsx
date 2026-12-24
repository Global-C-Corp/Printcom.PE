import Link from 'next/link'
import { Suspense } from 'react'

import {
  DeferredAction,
  ProofCard,
  SectionHeader,
  Stars,
  TestimonialCard,
  section,
} from '@/components/about/AboutSections'
import { ABOUT } from '@/lib/about-content'
import {
  STRUCTURE_KINDS,
  STRUCTURE_SECTIONS,
  type StructureKind,
  type StructureSection,
  structureModeActive,
} from '@/lib/about-content/structure'
import { paths } from '@/lib/urls'

/**
 * Mode de validation structurelle de « À propos » (src/lib/about-content/structure.ts) : bandeau,
 * repères des neuf sections et modèles des sections conditionnelles 05 et 07 en placeholders
 * identifiés. Rendu seulement hors production et sur demande explicite (`?validation=structure`) ;
 * jamais dans le rendu public. Aucune donnée inventée ni donnée structurée.
 */

type Params = Promise<Record<string, string | string[] | undefined>>

async function Gate({ params, children }: { params: Params; children: React.ReactNode }) {
  return structureModeActive(await params) ? children : null
}

/**
 * Affiche `children` seulement en mode de validation. `params` vaut `null` en production : rien
 * n'est rendu et les paramètres d'URL ne sont jamais lus (page statique).
 */
export function StructureGate({
  params,
  children,
}: {
  params: Params | null
  children: React.ReactNode
}) {
  if (!params) return null
  return (
    <Suspense fallback={null}>
      <Gate params={params}>{children}</Gate>
    </Suspense>
  )
}

const kindClass: Record<StructureKind, string> = {
  implemented: 'border-border-strong bg-surface text-text',
  placeholder: 'border-dashed border-border-strong bg-surface-alt text-text',
  real: 'border-action bg-surface text-text',
  gap: 'border-dashed border-border bg-surface text-muted',
}

/** Statut d'un élément (légende du mode), partagé avec la landing Expo. */
export function KindTag({ kind }: { kind: StructureKind }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-8 text-12 font-medium ${kindClass[kind]}`}
    >
      {STRUCTURE_KINDS[kind]}
    </span>
  )
}

/** Bandeau du mode : statut, isolement et légende. */
export function StructureBanner() {
  return (
    <div
      data-structure-banner=""
      className="mb-40 rounded-xl border border-dashed border-border-strong bg-surface-alt p-16 text-14 md:p-24"
    >
      <p className="text-17 font-semibold">Mode de validation structurelle — preview uniquement</p>
      <p className="mt-8 max-w-reading text-muted">
        Rendu de contrôle des neuf sections de l’Architecture V5, dans leur ordre. Non public, non
        indexable et indisponible en production. Les éléments « Placeholder » ne sont pas des
        données réelles : aucune note, vente, popularité ni témoignage n’est inventé. Dans le rendu
        public, les sections 05 et 07 restent masquées.
      </p>
      <ul className="mt-12 flex flex-wrap gap-8" aria-label="Légende">
        {(Object.keys(STRUCTURE_KINDS) as StructureKind[]).map((kind) => (
          <li key={kind}>
            <KindTag kind={kind} />
          </li>
        ))}
      </ul>
      <p className="mt-12">
        <Link href={paths.about()} className="font-medium underline">
          Voir le rendu public
        </Link>
      </p>
    </div>
  )
}

/**
 * Repère placé avant chaque section : identifiant, section et composant de l'architecture, statuts.
 * `sections` : repères de la page (par défaut ceux de « À propos » ; la landing Expo passe les siens).
 */
export function StructureMarker({
  id,
  sections = STRUCTURE_SECTIONS,
}: {
  id: string
  sections?: readonly StructureSection[]
}) {
  const entry = sections.find((item) => item.id === id)
  if (!entry) return null
  return (
    <div
      data-structure-marker={entry.id}
      className={`${entry.id === '01' ? '' : section} mb-16 rounded-md border border-dashed border-border-strong p-12 text-14`}
    >
      <p className="font-semibold">
        Section {entry.id} — {entry.name}{' '}
        <span className="font-normal text-muted">· {entry.component}</span>
      </p>
      <ul className="mt-8 flex flex-col gap-4">
        {entry.notes.map(([kind, note]) => (
          <li key={note} className="flex flex-wrap items-center gap-8">
            <KindTag kind={kind} />
            <span className="text-muted">{note}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

const placeholderNote = 'text-14 font-medium text-muted'

/** Modèles de la section 05 : un par composant, sans produit ni indicateur réel. */
const PROOF_MODELS = [
  {
    model: 'rating',
    id: '027',
    name: 'Star Rating',
    requirement: 'note authentique associée au produit requise',
  },
  {
    model: 'bestseller',
    id: '030',
    name: 'Best Seller Badge',
    requirement: 'ventes réelles requises, pas les demandes de devis',
  },
  {
    model: 'popular',
    id: '048',
    name: 'Most Popular Badge',
    requirement: 'indicateur de popularité documenté requis',
  },
] as const

/**
 * 05. Social Validation en mode de validation : en-tête Editorial V3, gabarit de carte réel
 * (ProofCard), contenus identifiés comme placeholders. Étoiles vides, aucune note ; « Découvrir »
 * sans lien.
 */
export function AboutPreferencesStructure() {
  const { preferences } = ABOUT
  return (
    <section
      id="preferences-clients"
      aria-labelledby="preferences-clients-titre"
      data-placeholder=""
      className={section}
    >
      <SectionHeader id="preferences-clients" content={preferences} />
      <p className={`mt-12 ${placeholderNote}`}>
        Placeholder — section masquée dans le rendu public tant que les données authentiques sont
        indisponibles.
      </p>
      <ul className="mt-24 grid gap-16 md:grid-cols-3">
        {PROOF_MODELS.map((item) => (
          <ProofCard
            key={item.id}
            placeholder
            image={null}
            badge={preferences.badges[item.model].label}
            title={`Placeholder · modèle ID ${item.id} — ${item.name}`}
            indicator={
              <p className="mt-8 text-14 text-muted">
                {item.model === 'rating' ? (
                  <>
                    <Stars />{' '}
                  </>
                ) : null}
                Placeholder : {item.requirement}.
              </p>
            }
            action={<DeferredAction label={preferences.cta} />}
          />
        ))}
      </ul>
    </section>
  )
}

function Bar({ width }: { width: string }) {
  return <div className={`h-12 rounded-sm bg-surface-strong ${width}`} />
}

/**
 * 07. Customer Testimonials en mode de validation : en-tête Editorial V3, gabarit de carte réel
 * (TestimonialCard) en squelette : aucune citation, aucun nom, aucune fonction ni entreprise.
 */
export function AboutTestimonialsStructure() {
  const { testimonials } = ABOUT
  return (
    <section
      id="temoignages"
      aria-labelledby="temoignages-titre"
      data-placeholder=""
      className={section}
    >
      <SectionHeader id="temoignages" content={testimonials} />
      <p className={`mt-12 ${placeholderNote}`}>
        Placeholder — section masquée dans le rendu public tant qu’aucun témoignage authentique,
        autorisé et attribuable n’est disponible.
      </p>
      <ul className="mt-24 grid gap-16 md:grid-cols-3">
        {[1, 2, 3].map((index) => (
          <TestimonialCard key={index} placeholder>
            <p className={placeholderNote}>Placeholder · témoignage {index}</p>
            <div aria-hidden="true" className="mt-16 flex flex-col gap-8">
              <Bar width="w-full" />
              <Bar width="w-full" />
              <Bar width="w-2/3" />
            </div>
            <div aria-hidden="true" className="mt-24 flex flex-col gap-8">
              <Bar width="w-1/2" />
              <Bar width="w-1/3" />
            </div>
          </TestimonialCard>
        ))}
      </ul>
    </section>
  )
}
