import { useEffect, useState } from 'react'
import { Panel } from '../components/ui'
import PageHeader from '../components/PageHeader'

const API_URL = 'https://kingshot-giftcode.centurygame.com/api/gift_code'
const CLIENT_KEY = 'mN4!pQs6JrYwV9'

function md5(text) {
  const bytes = Array.from(new TextEncoder().encode(text))
  const bitLength = bytes.length * 8

  bytes.push(0x80)
  while (bytes.length % 64 !== 56) bytes.push(0)
  for (let i = 0; i < 8; i += 1) {
    bytes.push(Math.floor(bitLength / 2 ** (8 * i)) & 0xff)
  }

  const shifts = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
  ]
  const constants = Array.from(
    { length: 64 },
    (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) >>> 0,
  )

  let a0 = 0x67452301
  let b0 = 0xefcdab89
  let c0 = 0x98badcfe
  let d0 = 0x10325476

  for (let offset = 0; offset < bytes.length; offset += 64) {
    const words = []
    for (let i = 0; i < 16; i += 1) {
      const p = offset + i * 4
      words[i] =
        (bytes[p] |
          (bytes[p + 1] << 8) |
          (bytes[p + 2] << 16) |
          (bytes[p + 3] << 24)) >>>
        0
    }

    let a = a0
    let b = b0
    let c = c0
    let d = d0

    for (let i = 0; i < 64; i += 1) {
      let f
      let g

      if (i < 16) {
        f = (b & c) | (~b & d)
        g = i
      } else if (i < 32) {
        f = (d & b) | (~d & c)
        g = (5 * i + 1) % 16
      } else if (i < 48) {
        f = b ^ c ^ d
        g = (3 * i + 5) % 16
      } else {
        f = c ^ (b | ~d)
        g = (7 * i) % 16
      }

      const sum = (a + f + constants[i] + words[g]) >>> 0
      const shift = shifts[i]
      const rotated =
        ((sum << shift) | (sum >>> (32 - shift))) >>> 0
      const next = (b + rotated) >>> 0

      a = d
      d = c
      c = b
      b = next
    }

    a0 = (a0 + a) >>> 0
    b0 = (b0 + b) >>> 0
    c0 = (c0 + c) >>> 0
    d0 = (d0 + d) >>> 0
  }

  function littleEndianHex(word) {
    let out = ''
    for (let i = 0; i < 4; i += 1) {
      out += ((word >>> (i * 8)) & 0xff).toString(16).padStart(2, '0')
    }
    return out
  }

  return (
    littleEndianHex(a0) +
    littleEndianHex(b0) +
    littleEndianHex(c0) +
    littleEndianHex(d0)
  )
}

function friendlyResult(data) {
  const labels = {
    20000: ['success', 'Code redeemed. Check the character’s in-game mail for the reward.'],
    40005: ['failure', 'The code has reached its redemption limit.'],
    40007: ['failure', 'The gift code has expired.'],
    40008: ['failure', 'This player has already claimed this code.'],
    40010: ['failure', 'This player does not meet the code’s eligibility requirements.'],
    40011: ['failure', 'A reward of this type has already been claimed.'],
    40014: ['failure', 'The gift code was not found. Check its spelling and capitalization.'],
    40019: ['failure', 'The service says this player has redeemed too recently. Try again later.'],
    40020: ['failure', 'The player ID and kingdom may not match. Check both values.'],
  }

  const code = Number(data?.err_code)
  return labels[code] || [
    'failure',
    data?.msg || data?.message || 'The service returned a response that needs review.',
  ]
}

function formatDate(value) {
  if (!value) return 'No expiry announced'
  const numeric = typeof value === 'number' || /^\d+(\.\d+)?$/.test(String(value))
  const timestamp = numeric
    ? Number(value) * (Number(value) < 100000000000 ? 1000 : 1)
    : value
  const date = new Date(timestamp)

  if (Number.isNaN(date.getTime())) return `Expiry: ${value}`
  return `Expires ${new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(date)} (UTC)`
}

export default function GiftCode() {
  const [codes, setCodes] = useState([])
  const [codesMeta, setCodesMeta] = useState('Loading the latest code list…')
  const [form, setForm] = useState({ fid: '', kid: '167', cdk: '' })
  const [consent, setConsent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState(null)
  const [result, setResult] = useState(null)

  useEffect(() => {
    let cancelled = false

    fetch('/assets/data/giftcodes.json', { cache: 'no-cache' })
      .then((response) => {
        if (!response.ok) throw new Error('Code list unavailable')
        return response.json()
      })
      .then((data) => {
        if (!Array.isArray(data.codes)) throw new Error('Unexpected code-list format')
        if (cancelled) return
        setCodes(data.codes)
        setCodesMeta(
          data.updated_at
            ? `Active codes · list last changed ${new Intl.DateTimeFormat(undefined, {
                dateStyle: 'medium',
                timeStyle: 'short',
                timeZone: 'UTC',
              }).format(new Date(data.updated_at))} UTC`
            : 'Active codes · waiting for the first successful scheduled update',
        )
      })
      .catch(() => {
        if (!cancelled) setCodesMeta('The code list could not be loaded. You can still enter a code manually.')
      })

    return () => {
      cancelled = true
    }
  }, [])

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!consent || submitting) return

    const fid = form.fid.trim()
    const kid = form.kid.trim()
    const cdk = form.cdk.trim()
    const time = String(Math.floor(Date.now() / 1000))
    const signText = `cdk=${cdk}&fid=${fid}&kid=${kid}&time=${time}${CLIENT_KEY}`
    const params = new URLSearchParams({
      sign: md5(signText),
      fid,
      cdk,
      kid,
      time,
    })

    setSubmitting(true)
    setStatus({ kind: 'info', text: 'Sending the redemption request…' })
    setResult(null)

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: params.toString(),
      })

      const responseText = await response.text()
      let data
      try {
        data = JSON.parse(responseText)
      } catch {
        data = { response: responseText }
      }

      if (data?.err_code !== undefined) {
        const [kind, message] = friendlyResult(data)
        setResult({
          kind,
          badge: Number(data.err_code) === 20000 ? 'SUCCESS' : `ERROR ${data.err_code}`,
          summary: message,
          raw: data,
        })
      } else if (response.ok) {
        setResult({
          kind: 'failure',
          badge: 'RESPONSE RECEIVED',
          summary: 'The service replied, but its response format was not recognized. Review the details below.',
          raw: data,
        })
      } else {
        setResult({
          kind: 'failure',
          badge: `HTTP ${response.status}`,
          summary: 'The service returned an HTTP error. Review the response details below.',
          raw: data,
        })
      }

      setStatus({
        kind: 'info',
        text: `Request completed with HTTP ${response.status}.`,
      })
    } catch {
      setStatus({
        kind: 'error',
        text: 'Could not read a response from the redemption service. This may be a network or browser cross-origin restriction. Check the official redemption page before trying again, because the request may have reached the service.',
      })
      setResult({
        kind: 'failure',
        badge: 'NO RESPONSE',
        summary: 'The redemption outcome is unknown. Check the game or official gift-code page before resubmitting, because the first request may have reached the server.',
        raw: 'No readable API response was received.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  function useCode(code) {
    setForm((current) => ({ ...current, cdk: code }))
    document.getElementById('gift-code')?.focus()
  }

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Kingshot player resource"
        title="Gift Codes"
        subtitle="Find current community-reported codes and redeem them through Kingshot’s official redemption service."
        art="./assets/hero-guides.webp"
        alt="Kingshot guides and resources"
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Panel glow>
          <div className="eyebrow">Active gift codes</div>
          <h2 className="mt-2 font-display text-xl font-bold text-parchment">Latest codes</h2>
          <p className="mt-2 text-sm leading-relaxed text-parchment/60">{codesMeta}</p>
          <div className="mt-3 space-y-2">
            {codes.length ? codes.map((item, index) => (
              item?.code && (
                <div key={`${item.code}-${index}`} className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-black/10 p-3">
                  <div className="min-w-0">
                    <div className="break-all font-semibold text-parchment">{item.code}</div>
                    <div className="mt-1 text-xs text-parchment/50">{formatDate(item.expires_at)}</div>
                  </div>
                  <button
                    className="shrink-0 rounded-md border border-gold/30 px-3 py-2 text-xs font-semibold text-gold-bright hover:bg-gold/10"
                    type="button"
                    onClick={() => useCode(item.code)}
                  >
                    Use code
                  </button>
                </div>
              )
            )) : (
              <p className="text-sm text-parchment/50">You can still enter a gift code manually below.</p>
            )}
          </div>
          <p className="mt-3 text-xs text-parchment/40">
            Community-sourced list; codes may expire or have account requirements.{' '}
            <a
              className="text-gold-bright hover:text-gold"
              href="https://kingshot.net/gift-codes/"
              target="_blank"
              rel="noopener noreferrer"
            >
              View the source ↗
            </a>
          </p>
        </Panel>

        <Panel>
          <div className="eyebrow">Redeem a code</div>
          <h2 className="mt-2 font-display text-xl font-bold text-parchment">Player details</h2>
          <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
            <label className="block text-sm text-parchment/70" htmlFor="player-id">Player ID</label>
            <input
              className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-parchment"
              id="player-id"
              name="fid"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              required
              maxLength={32}
              placeholder="Enter your player ID"
              value={form.fid}
              onChange={updateField}
            />

            <label className="block text-sm text-parchment/70" htmlFor="kingdom-id">Kingdom</label>
            <input
              className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-parchment"
              id="kingdom-id"
              name="kid"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              required
              maxLength={12}
              placeholder="e.g. 167"
              value={form.kid}
              onChange={updateField}
            />

            <label className="block text-sm text-parchment/70" htmlFor="gift-code">Gift code</label>
            <input
              className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-parchment"
              id="gift-code"
              name="cdk"
              type="text"
              autoComplete="off"
              autoCapitalize="characters"
              required
              maxLength={80}
              placeholder="Enter the gift code"
              value={form.cdk}
              onChange={updateField}
            />

            <label className="flex items-start gap-2 text-xs leading-relaxed text-parchment/60">
              <input
                className="mt-0.5 accent-amber-400"
                type="checkbox"
                required
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
              />
              <span>
                I understand this submits a redemption to Century Games and the code may be limited or single use.
              </span>
            </label>

            <button
              className="flex w-full items-center justify-between rounded-lg bg-gold px-4 py-3 font-semibold text-ink disabled:cursor-wait disabled:opacity-60"
              id="redeem-button"
              type="submit"
              disabled={submitting}
            >
              <span>{submitting ? 'Submitting…' : 'Redeem gift code'}</span>
              <span aria-hidden="true">→</span>
            </button>
          </form>

          {status && (
            <p className={`mt-3 text-sm ${status.kind === 'error' ? 'text-red-300' : 'text-parchment/60'}`} role="status" aria-live="polite">
              {status.text}
            </p>
          )}
        </Panel>
      </div>

      {result && (
        <Panel>
          <div className="eyebrow">Service response</div>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h2 className="font-display text-xl font-bold text-parchment">Result</h2>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${result.kind === 'success' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-red-500/15 text-red-300'}`}>
              {result.badge}
            </span>
          </div>
          <p className="mt-3 text-sm text-parchment/70">{result.summary}</p>
          <details className="mt-4">
            <summary className="cursor-pointer text-sm text-gold-bright">Show response details</summary>
            <pre className="mt-2 max-w-full overflow-auto rounded-lg bg-black/30 p-3 text-xs text-parchment/60">
              {typeof result.raw === 'string' ? result.raw : JSON.stringify(result.raw, null, 2)}
            </pre>
          </details>
        </Panel>
      )}

      <Panel>
        <div className="eyebrow">Before you submit</div>
        <p className="mt-2 text-sm leading-relaxed text-parchment/60">
          Your player ID, kingdom, and gift code are sent directly to Century Games. This page does not save them. The redemption service and request signature are based on third-party documentation and may change.
        </p>
      </Panel>
    </div>
  )
}