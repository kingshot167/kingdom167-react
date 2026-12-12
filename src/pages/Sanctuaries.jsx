import { useEffect, useMemo, useRef, useState } from 'react'
import { Panel } from '../components/ui'
import PageHeader from '../components/PageHeader'

const ALLIANCES = ['TNW', 'ONE', 'RYL', 'JUS', 'ITA']
const ALLIANCE_STYLES = {
  TNW: { color: '#38a8ff', soft: 'rgba(56,168,255,.14)', text: '#7cc6ff' },
  ONE: { color: '#4ade80', soft: 'rgba(74,222,128,.13)', text: '#7ce8a4' },
  RYL: { color: '#ff5265', soft: 'rgba(255,82,101,.14)', text: '#ff8c99' },
  JUS: { color: '#b47cff', soft: 'rgba(180,124,255,.15)', text: '#d3b5ff' },
  ITA: { color: '#d9a93a', soft: 'rgba(217,169,58,.14)', text: '#f2d67a' },
}
const ANCHOR = Date.UTC(2026, 10, 2, 0, 0, 0) // Phase 1 anchor: Monday 2 November 2026
const DAY = 24 * 60 * 60 * 1000
const PHASE_DAYS = 7
const PHASE_COUNT = 8
const SPAWN_TIMES = ['03:00', '09:00', '13:00', '14:00', '17:00']
const LOCATIONS = [
  ...Array.from({ length: 12 }, (_, i) => `Sanct ${i + 1}`),
  'Fortress 1', 'Fortress 2', 'Fortress 3', 'Fortress 4',
]
const INITIAL_ASSIGNMENTS = {
  TNW: ['Sanct 7', 'Sanct 9', 'Fortress 4'],
  ONE: ['Sanct 3', 'Sanct 5', 'Fortress 1'],
  RYL: ['Sanct 8', 'Sanct 12', 'Fortress 3'],
  JUS: ['Sanct 1', 'Sanct 10', 'Fortress 2'],
  ITA: ['Sanct 4', 'Sanct 6', 'Sanct 11'],
}
const PHASE_REWARDS = {
  'Sanct 1': ['Shard', 'Health Buff', 'Speedups', 'Teleports', 'Epic Shards', 'Health Buff', 'Speedups', 'XP Hero'],
  'Sanct 2': ['Teleports', 'Shard', 'Health Buff', 'XP Hero', 'XP Hero', 'Epic Shards', 'Health Buff', 'Speedups'],
  'Sanct 3': ['Speedups', 'Teleports', 'Shard', 'Health Buff', 'Speedups', 'XP Hero', 'Epic Shards', 'Health Buff'],
  'Sanct 4': ['Health Buff', 'Speedups', 'Teleports', 'Conquest Books', 'Teleports', 'Speedups', 'XP Hero', 'Epic Shards'],
  'Sanct 5': ['Shard', 'Damage Buff', 'Speedups', 'Expedition Manuals', 'Epic Shards', 'Damage Buff', 'Speedups', 'XP Hero'],
  'Sanct 6': ['Teleports', 'Shard', 'Damage Buff', 'Speedups', 'XP Hero', 'Epic Shards', 'Damage Buff', 'Speedups'],
  'Sanct 7': ['Speedups', 'Teleports', 'Shard', 'Teleports', 'Speedups', 'XP Hero', 'Epic Shards', 'Damage Buff'],
  'Sanct 8': ['Damage Buff', 'Speedups', 'Teleports', 'XP Hero', 'Teleports', 'Speedups', 'XP Hero', 'Epic Shards'],
  'Sanct 9': ['Shard', 'Deployment Boost', 'Teleports', 'Damage Buff', 'Teleports', 'Deployment Boost', 'XP Hero', 'Speedups'],
  'Sanct 10': ['Teleports', 'Shard', 'Deployment Boost', 'Conquest Books', 'XP Hero', 'Epic Shards', 'Deployment Boost', 'Speedups'],
  'Sanct 11': ['Speedups', 'Teleports', 'Shard', 'Expedition Manuals', 'Speedups', 'XP Hero', 'Epic Shards', 'Deployment Boost'],
  'Sanct 12': ['Deployment Boost', 'Speedups', 'Teleports', 'Speedups', 'Teleports', 'Speedups', 'XP Hero', 'Epic Shards'],
  'Fortress 1': ['Shard', 'Enhancements', 'Expedition Manuals', 'Shard', 'Shard', 'Enhancements', 'Expedition Manuals', 'Shard'],
  'Fortress 2': ['Conquest Books', 'Shard', 'Enhancements', 'Conquest Books', 'Conquest Books', 'Shard', 'Enhancements', 'Conquest Books'],
  'Fortress 3': ['Expedition Manuals', 'Conquest Books', 'Shard', 'Enhancements', 'Expedition Manuals', 'Conquest Books', 'Conquest Books', 'Enhancements'],
  'Fortress 4': ['Enhancements', 'Expedition Manuals', 'Conquest Books', 'Shard', 'Enhancements', 'Expedition Manuals', 'Shard', 'Shard'],
}
const REWARD_COLORS = {
  Shard: '#f2c94c', 'Epic Shards': '#c084fc', 'XP Hero': '#f472b6',
  Teleports: '#7dd3fc', Speedups: '#4ade80', 'Health Buff': '#2dd4bf',
  'Damage Buff': '#2dd4bf', 'Deployment Boost': '#2dd4bf',
  'Conquest Books': '#fb7185', 'Expedition Manuals': '#facc15', Enhancements: '#cbd5e1',
}
const INITIAL_CLAIMS = [
  { id: 1, location: 'Sanct 1', alliance: 'JUS', time: '09:00', notes: 'Scout at 08:40', status: 'Pending', created: 'Phase entry' },
  { id: 2, location: 'Fortress 2', alliance: 'JUS', time: '14:00', notes: '', status: 'Pending', created: 'Phase entry' },
  { id: 3, location: 'Sanct 9', alliance: 'TNW', time: '03:00', notes: 'Early rally', status: 'Claimed', created: 'Phase entry' },
]

const inputClass = 'mt-1 w-full rounded-xl border border-gold/15 bg-ink/70 px-3 py-2.5 text-sm font-semibold text-parchment outline-none transition focus:border-gold/50 focus:ring-2 focus:ring-gold/10'
const buttonClass = 'rounded-xl bg-gold/20 px-4 py-2.5 text-sm font-bold text-gold-bright transition hover:bg-gold/30 disabled:cursor-not-allowed disabled:opacity-40'
const secondaryButtonClass = 'rounded-xl border border-gold/20 px-3 py-2 text-sm font-bold text-parchment/80 transition hover:border-gold/40 hover:bg-white/5'

function allianceForLocation(location, assignments, rotatingHolder) {
  if (location === 'Sanct 2') return rotatingHolder
  return ALLIANCES.find((alliance) => assignments[alliance].includes(location)) || ''
}
function rewardFor(location, phase) {
  return PHASE_REWARDS[location]?.[phase - 1] || '—'
}
function rewardStyle(reward) {
  const color = REWARD_COLORS[reward] || '#fff'
  return { color, backgroundColor: `${color}1f`, borderColor: `${color}55` }
}
function utcDate(date) {
  return new Date(date).toLocaleDateString('en-AU', {
    timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })
}
function shortUTCDate(date) {
  return new Date(date).toLocaleDateString('en-AU', {
    timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  })
}
function countdown(ms) {
  const safe = Math.max(0, ms)
  return {
    d: Math.floor(safe / DAY),
    h: Math.floor((safe % DAY) / 3600000),
    m: Math.floor((safe % 3600000) / 60000),
    s: Math.floor((safe % 60000) / 1000),
  }
}
function CountdownTiles({ value }) {
  return (
    <div className="mt-3 grid grid-cols-4 gap-2 text-center">
      {[['d', 'DAYS'], ['h', 'HRS'], ['m', 'MIN'], ['s', 'SEC']].map(([key, label]) => (
        <div key={key} className="rounded-xl border border-gold/10 bg-ink/70 py-3">
          <div className="font-display text-2xl font-black text-parchment">{String(value[key]).padStart(2, '0')}</div>
          <div className="text-[10px] tracking-widest text-parchment/45">{label}</div>
        </div>
      ))}
    </div>
  )
}
function RewardBadge({ reward }) {
  return <span className="inline-flex rounded-full border px-2 py-0.5 text-[11px] font-extrabold" style={rewardStyle(reward)}>{reward}</span>
}

export default function Sanctuaries() {
  const [now, setNow] = useState(() => new Date())
  const [anchorDate, setAnchorDate] = useState('2026-11-02')
  const [phaseOffset, setPhaseOffset] = useState(1)
  const [viewedPhase, setViewedPhase] = useState(null)
  const [showSettings, setShowSettings] = useState(false)
  const [syncUrl, setSyncUrl] = useState('')
  const [assignments, setAssignments] = useState(INITIAL_ASSIGNMENTS)
  const [editingAlliance, setEditingAlliance] = useState('')
  const [rotatingHolder, setRotatingHolder] = useState('')
  const [claimLocation, setClaimLocation] = useState('Sanct 1')
  const [claimTime, setClaimTime] = useState('03:00')
  const [claimNotes, setClaimNotes] = useState('')
  const [claims, setClaims] = useState(INITIAL_CLAIMS)
  const [claimMessage, setClaimMessage] = useState('')
  const [copyMessage, setCopyMessage] = useState('')
  const copyRef = useRef(null)

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const anchor = useMemo(() => {
    const parsed = new Date(`${anchorDate}T00:00:00Z`)
    return Number.isNaN(parsed.getTime()) ? new Date('2026-11-02T00:00:00Z') : parsed
  }, [anchorDate])

  const phase = useMemo(() => {
    const weeksSinceAnchor = Math.floor((now.getTime() - anchor.getTime()) / (7 * DAY))
    const phaseNumber = ((weeksSinceAnchor + (phaseOffset - 1)) % PHASE_COUNT + PHASE_COUNT) % PHASE_COUNT + 1
    const nextPhase = phaseNumber % PHASE_COUNT + 1
    const phaseStart = new Date(anchor.getTime() + weeksSinceAnchor * 7 * DAY)
    const phaseEnd = new Date(phaseStart.getTime() + 6 * DAY)
    const nextStart = new Date(phaseStart.getTime() + 7 * DAY)
    const registrationStart = new Date(phaseStart.getTime() + 2 * DAY)
    const registrationEnd = new Date(phaseStart.getTime() + 4 * DAY)
    const isLive = now.getTime() >= phaseStart.getTime() && now.getTime() < phaseEnd.getTime()
    return { current: phaseNumber, nextPhase, phaseStart, phaseEnd, nextStart, registrationStart, registrationEnd, weeksSinceAnchor, isLive }
  }, [now, anchor, phaseOffset])

  const activePhase = viewedPhase ?? phase.current
  const phaseRemaining = countdown(phase.isLive ? phase.phaseEnd.getTime() - now.getTime() : 0)
  const nextRemaining = countdown(phase.nextStart.getTime() - now.getTime())
  const registrationOpen = phase.isLive && now >= phase.registrationStart && now < phase.registrationEnd
  const registrationUpcoming = phase.isLive && now < phase.registrationStart
  const registrationTarget = registrationOpen ? phase.registrationEnd : registrationUpcoming ? phase.registrationStart : new Date(phase.nextStart.getTime() + 2 * DAY)
  const registrationCountdown = countdown(registrationTarget.getTime() - now.getTime())
  const registrationStart = registrationOpen || registrationUpcoming ? phase.registrationStart : new Date(phase.nextStart.getTime() + 2 * DAY)
  const registrationEnd = registrationOpen || registrationUpcoming ? phase.registrationEnd : new Date(phase.nextStart.getTime() + 4 * DAY)

  const holderForClaim = allianceForLocation(claimLocation, assignments, rotatingHolder)
  const sortedClaims = [...claims].sort((a, b) => a.time.localeCompare(b.time) || a.location.localeCompare(b.location))

  const claimStatus = (claim) => {
    if (claim.status === 'Claimed') return { label: 'CLAIMED', style: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200' }
    if (claim.status === 'Missed') return { label: 'MISSED', style: 'border-rose-400/30 bg-rose-400/10 text-rose-200' }
    const [hours, minutes] = claim.time.split(':').map(Number)
    const target = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), hours, minutes)
    const diff = target - now.getTime()
    if (diff > 0 && diff <= 3600000) return { label: `CLAIM NOW · in ${Math.floor(diff / 60000)}m`, style: 'border-amber-300/50 bg-amber-300/10 text-amber-100' }
    if (diff > 0) return { label: `in ${Math.floor(diff / 3600000)}h ${Math.floor((diff % 3600000) / 60000)}m`, style: 'border-sky-400/30 bg-sky-400/10 text-sky-200' }
    return { label: 'PASSED — next Monday phase', style: 'border-white/20 bg-white/5 text-white/60' }
  }

  const addClaim = () => {
    if (!holderForClaim) {
      setClaimMessage('Select a holder for Sanct 2 in the Rotating section before saving a Sanct 2 claim time.')
      return
    }
    const newClaim = {
      id: Date.now(), location: claimLocation, alliance: holderForClaim, time: claimTime,
      notes: claimNotes.trim(), status: 'Pending', created: 'Added today',
    }
    setClaims((current) => [newClaim, ...current])
    setClaimNotes('')
    setClaimMessage(`${claimLocation} saved at ${claimTime} UTC for ${holderForClaim}.`)
  }

  const copySummary = async () => {
    const rotatingClaim = claims.find((claim) => claim.location === 'Sanct 2')
    const rotatingLine = rotatingHolder
      ? `${rotatingHolder}: Sanct 2 — ROTATING — Held this week by ${rotatingHolder} (${rewardFor('Sanct 2', activePhase)})${rotatingClaim ? ` @ UTC ${rotatingClaim.time} — ${rotatingClaim.status}${rotatingClaim.notes ? ` · ${rotatingClaim.notes}` : ''}` : ' @ UTC — No claim time saved'}`
      : 'Sanct 2: Unassigned — select holder'
    const fixedLines = claims.filter((claim) => claim.location !== 'Sanct 2').map((claim) =>
      `${claim.alliance}: ${claim.location} (${rewardFor(claim.location, activePhase)}) @ UTC ${claim.time} — ${claim.status}${claim.notes ? ` · ${claim.notes}` : ''}`)
    const summary = `K167 — PHASE ${activePhase} · ${shortUTCDate(phase.phaseStart)}\nROTATING THIS WEEK - Sanct 2:\n${rotatingLine}\nFIXED ASSIGNMENTS:\n${fixedLines.join('\n') || 'No fixed claim times saved.'}`
    try {
      await navigator.clipboard.writeText(summary)
      setCopyMessage('Summary copied for sharing.')
    } catch {
      if (copyRef.current) {
        copyRef.current.value = summary
        copyRef.current.select()
        document.execCommand('copy')
        setCopyMessage('Summary selected and copied for sharing.')
      }
    }
  }

  const moveLocation = (alliance, location) => {
    if (location === 'Sanct 2') return
    setAssignments((current) => {
      const next = Object.fromEntries(ALLIANCES.map((key) => [key, current[key].filter((item) => item !== location)]))
      if (!next[alliance].includes(location)) next[alliance] = [...next[alliance], location]
      return next
    })
  }

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="K167 · Swordland · Weekly Command"
        title="Sanctuary Phase Tracker"
        subtitle="Five alliances. Sixteen locations. One weekly rotator. Every Monday, the board resets."
        art="./assets/hero-transfer.webp"
        alt="Sanctuary phase tracker"
      />

      <div className="royal-divider"><span className="royal-divider-icon">◆</span></div>

      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-gold/20 px-3 py-1 text-[11px] font-black tracking-widest text-gold-bright">LIVE PHASE TRACKER</span>
            <span className="rounded-full border border-gold/15 px-3 py-1 text-[11px] font-bold text-parchment/70">UTC {now.toISOString().slice(11, 19)}</span>
          </div>
          <button type="button" onClick={() => setShowSettings((value) => !value)} className={secondaryButtonClass}>
            {showSettings ? 'Close Settings' : 'Settings & Sync'}
          </button>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1.35fr_.85fr]">
          <div>
            <div className="flex flex-wrap items-end gap-4">
              <div className="font-display text-7xl font-black leading-none text-gold-bright sm:text-[112px]">{String(phase.current).padStart(2, '0')}</div>
              <div className="pb-2">
                <p className="text-xs font-extrabold tracking-[.22em] text-parchment/45">CURRENT PHASE</p>
                <h2 className="font-display text-2xl font-bold text-parchment sm:text-3xl">Phase {phase.current} of 8</h2>
                <p className="text-sm text-parchment/60">{phase.isLive ? 'Current Phase: Live' : 'Current phase window'} · Repeats every 8 weeks</p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-gold/10 bg-ink/50 p-3">
                <p className="text-[11px] font-bold tracking-widest text-parchment/45">PHASE STARTED</p>
                <p className="mt-1 font-bold text-parchment">Monday UTC 00:00</p>
                <p className="text-sm text-parchment/60">{utcDate(phase.phaseStart)}</p>
              </div>
              <div className="rounded-xl border border-gold/10 bg-ink/50 p-3">
                <p className="text-[11px] font-bold tracking-widest text-parchment/45">PHASE ENDS</p>
                <p className="mt-1 font-bold text-parchment">Sunday UTC 00:00 (start of Sunday)</p>
                <p className="text-sm text-parchment/60">{utcDate(phase.phaseEnd)}</p>
              </div>
              <div className="rounded-xl border border-gold/10 bg-ink/50 p-3 sm:col-span-2">
                <p className="text-[11px] font-bold tracking-widest text-parchment/45">NEXT PHASE</p>
                <p className="mt-1 font-bold text-parchment">Phase {phase.nextPhase} · Monday UTC 00:00</p>
                <p className="text-sm text-parchment/60">{utcDate(phase.nextStart)}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-2 rounded-xl border border-amber-300/20 bg-amber-300/5 p-3 text-sm text-parchment/80">
              <span className="shrink-0 text-amber-200">ⓘ</span>
              <p><b className="text-parchment">Spawn times are randomised</b> — confirmed only when the phase starts. Possible times: <b className="text-parchment">03 / 09 / 13 / 14 / 17 UTC</b>.</p>
            </div>
          </div>

          <div className="rounded-xl border border-gold/10 bg-ink/50 p-4">
            <p className="text-xs font-extrabold tracking-[.22em] text-parchment/45">PHASE ENDS · SUNDAY 00:00 UTC</p>
            <p className="mt-2 text-sm font-bold text-parchment">Phase ends in</p>
            <CountdownTiles value={phaseRemaining} />
            <p className="mt-3 text-xs text-parchment/55">Phase {phase.current} ends {utcDate(phase.phaseEnd)}.</p>
            <p className="mt-4 text-xs font-extrabold tracking-[.22em] text-parchment/45">NEXT PHASE · MONDAY 00:00 UTC</p>
            <p className="mt-2 text-sm font-bold text-parchment">Phase {phase.nextPhase} starts in</p>
            <CountdownTiles value={nextRemaining} />
            <p className="mt-3 text-xs text-parchment/55">Next phase starts {utcDate(phase.nextStart)}.</p>
          </div>
        </div>

        <div className="mt-5 border-t border-gold/10 pt-4">
          <p className="mb-2 text-xs font-bold tracking-widest text-parchment/45">VIEW PHASE REWARDS</p>
          <div className="flex flex-wrap gap-1.5">
            {Array.from({ length: 8 }, (_, index) => index + 1).map((number) => (
              <button key={number} type="button" onClick={() => setViewedPhase(number)} className={`min-w-10 rounded-lg border px-3 py-2 text-sm font-extrabold transition ${activePhase === number ? 'border-gold/50 bg-gold/20 text-gold-bright' : 'border-gold/10 bg-ink/50 text-parchment/70 hover:border-gold/40'}`}>{number}</button>
            ))}
            <button type="button" onClick={() => setViewedPhase(null)} className="rounded-lg bg-parchment px-3 py-2 text-sm font-extrabold text-ink">Current Phase</button>
          </div>
          <p className="mt-3 text-xs text-parchment/55">Anchor: {utcDate(anchor)} = Phase 1. Viewing Phase <b className="text-parchment">{activePhase}</b>.</p>
        </div>
      </Panel>

      {showSettings && (
        <Panel>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-parchment">Settings & Google Sheets Sync</h2>
              <p className="mt-1 text-sm text-parchment/60">Changes on this page are kept in this session. The connection is prepared for later — no live sheet call is made from this page.</p>
              <p className="mt-2 rounded-xl border border-amber-300/20 bg-amber-300/5 px-3 py-2 text-xs text-amber-100">Apps Script (Code.gs) will be provided separately once the page is finished. Do not deploy a URL until then.</p>
            </div>
            <button type="button" onClick={() => setShowSettings(false)} className={secondaryButtonClass}>Close</button>
          </div>
          <label className="mt-4 block text-xs font-bold tracking-wider text-parchment/55">GOOGLE APPS SCRIPT WEB APP URL (PREVIEW ONLY)
            <input value={syncUrl} onChange={(event) => setSyncUrl(event.target.value)} placeholder="Apps Script URL will be added later" className={inputClass} />
          </label>
          <p className="mt-2 text-xs text-parchment/45">The URL is not called or validated in this preview. No account, login or remote sync is active.</p>
        </Panel>
      )}

      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow mb-1">Registration phase countdown</p>
            <h2 className="font-display text-lg font-bold text-parchment">{registrationOpen ? 'REGISTRATION OPEN' : 'REGISTRATION CLOSED'}</h2>
            <p className="mt-1 text-sm text-parchment/60">{registrationOpen ? 'Closes in' : registrationUpcoming ? 'Opens in' : 'Next registration phase opens in'} {registrationCountdown.d}d {String(registrationCountdown.h).padStart(2, '0')}h {String(registrationCountdown.m).padStart(2, '0')}m {String(registrationCountdown.s).padStart(2, '0')}s</p>
          </div>
          <span className={`rounded-full border px-3 py-1.5 text-xs font-extrabold ${registrationOpen ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200' : 'border-rose-400/30 bg-rose-400/10 text-rose-200'}`}>{registrationOpen ? 'OPEN NOW' : 'CLOSED'}</span>
        </div>
        <p className="mt-2 text-sm text-parchment/60">Registration Phase starts Wednesday UTC 00:00 and lasts 2 days.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-gold/10 bg-ink/50 p-3">
            <p className="text-xs font-bold tracking-widest text-parchment/45">NEXT REGISTRATION PHASE</p>
            <p className="mt-1 font-bold text-parchment">{shortUTCDate(registrationStart)} 00:00 UTC</p>
            <p className="text-sm text-parchment/60">→ {shortUTCDate(registrationEnd)} 00:00 UTC</p>
            <p className="mt-1 text-xs text-parchment/45">Wednesday UTC 00:00 → Friday UTC 00:00 · Lasts 2 days</p>
          </div>
          <div className="rounded-xl border border-gold/10 bg-ink/50 p-3">
            <p className="text-xs font-bold tracking-widest text-parchment/45">WEEKLY TIMELINE</p>
            <p className="mt-2 text-sm font-bold text-parchment">WED · REGISTRATION PHASE STARTS</p>
            <p className="text-xs text-parchment/55">2 days</p>
            <p className="mt-2 text-sm font-bold text-parchment">FRI · CLOSES / SANCTUARY BATTLE</p>
            <p className="text-xs text-parchment/55">Registration closes Friday UTC 00:00 — Sanctuary Battle starts. Phase continues until Sunday UTC 00:00 (start of Sunday).</p>
          </div>
        </div>
        <CountdownTiles value={registrationCountdown} />
      </Panel>

      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow mb-1">Rotating · Weekly rotating · This week</p>
            <h2 className="font-display text-lg font-bold text-parchment">One weekly rotator</h2>
            <p className="mt-1 text-sm text-parchment/60">Sanct 2 swaps between alliances each week. It is never a fixed assignment. All fortresses are fixed assignments.</p>
          </div>
          <span className="rounded-full bg-gold/20 px-3 py-1.5 text-[11px] font-black tracking-widest text-gold-bright">ROTATING</span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-gold/20 bg-gold/5 p-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-parchment">Sanct 2</h3>
              <span className="rounded-full bg-gold px-2 py-1 text-[10px] font-black text-ink">ROTATING</span>
            </div>
            <p className="mt-1 text-sm text-parchment/55">Weekly rotating holder</p>
            <label className="mt-3 block text-xs font-bold tracking-wider text-parchment/55">WHO HOLDS SANCT 2 THIS WEEK?
              <select value={rotatingHolder} onChange={(event) => setRotatingHolder(event.target.value)} className={inputClass}>
                <option value="">Select holder</option>
                {ALLIANCES.map((alliance) => <option key={alliance} value={alliance}>{alliance}</option>)}
              </select>
            </label>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="text-parchment/60">Phase {activePhase} reward</span>
              <RewardBadge reward={rewardFor('Sanct 2', activePhase)} />
            </div>
            {!rotatingHolder && <p className="mt-2 text-xs text-amber-100">No claim time saved yet. Select this week's holder before recording a Sanct 2 claim.</p>}
            <p className="mt-2 text-xs text-parchment/45">Sanct 2 holder changes every Monday at phase start.</p>
          </div>
          <div className="rounded-xl border border-gold/10 bg-ink/50 p-4">
            <p className="text-xs font-bold tracking-widest text-parchment/45">ROTATION RULE</p>
            <p className="mt-2 text-sm leading-relaxed text-parchment/75">Sanct 2 is the only weekly rotating location. Choose the alliance holding it for the current phase. The other 15 locations remain assigned through the fixed alliance board below.</p>
          </div>
        </div>
      </Panel>

      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-parchment">Alliance Assignments</h2>
            <p className="mt-1 text-sm text-parchment/60">Who holds what — Phase {activePhase}. Starting template shown below. Edit assignments to correct it. Rewards update when you change the viewed phase.</p>
          </div>
          {editingAlliance && <button type="button" onClick={() => setEditingAlliance('')} className={secondaryButtonClass}>Finish Editing</button>}
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {ALLIANCES.map((alliance) => {
            const style = ALLIANCE_STYLES[alliance]
            const isEditing = editingAlliance === alliance
            return (
              <div key={alliance} className="rounded-xl border border-gold/10 bg-ink/50 p-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="inline-flex rounded-full px-3 py-1 text-sm font-black" style={{ background: style.soft, color: style.text, border: `1px solid ${style.color}55` }}>{alliance}</span>
                    <p className="mt-2 text-xs text-parchment/45">{assignments[alliance].length} locations · Phase {activePhase}</p>
                  </div>
                  <button type="button" onClick={() => setEditingAlliance(isEditing ? '' : alliance)} className={secondaryButtonClass}>{isEditing ? 'Done' : 'Edit'}</button>
                </div>
                {isEditing && (
                  <div className="mt-3 rounded-lg border border-gold/10 bg-black/20 p-3">
                    <p className="text-xs text-parchment/55">Select or deselect locations for {alliance}. A location can belong to only one alliance. Sanct 2 is controlled by the Rotating selector.</p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {LOCATIONS.filter((location) => location !== 'Sanct 2').map((location) => {
                        const selected = assignments[alliance].includes(location)
                        const owner = allianceForLocation(location, assignments, rotatingHolder)
                        return (
                          <button key={location} type="button" onClick={() => moveLocation(alliance, location)} className={`rounded-lg border px-2 py-2 text-left text-xs font-bold ${selected ? 'border-gold/40 bg-gold/10 text-gold-bright' : 'border-white/10 bg-white/5 text-parchment/65'}`}>
                            <span>{selected ? '✓ ' : ''}{location}</span>
                            {!selected && owner && <span className="ml-1 text-parchment/40">· {owner}</span>}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
                <div className="mt-3 space-y-2">
                  {assignments[alliance].map((location) => (
                    <div key={location} className="flex items-center justify-between gap-2 rounded-lg border border-gold/10 bg-black/20 px-3 py-2">
                      <div>
                        <p className="text-sm font-bold text-parchment">{location}</p>
                        <p className="text-[11px] text-parchment/45">{location.startsWith('Fortress') ? 'Fortress' : 'Sanctuary'}</p>
                      </div>
                      <div className="text-right">
                        <RewardBadge reward={rewardFor(location, activePhase)} />
                        <p className="mt-1 text-[10px] text-parchment/40">Phase {activePhase} reward</p>
                      </div>
                    </div>
                  ))}
                  {assignments[alliance].length === 0 && <p className="rounded-lg border border-dashed border-white/15 p-3 text-sm text-parchment/45">No locations assigned.</p>}
                </div>
              </div>
            )
          })}
        </div>
        <div className="mt-4 flex flex-wrap gap-3 text-xs text-parchment/55">
          <span><span className="text-amber-200">●</span> Shard gold</span>
          <span><span className="text-purple-300">●</span> Epic purple</span>
          <span><span className="text-teal-300">●</span> Buffs teal</span>
          <span><span className="text-sky-300">●</span> Speedups / teleports</span>
        </div>
      </Panel>

      <Panel>
        <h2 className="font-display text-lg font-bold text-parchment">Input Current Sanctuary Time</h2>
        <p className="mt-1 text-sm text-parchment/60">Confirm the randomised spawn time once the phase starts.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="block text-xs font-bold tracking-wider text-parchment/55">LOCATION
            <select value={claimLocation} onChange={(event) => { setClaimLocation(event.target.value); setClaimMessage('') }} className={inputClass}>
              {LOCATIONS.map((location) => <option key={location} value={location}>{location}</option>)}
            </select>
          </label>
          <label className="block text-xs font-bold tracking-wider text-parchment/55">ALLIANCE (AUTO)
            <div className="mt-1 flex min-h-[42px] items-center rounded-xl border border-gold/10 bg-ink/70 px-3 text-sm font-bold text-parchment">
              {holderForClaim || 'Unassigned'}
              {claimLocation === 'Sanct 2' && <span className="ml-2 text-[10px] font-black tracking-wider text-gold-bright">ROTATING</span>}
            </div>
          </label>
          <label className="block text-xs font-bold tracking-wider text-parchment/55">ACTUAL TIME (UTC)
            <select value={claimTime} onChange={(event) => setClaimTime(event.target.value)} className={inputClass}>
              {SPAWN_TIMES.map((time) => <option key={time} value={time}>{time}</option>)}
            </select>
          </label>
          <label className="block text-xs font-bold tracking-wider text-parchment/55">NOTES (OPTIONAL)
            <input value={claimNotes} onChange={(event) => setClaimNotes(event.target.value)} placeholder="e.g. Rally 20 mins before" className={inputClass} />
          </label>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/10 bg-ink/50 px-3 py-3 text-sm">
          <span className="text-parchment/65">Phase {activePhase} reward</span>
          <RewardBadge reward={rewardFor(claimLocation, activePhase)} />
        </div>
        <button type="button" onClick={addClaim} className={`${buttonClass} mt-4 w-full`}>Save Claim Time</button>
        {claimMessage && <p role="status" className="mt-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-3 py-2 text-sm text-emerald-200">{claimMessage}</p>}
        <div className="mt-5 border-t border-gold/10 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-parchment">Today’s Claim Schedule</h3>
            <span className="text-xs text-parchment/45">{claims.length} entries</span>
          </div>
          <div className="mt-3 space-y-2">
            {SPAWN_TIMES.map((time) => {
              const entries = sortedClaims.filter((claim) => claim.time === time)
              return (
                <div key={time} className="flex gap-3 rounded-lg bg-ink/50 px-3 py-2">
                  <b className="w-12 shrink-0 text-sm text-gold-bright">{time}</b>
                  <div className="text-sm text-parchment/75">
                    {entries.length ? entries.map((entry) => <span key={entry.id} className="mr-2 inline-block">{entry.alliance} · {entry.location}{entry.location === 'Sanct 2' ? ' · ROTATING' : ''}</span>) : <span className="text-parchment/35">No confirmed claim</span>}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Panel>

      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-parchment">Saved Claim Times</h2>
            <p className="mt-1 text-sm text-parchment/60">Countdowns are for today in this phase.</p>
          </div>
          <button type="button" onClick={copySummary} className={secondaryButtonClass}>Copy Summary</button>
        </div>
        {copyMessage && <p role="status" className="mt-2 text-sm text-emerald-200">{copyMessage}</p>}
        <textarea ref={copyRef} aria-hidden="true" readOnly tabIndex={-1} className="sr-only" />
        <div className="mt-3 space-y-3">
          {sortedClaims.map((claim) => {
            const ownerStyle = ALLIANCE_STYLES[claim.alliance] || { color: '#d9a93a', soft: 'rgba(217,169,58,.12)', text: '#f2d67a' }
            const status = claimStatus(claim)
            return (
              <article key={claim.id} className={`rounded-xl border p-4 ${claim.location === 'Sanct 2' ? 'border-gold/40 bg-gold/5' : 'border-gold/10 bg-ink/50'}`}>
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-bold text-parchment">{claim.location}</h3>
                      <span className="rounded-full px-2.5 py-1 text-[10px] font-black" style={{ background: ownerStyle.soft, color: ownerStyle.text, border: `1px solid ${ownerStyle.color}55` }}>{claim.alliance}</span>
                      {claim.location === 'Sanct 2' && <span className="rounded-full bg-gold px-2 py-1 text-[9px] font-black tracking-wider text-ink">ROTATING</span>}
                      <RewardBadge reward={rewardFor(claim.location, activePhase)} />
                    </div>
                    <p className="mt-1 text-sm text-parchment/55">{claim.notes || 'No notes'} · {claim.created}{claim.location === 'Sanct 2' ? ' · Weekly rotating — holder from Rotating selector' : ''}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-2xl font-black text-gold-bright">{claim.time} <span className="text-xs text-parchment/40">UTC</span></div>
                    <span className={`mt-1 inline-block rounded-full border px-2 py-1 text-[10px] font-black ${status.style}`}>{status.label}</span>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <label className="text-xs font-bold text-parchment/55">STATUS
                    <select value={claim.status} onChange={(event) => setClaims((current) => current.map((item) => item.id === claim.id ? { ...item, status: event.target.value } : item))} className="ml-2 rounded-lg border border-white/15 bg-ink/70 px-2 py-2 text-parchment">
                      <option>Pending</option><option>Claimed</option><option>Missed</option>
                    </select>
                  </label>
                  <button type="button" onClick={() => setClaims((current) => current.filter((item) => item.id !== claim.id))} className="ml-auto rounded-lg border border-white/15 px-3 py-2 text-xs font-bold text-rose-200 transition hover:bg-rose-400/10">Delete</button>
                </div>
              </article>
            )
          })}
          {claims.length === 0 && <div className="rounded-xl border border-dashed border-white/20 p-8 text-center text-sm text-parchment/50">No claim times saved yet. Add the first confirmed time above.</div>}
        </div>
        <div className="mt-4 flex gap-2 rounded-xl border border-gold/10 bg-white/[.03] p-4 text-sm text-parchment/60">
          <span className="shrink-0 text-gold-bright">ⓘ</span>
          <p><b className="text-parchment">How this works:</b> Monday 00:00 UTC starts a new phase. When a spawn time is confirmed, save it here. “Claim Now” appears in the final hour. Times already passed are marked for the next Monday phase.</p>
        </div>
      </Panel>

      <footer className="flex flex-wrap justify-between gap-3 border-t border-gold/10 pt-4 text-xs text-parchment/45">
        <span>In-session demo · no account or login</span>
        <span>Phase anchor: {shortUTCDate(anchor)} = Phase 1 · Possible times 03 / 09 / 13 / 14 / 17 UTC</span>
      </footer>
    </div>
  )
}
