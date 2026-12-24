import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Mail, MessageCircle } from 'lucide-react'
import { company, whatsappUrl } from '../data/company'

const rules = {
  email: { pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: 'Enter an email address like name@company.com.' } },
  tel: { validate: (v) => !v || (/^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15) || 'Enter a phone number with 7 to 15 digits.' },
}

function Field({ f, register, error }) {
  const id = `f-${f.name}`
  const props = {
    id, 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-e` : undefined, className: `field ${error ? '!border-coral' : ''}`,
    ...register(f.name, {
      required: f.required && `Enter ${f.label.toLowerCase()}.`,
      validate: f.type === 'tel' ? rules.tel.validate : f.required ? (v) => v.trim() !== '' || `Enter ${f.label.toLowerCase()}.` : undefined,
      pattern: rules[f.type]?.pattern,
      maxLength: { value: f.type === 'textarea' ? 3000 : 200, message: 'This entry is too long.' },
    }),
  }
  return (
    <div className={f.full ? 'sm:col-span-2' : ''}>
      <label htmlFor={id} className="text-sm font-semibold">{f.label}{!f.required && <span className="font-normal text-soft"> (optional)</span>}</label>
      {f.type === 'textarea' ? <textarea rows="5" {...props} />
        : f.type === 'select' ? <select {...props}><option value="">Select an option</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
          : <input type={f.type || 'text'} autoComplete={f.autoComplete} {...props} />}
      {error && <p id={`${id}-e`} role="alert" className="mt-1.5 text-sm font-medium text-[#b4432f]">{error.message}</p>}
    </div>
  )
}

/**
 * Frontend-only form: validates, then hands the details to WhatsApp or the visitor's email app.
 * Nothing is sent by the website itself, so it never claims that a message was delivered.
 * sections: [{ title?, fields: [{ name, label, type, required, options, full, autoComplete }] }]
 */
export default function EnquiryForm({ formName, sections, defaultValues }) {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues })
  const [opened, setOpened] = useState(null)
  const fields = sections.flatMap((s) => s.fields)

  const onSubmit = (values, event) => {
    const channel = event.nativeEvent.submitter?.value === 'email' ? 'email' : 'whatsapp'
    const lines = fields.filter((f) => values[f.name]).map((f) => `${f.label}: ${values[f.name]}`)
    const text = [formName, ...lines].join('\n').slice(0, 1800)
    if (channel === 'email') window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(formName)}&body=${encodeURIComponent(text)}`
    else window.open(whatsappUrl(text), '_blank', 'noopener')
    setOpened({ channel, text })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-10">
      {sections.map((s, i) => (
        <fieldset key={s.title ?? i}>
          {s.title && <legend className="mb-5 font-display text-xl font-bold">{s.title}</legend>}
          <div className="grid gap-5 sm:grid-cols-2">{s.fields.map((f) => <Field key={f.name} f={f} register={register} error={errors[f.name]} />)}</div>
        </fieldset>
      ))}
      <div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="submit" value="whatsapp" className="btn btn-primary"><MessageCircle size={18} aria-hidden="true" />Send on WhatsApp</button>
          <button type="submit" value="email" className="btn btn-mint"><Mail size={18} aria-hidden="true" />Send by email</button>
        </div>
        <p className="mt-3 text-sm text-soft">Your details open in WhatsApp or your email app, where you press send. See the <Link to="/privacy-policy" className="underline">Privacy Policy</Link>.</p>
        <div aria-live="polite">
          {opened && (
            <div className="mt-5 rounded-2xl bg-mint/60 p-5" data-testid="form-opened">
              <p className="font-medium">Your message is prepared. Press send in {opened.channel === 'email' ? 'your email app' : 'WhatsApp'} to deliver it.</p>
              <p className="mt-2 text-sm">If nothing opened, write to <span className="break-all font-semibold">{company.email}</span> or call {company.phones[0]}.</p>
              <button type="button" className="btn btn-ghost mt-3" onClick={() => navigator.clipboard?.writeText(opened.text)}>Copy message</button>
            </div>
          )}
        </div>
      </div>
    </form>
  )
}
