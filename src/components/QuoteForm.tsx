'use client'

import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'

import { readOrigin, track, trackLead } from '@/lib/analytics'
import type { PrivacyNotice } from '@/lib/data'
import { desiredDateBounds, FILE_STATUS_OPTIONS, TIMING_OPTIONS, TIMING_WITH_DATE } from '@/lib/quote/qualification'
import { MESSAGE_MIN_WITHOUT_PRODUCT } from '@/lib/quote/validate'
import { countLabel, withItem, type RfqItem } from '@/lib/rfq'
import { paths } from '@/lib/urls'

import { rfq, useHydrated, useRfqItems } from './rfq/store'

type Field = 'name' | 'company' | 'email' | 'phone' | 'message' | 'items' | 'fileStatus' | 'timing' | 'desiredDate'
type Errors = Partial<Record<Field | 'form', string>>

type Props = {
  quotesOpen: boolean
  /** Mention validée par le juriste (page Confidentialité publiée), sinon emplacement à valider. */
  notice: PrivacyNotice | null
  source: string
  /** Produit présélectionné (?produit=, fiche produit) : ajouté à « Ma demande ». */
  preselected?: { slug: string; title: string } | null
}

const primary =
  'inline-flex min-h-48 items-center justify-center rounded-full bg-action px-24 text-17 text-on-action hover:bg-action-hover disabled:opacity-60'
const secondary =
  'inline-flex min-h-44 items-center justify-center rounded-full border border-border-strong px-20 text-14 hover:bg-surface-alt'

/** Produit unique : son slug accompagne les événements du contrat Analytics ; sinon aucun. */
const singleSlug = (items: RfqItem[]): string | null => (items.length === 1 ? items[0].slug : null)

/**
 * Demande de devis unifiée (CDC T9, 22/12/2026) : produit présélectionné, liste multiproduit ou
 * demande générale. Quantité facultative par ligne, besoin libre, coordonnées professionnelles
 * (Entreprise obligatoire), aucun choix technique imposé. Réponses facultatives (25/12/2026) :
 * statut fichier et délai, date souhaitée seulement avec « J'ai une date précise ». Validation
 * serveur, référence affichée
 * uniquement après enregistrement ; en cas d'erreur, la saisie et la liste sont conservées.
 * Libellés provisoires (copywriting en Phase 05). Aucun prix ni engagement de délai.
 */
export function QuoteForm({ quotesOpen, notice, source, preselected = null }: Props) {
  const id = useId()
  const stored = useRfqItems()
  const hydrated = useHydrated()
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<{ reference: string; items: RfqItem[] } | null>(null)
  // Délai choisi : ouvre le champ facultatif « Date souhaitée » (bornes calculées à l'ouverture).
  const [timing, setTiming] = useState('')
  const [dateBounds, setDateBounds] = useState<{ min: string; max: string } | null>(null)
  // Identifiant d'envoi conservé entre deux tentatives : un double envoi ne crée qu'une demande.
  const submissionId = useRef<string | null>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)
  const started = useRef(false)

  // Produit présélectionné : rejoint la liste dès l'affichage, puis l'adresse redevient
  // /demande-de-devis (un retrait reste un retrait après rechargement). Avant l'hydratation, le HTML
  // serveur montre déjà ce produit.
  const preSlug = preselected?.slug
  const preTitle = preselected?.title
  useEffect(() => {
    if (!preSlug || !preTitle) return
    rfq.add({ slug: preSlug, title: preTitle }, { silent: true })
    window.history.replaceState(null, '', paths.quote())
  }, [preSlug, preTitle])

  const items = hydrated || !preselected ? stored : withItem(stored, preselected)
  const listReady = hydrated || Boolean(preselected)

  if (done) {
    return (
      <div className="rounded-md bg-success-surface p-24" role="status">
        <h2 ref={doneRef} tabIndex={-1} className="text-21 font-semibold text-success">
          Demande enregistrée
        </h2>
        <p className="mt-8">
          Référence : <strong>{done.reference}</strong>
        </p>
        {done.items.length > 0 && (
          <p className="mt-8 text-14">
            {countLabel(done.items.length)} : {done.items.map((item) => item.title).join(', ')}.
          </p>
        )}
        <p className="mt-8 text-14 text-muted">Conservez cette référence pour tout échange avec l’équipe Printcom.</p>
      </div>
    )
  }

  const needRequired = listReady && items.length === 0

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending) return
    const form = new FormData(event.currentTarget)
    const sent = items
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
          items: sent.map((item) => ({ slug: item.slug, quantity: item.quantity })),
          fileStatus: form.get('fileStatus'),
          timing: form.get('timing'),
          desiredDate: timing === TIMING_WITH_DATE ? form.get('desiredDate') : undefined,
          source,
          ...readOrigin(),
        }),
      })
      const body = (await response.json().catch(() => ({}))) as {
        reference?: string
        errors?: Errors
        unavailable?: string[]
      }
      if (response.ok && body.reference) {
        // Conversion seulement après enregistrement dans Payload (201) ; un renvoi reconnu répond 200.
        if (response.status === 201) trackLead(body.reference, singleSlug(sent))
        submissionId.current = null
        rfq.clear()
        setDone({ reference: body.reference, items: sent })
        requestAnimationFrame(() => doneRef.current?.focus())
        return
      }
      // Produits dépubliés depuis la sélection : retirés de la liste, le visiteur vérifie et renvoie.
      if (body.unavailable?.length) {
        rfq.removeMany(body.unavailable)
        submissionId.current = null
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

  const itemsSection = (
      <section aria-labelledby={`${id}-items-title`} className="flex flex-col gap-16">
        <div className="flex flex-wrap items-baseline justify-between gap-8">
          <h2 id={`${id}-items-title`} className="text-24 font-semibold">
            Produits de ma demande
          </h2>
          {listReady && items.length > 0 && <span className="text-14 text-muted">{countLabel(items.length)}</span>}
        </div>
        {!listReady || items.length === 0 ? (
          // Avant lecture de la liste (rendu serveur), même encombrement que la liste vide, texte masqué :
          // aucun décalage de la page à l'affichage (CLS).
          <p
            aria-hidden={!listReady || undefined}
            className={`rounded-md bg-surface-alt p-16 text-14 ${listReady ? '' : 'invisible'}`}
          >
            Aucun produit sélectionné. Décrivez directement votre besoin ci-dessous, ou ajoutez des produits depuis le
            catalogue.
          </p>
        ) : (
          <ul className="flex flex-col divide-y divide-border border-y border-border">
            {items.map((item) => (
              <li key={item.slug} className="flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
                <Link href={paths.product(item.slug)} className="font-medium hover:underline md:pb-8">
                  {item.title}
                </Link>
                <div className="flex items-end gap-12">
                  <div>
                    <label htmlFor={`${id}-qty-${item.slug}`} className="text-14">
                      Quantité<span className="sr-only"> pour {item.title}</span>{' '}
                      <span className="text-muted">(si connue)</span>
                    </label>
                    <input
                      id={`${id}-qty-${item.slug}`}
                      type="text"
                      inputMode="text"
                      maxLength={40}
                      value={item.quantity}
                      onChange={(event) => rfq.setQuantity(item.slug, event.target.value)}
                      className="mt-4 block h-44 w-160 rounded-sm border border-border-strong bg-surface px-12 text-17"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => rfq.remove(item.slug)}
                    className="inline-flex min-h-44 items-center rounded-sm px-8 text-14 underline hover:bg-surface-alt"
                  >
                    Retirer<span className="sr-only"> {item.title} de ma demande</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {errorText('items')}
        <div>
          <Link href={paths.catalogue()} className={secondary}>
            Continuer ma sélection
          </Link>
        </div>
      </section>
  )

  if (!quotesOpen) {
    return (
      <div className="flex flex-col gap-32">
        {itemsSection}
        <p role="status" className="rounded-md bg-surface-alt p-16 text-14 text-muted">
          Les demandes en ligne ne sont pas encore ouvertes.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      // Début effectif de la demande : première saisie ou premier choix dans le formulaire.
      onChange={() => {
        if (started.current) return
        started.current = true
        track('quote_started', singleSlug(items))
      }}
      noValidate
      className="flex flex-col gap-32"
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

      {itemsSection}

      <section aria-labelledby={`${id}-contact-title`} className="flex flex-col gap-16">
        <h2 id={`${id}-contact-title`} className="text-24 font-semibold">
          Votre besoin et vos coordonnées
        </h2>

        <div>
          <label htmlFor={`${id}-message`} className="text-14 font-medium">
            Votre besoin{' '}
            {needRequired ? (
              <span aria-hidden="true">*</span>
            ) : (
              <span className="font-normal text-muted">(facultatif)</span>
            )}
          </label>
          <p id={`${id}-message-hint`} className="mt-4 text-14 text-muted">
            Contexte, usage, contraintes ou questions : Printcom prend en charge la qualification technique. Obligatoire
            sans produit sélectionné ({MESSAGE_MIN_WITHOUT_PRODUCT} caractères au moins).
          </p>
          <textarea
            {...field('message')}
            aria-describedby={[`${id}-message-hint`, errors.message ? `${id}-message-error` : ''].filter(Boolean).join(' ')}
            required={needRequired}
            rows={5}
            maxLength={4000}
            className={input}
          />
          {errorText('message')}
        </div>

        <div className="grid gap-16 md:grid-cols-2">
          <div>
            <label htmlFor={`${id}-fileStatus`} className="text-14 font-medium">
              Statut fichier <span className="font-normal text-muted">(facultatif)</span>
            </label>
            <select {...field('fileStatus')} defaultValue="" className={input}>
              <option value="">À préciser</option>
              {FILE_STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errorText('fileStatus')}
          </div>
          <div>
            <label htmlFor={`${id}-timing`} className="text-14 font-medium">
              Délai <span className="font-normal text-muted">(facultatif)</span>
            </label>
            <select
              {...field('timing')}
              value={timing}
              onChange={(event) => {
                setTiming(event.target.value)
                if (event.target.value === TIMING_WITH_DATE) setDateBounds(desiredDateBounds())
              }}
              className={input}
            >
              <option value="">À préciser</option>
              {TIMING_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errorText('timing')}
            {timing === TIMING_WITH_DATE && (
              <div className="mt-16">
                <label htmlFor={`${id}-desiredDate`} className="text-14 font-medium">
                  Date souhaitée <span className="font-normal text-muted">(facultatif)</span>
                </label>
                <input {...field('desiredDate')} type="date" min={dateBounds?.min} max={dateBounds?.max} className={input} />
                {errorText('desiredDate')}
              </div>
            )}
          </div>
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
              Email professionnel <span aria-hidden="true">*</span>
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

        {/* Champ piège : invisible pour les personnes, rempli par les robots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${id}-website`}>Ne pas remplir</label>
          <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <p className="text-12 text-muted">
          <span aria-hidden="true">*</span> Champs obligatoires. Demande sans prix ni engagement d’achat.{' '}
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

        <button type="submit" disabled={sending} className={`${primary} self-start`}>
          {sending ? 'Envoi en cours…' : 'Envoyer ma demande'}
        </button>
      </section>
    </form>
  )
}
