'use client'

import Image from 'next/image'
import { useId, useRef, useState } from 'react'

import {
  blockersOf,
  choose,
  summarize,
  type ConfigImage,
  type Configurator,
  type Selection,
} from '@/lib/configurator/index.ts'
import type { PrivacyNotice, QuoteContextOption } from '@/lib/data'

import { track } from '@/lib/analytics'

import { QuoteForm } from './QuoteForm'

type Props = {
  configurator: Configurator
  productSlug: string
  productTitle: string
  quotesOpen: boolean
  contextOptions: QuoteContextOption[]
  notice: PrivacyNotice | null
  source: string
}

const Picture = ({ image, sizes }: { image: ConfigImage | null; sizes: string }) =>
  image ? (
    <Image src={image.url} alt={image.alt} fill sizes={sizes} className="object-cover" />
  ) : (
    <div aria-hidden="true" className="absolute inset-0 bg-surface-strong" />
  )

/**
 * Configurateur unique (CDC T9, MOD-009) puis formulaire de devis. Étapes visuelles (image par
 * étape et par choix, depuis la médiathèque), progression, retour, récapitulatif. Chaque étape
 * peut rester « à préciser ». Un choix incompatible retire l'autre avec une explication annoncée.
 * Sans configuration : demande d'étude directe. Les règles sont revalidées par le serveur.
 */
export function ProductQuote({
  configurator,
  productSlug,
  productTitle,
  quotesOpen,
  contextOptions,
  notice: privacyNotice,
  source,
}: Props) {
  const id = useId()
  const steps = configurator.steps
  const [selection, setSelection] = useState<Selection>({})
  const [current, setCurrent] = useState(0)
  const [phase, setPhase] = useState<'configure' | 'summary'>(steps.length > 0 ? 'configure' : 'summary')
  const [notice, setNotice] = useState('')
  const headingRef = useRef<HTMLHeadingElement>(null)
  // Événements du contrat Analytics : un seul début et une seule fin par affichage de la fiche.
  const [tracked, setTracked] = useState({ started: false, completed: false })

  const focusHeading = () => requestAnimationFrame(() => headingRef.current?.focus())
  const goTo = (index: number) => {
    setCurrent(index)
    setPhase('configure')
    focusHeading()
  }
  const showSummary = () => {
    setPhase('summary')
    focusHeading()
    // Configuration terminée et valide : récapitulatif atteint avec au moins un choix ; les choix
    // incompatibles sont retirés au fur et à mesure (choose), la sélection est donc toujours valide.
    if (Object.keys(selection).length > 0 && !tracked.completed) {
      setTracked((t) => ({ ...t, completed: true }))
      track('configurator_completed', productSlug)
    }
  }
  const pick = (stepKey: string, option: string | null) => {
    if (!tracked.started) {
      setTracked((t) => ({ ...t, started: true }))
      track('configurator_started', productSlug)
    }
    const result = choose(configurator, selection, stepKey, option)
    setSelection(result.selection)
    setNotice(result.resets.map((reset) => reset.message).join(' '))
  }

  const summary = summarize(configurator, selection)

  return (
    <section aria-labelledby={`${id}-title`} className="rounded-xl border border-border p-16 md:p-24">
      <h2 id={`${id}-title`} className="text-24 font-semibold">
        {steps.length > 0 ? 'Configurer ma demande' : 'Demander une étude'}
      </h2>

      {steps.length > 0 && (
        <ol aria-label="Étapes" className="mt-16 flex flex-wrap gap-8">
          {steps.map((step, index) => {
            const chosen = summary[index]?.optionLabel
            const active = phase === 'configure' && index === current
            return (
              <li key={step.key}>
                <button
                  type="button"
                  onClick={() => goTo(index)}
                  aria-current={active ? 'step' : undefined}
                  className="inline-flex min-h-44 items-center gap-4 rounded-full border border-border px-12 text-14 aria-[current=step]:border-action aria-[current=step]:bg-action aria-[current=step]:text-on-action"
                >
                  <span>{index + 1}.</span> {step.label}
                  {chosen && <span className="sr-only"> : {chosen}</span>}
                  {chosen && <span aria-hidden="true">✓</span>}
                </button>
              </li>
            )
          })}
          <li>
            <button
              type="button"
              onClick={showSummary}
              aria-current={phase === 'summary' ? 'step' : undefined}
              className="inline-flex min-h-44 items-center rounded-full border border-border px-12 text-14 aria-[current=step]:border-action aria-[current=step]:bg-action aria-[current=step]:text-on-action"
            >
              Récapitulatif
            </button>
          </li>
        </ol>
      )}

      <p aria-live="polite" className="mt-12 rounded-sm bg-surface-alt px-12 py-8 text-14 empty:hidden">
        {notice}
      </p>

      {phase === 'configure' && steps[current] && (() => {
        const step = steps[current]
        const groupName = `${id}-${step.key}`
        return (
          <fieldset className="mt-16">
            <legend className="contents">
              <h3 ref={headingRef} tabIndex={-1} className="text-21 font-semibold">
                Étape {current + 1} sur {steps.length} : {step.label}
              </h3>
            </legend>
            {step.image && (
              <div className="relative mt-12 aspect-[16/7] overflow-hidden rounded-md bg-surface-alt">
                <Picture image={step.image} sizes="(min-width: 1069px) 560px, 100vw" />
              </div>
            )}
            <ul className="mt-16 grid grid-cols-2 gap-12 md:grid-cols-3">
              {step.options.map((option) => {
                const checked = selection[step.key] === option.key
                const blockers = blockersOf(configurator, selection, step.key, option.key)
                const hintId = `${groupName}-${option.key}-hint`
                return (
                  <li key={option.key}>
                    <label className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-md border border-border has-checked:border-action has-checked:ring-2 has-checked:ring-action has-focus-visible:outline-2 has-focus-visible:outline-focus">
                      <input
                        type="radio"
                        name={groupName}
                        value={option.key}
                        checked={checked}
                        onChange={() => pick(step.key, option.key)}
                        aria-describedby={blockers.length ? hintId : undefined}
                        className="sr-only"
                      />
                      <span className="relative block aspect-[4/3] bg-surface-alt">
                        <Picture image={option.image} sizes="(min-width: 735px) 180px, 50vw" />
                      </span>
                      <span className="flex flex-1 flex-col gap-4 p-12 text-14">
                        <span className="font-medium">{option.label}</span>
                        {blockers.length > 0 && (
                          <span id={hintId} className="text-12 text-muted">
                            Remplacera : {blockers.join(', ')}
                          </span>
                        )}
                      </span>
                    </label>
                  </li>
                )
              })}
              <li>
                <label className="flex h-full min-h-88 cursor-pointer items-center justify-center rounded-md border border-dashed border-border-strong p-12 text-center text-14 has-checked:border-solid has-checked:border-action has-checked:ring-2 has-checked:ring-action has-focus-visible:outline-2 has-focus-visible:outline-focus">
                  <input
                    type="radio"
                    name={groupName}
                    value=""
                    checked={!selection[step.key]}
                    onChange={() => pick(step.key, null)}
                    className="sr-only"
                  />
                  À préciser plus tard
                </label>
              </li>
            </ul>
            <div className="mt-24 flex flex-wrap gap-12">
              {current > 0 && (
                <button
                  type="button"
                  onClick={() => goTo(current - 1)}
                  className="inline-flex min-h-48 items-center rounded-full border border-border-strong px-24 text-17"
                >
                  Retour
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (current < steps.length - 1) goTo(current + 1)
                  else showSummary()
                }}
                className="inline-flex min-h-48 items-center rounded-full bg-action px-24 text-17 text-on-action hover:bg-action-hover"
              >
                {current < steps.length - 1 ? 'Continuer' : 'Voir le récapitulatif'}
              </button>
            </div>
          </fieldset>
        )
      })()}

      {phase === 'summary' && (
        <div className="mt-16">
          <h3 ref={headingRef} tabIndex={-1} className="text-21 font-semibold">
            {steps.length > 0 ? 'Récapitulatif' : productTitle}
          </h3>
          {steps.length > 0 ? (
            <dl className="mt-12 divide-y divide-border rounded-md border border-border">
              {summary.map((item, index) => (
                <div key={item.step} className="flex flex-wrap items-center justify-between gap-8 px-16 py-12">
                  <dt className="text-14 text-muted">{item.stepLabel}</dt>
                  <dd className="flex items-center gap-12 text-14">
                    <span className={item.optionLabel ? 'font-medium' : 'text-muted'}>
                      {item.optionLabel ?? 'À préciser'}
                    </span>
                    <button type="button" onClick={() => goTo(index)} className="text-14 underline">
                      Modifier<span className="sr-only"> {item.stepLabel}</span>
                    </button>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-8 text-14 text-muted">
              Décrivez votre besoin dans le formulaire ci-dessous.
            </p>
          )}
          <div className="mt-24">
            <QuoteForm
              quotesOpen={quotesOpen}
              contextOptions={contextOptions}
              notice={privacyNotice}
              source={source}
              productSlug={productSlug}
              selection={selection}
            />
          </div>
        </div>
      )}
    </section>
  )
}
