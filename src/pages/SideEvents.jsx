import { useEffect, useMemo, useState } from 'react'
import { Panel } from '../components/ui'
import PageHeader from '../components/PageHeader'

const ALLIANCES = ['TNW', 'ONE', 'RYL', 'JUS', 'ITA']
const ANCHOR = Date.UTC(2026, 11, 7, 0, 0, 0) // Monday 2026-12-07 00:00 UTC = Armament 1
const DAY = 24 * 60 * 60 * 1000
const CYCLE_DAYS = 14
const PICKS_PER_EVENT = 10
const COOLDOWN_EVENTS = 2

const ROTATION = [
  { id: 'armament-1', name: 'Armament Competition', round: 1, startOffset: 0 },
  { id: 'officer-1', name: 'Officer Project', round: 1, startOffset: 2 },
  { id: 'armament-2', name: 'Armament Competition', round: 2, startOffset: 4 },
  { id: 'officer-2', name: 'Officer Project', round: 2, startOffset: 6 },
]

const inputClass = 'w-full rounded-xl border border-gold/15 bg-ink/70 px-3 py-2.5 text-sm font-semibold text-parchment outline-none transition focus:border-gold/50 focus:ring-2 focus:ring-gold/10'
const buttonClass = 'rounded-xl bg-gold/20 px-4 py-2.5 text-sm font-bold text-gold-bright transition hover:bg-gold/30 disabled:cursor-not-allowed disabled:opacity-40'
const secondaryButtonClass = 'rounded-xl border border-gold/20 px-4 py-2.5 text-sm font-bold text-parchment/80 transition hover:border-gold/40 hover:bg-white/5'

function fmtUTC(ms) {
  return `${new Date(ms).toISOString().slice(0, 10)} 00:00 UTC`
}

function getCycle(nowMs) {
  const diffDays = Math.floor((nowMs - ANCHOR) / DAY)
  const cycleIndex = Math.floor(diffDays / CYCLE_DAYS)
  const cycleStart = ANCHOR + cycleIndex * CYCLE_DAYS * DAY
  const dayInCycle = diffDays - cycleIndex * CYCLE_DAYS
  const events = ROTATION.map((event) => ({
    ...event,
    start: cycleStart + event.startOffset * DAY,
    end: cycleStart + (event.startOffset + 2) * DAY,
  }))
  const current = events.find((event) => nowMs >= event.start && nowMs < event.end)
  const next = events.find((event) => event.start > nowMs) || null
  const isGap = !current && !next
  return { cycleIndex, cycleStart, dayInCycle, events, current, next, isGap }
}

function useNow() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(timer)
  }, [])
  return now
}

function readLS(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function shuffle(items) {
  const shuffled = [...items]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// seq is the global event number: cycleIndex * 4 + eventIndex (0..3).
// A player picked at S sits out S+1 and S+2, then is eligible at S+3.
function lastSeqFor(history, ign) {
  const matching = history.filter((entry) => entry.ign.toLowerCase() === ign.toLowerCase())
  return matching.length ? Math.max(...matching.map((entry) => entry.seq)) : -99
}

function runLotto(pool, history, targetCycleIndex) {
  let tempHistory = [...history]
  const draws = []
  const notes = []

  ROTATION.forEach((event, index) => {
    const seq = targetCycleIndex * 4 + index
    const label = `${event.name} ${event.round}`
    const eligible = shuffle(pool.filter((person) => seq - lastSeqFor(tempHistory, person.ign) > COOLDOWN_EVENTS))
    const picks = eligible.slice(0, PICKS_PER_EVENT).map((person) => ({ ...person, failsafe: false }))
    let failsafeUsed = false

    if (picks.length < PICKS_PER_EVENT) {
      const pickedNames = new Set(picks.map((person) => person.ign.toLowerCase()))
      const cooldownPool = pool
        .filter((person) => !pickedNames.has(person.ign.toLowerCase()))
        .filter((person) => seq - lastSeqFor(tempHistory, person.ign) <= COOLDOWN_EVENTS)
        .sort((a, b) => lastSeqFor(tempHistory, b.ign) - lastSeqFor(tempHistory, a.ign))
      const fill = cooldownPool.slice(0, PICKS_PER_EVENT - picks.length).map((person) => ({ ...person, failsafe: true }))
      if (fill.length) failsafeUsed = true
      picks.push(...fill)
    }

    if (picks.length < PICKS_PER_EVENT) {
      notes.push(`${label}: only ${picks.length}/${PICKS_PER_EVENT} available — pool too small, even with failsafe.`)
    } else if (failsafeUsed) {
      notes.push(`${label}: failsafe used — ${picks.filter((person) => person.failsafe).length} pick(s) came from cooldown (not enough eligible names).`)
    }

    picks.forEach((person) => {
      tempHistory.push({
        ign: person.ign,
        alliance: person.alliance,
        seq,
        cycle: targetCycleIndex,
        eventId: event.id,
        eventLabel: label,
        failsafe: person.failsafe,
        drawnAt: Date.now(),
      })
    })
    draws.push({ eventId: event.id, eventLabel: label, seq, picks })
  })

  return { draws, newHistory: tempHistory, notes }
}

function LottoPanel({ pool, cycle, now }) {
  const targetCycle = cycle.cycleIndex + 1
  const targetStart = ANCHOR + targetCycle * CYCLE_DAYS * DAY
  const officer2End = cycle.events[3].end
  const canDraw = now >= officer2End
  const drawKey = `side-events:lotto:${targetCycle}`
  const currentDrawKey = `side-events:lotto:${cycle.cycleIndex}`
  const historyKey = 'side-events:lotto-history'

  const [draws, setDraws] = useState(() => readLS(drawKey, null))
  const [currentDraws, setCurrentDraws] = useState(() => readLS(currentDrawKey, null))
  const [history, setHistory] = useState(() => readLS(historyKey, []))
  const [confirmRedraw, setConfirmRedraw] = useState(false)

  useEffect(() => {
    setDraws(readLS(drawKey, null))
    setCurrentDraws(readLS(currentDrawKey, null))
    setHistory(readLS(historyKey, []))
  }, [drawKey, currentDrawKey, historyKey])

  const doDraw = () => {
    const baseHistory = history.filter((entry) => entry.cycle !== targetCycle)
    const { draws: fresh, newHistory, notes } = runLotto(pool, baseHistory, targetCycle)
    const result = { targetCycle, drawnAt: Date.now(), draws: fresh, notes }
    setHistory(newHistory)
    localStorage.setItem(historyKey, JSON.stringify(newHistory))
    setDraws(result)
    localStorage.setItem(drawKey, JSON.stringify(result))
    setConfirmRedraw(false)
  }

  const nextSeq = targetCycle * 4
  const onCooldown = pool
    .map((person) => ({ ...person, lastSeq: lastSeqFor(history, person.ign) }))
    .filter((person) => person.lastSeq > -99 && nextSeq - person.lastSeq <= COOLDOWN_EVENTS)
    .sort((a, b) => b.lastSeq - a.lastSeq)

  return (
    <Panel>
      <h2 className="font-display text-lg font-bold text-parchment">Lotto — Next Cycle</h2>
      <p className="mt-1 text-sm leading-relaxed text-parchment/65">
        At the end of Officer 2, randomly picks <b className="text-parchment">10 people for each of the 4 events</b> in the next 2-week round.
        If you are picked for an event, you sit out the next <b className="text-parchment">2 events</b>.
      </p>
      <p className="mt-1 text-sm text-parchment/65">
        Next draw: for cycle starting {fmtUTC(targetStart)} • Pool: {pool.length} signed up
        {onCooldown.length > 0 && <> • On cooldown for first event: {onCooldown.length}</>}
      </p>

      {!canDraw && !draws && (
        <p className="mt-3 rounded-xl border border-gold/10 bg-ink/50 px-3 py-2 text-sm text-parchment/65">
          Lotto unlocks at the end of Officer 2 — {fmtUTC(officer2End)}. Sign-ups stay open until then.
        </p>
      )}

      {onCooldown.length > 0 && (
        <p className="mt-2 text-xs leading-relaxed text-parchment/50">
          On cooldown: {onCooldown.map((person) => `${person.ign} (last picked ${person.lastSeq - nextSeq + COOLDOWN_EVENTS + 1} event(s) ago)`).join(', ')}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {canDraw && !draws && (
          <button type="button" onClick={doDraw} disabled={pool.length === 0} className={buttonClass}>
            Run Lotto for Next Cycle
          </button>
        )}
        {draws && !confirmRedraw && (
          <button type="button" onClick={() => setConfirmRedraw(true)} className={secondaryButtonClass}>
            Re-draw
          </button>
        )}
        {draws && confirmRedraw && (
          <div className="flex flex-wrap items-center gap-2 text-sm text-parchment/80">
            <span>Re-draw will clear this draw and re-pick. Sure?</span>
            <button type="button" onClick={doDraw} className="rounded-xl bg-rose-500/20 px-3 py-2 font-bold text-rose-200 transition hover:bg-rose-500/30">Yes, re-draw</button>
            <button type="button" onClick={() => setConfirmRedraw(false)} className={secondaryButtonClass}>Cancel</button>
          </div>
        )}
      </div>

      {draws?.notes?.length > 0 && (
        <div className="mt-3 space-y-1">
          {draws.notes.map((note, index) => (
            <p key={`${index}-${note}`} className="rounded-xl border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-sm text-amber-100">{note}</p>
          ))}
        </div>
      )}

      {draws && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {draws.draws.map((draw) => (
            <div key={draw.eventId} className="rounded-xl border border-gold/10 bg-ink/50 px-3 py-3">
              <p className="text-sm font-bold text-parchment">{draw.eventLabel} — {draw.picks.length}/10</p>
              <ol className="mt-2 space-y-1">
                {draw.picks.map((person) => (
                  <li key={person.ign} className="text-sm text-parchment/80">
                    {person.ign} <span className="text-parchment/50">• {person.alliance}</span>
                    {person.failsafe && <span className="ml-2 rounded bg-amber-400/10 px-1.5 py-0.5 text-xs text-amber-100">failsafe</span>}
                  </li>
                ))}
              </ol>
              {draw.picks.length < PICKS_PER_EVENT && <p className="mt-2 text-xs text-rose-200">Short by {PICKS_PER_EVENT - draw.picks.length} — not enough names in pool.</p>}
            </div>
          ))}
        </div>
      )}

      {currentDraws && (
        <div className="mt-4 border-t border-gold/10 pt-4">
          <p className="text-xs font-bold uppercase tracking-[.12em] text-parchment/45">Picked for this cycle</p>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {currentDraws.draws.map((draw) => (
              <div key={draw.eventId} className="rounded-xl border border-gold/10 bg-ink/50 px-3 py-3">
                <p className="text-sm font-bold text-parchment">{draw.eventLabel} — {draw.picks.length}/10</p>
                <p className="mt-1 text-sm text-parchment/70">{draw.picks.map((person) => person.ign).join(', ') || '—'}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </Panel>
  )
}

function SignupForm({ eventKey, signups, setSignups }) {
  const [ign, setIgn] = useState('')
  const [alliance, setAlliance] = useState(ALLIANCES[0])

  const save = (list) => {
    setSignups(list)
    localStorage.setItem(`side-events:${eventKey}`, JSON.stringify(list))
  }

  const submit = (event) => {
    event.preventDefault()
    const name = ign.trim()
    if (!name || signups.some((signup) => signup.ign.toLowerCase() === name.toLowerCase())) return
    save([...signups, { ign: name, alliance }])
    setIgn('')
  }

  const remove = (name) => save(signups.filter((signup) => signup.ign !== name))

  return (
    <div>
      <form onSubmit={submit} className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
        <label className="sr-only" htmlFor="side-events-ign">In-game name</label>
        <input
          id="side-events-ign"
          value={ign}
          onChange={(event) => setIgn(event.target.value)}
          placeholder="Your in-game name"
          maxLength={40}
          autoComplete="off"
          className={inputClass}
        />
        <label className="sr-only" htmlFor="side-events-alliance">Alliance</label>
        <select id="side-events-alliance" value={alliance} onChange={(event) => setAlliance(event.target.value)} className={inputClass}>
          {ALLIANCES.map((name) => <option key={name} value={name}>{name}</option>)}
        </select>
        <button type="submit" disabled={!ign.trim()} className={buttonClass}>Sign Up</button>
      </form>

      <div className="mt-4">
        <p className="text-xs font-bold uppercase tracking-[.12em] text-parchment/45">Signed up — {signups.length}</p>
        {signups.length === 0 ? (
          <p className="mt-2 text-sm text-parchment/65">No sign-ups yet.</p>
        ) : (
          <ul className="mt-2 space-y-2">
            {signups.map((signup) => (
              <li key={signup.ign} className="flex items-center justify-between gap-3 rounded-xl border border-gold/10 bg-ink/50 px-3 py-2.5 text-sm text-parchment">
                <span className="min-w-0 truncate"><span className="font-bold">{signup.ign}</span> <span className="text-parchment/50">• {signup.alliance}</span></span>
                <button type="button" onClick={() => remove(signup.ign)} aria-label={`Remove ${signup.ign}`} className="shrink-0 text-xs text-parchment/50 transition hover:text-rose-200">Remove</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default function SideEvents() {
  const now = useNow()
  const cycle = useMemo(() => getCycle(now), [now])
  const signupKey = `side-events-cycle-${cycle.cycleIndex}`
  const [signups, setSignups] = useState(() => readLS(`side-events:${signupKey}`, []))

  useEffect(() => {
    setSignups(readLS(`side-events:${signupKey}`, []))
  }, [signupKey])

  const currentLabel = cycle.current
    ? `${cycle.current.name} ${cycle.current.round}`
    : cycle.isGap ? 'Gap Week — No Events' : 'Between Events'
  const nextLabel = cycle.next
    ? `${cycle.next.name} ${cycle.next.round} — ${fmtUTC(cycle.next.start)}`
    : 'Next cycle starts Monday 00:00 UTC'

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Kingdom Activities"
        title="Side Events"
        subtitle="Sign up for Armament Competition and Officer Project, track the rotation, and see each cycle’s lotto picks."
        art="./assets/hero-transfer.webp"
        alt="Kingdom event"
      />

      <div className="royal-divider"><span className="royal-divider-icon">◆</span></div>

      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow mb-1">Now Live</p>
            <h2 className="font-display text-lg font-bold text-parchment">{currentLabel}</h2>
            {cycle.current && <p className="mt-1 text-sm text-parchment/65">Ends {fmtUTC(cycle.current.end)} • Day {cycle.dayInCycle + 1} of 14 in this cycle</p>}
            {cycle.isGap && <p className="mt-1 text-sm text-parchment/65">Events return Monday 00:00 UTC — Armament Competition 1</p>}
          </div>
          <div className="sm:text-right">
            <p className="eyebrow mb-1">Up Next</p>
            <p className="text-sm font-bold text-parchment">{nextLabel}</p>
          </div>
        </div>
      </Panel>

      <Panel>
        <h2 className="font-display text-lg font-bold text-parchment">Rotation — This Cycle</h2>
        <p className="mt-1 text-sm text-parchment/65">Cycle starts {fmtUTC(cycle.cycleStart)} • All times UTC 00:00 • Each event runs 2 days</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {cycle.events.map((event) => {
            const isCurrent = cycle.current?.id === event.id
            const isPast = now >= event.end
            return (
              <div key={event.id} className={`rounded-xl border px-3 py-3 ${isCurrent ? 'border-gold/40 bg-gold/10' : 'border-gold/10 bg-ink/50'}`}>
                <p className="text-sm font-bold text-parchment">
                  {event.name} {event.round}
                  {isCurrent && <span className="ml-2 text-xs text-gold-bright">● LIVE</span>}
                  {isPast && !isCurrent && <span className="ml-2 text-xs text-parchment/40">Done</span>}
                </p>
                <p className="mt-1 text-xs text-parchment/65">{fmtUTC(event.start)} → {fmtUTC(event.end)}</p>
              </div>
            )
          })}
          <div className="rounded-xl border border-gold/10 bg-ink/50 px-3 py-3">
            <p className="text-sm font-bold text-parchment">Gap Week</p>
            <p className="mt-1 text-xs text-parchment/65">{fmtUTC(cycle.cycleStart + 8 * DAY)} → {fmtUTC(cycle.cycleStart + 14 * DAY)} • No events until next cycle</p>
          </div>
        </div>
      </Panel>

      <Panel>
        <h2 className="font-display text-lg font-bold text-parchment">Sign Up</h2>
        <p className="mt-1 text-sm leading-relaxed text-parchment/65">One sign-up covers all events in this cycle — Armament Competition 1 &amp; 2 and Officer Project 1 &amp; 2.</p>
        <div className="mt-4"><SignupForm eventKey={signupKey} signups={signups} setSignups={setSignups} /></div>
      </Panel>

      <LottoPanel pool={signups} cycle={cycle} now={now} />
    </div>
  )
}
