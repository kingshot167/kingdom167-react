import { useState } from 'react'
import { Panel } from '../../components/ui'
import Icon from '../../components/Icon'
import PageHeader from '../../components/PageHeader'

// Placeholder shape mirrors MightPulse's alliance roster response so the UI
// can be connected to the API without changing the row component contract.
const PLACEHOLDER_MEMBERS = [
  { uid: 'tnw-r5', nick_name: 'Placeholder Leader', governor_id: '123456789', alliance_rank_label: 'R5', power: 70, town_center_level: 8, avatar_url: './assets/avatars/king.webp', kills: '—', online: true, last_active_at: 'Online now' },
  { uid: 'tnw-r4-a', nick_name: 'Placeholder Officer One', governor_id: '123456788', alliance_rank_label: 'R4', power: 68, town_center_level: 8, avatar_url: './assets/avatars/knight.webp', kills: '—', online: false, last_active_at: 'Recently active' },
  { uid: 'tnw-r4-b', nick_name: 'Placeholder Officer Two', governor_id: '123456787', alliance_rank_label: 'R4', power: 64, town_center_level: 7, avatar_url: './assets/avatars/archer.webp', kills: '—', online: false, last_active_at: 'Recently active' },
  { uid: 'tnw-r3', nick_name: 'Placeholder Member Three', governor_id: '123456786', alliance_rank_label: 'R3', power: 59, town_center_level: 7, avatar_url: './assets/avatars/warrior.webp', kills: '—', online: true, last_active_at: 'Online now' },
  { uid: 'tnw-r2', nick_name: 'Placeholder Member Two', governor_id: '123456785', alliance_rank_label: 'R2', power: 52, town_center_level: 6, avatar_url: './assets/avatars/mage.webp', kills: '—', online: false, last_active_at: 'Recently active' },
  { uid: 'tnw-r1', nick_name: 'Placeholder Member One', governor_id: '123456784', alliance_rank_label: 'R1', power: 41, town_center_level: 5, avatar_url: './assets/avatars/berserker.webp', kills: '—', online: false, last_active_at: 'Recently active' },
]

const RANK_ORDER = ['R5', 'R4', 'R3', 'R2', 'R1']

function AllianceMemberRow({ member }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="overflow-hidden rounded-xl ring-1 ring-gold/20 bg-gradient-to-r from-ink/95 via-ink/85 to-ink/70 transition hover:ring-gold/40">
      <button
        type="button"
        aria-expanded={expanded}
        aria-label={`${expanded ? 'Collapse' : 'Expand'} ${member.nick_name}`}
        onClick={() => setExpanded((value) => !value)}
        className="flex w-full items-center gap-3 p-3 text-left"
      >
        <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg border border-gold/30 bg-ink/70 font-display text-sm font-bold text-gold-bright">{member.alliance_rank_label}</span>
        <img src={member.avatar_url} alt="" className="h-10 w-10 flex-shrink-0 rounded-lg object-cover ring-1 ring-gold/30" />
        <span className="min-w-0 flex-1">
          <span className="block truncate font-display text-base font-bold text-parchment">{member.nick_name}</span>
          <span className="block truncate font-mono text-[11px] text-parchment/45">ID {member.governor_id}</span>
        </span>
        <span className="flex-shrink-0 text-right">
          <span className="block font-display text-sm font-bold tabular-nums text-gold-bright">{member.power} <span className="text-[10px] font-semibold text-parchment/50">(TG{member.town_center_level})</span></span>
          <span className="block text-[10px] uppercase tracking-wider text-parchment/40">Power</span>
        </span>
        <Icon name="chevron" size={18} className={`ml-1 flex-shrink-0 text-parchment/45 transition-transform ${expanded ? 'rotate-90' : ''}`} />
      </button>
      {expanded && (
        <div className="grid grid-cols-2 gap-2 border-t border-gold/10 px-3 pb-3 pt-3 sm:grid-cols-3">
          <MemberDetail label="Alliance rank" value={member.alliance_rank_label} />
          <MemberDetail label="Governor ID" value={member.governor_id} />
          <MemberDetail label="Kills" value={member.kills} />
          <MemberDetail label="Town Center" value={`TG${member.town_center_level}`} />
          <MemberDetail label="Status" value={member.online ? 'Online' : 'Offline'} />
          <MemberDetail label="Last active" value={member.last_active_at} />
        </div>
      )}
    </div>
  )
}

function MemberDetail({ label, value }) {
  return <div className="rounded-lg border border-gold/10 bg-ink/40 px-3 py-2"><div className="text-[9px] font-bold uppercase tracking-wider text-parchment/40">{label}</div><div className="mt-0.5 truncate text-xs font-semibold text-parchment/85">{value}</div></div>
}

export default function TNW() {
  const membersByRank = RANK_ORDER.map((rank) => ({ rank, members: PLACEHOLDER_MEMBERS.filter((member) => member.alliance_rank_label === rank) }))
  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Recruitment Open"
        title="TNW"
        subtitle="Join The Night's Watch in Kingdom 167."
        art="../../assets/hero-transfer.webp"
        alt="TNW alliance"
      />
      <Panel>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <div className="eyebrow">Alliance Roster</div>
            <div className="mt-1 flex items-center gap-2 text-sm font-semibold text-parchment"><Icon name="shield" size={16} />The Night's Watch</div>
          </div>
          <span className="rounded-md border border-amber-400/20 bg-amber-400/5 px-2 py-1 text-[10px] text-amber-200/80">Sample data</span>
        </div>
        <div className="space-y-5">
          {membersByRank.map(({ rank, members }) => (
            <section key={rank} aria-label={`${rank} members`}>
              <div className="mb-2 flex items-center justify-between border-b border-gold/10 pb-1.5">
                <h2 className="font-display text-xs font-bold uppercase tracking-[.16em] text-gold-bright">{rank}</h2>
                <span className="text-[10px] text-parchment/40">{members.length} member{members.length === 1 ? '' : 's'}</span>
              </div>
              <div className="space-y-2">{members.map((member) => <AllianceMemberRow key={member.uid} member={member} />)}</div>
            </section>
          ))}
        </div>
      </Panel>
    </div>
  )
}
