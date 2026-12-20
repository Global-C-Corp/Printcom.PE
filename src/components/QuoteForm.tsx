'use client'

import Link from 'next/link'
import { useId, useRef, useState } from 'react'

import { readOrigin, track, trackLead } from '@/lib/analytics'
import type { Selection } from '@/lib/configurator/index.ts'
import type { PrivacyNotice, QuoteContextOption } from '@/lib/data'

/** Libellés des groupes de tags (Partie III), repris de la taxonomie. */
const GROUP_LABELS: Record<QuoteContextOption['group'], string> = {
  statut_fichier: 'Statut fichier',
  quantite: 'Quantité',
  delai: 'Délai',
}

type Errors = Partial<Record<'name' | 'company' | 'email' | 'phone' | 'message' | 'form', string>>

type Props = {
  quotesOpen: boolean
  contextOptions: QuoteContextOption[]
  /** Mention validée par le juriste (page Confidentialité publiée), sinon emplacement à valider. */
  notice: PrivacyNotice | null
  source: string
  productSlug?: string | null
  selection?: Selection
}

/**
 * Formulaire de devis (CDC T9) : coordonnées utiles seulement, validation serveur, référence
 * affichée uniquement après enregistrement. En cas d'erreur, la saisie et les choix sont conservés.
 * Libellés provisoires (copywriting en Phase 05). Aucun prix ni engagement de délai.
 */
export function QuoteForm({ quotesOpen, contextOptions, notice, source, productSlug = null, selection = {} }: Props) {
  const id = useId()
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [reference, setReference] = useState<string | null>(null)
  // Identifiant d'envoi conservé entre deux tentatives : un double envoi ne crée qu'une demande.
  const submissionId = useRef<string | null>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)
  const started = useRef(false)

  if (!quotesOpen) {
    return (
      <p role="status" className="rounded-md bg-surface-alt p-16 text-14 text-muted">
        Les demandes en ligne ne sont pas encore ouvertes.
      </p>
    )
  }

  if (reference) {
    return (
      <div className="rounded-md bg-success-surface p-24" role="status">
        <h3 ref={doneRef} tabIndex={-1} className="text-21 font-semibold text-success">
          Demande enregistrée
        </h3>
        <p className="mt-8">
          Référence : <strong>{reference}</strong>
        </p>
        <p className="mt-8 text-14 text-muted">Conservez cette référence pour tout échange avec l’équipe Printcom.</p>
      </div>
    )
  }

  const groups = (Object.keys(GROUP_LABELS) as QuoteContextOption['group'][])
    .map((group) => ({ group, options: contextOptions.filter((o) => o.group === group) }))
    .filter(({ options }) => options.length > 0)

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending) return
    const form = new FormData(event.currentTarget)
    submissionId.current ??= crypto.randomUUID()
    setSending(true)
    setErrors({})
    let next: Errors = {}
    try {
      const response = await fetch('/demande-de-devis/envoyer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionId: submissionId.current,
          name: form.get('name'),
          company: form.get('company'),
          email: form.get('email'),
          phone: form.get('phone'),
          message: form.get('message'),
          website: form.get('website'),
          productSlug,
          selection,
          context: groups.flatMap(({ group }) => {
            const value = Number(form.get(`context-${group}`))
            return Number.isInteger(value) && value > 0 ? [value] : []
          }),
          source,
          ...readOrigin(),
        }),
      })
      const body = (await response.json().catch(() => ({}))) as { reference?: string; errors?: Errors }
      if (response.ok && body.reference) {
        // Conversion seulement après enregistrement dans Payload (201) ; un renvoi reconnu répond 200.
        if (response.status === 201) trackLead(body.reference, productSlug)
        submissionId.current = null
        setReference(body.reference)
        requestAnimationFrame(() => doneRef.current?.focus())
        return
      }
      next = body.errors ?? { form: 'L’envoi n’a pas abouti. Réessayez dans un instant.' }
    } catch {
      next = { form: 'Connexion impossible. Vos informations sont conservées : réessayez.' }
    } finally {
      setSending(false)
    }
    setErrors(next)
    requestAnimationFrame(() => summaryRef.current?.focus())
  }

  const field = (name: keyof Errors) => ({
    id: `${id}-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
  })
  const input =
    'mt-4 block w-full rounded-sm border border-border-strong bg-surface px-12 py-8 text-17 aria-invalid:border-error'
  const errorText = (name: keyof Errors) =>
    errors[name] ? (
      <p id={`${id}-${name}-error`} className="mt-4 text-14 text-error">
        {errors[name]}
      </p>
    ) : null
  const errorList = Object.entries(errors)

  return (
    <form
      onSubmit={onSubmit}
      // Début effectif de la demande : première saisie ou premier choix dans le formulaire.
      onChange={() => {
        if (started.current) return
        started.current = true
        track('quote_started', productSlug)
      }}
      noValidate
      className="flex flex-col gap-16"
    >
      <div ref={summaryRef} tabIndex={-1} aria-live="assertive">
        {errorList.length > 0 && (
          <div role="alert" className="rounded-md bg-error-surface p-16 text-14 text-error">
            <p className="font-medium">La demande n’a pas été envoyée.</p>
            <ul className="mt-4 list-disc pl-20">
              {errorList.map(([key, message]) => (
                <li key={key}>{message}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="grid gap-16 md:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="text-14 font-medium">
            Nom <span aria-hidden="true">*</span>
          </label>
          <input {...field('name')} required autoComplete="name" maxLength={120} className={input} />
          {errorText('name')}
        </div>
        <div>
          <label htmlFor={`${id}-company`} className="text-14 font-medium">
            Entreprise <span aria-hidden="true">*</span>
          </label>
          <input {...field('company')} required autoComplete="organization" maxLength={160} className={input} />
          {errorText('company')}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="text-14 font-medium">
            Email <span aria-hidden="true">*</span>
          </label>
          <input {...field('email')} type="email" required autoComplete="email" maxLength={254} className={input} />
          {errorText('email')}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="text-14 font-medium">
            Téléphone <span className="font-normal text-muted">(facultatif)</span>
          </label>
          <input {...field('phone')} type="tel" autoComplete="tel" maxLength={30} className={input} />
          {errorText('phone')}
        </div>
      </div>

      {groups.length > 0 && (
        <div className="grid gap-16 md:grid-cols-3">
          {groups.map(({ group, options }) => (
            <div key={group}>
              <label htmlFor={`${id}-context-${group}`} className="text-14 font-medium">
                {GROUP_LABELS[group]} <span className="font-normal text-muted">(facultatif)</span>
              </label>
              <select id={`${id}-context-${group}`} name={`context-${group}`} defaultValue="" className={input}>
                <option value="">À préciser</option>
                {options.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.title}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}

      <div>
        <label htmlFor={`${id}-message`} className="text-14 font-medium">
          Votre besoin <span className="font-normal text-muted">(facultatif)</span>
        </label>
        <textarea {...field('message')} rows={5} maxLength={4000} className={input} />
        {errorText('message')}
      </div>

      {/* Champ piège : invisible pour les personnes, rempli par les robots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Ne pas remplir</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-12 text-muted">
        <span aria-hidden="true">*</span> Champs obligatoires.{' '}
        {notice ? (
          <>
            {notice.text}{' '}
            <Link href={notice.href} className="underline">
              {notice.label}
            </Link>
          </>
        ) : (
          '[À VALIDER] Mention d’information sur les données personnelles, à publier avec la page Confidentialité.'
        )}
      </p>

      <button
        type="submit"
        disabled={sending}
        className="inline-flex min-h-48 items-center justify-center self-start rounded-full bg-action px-24 text-17 text-on-action hover:bg-action-hover disabled:opacity-60"
      >
        {sending ? 'Envoi en cours…' : 'Envoyer la demande'}
      </button>
    </form>
  )
}
