import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FieldSpec } from '../core/forms/types'
import { useForm, type FormController } from '../core/forms/useForm'
import { EmailLink, PhoneLink } from '../core/media/links'
import { ORG } from '../data/content'
import { contactForm, type TopicValue } from '../forms'

const labelClass = 'font-medium'

function Field({ form, field }: { form: FormController; field: FieldSpec }) {
  const mark = field.required ? (
    <span className="text-red-ink" aria-hidden="true">
      {' '}
      *
    </span>
  ) : (
    <span className="text-ink-mute"> (vapaaehtoinen)</span>
  )
  const error = <FieldError form={form} name={field.name} className="mt-1.5 text-[0.95rem] font-medium text-red-ink" />

  if (field.type === 'radio') {
    return (
      <fieldset>
        <legend className={labelClass}>
          {field.label}
          {mark}
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {field.options?.map((o) => (
            <label
              key={o.value}
              className="flex min-h-12 items-center gap-3 rounded-xl border border-line bg-[#fffdf9] px-4 py-2 transition-colors has-[:checked]:border-logo-deep has-[:checked]:bg-[color-mix(in_oklab,var(--color-logo-yellow)_22%,white)]"
            >
              <input {...form.option(field.name, o.value)} className="size-4 accent-[var(--color-logo-deep)]" />
              <span>{o.label}</span>
            </label>
          ))}
        </div>
        {error}
      </fieldset>
    )
  }
  if (field.type === 'checkbox') {
    return (
      <div>
        <label className="flex min-h-11 items-center gap-3">
          <input {...form.input(field.name)} className="size-5 accent-[var(--color-logo-deep)]" />
          <span>{field.label}</span>
        </label>
        {error}
      </div>
    )
  }
  return (
    <div>
      <label htmlFor={form.ids[field.name]} className={labelClass}>
        {field.label}
        {mark}
      </label>
      {field.type === 'textarea' ? <textarea {...form.input(field.name)} rows={5} className="field-input" /> : <input {...form.input(field.name)} className="field-input" />}
      {error}
    </div>
  )
}

/**
 * The association's contact and membership form. Delivery comes from the build: a demo sends
 * nothing ("Demoversio – viestiä ei lähetetty."), production uses Apps Script + Turnstile.
 */
export function ContactForm({ topic, submitLabel = 'Lähetä viesti' }: { topic?: TopicValue; submitLabel?: string }) {
  const form = useForm(contactForm, { initialValues: topic ? { aihe: topic } : undefined })
  return (
    <form {...form.formProps} className="space-y-6">
      <ErrorSummary form={form} className="rounded-xl border-2 border-red-ink bg-[#fff5f3] p-5 text-red-ink [&_a]:underline" />
      <p className="text-[0.95rem] text-ink-soft">Tähdellä (*) merkityt kentät ovat pakollisia.</p>
      {form.visibleFields.map((field) => (
        <Field key={field.name} form={form} field={field} />
      ))}
      <Honeypot form={form} />
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button {...form.submitProps} className="btn btn-primary disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : submitLabel}
        </button>
      </div>
      <FormStatusMessage form={form} className="rounded-xl bg-paper-deep p-4 font-medium empty:hidden" />
      <p className="text-[0.95rem] text-ink-soft">
        Jos lomake ei toimi, lähetä viesti suoraan osoitteeseen <EmailLink email={ORG.email} location="form" className="wash-link break-all" /> tai soita{' '}
        <PhoneLink phone={ORG.phone} location="form" className="wash-link whitespace-nowrap" />.
      </p>
    </form>
  )
}
