import { useState } from 'react'
import { Panel } from '../components/ui'
import PageHeader from '../components/PageHeader'

// Temporary frontend delivery, as requested. Anyone can inspect this URL in
// the published site; rotate/delete the webhook when moving to a backend.
const TRANSFER_WEBHOOK_URL = 'https://discord.com/api/webhooks/1580661134430838903/riF3XuIS7Ajalb0BoSs0fsP_bWrsZ0yLzxg2JGTH3P7ztd9JWTg9s6UQgnhfNuQFUmdb'

const inputClass = 'mt-1.5 w-full rounded-xl border border-gold/15 bg-ink/70 px-3 py-2.5 text-sm font-semibold text-parchment placeholder:text-parchment/35 outline-none transition focus:border-gold/50 focus:ring-2 focus:ring-gold/10'
const labelClass = 'block text-[10px] font-bold uppercase tracking-[.16em] text-parchment/50'

function Field({ label, name, value, onChange, placeholder, required = true, maxLength = 80, type = 'text' }) {
  return (
    <label className={labelClass}>
      {label}{required && <span className="ml-1 text-gold" aria-hidden="true">*</span>}
      <input
        className={inputClass}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        required={required}
        autoComplete="off"
      />
    </label>
  )
}

function TransferForm() {
  const [form, setForm] = useState({
    name: '',
    kingdom: '',
    power: '',
    alliance: 'No preference',
    timezone: '',
    language: '',
    about: ''
  })
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const update = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' })
  }

  const submit = async (event) => {
    event.preventDefault()
    setStatus({ type: 'sending', message: '' })

    const content = [
      `**New Join Request — ${form.name.trim()}**`,
      `**Kingdom:** ${form.kingdom.trim()}`,
      `**Power:** ${form.power.trim()}`,
      `**Preferred Alliance:** ${form.alliance}`,
      `**Timezone:** ${form.timezone.trim()}`,
      `**Language:** ${form.language.trim()}`,
      `**About:** ${form.about.trim()}`
    ].join('\n')

    try {
      const response = await fetch(TRANSFER_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, allowed_mentions: { parse: [] } })
      })
      if (!response.ok) throw new Error(`Discord returned ${response.status}`)
      setForm({ name: '', kingdom: '', power: '', alliance: 'No preference', timezone: '', language: '', about: '' })
      setStatus({ type: 'success', message: 'Your request has been sent. The kingdom team will review it.' })
    } catch {
      setStatus({ type: 'error', message: 'We couldn’t send your request. Please try again in a moment.' })
    }
  }

  return (
    <Panel className="p-5 sm:p-7">
      <form onSubmit={submit} className="space-y-5">
        <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
          <Field label="Name" name="name" value={form.name} onChange={update} placeholder="Your name" maxLength={40} />
          <Field label="Current Kingdom" name="kingdom" value={form.kingdom} onChange={update} placeholder="e.g. 174" maxLength={12} />
          <Field label="Power" name="power" value={form.power} onChange={update} placeholder="e.g. 250M" maxLength={24} />
          <label className={labelClass}>
            Preferred Alliance
            <select className={inputClass} name="alliance" value={form.alliance} onChange={update}>
              <option>No preference</option>
              <option>TNW</option>
              <option>RYL</option>
              <option>ONE</option>
              <option>JUS</option>
              <option>ITA</option>
            </select>
          </label>
          <Field label="Timezone" name="timezone" value={form.timezone} onChange={update} placeholder="e.g. UTC+1 or 2200" maxLength={32} />
          <Field label="Language" name="language" value={form.language} onChange={update} placeholder="e.g. English" maxLength={40} />
        </div>

        <label className={labelClass}>
          Who are you?<span className="ml-1 text-gold" aria-hidden="true">*</span>
          <textarea
            className={`${inputClass} min-h-28 resize-y`}
            name="about"
            value={form.about}
            onChange={update}
            placeholder="Tell us about your play style, goals, and what you can bring to the kingdom."
            maxLength={1500}
            required
          />
          <span className="mt-1 block text-right text-[10px] font-normal normal-case tracking-normal text-parchment/35">{form.about.length}/1500</span>
        </label>

        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <button className="btn-primary min-h-10 px-5 disabled:cursor-wait disabled:opacity-60" type="submit" disabled={status.type === 'sending'}>
            {status.type === 'sending' ? 'Sending…' : 'Join Us'}
          </button>
          <p aria-live="polite" role={status.type === 'error' ? 'alert' : 'status'} className={`text-sm ${status.type === 'error' ? 'text-rose-300' : status.type === 'success' ? 'text-emerald-300' : 'text-parchment/55'}`}>
            {status.message}
          </p>
        </div>
      </form>
    </Panel>
  )
}

export default function Transfer() {
  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Recruitment Open"
        title="Transfer to Kingdom 167"
        subtitle="Your power deserves a better home."
        art="./assets/hero-transfer.webp"
        alt="Transfer to 167"
      />
      <TransferForm />
    </div>
  )
}
