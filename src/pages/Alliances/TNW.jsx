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

const SAMPLE_STATS = [
  { label: 'Power', value: '669.6M', rank: '#42' },
  { label: 'Kills', value: '60.5M', rank: '#47' },
  { label: 'Migrant score', value: '1,476,840', rank: '#90' },
  { label: 'Mystic Trial', value: '2,189', rank: '#99' },
  { label: 'Troop Power', value: '503.8M', rank: '#21' },
  { label: 'Building Power', value: '10.1M', rank: '#67' },
  { label: 'Tech Power', value: '26.9M', rank: '#188' },
  { label: 'Hero Power', value: '41.4M', rank: '#93' },
  { label: 'Hero Gear Power', value: '22.0M', rank: '#90' },
  { label: "Hero's Total Power", value: '63.4M', rank: '#86' },
  { label: 'Governor Gear Power', value: '11.4M', rank: '#87' },
  { label: 'Governor Charm Power', value: '13.5M', rank: '#68' },
  { label: 'Pet Power', value: '26.0M', rank: '#58' },
  { label: 'Master Power', value: '14.3M', rank: '#270' },
  { label: 'Rebel Conquest', value: '514', rank: '#68' },
  { label: 'Island Prosperity', value: '158,750', rank: '#60' },
]

const DETAIL_TABS = [
  { id: 'gear', label: 'Gov Gear' },
  { id: 'march', label: 'Main March' },
  { id: 'troops', label: 'Troop Levels' },
]

const SAMPLE_GEAR = [
  { slot: 'Helmet', name: 'Dominus Circlet', tier: 'T1', level: 5 },
  { slot: 'Charm', name: "Lion's Valor", tier: 'T1', level: 5 },
  { slot: 'Chest', name: 'Dominus Robe', tier: 'T3', level: 6 },
  { slot: 'Legs', name: 'Dominus Chausses', tier: 'T3', level: 6 },
  { slot: 'Accessory', name: 'Lionheart', tier: 'T2', level: 8 },
  { slot: 'Weapon', name: 'Dominus Baton', tier: 'T3', level: 8 },
]

const SAMPLE_MARCH = [
  { name: 'Placeholder Hero One', level: 80, stars: 5, gear: ['Lv. 12', 'Lv. 11', 'Lv. 11', 'Lv. 14', 'Lv. 0'] },
  { name: 'Placeholder Hero Two', level: 80, stars: 5, gear: ['Lv. 12', 'Lv. 13', 'Lv. 15', 'Lv. 12', 'Lv. 7'] },
  { name: 'Placeholder Hero Three', level: 80, stars: 5, gear: ['Lv. 11', 'Lv. 9', 'Lv. 9', 'Lv. 11', 'Lv. 6'] },
]

const SAMPLE_BONUSES = [
  { troop: 'Infantry', values: ['+1,340.7%', '+1,364.3%', '+875.1%', '+956.7%'] },
  { troop: 'Cavalry', values: ['+1,440.0%', '+1,434.0%', '+843.4%', '+740.3%'] },
  { troop: 'Archer', values: ['+1,537.9%', '+1,473.3%', '+1,026.6%', '+810.3%'] },
]

const SAMPLE_TROOPS = [
  { troop: 'Infantry', tier: 'Truegold Lv. 8', level: 'XI', avatar: './assets/avatars/warrior.webp' },
  { troop: 'Cavalry', tier: 'T10', level: 'X', avatar: './assets/avatars/knight.webp' },
  { troop: 'Archer', tier: 'T10', level: 'X', avatar: './assets/avatars/archer.webp' },
]

function AllianceMemberRow({ member }) {
  const [expanded, setExpanded] = useState(false)
  const [activeTab, setActiveTab] = useState('gear')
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
        <div className="border-t border-gold/10 px-3 pb-3 pt-4 sm:px-4">
          <section aria-label="Player stats">
            <h3 className="mb-2 text-[10px] font-black uppercase tracking-[.16em] text-sky-300">Stats <span className="font-normal normal-case tracking-normal text-parchment/35">· sample values</span></h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
              {SAMPLE_STATS.map((stat) => <StatTile key={stat.label} stat={stat} />)}
            </div>
          </section>

          <div role="tablist" aria-label={`${member.nick_name} details`} className="mt-5 grid grid-cols-3 rounded-lg bg-white/[.04] p-1">
            {DETAIL_TABS.map((tab) => (
              <button key={tab.id} id={`${member.uid}-tab-${tab.id}`} type="button" role="tab" aria-selected={activeTab === tab.id} aria-controls={`${member.uid}-panel-${tab.id}`} onClick={() => setActiveTab(tab.id)} className={`min-h-10 rounded-md px-2 text-[10px] font-bold uppercase tracking-wide transition sm:text-xs ${activeTab === tab.id ? 'bg-white/[.12] text-parchment shadow-sm' : 'text-parchment/45 hover:text-parchment/75'}`}>
                {tab.label}
              </button>
            ))}
          </div>
          <div id={`${member.uid}-panel-${activeTab}`} role="tabpanel" aria-labelledby={`${member.uid}-tab-${activeTab}`} className="pt-4">
            {activeTab === 'gear' && <GovernorGearPanel />}
            {activeTab === 'march' && <MainMarchPanel />}
            {activeTab === 'troops' && <TroopLevelsPanel />}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-gold/10 pt-3 sm:grid-cols-3">
            <MemberDetail label="Alliance rank" value={member.alliance_rank_label} />
            <MemberDetail label="Governor ID" value={member.governor_id} />
            <MemberDetail label="Status" value={member.online ? 'Online' : 'Offline'} />
            <MemberDetail label="Last active" value={member.last_active_at} />
          </div>
        </div>
      )}
    </div>
  )
}

function MemberDetail({ label, value }) {
  return <div className="rounded-lg border border-gold/10 bg-ink/40 px-3 py-2"><div className="text-[9px] font-bold uppercase tracking-wider text-parchment/40">{label}</div><div className="mt-0.5 truncate text-xs font-semibold text-parchment/85">{value}</div></div>
}

function StatTile({ stat }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[.035] px-3 py-2">
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] leading-snug text-parchment/70">{stat.label}</span>
        <strong className="text-right text-xs tabular-nums text-parchment">{stat.value}</strong>
      </div>
      <div className="mt-1 text-right text-[10px] text-sky-200/70">{stat.rank} in Kingdom 167</div>
    </div>
  )
}

function GovernorGearPanel() {
  return (
    <section aria-label="Governor gear">
      <h3 className="mb-3 text-[10px] font-black uppercase tracking-[.16em] text-sky-300">Governor Gear <span className="font-normal normal-case tracking-normal text-parchment/35">· sample loadout</span></h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {SAMPLE_GEAR.map((gear) => (
          <div key={gear.slot} className="flex flex-col items-center rounded-lg border border-gold/15 bg-white/[.025] p-2 text-center">
            <div className="relative grid h-14 w-14 place-items-center rounded-xl border-2 border-amber-400/70 bg-gradient-to-br from-amber-300/35 to-amber-700/30 font-display text-lg font-black text-amber-100">
              <span className="absolute left-1 top-0.5 text-[9px]">{gear.tier}</span>
              <Icon name="shield" size={25} className="text-amber-100/80" />
            </div>
            <div className="mt-2 text-[9px] font-bold uppercase tracking-wide text-parchment/45">{gear.slot}</div>
            <div className="mt-0.5 line-clamp-2 min-h-8 text-[10px] font-semibold leading-tight text-parchment">{gear.name}</div>
            <span className="rounded-full bg-sky-400/10 px-2 py-0.5 text-[9px] font-bold text-sky-200">Lv. {gear.level}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function MainMarchPanel() {
  const bonusLabels = ['Attack', 'Defense', 'Lethality', 'Health']
  return (
    <section aria-label="Main march">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-[10px] font-black uppercase tracking-[.16em] text-sky-300">Main March (Solo) <span className="font-normal normal-case tracking-normal text-parchment/35">· sample formation</span></h3>
        <span className="rounded-full border border-white/10 px-2 py-1 text-[9px] text-parchment/45">Sample date</span>
      </div>
      <div className="grid gap-2 lg:grid-cols-3">
        {SAMPLE_MARCH.map((hero, index) => (
          <div key={hero.name} className="flex min-w-0 items-center gap-2 rounded-lg border border-white/10 bg-white/[.035] p-2">
            <img src={['./assets/avatars/queen.webp', './assets/avatars/mage.webp', './assets/avatars/sorceress.webp'][index]} alt="" className="h-11 w-11 flex-shrink-0 rounded-lg object-cover ring-1 ring-gold/30" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[11px] font-bold text-parchment">{hero.name}</div>
              <div className="text-[9px] text-amber-200">{'★'.repeat(hero.stars)} <span className="text-parchment/55">Lv. {hero.level}</span></div>
              <div className="mt-1 flex flex-wrap gap-1">{hero.gear.map((item, i) => <span key={`${item}-${i}`} className="rounded border border-amber-400/20 bg-amber-400/10 px-1 py-0.5 text-[8px] text-amber-100">{item}</span>)}</div>
            </div>
          </div>
        ))}
      </div>
      <h4 className="mb-2 mt-4 text-[10px] font-black uppercase tracking-[.12em] text-parchment/75">Stat Bonuses</h4>
      <div className="grid gap-2 lg:grid-cols-3">
        {SAMPLE_BONUSES.map((group) => (
          <div key={group.troop} className="overflow-hidden rounded-lg border border-white/10 bg-white/[.025]">
            <div className="border-b border-white/10 bg-white/[.04] px-3 py-2 text-[11px] font-bold text-parchment">{group.troop}</div>
            {bonusLabels.map((label, index) => <div key={label} className="flex justify-between gap-2 border-b border-white/5 px-3 py-1.5 text-[10px] last:border-0"><span className="text-parchment/65">{label}</span><strong className="text-emerald-300">{group.values[index]}</strong></div>)}
          </div>
        ))}
      </div>
    </section>
  )
}

function TroopLevelsPanel() {
  return (
    <section aria-label="Troop levels">
      <h3 className="mb-3 text-[10px] font-black uppercase tracking-[.16em] text-sky-300">Troop Levels <span className="font-normal normal-case tracking-normal text-parchment/35">· sample values</span></h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {SAMPLE_TROOPS.map((troop) => (
          <div key={troop.troop} className="flex flex-col items-center rounded-lg border border-white/10 bg-white/[.025] p-3 text-center">
            <div className="relative">
              <img src={troop.avatar} alt="" className="h-20 w-20 rounded-2xl border-2 border-amber-200/50 bg-amber-400/10 object-cover" />
              <span className="absolute -right-1 -top-2 rounded-full border border-amber-200/50 bg-amber-400/20 px-1.5 py-0.5 text-[9px] font-black text-amber-100">8</span>
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-ink px-2 text-[9px] font-black text-parchment">{troop.level}</span>
            </div>
            <div className="mt-2 text-xs font-bold text-parchment">{troop.troop}</div>
            <div className="text-[10px] font-semibold text-amber-200">{troop.tier === 'Truegold Lv. 8' ? troop.tier : `${troop.tier} · Truegold Lv. 8`}</div>
          </div>
        ))}
      </div>
    </section>
  )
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
