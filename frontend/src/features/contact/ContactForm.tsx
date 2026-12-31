import { CircleAlert, CircleCheck } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'
import { texts } from '../../content/texts.ts'
import { langFromUrl, urlFor } from '../../lib/urls.ts'
import { sendMessage, type SendFailure } from './send.ts'
import { validate, type ContactField, type ContactValues } from './validate.ts'

const control =
  'mt-2 block min-h-control w-full rounded-sm border border-input bg-background px-4 py-2 aria-invalid:border-destructive'
const button =
  'inline-flex min-h-control cursor-pointer items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-default'
const help = 'mt-1 text-muted-foreground'

// Los campos guardan su propio texto: si el envío falla, no se pierde nada.
function readValues(form: HTMLFormElement): ContactValues {
  const data = new FormData(form)
  const text = (name: keyof ContactValues) => String(data.get(name) ?? '')

  return {
    reason: text('reason'),
    name: text('name'),
    email: text('email'),
    company: text('company'),
    message: text('message'),
    consent: text('consent'),
  }
}

export default function ContactForm() {
  const lang = langFromUrl(useLocation().pathname)
  const { contactPage: t, pages } = texts[lang]
  const [invalid, setInvalid] = useState<ContactField[]>([])
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | SendFailure>('idle')
  const reasonRef = useRef<HTMLSelectElement>(null)
  const alertRef = useRef<HTMLDivElement>(null)
  const sentRef = useRef<HTMLDivElement>(null)
  const [search] = useSearchParams()
  const failure = status === 'idle' || status === 'sending' || status === 'sent' ? null : status

  // ?motivo=project deja el motivo elegido. Se hace en el navegador: el HTML ya está generado.
  useEffect(() => {
    const reason = search.get('motivo')
    if (reasonRef.current && reason && reason in t.reasons) reasonRef.current.value = reason
  }, [search, t.reasons])

  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus()
    else if (failure) alertRef.current?.focus()
  }, [status, failure])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return

    const form = event.currentTarget
    const values = readValues(form)
    const found = validate(values)
    setInvalid(found)
    setStatus('idle')
    if (found.length > 0) {
      form.querySelector<HTMLElement>(`[name="${found[0]}"]`)?.focus()
      return
    }

    setStatus('sending')
    setStatus(await sendMessage(values))
  }

  // Un error se quita apenas el campo queda bien. No aparecen nuevos mientras se escribe.
  function recheck(event: FormEvent<HTMLFormElement>) {
    if (invalid.length === 0) return
    const stillInvalid = validate(readValues(event.currentTarget))
    setInvalid(invalid.filter((field) => stillInvalid.includes(field)))
  }

  function field(name: ContactField, helpId?: string) {
    const wrong = invalid.includes(name)
    return {
      id: name,
      name,
      className: control,
      'aria-invalid': wrong,
      'aria-describedby': [helpId, wrong && `${name}-error`].filter(Boolean).join(' ') || undefined,
    }
  }

  function error(name: ContactField) {
    if (!invalid.includes(name)) return null
    return (
      <p id={`${name}-error`} role="alert" className="mt-2 flex items-center gap-2 text-destructive">
        <CircleAlert size={20} aria-hidden="true" />
        {t.errors[name]}
      </p>
    )
  }

  if (status === 'sent') {
    return (
      <div ref={sentRef} tabIndex={-1} className="rounded-sm bg-card p-10">
        <CircleCheck size={40} className="mb-4 text-success" aria-hidden="true" />
        <h2 className="mb-2">{t.sentTitle}</h2>
        <p className="text-reading">{t.sentText}</p>
        <Link viewTransition to={urlFor('projects', lang)} className={`${button} mt-6 no-underline hover:text-primary-foreground`}>
          <span className="underline-slide">{t.seeProjects}</span>
        </Link>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={submit} onInput={recheck} className="flex flex-col gap-6">
      {failure && (
        <div ref={alertRef} role="alert" tabIndex={-1} className="rounded-sm border border-destructive p-4">
          <h2 className="mb-2 flex items-center gap-2">
            <CircleAlert className="shrink-0 text-destructive" aria-hidden="true" />
            {t.failedTitle}
          </h2>
          <p>{t.failed[failure]}</p>
        </div>
      )}

      <div>
        <label htmlFor="reason">{t.reason}</label>
        <select ref={reasonRef} required {...field('reason')}>
          <option value="">{t.reasonEmpty}</option>
          {Object.entries(t.reasons).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {error('reason')}
      </div>

      <div>
        <label htmlFor="name">{t.name}</label>
        <input autoComplete="name" required {...field('name')} />
        {error('name')}
      </div>

      <div>
        <label htmlFor="email">{t.email}</label>
        <p id="email-help" className={help}>{t.emailHelp}</p>
        <input type="email" autoComplete="email" required {...field('email', 'email-help')} />
        {error('email')}
      </div>

      <div>
        <label htmlFor="company">{t.company}</label>
        <input id="company" name="company" autoComplete="organization" className={control} />
      </div>

      <div>
        <label htmlFor="message">{t.message}</label>
        <p id="message-help" className={help}>{t.messageHelp}</p>
        <textarea rows={6} maxLength={4000} required {...field('message', 'message-help')} />
        {error('message')}
      </div>

      <p className="text-muted-foreground">
        {t.privacy} <Link viewTransition to={urlFor('privacy', lang)}>{pages.privacy}</Link>
      </p>

      <div>
        <label className="flex min-h-control cursor-pointer items-center gap-4">
          <input type="checkbox" required {...field('consent')} className="size-6 shrink-0 accent-primary" />
          {t.consent}
        </label>
        {error('consent')}
      </div>

      <div>
        <button type="submit" disabled={status === 'sending'} className={button}>
          <span className="underline-slide">{status === 'sending' ? t.sending : t.send}</span>
        </button>
        <p role="status" className="sr-only">
          {status === 'sending' ? t.sending : ''}
        </p>
      </div>
    </form>
  )
}
